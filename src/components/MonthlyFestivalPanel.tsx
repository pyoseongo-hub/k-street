import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { useLanguage } from "../lib/useLanguage";
import { useCityText } from "../lib/cityText";
import { useFestivalsHere, useNeighborFestivals, cityOf } from "../lib/usePlaces";
import { CITY_BY_KEY, cityName } from "../data/cities";
import SeasonPhotoHero from "./SeasonPhotoHero";
import SeasonThemeBanner from "./SeasonThemeBanner";
// 🚧 이 배너가 가리키는 단풍길·꽃길 107곳은 **서울시 자료**다 — 그 파일 머리말 참고.
import { useIsSeoul } from "../lib/seoulOnly";
import { ALL_FESTIVALS } from "../data/seed";
import { seasonOf, type SeasonKey } from "../lib/season";
import { useRotatingSeed } from "../lib/useRotatingSeed";
import { getTourImage } from "../lib/tourImages";
import { districtFullName } from "../data/districtNamesEn";
import MapDirections from "./MapDirections";
import PlacePhoto from "./PlacePhoto";
import SaveButton from "./SaveButton";
import ShareButton from "./ShareButton";
import { openPlaceInfo, naverSearchUrl } from "../lib/mapLinks";
import { placeName, translateText, hasTranslation } from "../lib/placeText";
import { FESTIVAL_THEMES, THEME_ICON, themeOf, type FestivalTheme } from "../data/festivalThemes";
import { pastEditionYear } from "../lib/pastEdition";
import { galleryOf } from "../lib/tourGallery";
import { bannerOf } from "../lib/placeBanner";
import { guFestivalDate, guOfficialLink, formatRange, festivalEndedThisYear, festivalFreshness } from "../lib/guFestival";
import { whenWindow, overlaps, weekdaysIn, onlyOnWeekdays, spanDays, LONG_RUN_DAYS, type WhenKind } from "../lib/whenWindow";

// 「봄 여름 가을 겨울 그리고 서울」 — 지도와 상관없이 **계절 · 달 · 테마**로
// 축제를 고르는 화면이다(사용자 지시 2026-09-01: "이건 지도와상관없이 서울의
// 계절별 월별 축제 등 추천 화면이야").
//
// 예전에는 달 하나로만 걸렀는데, 10월에만 31곳이 몰려 있어서 그 달을 고르면
// 31줄이 그대로 쏟아졌다. 불꽃놀이를 보러 온 사람과 김장을 보러 온 사람에게
// 같은 목록을 주는 셈이라, 세 번째 축인 '테마'를 넣었다(festivalThemes.ts).

const SEASONS: { key: SeasonKey; icon: string; months: number[] }[] = [
  { key: "spring", icon: "🌸", months: [3, 4, 5] },
  { key: "summer", icon: "☀️", months: [6, 7, 8] },
  { key: "autumn", icon: "🍁", months: [9, 10, 11] },
  { key: "winter", icon: "⛄", months: [12, 1, 2] },
];

const nowMonth = new Date().getMonth() + 1;

/**
 * 📷 그 축제 카드에 띄울 사진. 없으면 undefined.
 *
 * 🚨 **잣대는 하나뿐이어야 한다.** 목록을 정렬할 때와 카드를 그릴 때가 서로 다른
 * 기준을 쓰면, "사진 있다"고 위로 올려 놓고 정작 빈 카드를 그리는 일이 생긴다.
 * 그래서 두 곳이 이 함수 하나를 부른다.
 *
 * 원본(image)을 썸네일(thumb)보다 먼저 쓴다 — 2026-09-01 "사진 화질이 안 좋아".
 */
function festivalPlace(f: (typeof ALL_FESTIVALS)[number]) {
  // 옛 항목은 사진이 자료에 안 붙어 있고 id 를 열쇠로 따로 들어 있다.
  const legacy = getTourImage(f.id);
  return { ...f, image: f.image ?? legacy?.image, thumb: f.thumb ?? legacy?.thumb };
}

function festivalPhoto(f: (typeof ALL_FESTIVALS)[number]): string | undefined {
  // 🔑 **카드가 실제로 띄우는 첫 장을 그대로 묻는다** (2026-10-11에 고쳤다).
  //    예전에는 여기서 `f.image ?? f.thumb` 만 봤는데, 카드 안의 PlacePhoto 는
  //    `galleryOf()` 가 돌려주는 첫 장을 띄운다. **잣대가 둘**이었던 것이다.
  //    그래서 장소에서 빌려 온 사진(galleryOf ④)이 있어도 이 문이 막아
  //    카드가 아예 안 그려졌다 — 「이었는데 화면엔 그대로」가 될 뻔했다.
  return galleryOf(festivalPlace(f))[0]?.url;
}

const hasPhoto = (f: (typeof ALL_FESTIVALS)[number]) => Boolean(festivalPhoto(f));

/** 그 달에 열리는 축제인가. 여러 달에 걸치는 축제는 걸친 달 전부에서 보인다. */
function opensIn(f: (typeof ALL_FESTIVALS)[number], month: number): boolean {
  if (f.startMonth == null) return false;
  // 🏛️ 확정 날짜가 있으면 그 기간이 달 범위보다 앞선 사실이다 (정적 달력 build-place-pages 의 coversMonth 와 같은 잣대).
  //    광화문 마켓은 관광공사 자료의 달이 작년 것(12→12)이라 올해 확정 기간(12.11–1.10)과 어긋나 앱 1월에서 빠졌고,
  //    서울라이트 DDP는 달 범위(12→1)가 확정 기간(12.17–12.31)보다 넓어 앱 1월에 잘못 걸렸다.
  const sure = guFestivalDate(f.id);
  if (sure) {
    const [sy, sm] = sure.start.split("-").map(Number);
    const [ey, em] = (sure.end ?? sure.start).split("-").map(Number);
    const span = (ey - sy) * 12 + (em - sm);
    if (span >= 0 && span < 12) return (month - sm + 12) % 12 <= span;
  }
  const end = f.endMonth ?? f.startMonth;
  // 12월 → 1월처럼 해를 넘기는 축제. 그냥 비교하면 start > end라 아무 달에도 안 걸린다.
  if (end < f.startMonth) return month >= f.startMonth || month <= end;
  return month >= f.startMonth && month <= end;
}

/**
 * 🌸 꽃이 주인공인 축제. 이 축제들은 **날짜가 꽃 따라 움직인다** — 벚꽃은 그 해
 * 날씨에 따라 보름씩 당겨지거나 밀려서 주최 측도 미리 못 박는다.
 *
 * 이름으로 가르는 이유 — 이 축제들은 이름에 꽃 이름이 그대로 들어 있다
 * (여의도 **봄꽃**축제, 석촌호수 호수**벚꽃**축제, 중랑 서울**장미**축제).
 * 자료에 표시를 하나 더 다는 것보다 이름을 보는 쪽이 새 축제가 들어와도 저절로 맞는다.
 */
const BLOOM_RE = /(벚꽃|봄꽃|장미|철쭉|진달래|연꽃|매화|유채|튤립|국화|단풍)/;

/** 걸린 달을 그 언어로 이어 붙인다 — "9월·10월", "September · October". */
function monthsLabel(
  f: (typeof ALL_FESTIVALS)[number],
  t: { months: Record<number, string> }
): string {
  const start = f.startMonth;
  if (start == null) return "";
  const end = f.endMonth ?? start;
  const out: string[] = [];
  // 12월 → 1월처럼 해를 넘기는 축제도 있으므로 12에서 1로 돌아가며 센다.
  for (let m = start, guard = 0; guard < 12; guard++) {
    out.push(t.months[m]);
    if (m === end) break;
    m = m === 12 ? 1 : m + 1;
  }
  return out.join(" · ");
}

/** 🗓️ 밖(메인 바로가기)에서 「이번 주말」·「오늘」을 열어 달라고 할 때. n 이 바뀔 때마다 따른다. */
export interface WhenJump {
  kind: WhenKind;
  n: number;
}

const WHEN_CHIPS: WhenKind[] = ["today", "weekend", "week"];

export default function MonthlyFestivalPanel({
  onGoRoads,
  whenJump,
}: { onGoRoads?: () => void; whenJump?: WhenJump } = {}) {
  const { t, language } = useLanguage();
  const withCity = useCityText();
  const isSeoul = useIsSeoul();
  const [month, setMonth] = useState(nowMonth);
  const [theme, setTheme] = useState<FestivalTheme | null>(null);
  /**
   * 🗓️ **오늘 · 이번 주말 · 이번 주** (사장님 요청서 2026-10-20 ②).
   * null 이면 지금까지처럼 달별 보기다. 칩을 누르면 달·테마 대신 이 기간으로 거른다.
   * 🚨 **확정 날짜가 있는 축제만 넣는다** — 달만 아는 것을 「이번 주말」에 끼우면 추측이다.
   */
  const [when, setWhen] = useState<WhenKind | null>(null);
  const whenRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!whenJump?.n) return;
    setWhen(whenJump.kind);
    // 바로가기로 들어왔으면 칩 줄이 화면 맨 위에 오게 한다 — 안 그러면 표지 사진만 보인다.
    requestAnimationFrame(() => whenRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }, [whenJump?.n, whenJump?.kind]);
  const rotatingSeed = useRotatingSeed();

  const season = seasonOf(month);
  const seasonMonths = SEASONS.find((s) => s.key === season)!.months;

  // 이 달에 열리는 축제 — 테마를 거르기 **전**. 테마 칩을 몇 개 띄울지 정하는 데 쓴다.
  // 🏙️ **지금 보는 도시의 축제만.** 도시가 하나일 때는 예전과 같다.
  //    (이 줄이 없어서 부산을 골라도 서울 축제가 떴다 — usePlaces.ts 머리말 참고.)
  const festivalsHere = useFestivalsHere();
  // 🚗 옆 지역(이웃 시·도) 축제. 내 지역 것은 한 곳도 안 들어온다 — usePlaces.ts 참고.
  const neighborFestivals = useNeighborFestivals();
  /**
   * ⏳ **올해 회차가 끝난 축제는 감추지 않는다 — 흑백으로 남긴다** (2026-10-10).
   *
   * 사장님: *"내린다는 게 안 보이게 하는 거면 — 회색 그레이로, 흑백 사진에
   * 「내년 축제에 계속」 뭐 이런 걸로 대처. 자료가 없는 게 아니고 끝났고
   * 다음 해 계속된다 이런 뜻"*
   *
   * 맞는 말이다. 처음에는 **빼 버렸는데**, 그러면 손님 눈에는
   * 「이 앱엔 그 축제가 없다」로 읽힌다 — 사실은 **있고, 올해 것이 끝났을 뿐**이다.
   * 없는 것과 끝난 것은 다르다. 이 저장소가 계속 지켜 온 「빈 칸과 틀린 값을
   * 가른다」와 같은 줄이다.
   *
   * → 카드는 그대로 두고 **사진을 흑백으로, 글자를 회색으로** 하고
   *   「올해는 끝났어요 · 내년에 또 열려요」를 붙인다. 맨 아래로 내린다.
   */
  const inMonth = useMemo(
    () => festivalsHere.filter((f) => opensIn(f, month)),
    [festivalsHere, month]
  );

  // 이 달에 실제로 있는 테마만 칩으로 띄운다. 눌러도 0곳인 칩을 보여주면
  // "고장 났나" 싶어진다(앱 안의 죽은 버튼 문제와 같은 이야기).
  const themesHere = useMemo(() => {
    const found = new Set(inMonth.map((f) => themeOf(f.name)).filter(Boolean) as FestivalTheme[]);
    return FESTIVAL_THEMES.filter((k) => found.has(k));
  }, [inMonth]);

  // 🈳 달이 안 적힌 축제 — 위 inMonth 에는 절대 안 들어온다(opensIn 이 null 을 거른다).
  //    테마 칩과도 상관없다. "이 달"의 목록이 아니라 "아직 못 적은 것"의 목록이라서다.
  //
  // 🚫 **이름에 지난 연도가 박힌 것은 뺀다** (2026-10-08에 넣자마자 섞여 들어왔다).
  //    「2025 유성온천 크리스마스 축제」를 「날짜가 아직 안 적힌 축제」라고 띄우면
  //    **올해도 열리는 것처럼 읽힌다.** 우리가 아는 것은 작년에 열렸다는 사실뿐이다.
  //    이름에서 연도를 떼는 일은 `display-names.json` 이 사람 손으로 하고 있고,
  //    「올해 것도 열리나」는 `npm run festival-freshness` 가 따로 짚어 준다.
  //    여기서는 **안 보여 주는 쪽**을 고른다 — 빈 칸이 틀린 정보보다 낫다.
  const undated = useMemo(() => {
    const 올해 = new Date().getFullYear();
    return festivalsHere.filter((f) => {
      if (f.startMonth != null) return false;
      const 해 = [...f.name.matchAll(/20\d{2}/g)].map((m) => Number(m[0]));
      return !해.length || Math.max(...해) >= 올해;
    });
  }, [festivalsHere]);

  const festivals = useMemo(() => {
    const picked = theme ? inMonth.filter((f) => themeOf(f.name) === theme) : inMonth;
    // 📷 **사진 있는 카드를 위로 올린다** (사용자 지적 2026-09-04: "왜 아직 사진없는게
    //    위에 있지"). 예전에는 자료에 적힌 순서 그대로 나와서, 사진 없는 작은 카드가
    //    목록 맨 위에 걸리는 일이 잦았다 — 화면을 열자마자 빈 카드 셋이 보이면
    //    "이 앱 부실하네"로 읽힌다. 사진은 훑는 사람에게 가장 먼저 가는 정보다.
    //
    //    사진 없는 곳을 **버리는 게 아니라 뒤로 미는** 것이다. 그 카드도 이름·날짜·
    //    길안내를 다 갖고 있고, 왜 사진이 없는지도 적혀 있다.
    //
    //    sort는 요즘 자바스크립트에서 **순서가 뒤바뀌지 않으므로**(stable), 사진이
    //    있는 것끼리·없는 것끼리는 원래 순서를 그대로 지킨다.
    // ⏳ **올해 끝난 것은 맨 아래로.** 지우지도 감추지도 않지만, 아직 갈 수 있는
    //    축제가 위에 와야 한다 — 손님이 훑는 순서가 곧 쓸모의 순서다.
    // 🧭 (2026-11-05) 네 줄로 나눴다 — **올해 확정 → 날짜 미정 → 올해 끝남 → 작년 자료뿐**
    //    (festivalFreshness). 사장님: 「지난 자료나 작년 자료는 제일 아래로」·「월별로」.
    return picked
      .slice()
      .sort(
        (a, b) =>
          festivalFreshness(a) - festivalFreshness(b) ||
          Number(hasPhoto(b)) - Number(hasPhoto(a)),
      );
  }, [inMonth, theme]);

  /**
   * 🚗 **옆 지역(이웃 시·도) 축제** — 내 지역 아래에 잇는다.
   *
   * 사장님 (2026-10-11): *"지방은 축제 탭이 너무 비는데 합치거나 방법이 없을까"* →
   * *"합쳐 내용은 남겨야해"*. 그래서 **더하기만** 한다. 내 지역 목록은 그대로다.
   *
   * 고르는 잣대는 내 지역과 **똑같다** — 같은 달(opensIn) · 같은 테마 · 같은 정렬.
   * 잣대를 따로 두면 "내 지역엔 없는데 옆 지역엔 있네" 같은 엉뚱한 차이가 생긴다.
   */
  const nearby = useMemo(() => {
    const picked = neighborFestivals.filter((f) => opensIn(f, month));
    const byTheme = theme ? picked.filter((f) => themeOf(f.name) === theme) : picked;
    return byTheme
      .slice()
      .sort(
        (a, b) =>
          festivalFreshness(a) - festivalFreshness(b) ||
          Number(hasPhoto(b)) - Number(hasPhoto(a)),
      );
  }, [neighborFestivals, month, theme]);

  /**
   * 📂 **내 지역이 허전할 때만 펼쳐 둔다.**
   *
   * 서울 10월은 내 지역만 54곳인데, 거기에 경기·인천 18곳을 펼쳐서 이어 붙이면
   * **내 지역이 어디서 끝나는지 안 보인다** — 합치자는 뜻이 그게 아니다.
   * 반대로 대구처럼 0곳인 달은 접어 두면 **아무것도 안 메운 것과 같다.**
   *
   * 📏 **여섯으로 정한 까닭** — 2026-10 을 실제로 세어서 금을 그었다.
   *    서울 54 · 경기 13 … 여기는 접는다(이미 찬다).
   *    인천 5 · 부산 5 · 경북 4 · 전남 4 · 강원 4 · 경남 3 · 충남 3 · 충북 2 ·
   *    전북 2 · 울산 1 · 제주 1 · 대구 0 · 광주 0 · 대전 0 · 세종 0 → 펼친다.
   *    처음에 셋으로 뒀더니 **경북(4곳)이 접혔다** — 사장님이 "너무 빈다"고 한 게
   *    바로 그 정도 화면이라, 금이 잘못 그어진 것이었다.
   */
  const nearbyOpen = festivals.length < 6;

  /**
   * 🗓️ 고른 기간에 열리는 축제 — **확정 날짜(guFestivalDate)가 있는 것만.**
   * guFestivalDate 는 이미 끝난 회차를 돌려주지 않으므로 지난 행사는 저절로 빠진다.
   * 시작이 이른 순으로, 같으면 사진 있는 것이 위다(달별 보기와 같은 잣대).
   */
  const window_ = when ? whenWindow(when) : null;
  const whenAll = useMemo(() => {
    if (!window_) return [];
    const days = weekdaysIn(window_);
    return festivalsHere
      .map((f) => ({ f, d: guFestivalDate(f.id) }))
      .filter((x): x is { f: typeof x.f; d: NonNullable<typeof x.d> } => {
        if (!x.d || !overlaps(window_, x.d.start, x.d.end)) return false;
        if (x.d.occurrences?.length && !x.d.occurrences.some((day) => overlaps(window_, day, day))) return false;
        // 📅 「매주 일요일」처럼 요일이 적힌 행사는 그 요일이 기간에 없으면 뺀다(whenWindow.ts 참고).
        const only = onlyOnWeekdays(x.d.time) ?? onlyOnWeekdays(x.f.dateLabel);
        return !only || only.some((w) => days.has(w));
      })
      .sort((a, b) => a.d.start.localeCompare(b.d.start) || Number(hasPhoto(b.f)) - Number(hasPhoto(a.f)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [festivalsHere, when, window_?.from, window_?.to]);
  /**
   * ⏳ **2주 넘게 이어지는 행사는 따로 묶는다** (2026-10-20, 화면을 띄워 보고 정했다).
   * 「서울국제정원박람회 5월 1일 – 10월 27일」을 「오늘 열리는」 맨 위에 올리면, 그 기간 중
   * 매일 여는지·몇 시에 여는지 우리는 모른다. 그래서 위에는 **짧은 행사**(그 기간을 위해 열리는 것)를,
   * 아래에는 「기간 중 열리는 행사 — 요일·시간은 공식 안내에서」로 나눈다. 지우지는 않는다.
   */
  const whenList = whenAll.filter((x) => spanDays(x.d.start, x.d.end) <= LONG_RUN_DAYS).map((x) => x.f);
  const whenLong = whenAll.filter((x) => spanDays(x.d.start, x.d.end) > LONG_RUN_DAYS).map((x) => x.f);

  const pickMonth = (m: number) => {
    setMonth(m);
    setWhen(null);
    // 달을 바꾸면 테마를 푼다 — 안 그러면 그 달에 없는 테마가 걸린 채로 남아
    // 축제가 있는데도 빈 화면이 뜬다.
    setTheme(null);
  };

  /**
   * 🎴 **축제 카드 한 장.**
   *
   * 내 지역 목록과 「옆 지역에서도」 목록이 **이 함수 하나**를 같이 쓴다.
   * @param 옆동네 옆 지역 축제일 때 그 시·도 이름(「경남」). 내 지역이면 비운다 —
   *              카드에 꼬리표가 붙어 **어디 것인지 한눈에** 갈린다.
   */
  const 축제카드 = (f: (typeof ALL_FESTIVALS)[number], 옆동네?: string) => {
            const legacy = getTourImage(f.id);
            // 위 정렬과 **같은 함수**를 쓴다 — 잣대가 둘이면 "사진 있다"고 위로
            // 올려 놓고 빈 카드를 그리는 일이 생긴다.
            const photoUrl = festivalPhoto(f);
            // 사진이 없을 때만 AI 연출 이미지를 사용한다. PlacePhoto가 실제 사진을 우선하고
            // AI 이미지에는 번역된 'AI 생성 이미지' 출처 칩을 붙인다.
            const artUrl = photoUrl ? undefined : bannerOf(festivalPlace(f));
            const k = themeOf(f.name);
            // 실사진도 AI 연출 이미지도 없다면 종전처럼 공간을 낭비하지 않는 작은 카드.
            const compact = !photoUrl && !artUrl;
            // 🏛️ **구청이 올린 올해 확정 일정.** 있으면 이 카드의 날짜 칸이 통째로 바뀐다.
            //    없으면(대부분) 지금까지와 똑같이 달만 보여 준다 — 지어내지 않는다.
            const sure = guFestivalDate(f.id);
            const sureLink = sure ? guOfficialLink(sure) : undefined;
            // ⏳ 올해 회차가 끝난 축제 — 감추지 않고 **흑백으로** 남긴다(위 주석).
            const ended = festivalEndedThisYear(f.id);
            return (
              <div
                className={
                  "festival-card" + (compact ? " fc-compact" : "") + (ended ? " fc-ended" : "") +
                  (옆동네 ? " fc-nearby" : "")
                }
                key={f.id}
              >
                {/* 📍 **어디 것인지 먼저 말한다.** 옆 지역 카드가 내 지역 것처럼 읽히면
                    손님을 두 시간 떨어진 곳으로 보낸다 — 그게 이 기능의 유일한 위험이다. */}
                {옆동네 && <p className="fc-nearby-tag">📍 {옆동네}</p>}
                {ended && <p className="fc-ended-tag">⏳ {t.festivalEndedThisYearLabel}</p>}
                {/* 🤍 저장 단추는 사진 위에 얹는다. 사진이 없는 작은 카드에서는
                    아래 fc-top 줄 끝에 작게 붙는다 — 자리가 하나뿐이라 헷갈리지 않는다. */}
                {(photoUrl || artUrl) && (
                  <div className="pr-photo-wrap">
                    <SaveButton place={f} className="save-btn save-btn--on-photo" />
                    <PlacePhoto place={festivalPlace(f)} />
                  </div>
                )}
                <div className="fc-body">
                  <div className="fc-top">
                    {/* 사진 자리가 없으니 계절을 아이콘으로 작게 남긴다. */}
                    {compact && (
                      <span className="fc-season-icon" aria-hidden="true">
                        {SEASONS.find((s) => s.key === season)!.icon}
                      </span>
                    )}
                    <span className="fc-gu">{districtFullName(f.gu, language)}</span>
                    {/* 🈳 dateLabel은 사람이 seed.ts에 **한국어로** 적어 둔 문구다
                        ("9월 말~10월 초"). 근거를 확인한 값이라 한국어 화면에서는
                        가장 좋지만, 12개 언어 앱에서 영어 사용자에게 한글을 그대로
                        보여줄 수는 없다(2026-09-01 영어로 바꿔 보고 발견).
                        그래서 **한국어일 때만 그 문구를 쓰고**, 다른 언어에서는
                        달(+초·중·하순)로 만들어 준다 — 덜 자세하지만 번역이 된다. */}
                    {/* 🔎 **날짜는 여기서 직접 확인한다** (사용자 지시 2026-09-02:
                        "날짜에 너무 신경쓰지말고 네이버 링크 달아서 직접 확인해야한다
                         / 달라질수있다 작게적어").
                        우리가 적은 달은 '어느 철에 열리나'까지만 말해 준다 — 그해
                        날짜는 주최 측 사정으로 바뀐다. 공식 홈페이지는 회차가 끝나면
                        멈춰 있는 곳이 많은데 네이버 축제정보 카드는 올해 날짜가 같은
                        자리에 뜨므로, 날짜만 그쪽으로 보낸다. 이름을 누르는 쪽은
                        공식 창구 그대로다 — 손님이 알고 싶은 것이 서로 다르다. */}
                    {/* 🏛️ 구청이 올린 확정 일정이 있으면 **거기로 보낸다** (2026-09-12).
                        사장님 지시: "항상 공식 페이지 링크 주고 직접 확인 가능하게".
                        네이버 검색보다 한 걸음 앞이다 — 주최 측 홈페이지, 없으면
                        구청이 직접 등록한 문화포털 안내(guOfficialLink). */}
                    <a
                      className={"fc-date-check" + (sureLink ? " fc-date-check--sure" : "")}
                      href={sureLink ?? naverSearchUrl(f.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {sureLink ? t.festivalOfficialNotice : t.festivalCheckDates} ↗
                    </a>
                    {(() => {
                      // 🏛️ **확정 일정이 있으면 달 대신 그 날짜를 쓴다.**
                      //    「10월」이 아니라 「10월 2일 – 11일」. 구청이 직접 올린 값이다.
                      //    Intl 이 12개 언어를 다 알아서 번역 문자열이 필요 없다 —
                      //    사람이 적어 둘 것이 없으니 **틀릴 자리도 없다.**
                      if (sure) {
                        return (
                          <span className="fc-date fc-date--sure">
                            {formatRange(sure, language)}
                          </span>
                        );
                      }
                      // 🗓️ 달이 해마다 옮겨 다니는 축제는 **걸린 달을 다 적는다**
                      //    ("9월·10월"). 첫 달만 적으면 10월에 열리는 해에 9월이라고
                      //    말하는 셈이다(seed.ts monthVaries 주석 참고).
                      if (f.monthVaries) {
                        return <span className="fc-date">{monthsLabel(f, t)}</span>;
                      }
                      // 번역이 있으면 사람이 적어 둔 기간 문구를 그 언어로 쓴다
                      // ("9월 말~10월 초"처럼 달보다 자세하다). 번역이 아직 없으면
                      // 달(+초·중·하순)로 대신한다 — 덜 자세하지만 늘 읽힌다.
                      const label =
                        f.dateLabel && hasTranslation(f.dateLabel, language)
                          ? translateText(f.dateLabel, language)
                          : f.startMonth == null
                            ? null
                            : f.period
                              ? t.monthPeriod(t.months[f.startMonth], f.period)
                              : t.months[f.startMonth];
                      return label ? <span className="fc-date">{label}</span> : null;
                    })()}
                    {/* 🗓️ **지난 회차임을 밝힌다** (2026-09-10).
                        다른 AI 평가가 「2025년에 열린 행사가 화면에 남아 있다」고
                        짚었고, 재 보니 사실이었다(11곳). 이름이 「2025 서울한옥위크」인데
                        날짜 칸에는 「9월」만 떠서, 손님에게는 **올해 9월에 열린다**는
                        말로 읽힌다. 우리가 아는 것은 「2025년에 열렸다」까지다.
                        지우지 않는 이유 — 그것도 아는 사실이고, 해마다 열리는 행사면
                        올해도 열릴 수 있다. 다만 **모르는 것을 아는 척하지 않는다.** */}
                    {/* 🏛️ 다만 **올해 확정 일정이 들어온 축제에는 안 붙인다**(2026-09-12).
                        「10월 2일 – 11일」 옆에 「2025년 회차 기록」이 같이 뜨면 서로
                        다른 말을 하는 카드가 된다. 구청이 올린 올해 날짜가 더 앞선 사실이다.
                        ⚠️ 그런 축제의 **이름에 옛 연도가 남아 있으면** 그건 따로 고친다
                        (src/data/display-names.json). 지금 셋은 해당 없다. */}
                    {!sure && pastEditionYear(f.name) && (
                      <span className="fc-past" title={t.pastEditionNote(pastEditionYear(f.name)!)}>
                        {t.pastEditionBadge(pastEditionYear(f.name)!)}
                      </span>
                    )}
                    {compact && <SaveButton place={f} className="save-btn save-btn--inline" />}
                    {/* 🔗 공유는 이 줄 **오른쪽 끝**에 붙는다(2026-09-09 사장님 지시).
                        아래 단추 줄은 자리가 모자라고 이 줄은 오른쪽이 늘 비어 있다. */}
                    <ShareButton place={f} />
                  </div>
                  {/* 이름을 누르면 네이버 통합검색 → 그 구청의 공식 행사 안내로 간다.
                      축제는 지도에 등록된 '장소'가 아니라 며칠만 열리는 '행사'라
                      지도에서 찾으면 "검색결과가 없습니다"가 뜬다(2026-09-01 캡처). */}
                  <button
                    type="button"
                    className="fc-name pr-name-link"
                    onClick={() => openPlaceInfo(f)}
                  >
                    <span className="pr-name-text">{placeName(f.name, language).main}</span>
                    <span className="pr-name-arrow" aria-hidden="true">↗</span>
                  </button>
                  {/* 번역된 이름 아래에 한국어 원문 — placeText.ts 주석 참고. */}
                  {placeName(f.name, language).sub && (
                    <div className="name-ko" lang="ko">{f.name}</div>
                  )}
                  {k && (
                    <span className="fc-theme" style={{ "--cc": "var(--festival)" } as CSSProperties}>
                      {THEME_ICON[k]} {t.themeLabels[k]}
                    </span>
                  )}
                  {/* ⚠️ 열리는 달이 해마다 옮겨 다니는 축제. 9월·10월 목록에 둘 다
                      띄우되(그래야 찾을 수 있다), **그해에는 둘 중 한 달만 열린다**는
                      것을 여기서 말해 준다. 이 줄이 없으면 9월에 온 손님이 그해 10월
                      축제를 보러 헛걸음한다(사용자 지시 2026-09-02: "9 10 다 뜨게 하고
                      안내문구"). 올해 날짜는 이름을 눌러 공식 안내에서 본다. */}
                  {/* 🏛️ 올해 날짜를 아는 축제에는 안 띄운다 — 「10월 2일 – 11일」 아래에
                      「9월일 수도 10월일 수도 있습니다」가 붙으면 손님만 헷갈린다. */}
                  {!sure && f.monthVaries && (
                    <div className="fc-varies">⚠️ {t.festivalMonthVaries(monthsLabel(f, t))}</div>
                  )}
                  {/* 🌸 꽃 축제는 **날짜가 꽃 따라 움직인다.** 벚꽃은 그 해 날씨에
                      따라 보름씩 당겨지거나 밀려서 주최 측도 미리 못 박는다 —
                      "4월 3일"이라고 적어 두면 그 날 꽃이 없을 수 있다
                      (사용자 지시 2026-09-02: "꽃 축제나 날짜가 변하는건 달로만
                      표기하고 안내문구").
                      이름으로 가른다 — 이 축제들은 이름에 꽃 이름이 그대로 들어 있어
                      따로 표시를 달 필요가 없다. */}
                  {!sure && BLOOM_RE.test(f.name) && (
                    <div className="fc-varies">🌸 {t.festivalBloomVaries}</div>
                  )}
                  {/* 🏛️ **누가 올린 날짜인지 밝힌다** (사장님 지시 2026-09-12:
                      "항상 공식 페이지 링크 주고 직접 확인 가능하게").
                      우리가 「10월 2일 – 11일」이라고 단정해 놓고 근거를 안 보여 주면,
                      우리가 틀렸을 때 손님이 확인할 길이 없다.
                      · 기관 이름(서울시청·구로구청)은 **한국어 그대로** 둔다 —
                        역 이름과 같은 이유로, 현지에서 그대로 보여 주고 물어볼 수 있어야 한다.
                      · 장소도 여기 적는다. 「노들섬」처럼 주최 측이 적은 자리다 —
                        한강 축제는 해마다 섬이 바뀌어서, 이 한 줄이 헛걸음을 막는다. */}
                  {sure && (
                    <div className="fc-sure">
                      🏛️ {t.festivalConfirmedBy(sure.org ?? sure.gu)}
                      {sure.place && <span className="fc-sure-at" lang="ko"> · 📍 {sure.place}</span>}
                      {sure.time && <span className="fc-sure-at"> · {sure.time}</span>}
                    </div>
                  )}
                  {f.note && <div className="fc-note">{translateText(f.note, language)}</div>}
                  {/* 🖼️ **사진이 없는 이유를 화면에 적는다** (사용자 지시 2026-09-04:
                      "회면에 설명을 넣어야지 이유 / 이미지가 사용권한이 없어서
                       홈페이지 링크로 연결합니다 라든가").
                      아무 말 없이 빈 카드를 두면 손님은 "앱이 부실하다"고 읽는다.
                      이유를 적으면 **남의 사진을 함부로 안 쓰는 앱**으로 읽힌다 —
                      이 앱이 지키는 선(공공누리 제1유형만 쓴다)을 그대로 말하는 것이다.
                      끝은 늘 "이름을 누르면 공식 안내로 간다"로 맺는다. 변명이 아니라
                      다음에 할 일을 알려 주는 줄이어야 한다. */}
                  {compact && <div className="fc-nophoto">ⓘ {t.festivalNoPhoto}</div>}
                  <MapDirections
                    place={
                      f.lat == null && legacy?.lat != null
                        ? { ...f, lat: legacy.lat, lng: legacy.lng }
                        : f
                    }
                  />
                </div>
              </div>
            );
  };

  return (
    <section className="panel monthly-festival-panel">
      {/* 계절 사진을 이 화면의 표지로 크게 쓴다(5안 "계절 표지"). 예전에는 96px짜리
          띠였는데, 계절이 주인공인 화면이라 제목을 얹을 만큼 키웠다. */}
      <div className="mfp-cover">
        <SeasonPhotoHero className="mfp-cover-art" season={season} seed={rotatingSeed} />
        {/* 🎨 제목을 두 줄로 나누고 계절 넷에 각각 그 계절의 색을 준다
            (사용자 지시 2026-09-01: "겨울까지 다 윗줄 / 그리고 서울 아래 /
             그리고 서울 강조 / 아니면 봄 여름 가을 겨울을 계절에 맞게").
            둘 다 한다 — 윗줄은 계절 색, 아랫줄은 크고 굵게.

            ⚠️ 기울임(이탤릭)은 쓰지 않는다. 한글 글꼴에는 진짜 이탤릭이 없어서
            브라우저가 글자를 억지로 비스듬히 눕히는데, 획이 뭉개져 오히려 싸구려로
            보인다. 대신 **크기 · 굵기 · 색**으로 강조한다.

            윗줄은 seasonNames를 그대로 쓰므로 12개 언어에서 저절로 맞는다 —
            새 문구를 언어마다 또 만들지 않아도 된다. */}
        <div className="mfp-cover-text">
          <h2>
            <span className="mfp-seasons">
              {SEASONS.map((s) => (
                <span key={s.key} className={"mfp-season mfp-" + s.key}>
                  {t.seasonNames[s.key]}
                </span>
              ))}
            </span>
            <span className="mfp-and">{withCity(t.seasonTitleAnd)}</span>
          </h2>
          <p>{t.seasonSubtitle(t.seasonNames[season], t.months[month], inMonth.length)}</p>
        </div>
      </div>

      <div className="panel-inner">
        {/* 🍁 **맨 윗칸 — 광고 자리** (사장님 지시 2026-09-14:
            "테마 페이지에는 광고처럼 맨 윗칸에 계절에 맞춰서 … 사진 걸고
             클릭하면 동네 섹션 가을단풍으로 넘어가게").

            계절 칩보다도 위다. 손님이 이 화면에서 맨 처음 보는 것이 이 칸이고,
            누르면 **길찾기가 붙은 동네 화면**으로 바로 넘어간다.
            여름·겨울에는 자료가 없어 칸이 통째로 안 그려진다. */}
        {/* 🚧 서울에서만 — 부산에는 같은 자료가 없다. 빈 칸을 보여 주는 것보다
            아예 안 그리는 쪽이 낫다(src/lib/seoulOnly.ts). */}
        {isSeoul && <SeasonThemeBanner season={season} onGo={() => onGoRoads?.()} />}

        {/* 🗓️ **오늘 · 이번 주말 · 이번 주** — 계절 칩보다 위에 둔다. 「달」을 고르기 전에
            「언제」를 묻는 손님이 더 많다(금요일 저녁 「내일 어디 가지」). 다시 누르면 풀린다. */}
        <div className="when-row" ref={whenRef}>
          {WHEN_CHIPS.map((k) => (
            <button
              key={k}
              className={"season-chip" + (when === k ? " active" : "")}
              onClick={() => setWhen(when === k ? null : k)}
            >
              {k === "today" ? t.whenToday : k === "weekend" ? t.whenWeekend : t.whenWeek}
            </button>
          ))}
        </div>

        {window_ && (
          <div className="when-result">
            <p className="when-range">
              {formatRange({ start: window_.from, end: window_.to } as Parameters<typeof formatRange>[0], language)}
            </p>
            <p className="map-disclaimer map-disclaimer--fine">{t.whenListNote(whenList.length + whenLong.length)}</p>
            {/* 📌 우리 자료에는 언제나 안내문을 단다(CLAUDE.md, 사장님 2026-09-26) — 달별 보기와 같은 줄. */}
            <p className="map-disclaimer map-disclaimer--fine">
              {t.festivalDateDisclaimer} {t.mapAppNote}
            </p>
            <div className="festival-cards">
              {whenList.length + whenLong.length === 0 && (
                <div className="empty-note">
                  <p>{t.whenEmpty}</p>
                  <button type="button" className="season-chip" onClick={() => pickMonth(nowMonth)}>
                    {t.whenSeeMonth}
                  </button>
                </div>
              )}
              {whenList.map((f) => 축제카드(f))}
            </div>
            {whenLong.length > 0 && (
              <div className="when-long">
                <h3 className="uf-title">{t.whenLongTitle(whenLong.length)}</h3>
                <p className="empty-note">{t.whenLongNote}</p>
                <div className="festival-cards">{whenLong.map((f) => 축제카드(f))}</div>
              </div>
            )}
          </div>
        )}

        <div className="season-row" hidden={Boolean(window_)}>
          {SEASONS.map((s) => (
            <button
              key={s.key}
              className={"season-chip" + (s.key === season ? " active" : "")}
              onClick={() => pickMonth(s.months[0])}
            >
              {s.icon} {t.seasonNames[s.key]}
            </button>
          ))}
        </div>

        {/* 그 계절의 석 달만 띄운다. 예전에는 12개가 한 줄로 늘어서서 가로로
            밀어야 했고, 계절 칩과 달 칩이 무슨 관계인지도 안 보였다. */}
        <div className="month-strip" hidden={Boolean(window_)}>
          {seasonMonths.map((m) => (
            <button
              key={m}
              className={"month-chip" + (m === month ? " active" : "")}
              onClick={() => pickMonth(m)}
            >
              {t.months[m]}
            </button>
          ))}
        </div>

        {/* 🗓️ 기간 보기를 고른 동안에는 달별 목록을 접는다 — 두 목록이 한 화면에 섞이면 어느 것이 「이번 주말」인지 안 보인다. */}
        <div hidden={Boolean(window_)}>
        {themesHere.length > 0 && (
          <div className="theme-row">
            <button
              className={"theme-chip" + (theme === null ? " active" : "")}
              onClick={() => setTheme(null)}
            >
              {t.themeAll}
            </button>
            {themesHere.map((k) => (
              <button
                key={k}
                className={"theme-chip" + (theme === k ? " active" : "")}
                onClick={() => setTheme(theme === k ? null : k)}
              >
                <span aria-hidden="true">{THEME_ICON[k]}</span> {t.themeLabels[k]}
              </button>
            ))}
          </div>
        )}

        {/* 🚨 정확한 날짜를 안 적는 이유를 화면에도 적는다 — 우리가 아는 것은
            '어느 철에 열리나'까지다. 다만 **작게** 적는다(사용자 지시 2026-09-02:
            "달라질수있다 작게적어") — 카드마다 「날짜 확인」 링크가 따로 붙으므로
            여기서 길게 늘어놓으면 목록만 밀려난다. */}
        <p className="map-disclaimer map-disclaimer--fine">
          {t.festivalDateDisclaimer} {t.mapAppNote}
        </p>

        <div className="festival-cards">
          {festivals.length === 0 && (
            <p className="empty-note">{t.noFestivalsMessage(month)}</p>
          )}
          {/* 🧩 **카드 한 장을 그리는 자리는 하나다.** 내 지역과 옆 지역이 같은 함수를
              쓴다 — 잣대가 둘이면 한쪽만 고쳐지고, 그 반쪽은 **화면을 열어 봐도
              티가 안 난다**(이 저장소에서 여러 번 당한 꼴이다). */}
          {festivals.map((f) => 축제카드(f))}
        </div>

        {/* 🚗 **옆 지역에서도** — 내 지역 목록 **아래에** 잇는다.
            사장님: *"합쳐 내용은 남겨야해"*. 내 지역 것을 대신하지 않는다.
            구분선을 두고, 카드마다 시·도 꼬리표를 달아 어디 것인지 분명히 한다. */}
        {nearby.length > 0 && (
          <details className="nearby-festivals" open={nearbyOpen}>
            <summary className="nf-title">{t.nearbyFestivalsTitle(nearby.length)}</summary>
            <p className="empty-note">{t.nearbyFestivalsNote}</p>
            <div className="festival-cards">
              {nearby.map((f) => 축제카드(f, cityName(CITY_BY_KEY.get(cityOf(f)), language)))}
            </div>
          </details>
        )}

        {/* 🈳 **날짜가 아직 안 적힌 축제.**
            열리는 것은 맞는데 올해 날짜를 못 확인한 곳들이다. 달이 없으면
            위 opensIn 이 걸러 내므로 **어느 달을 눌러도 안 나온다** — 예전에는
            그래서 서울 밖 도시의 이 화면이 통째로 비어 있었다(2026-10-08에 찾았다).

            🚫 **아무 달에나 끼워 넣지 않는다.** 그건 손님을 틀린 날에 보내는 짓이다.
               대신 달력 아래에 따로 모아 두고 **왜 날짜가 없는지 한 줄로 말한다.**
               이 앱은 날짜를 대신 확정해 주는 앱이 아니라 어디를 봐야 하는지
               알려 주는 앱이다(guFestival.ts 머리말과 같은 줄).

            카드를 크게 그리지 않는다 — 사진도 날짜도 없는 것을 크게 띄우면
            화면만 먹는다(2026-09-04 "카드도줄이고 공간 낭비하지마"). */}
        {undated.length > 0 && (
          <div className="undated-festivals">
            <h3 className="uf-title">{t.undatedFestivalsTitle(undated.length)}</h3>
            <p className="empty-note">{t.undatedFestivalsNote}</p>
            <ul className="uf-list">
              {undated.map((f) => {
                const nm = placeName(f.name, language);
                return (
                  <li key={f.id}>
                    <span className="uf-gu">{districtFullName(f.gu, language)}</span>
                    <span className="uf-name">{nm.main}</span>
                    {nm.sub && <span className="uf-sub">{nm.sub}</span>}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
        </div>
      </div>
    </section>
  );
}
