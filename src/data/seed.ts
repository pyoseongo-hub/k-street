// K-Street 시드 데이터
// 출처: "K-Street" 기획 문서(claude.ai 아티팩트, 2026-08-24 리서치)의 25개 구 조사 결과.
// 전부 웹 검색 요약 기반이라 등록 전 공식 페이지 재확인이 필요하다 — CLAUDE.md 정확도 원칙 참고.
// confirmed:false 항목은 이번 조사에서 이름을 못 찾은 자리표시자이며, 값이 아니라 "빈 칸"으로 취급해야 한다.
//
// 출시 범위: 서울만(사용자 결정, 2026-08-24 — "일단 서울부터 출시, 호응 좋으면 전국").
// src/config/launchScope.ts 참고. 여기 있는 곳은 전부 서울이라 지금은 필터가 아무것도
// 걸러내지 않지만, 나중에 다른 도시 데이터를 추가해도 실수로 노출되지 않게 게이트를 미리 건다.
import { isInLaunchScope } from "../config/launchScope";
import { sidoOf } from "./districts";
import { getCoords } from "../lib/coords";
import { guFestivalDate, guOfficialLink } from "../lib/guFestival";
import { TOUR_PLACES, findTourPlace, nameKey } from "./tourPlaces";
import tourOverview from "./tour-overview.json";
import hiddenPlaces from "./place-hide-list.json";
import { getManualPhoto } from "../lib/manualPhotos";
import { galleryShotsFor } from "../lib/photoGallery";
import autumnRoads from "./autumn-roads.json";
import alsoCats from "./also-categories.json";
// 🌊 부산. 지금은 launchScope 가 전부 걸러 내므로 화면에 한 곳도 안 나온다 —
//    그래도 여기서 합쳐 두는 이유는 busanPlaces.ts 머리말에 적어 뒀다.
import { BUSAN_PLACES } from "./busanPlaces";
import { CITY_PLACES_2026_10, CITY_PLACES_2026_10_05, CULTURE_FESTIVAL_PLACES } from "./cityPlaces";
// 🏙️ 분류 코드로 다시 갈라 보고 **그동안 빠져 있던 것**을 찾아낸 서울 346곳.
//    왜 tourPlaces.ts 와 따로 두는지는 그 파일 머리말에 있다.
import { SEOUL_TOUR_PLACES } from "./seoulPlaces";
import { SEOUL_STREET_PLACES } from "./seoulStreets";

// street(골목·거리)는 2026-09-01에 추가했다. 관광공사 자료에 경리단길·익선동 한옥거리·
// 종로귀금속거리처럼 구·사진·좌표가 다 붙은 골목이 40곳 있는데, 앱 이름이 K-Street인데도
// 정작 "거리" 칸이 없어서 전부 버려지고 있었다(사용자 지시).
//
// 🍁 autumn(단풍길)은 2026-09-14에 추가했다. 사장님 지시:
//    *"동네 섹션으로 구마다 맞는 자리에 넣고 지도 안내까지 해야지.
//      저렇게 텍스트로 놔두면 어떻게 찾아가."*
//
//    처음엔 계절 화면에 **글 목록**으로만 얹었다. 그게 반쪽이었다 —
//    "여기 있다"까지만 말하고 "어떻게 가나"를 안 풀어 준다. 장소 칸에 들어와야
//    구별 목록·길찾기·저장·공유가 전부 따라온다. 그래서 갈래를 하나 만들었다.
//
// 🌊🛕🌃 temple · beach · view 는 **부산을 열면서** 들어왔다 (2026-09-16).
//    관광공사 분류 코드를 세어 보고 만든 칸이지 짐작이 아니다 —
//    부산 자료에서 절 29곳 · 바다 16곳 · 전망 8곳이 실제로 걸린다.
//    · temple — 절·암자·향교 (관광공사 A02010800)
//    · beach  — 해수욕장·해안·포구·등대·유람선·서핑 (A010112xx · A02020800 …)
//    · view   — 전망대·다리·분수 (A02050600 · A02050100 · A02050300)
//    서울에도 절이 40곳쯤 있지만 **아직 안 넣는다** — 저장해 둔 서울 자료에
//    분류 코드가 없어서 다시 받아야 한다(scripts/lib/tour-categories.mjs 머리말).
export type Category =
  | "festival" | "market" | "flower" | "walk" | "hike" | "museum" | "street" | "shop" | "autumn"
  | "temple" | "beach" | "view";

export interface Place {
  id: string;
  /**
   * 어느 시·도인가 (cities.ts 의 key — "seoul" · "busan" …).
   *
   * 🚨 **비워 두면 서울로 친다.** 지금 자료가 전부 서울이라 그렇게 뒀다.
   *    부산 자료를 넣을 때는 **반드시 적어야 한다** — 「중구」는 서울에도
   *    부산에도 있어서, 안 적으면 부산 중구가 서울 화면에 섞인다.
   */
  city?: string;
  gu: string;
  dong?: string; // 법정동 (법정동 이름, 예: "강남동", "서초동")
  category: Category;
  /**
   * 🌗 **이 칸에서도 찾을 수 있다** (2026-10-07, 사장님: *"둘다 넣을순 없나 /
   * 밤 낮 둘다 틀린게 아니면"*). 한강공원은 낮엔 산책이고 밤엔 야경이다.
   *
   * 🔑 **대표 갈래(category)는 그대로 하나다.** 카드의 아이콘·색·이름표와 지도
   *    핀 색은 대표 갈래만 쓴다 — 둘을 다 그리면 카드가 어수선해지고 핀 색이
   *    둘이 될 수도 없다. 여기 적은 것은 **찾을 때만** 더해진다.
   *
   * 손으로 적는 자리는 src/data/also-categories.json 이다(이유도 거기 적혀 있다).
   */
  alsoCategories?: Category[];
  name: string;
  note?: string;
  /** 지번/도로명 주소. 관광공사에서 받은 곳만 값이 있다. */
  addr?: string;
  /** 관광공사 사진(공공누리 1유형). 없는 곳은 화면에서 작은 카드로 나온다. */
  image?: string;
  thumb?: string;
  /**
   * 어디서 온 자료인가. 값이 없으면 사람이 직접 조사해 seed.ts에 적은 것이다.
   *   · `"tour"`         — 한국관광공사 (공공누리 제1유형)
   *   · `"seoul-street"` — 서울시 「관광거리」 OA-12929 (공공누리 제1유형, 2015년)
   */
  source?: "tour" | "seoul-street";
  /**
   * 📝 **이름과 자리밖에 없는 곳** (사장님 지시 2026-10-03:
   * *"자료없는거 이름 만 넣고 안내문구 넣어"*).
   *
   * 사진도 소개 글도 영업시간도 없다. 지어내지 않고 **빈 칸으로 둔다** —
   * 다만 카드에 한 줄 안내(`nameOnlyNote`)를 띄운다. 아무 말 없이 이름만 두면
   * 손님은 "앱이 부실하다"고 읽고, 이유를 적으면 "지어내지 않는 앱"으로 읽는다.
   * 축제 카드의 `festivalNoPhoto` 와 같은 결이다.
   *
   * 🚨 이 칸은 **사진 게이트도 면제한다**(showsWithoutPhoto). 면제하지 않으면
   *    128곳이 한 곳도 화면에 안 나온다 — 단풍길 107곳이 그랬던 것과 같다.
   *    사진이 붙으면 이 칸을 지운다.
   */
  nameOnly?: boolean;
  /**
   * 📍 원본 좌표를 **여러 곳이 나눠 쓰고 있어서 비웠다**는 표시.
   * 왜 비웠는지 자료에 남겨 둔다 — 다음 사람이 "좌표가 없네" 하고 2015년 값을
   * 다시 넣지 않게. 자세한 셈은 seoulStreets.ts 주석에 있다.
   */
  coordShared?: boolean;
  /**
   * 관광공사 콘텐츠 번호. **사진 여러 장을 찾는 열쇠**다(tour-gallery.json).
   *
   * id가 아니라 따로 두는 이유 — 사람이 적은 곳과 합쳐지면 id는 `ks_…` 쪽이
   * 남는다. 그때 contentId를 안 들고 오면 합쳐진 곳만 사진을 못 찾는다.
   */
  tourContentId?: string;
  /** 사진 출처 표기. 구청 등에서 받은 사진은 공공누리상 출처를 반드시 띄워야 한다. */
  photoCredit?: string;
  /**
   * 그 곳의 **공식 안내 주소**. 이름을 눌렀을 때 여기로 간다.
   *
   * 없으면 네이버 검색으로 간다(mapLinks.ts). 검색은 대개 잘 맞지만, 이름이
   * 비슷한 다른 행사가 있으면 그쪽이 먼저 뜬다 — 「서울숲 JAZZ페스티벌」을
   * 검색하면 올림픽공원에서 하는 「서울재즈페스티벌」 자료가 섞여 나온다.
   * 그런 곳만 여기에 공식 주소를 적어 둔다.
   *
   * 🚨 **공식 창구만 적는다** — 그 축제·기관이 직접 운영하는 곳(공식 홈페이지,
   *    구청·재단 안내 페이지)만. 블로그·예매 사이트·소개 글은 적지 않는다.
   *    날짜가 해마다 바뀌므로 손님이 **가장 최신을 볼 수 있는 자리**여야 한다.
   */
  officialUrl?: string;
  /** 축제 전용: 시작/종료 월(1-12). 여러 달에 걸치면 startMonth < endMonth */
  startMonth?: number;
  endMonth?: number;
  dateLabel?: string;
  /**
   * 축제 전용: 그 달의 초·중·하순.
   *
   * 🚨 **정확한 날짜(10.17–19)는 일부러 안 적는다.** 관광공사에서 받은 날짜는
   * 지난 회차(2025년) 것이다 — 축제는 해마다 같은 시기에 열리므로 "10월 중순"까지는
   * 맞지만 날짜와 요일은 해마다 옮겨 간다. 지난해 날짜를 올해 것처럼 적으면
   * 손님이 그 날 헛걸음한다(CLAUDE.md: 해마다 바뀌는 값은 적지 않고 공식 창구로
   * 안내한다). 정확한 날짜는 이름을 눌러 구청 안내에서 보게 한다.
   */
  period?: "early" | "mid" | "late";
  /**
   * 축제 전용: **열리는 달이 해마다 옮겨 다니는가.**
   *
   * startMonth~endMonth가 두 달에 걸칠 때 뜻이 두 가지다 —
   *   ① 한 해에 두 달을 **걸쳐서** 열린다 (강남페스티벌: 9월 25일~10월 3일)
   *   ② 그 해에 한 달만, 다만 **어느 달인지가 해마다 다르다**
   *      (서울숲 JAZZ페스티벌: 2024년 10월, 2025년 9월)
   *
   * 둘 다 9월·10월 목록에 뜨게 해야 손님이 찾을 수 있다. 하지만 ②는 그대로 두면
   * **9월에 온 손님이 그해 10월 축제를 보러 헛걸음한다.** 그래서 ②에만 이 표시를
   * 달고 카드에 안내를 띄운다(사용자 지시 2026-09-02: "9 10 다 뜨게 하고 안내문구").
   */
  monthVaries?: boolean;
  /**
   * 🔒 **이 축제의 달을 어디서 확인했나.** 없으면 계절·월 화면에 **안 나온다.**
   *
   * 사용자 지시(2026-09-02): "부정확한건 가리고 서치가 맞을때 개시".
   *
   * 왜 이 칸을 만들었나 — 같은 날 축제 두 곳의 달이 틀린 걸 찾았다.
   * 한성백제문화제는 10월로 적혀 있었지만 두 해 다 9월이었고, 허준축제는
   * 9월로 적혀 있었지만 그건 사전행사였고 본행사는 10월이었다. **둘 다 근거 없이
   * 적힌 값**이었고, 아무 장치도 그걸 막지 못했다.
   *
   * 그래서 근거를 적은 것만 내보낸다. 빈 칸이 틀린 달보다 낫다 — 틀린 달은
   * 손님을 그 달에 헛걸음시키지만, 없는 것은 그냥 안 보일 뿐이다.
   *
   * 적는 법 — **어디서 봤는지와 그 해 날짜**를 함께. 예:
   *   "서울문화포털 (2025 9.26–28, 2024 9.27–29)"
   *   "음력 1월 15일 기준 — 해마다 2월 또는 3월"
   * 관광공사 축제 창구에 있는 곳은 이 칸이 없어도 통과한다(거기서 대조된다).
   */
  monthSource?: string;
  /**
   * 🙈 **화면에 안 내보내는 이유.** 값이 있으면 어느 화면에도 안 나온다.
   *
   * 사용자 지시(2026-09-02, 4·19혁명 국민문화제에 대해):
   * "4.19는 빼 축제의 개념은 아니야" → "안보이게 하고 이유를 달아".
   *
   * **지우지 않고 가리는 이유가 둘이다.**
   * ① id가 밀린다 — id는 파일 순서로 매겨져서, 항목 하나를 지우면 그 뒤 좌표·사진이
   *    전부 남의 것이 된다(오늘 좌표 7곳·사진 11곳이 그래서 어긋나 있었다).
   * ② **왜 뺐는지가 사라진다** — 지워 버리면 다음 사람이 "빠졌네" 하고 다시 넣는다.
   *    이유를 여기 남기면 같은 논의를 두 번 하지 않는다.
   *
   * confirmed:false와 뜻이 다르다 — 그쪽은 "아직 확인 못 한 빈 칸"이고,
   * 이쪽은 "확인은 됐지만 이 앱에 넣지 않기로 정한 것"이다.
   */
  hidden?: string;
  /** 좌표: TourAPI 또는 공식 위치정보 기반 */
  lat?: number;
  lng?: number;
  /**
   * 🌧️ **비를 안 맞고 둘러볼 수 있나** (2026-09-12).
   *
   * 값이 없으면 `isIndoor()`(src/lib/indoor.ts)가 **갈래로** 판단한다 —
   * 박물관·미술관은 정의상 실내다. 여기 적는 것은 **그 판단을 뒤집을 때**뿐이다:
   *   · `false` — 갈래는 박물관인데 실제로는 야외다(국립중앙박물관 전통염료식물원)
   *   · `true`  — 갈래는 시장·거리·꽃길인데 **지붕이 있다**
   *               (아케이드 시장 · 지하상가 · **서울식물원의 온실**)
   *
   * 🚨 **「식물원」이라는 말로 판단하지 말 것.** 위 두 줄에 식물원이 양쪽에 다 있다:
   *    전통염료식물원은 **통째로 야외**고, 서울식물원은 **온실이 건물**이다.
   *    이름이 아니라 **그 곳을 보고** 정한다.
   *
   * 🚨 **확인한 것만 적는다.** 「시장이니까 아케이드겠지」는 추측이다.
   *    비어 있으면 그 곳은 「비 오는 날」 테마에 **안 나온다.**
   *    빠지는 것이 틀리게 나오는 것보다 낫다 — 틀리면 손님이 젖는다.
   */
  indoor?: boolean;
  confirmed: boolean;
}

let seq = 0;
const id = () => `ks_${(++seq).toString(36)}`;

// ── 01. 축제 (25/25 확인) ─────────────────────────────────────────
export const FESTIVALS: Place[] = [
  // 강남구 공식 안내(visitgangnam.net)로 곧장 간다 — 사용자가 준 주소(2026-09-02).
  // 2025년은 9월 25일~10월 3일로 **한 해에 두 달을 걸쳐** 열렸다. 서울숲 재즈처럼
  // 달이 옮겨 다니는 것이 아니라 원래 걸치는 축제라, monthVaries는 붙이지 않는다.
  // 🎪 **해마다 옮겨 다닌다.** 2025년은 9.25~10.3(9월에 걸쳤다), 2026년은 **10.3~10.5**
  //    (10월 안에 다 들어간다). 그래서 달 범위는 9~10 그대로 두고 monthVaries 를 붙인다 —
  //    올해 날짜를 박아 두면 내년에 그대로 틀린 값이 된다(불꽃축제에서 같은 판단을 했다).
  //    2026년 주 무대는 **도산대로**다: 청담사거리~도산공원사거리 약 2km 그랜드 퍼레이드.
  { id: id(), gu: "강남구", category: "festival", name: "강남페스티벌", startMonth: 9, endMonth: 10, monthVaries: true, dateLabel: "9월 말~10월 초", addr: "도산대로 일대", note: "도산대로가 무대 — 퍼레이드·K-POP·패션·미식", officialUrl: "https://www.visitgangnam.net/festival#stages", monthSource: "강남구 보도자료 (2026 10.3–5, 제15회 「HEY GANGNAM」). 2025년은 9.25–10.3", confirmed: true },
  { id: id(), gu: "강동구", category: "festival", name: "강동선사문화축제", startMonth: 10, endMonth: 10, dateLabel: "10월", note: "서울 암사동 유적, 무료. 1996년 시작, 서울 유일 선사시대 테마 축제", officialUrl: "https://m.gdsunsa.com/", monthSource: "네이버 축제정보 (2026 10.16–18, 제30회). 사용자가 화면으로 확인해 줌", confirmed: true },
  // 🙈 화면에서 뺐다 (사용자 지시 2026-09-02: "4.19는 빼 축제의 개념은 아니야").
  //    4·19민주묘지에서 열리는 **추모·기념 행사**라, 놀러 갈 곳을 찾는 손님에게
  //    "축제"로 내미는 것이 맞지 않는다. 자료는 지우지 않고 남겨 둔다 —
  //    지우면 id가 밀려 좌표·사진이 어긋나고, 왜 뺐는지도 사라진다.
  { id: id(), gu: "강북구", category: "festival", name: "4·19혁명 국민문화제", startMonth: 4, endMonth: 4, dateLabel: "4월", hidden: "축제가 아니라 추모·기념 행사다 (사용자 판단 2026-09-02)", confirmed: true },
  // 🚨 9월로 적어 뒀는데 **본행사는 10월**이다(2025년 10월 18~19일 — 서울문화포털·
  //    관광공사 축제 창구 일치). 9월인 것은 사전행사「허준 인트로 축제」(9월 20일,
  //    허준근린공원)라, 그걸 본행사로 착각해 적은 것으로 보인다.
  //    ⚠️ 2025년 본행사 장소는 서울식물원·마곡광장 쪽이었다. 장소표는 허준박물관에
  //       그대로 둔다 — 한 해 자료만으로 옮기지 않는다(CLAUDE.md: 여러 해 같은 곳에서
  //       열린 것만 넣는다). 다음 회차에서 또 마곡이면 그때 옮긴다.
  { id: id(), gu: "강서구", category: "festival", name: "허준축제", startMonth: 10, endMonth: 10, dateLabel: "10월", note: "사전행사 「허준 인트로 축제」는 9월", monthSource: "서울문화포털·관광공사 (2025 10.18–19). 9월은 사전행사", confirmed: true },
  { id: id(), gu: "관악구", category: "festival", name: "관악강감찬축제", startMonth: 10, endMonth: 10, officialUrl: "https://www.ggcfest.com/", note: "낙성대공원, 무료. 귀주대첩의 강감찬 장군을 기리는 역사문화 축제", monthSource: "네이버 축제정보 (2026 10.16–18). 사용자가 화면으로 확인해 줌", confirmed: true },
  // 8월 확인(2026-09-01): "한여름 밤의 음악축제"로 헤럴드경제·시정일보·청년개발자신문이
  // 모두 8월 29일 개최를 보도했고, 광진구청 포털 축제/행사 안내에도 같은 날짜가 있다.
  // 자양역 2·3번 출구 일대(뚝섬한강공원).
  { id: id(), gu: "광진구", category: "festival", name: "광진뮤직페스타", startMonth: 8, endMonth: 8, monthSource: "헤럴드경제·시정일보·광진구청 포털 (2025 8.29)", confirmed: true },
  // 🗓️ "9월 말"이라고 적어 뒀는데 9월 안에서도 옮겨 다닌다 — 2025년 9월 26~28일,
  //    2026년 9월 19~20일. 달은 9월로 굳어 있으니 **달까지만** 적고 초·중·말은
  //    비운다(period 주석: 해마다 바뀌는 값은 적지 않는다).
  //    장소는 안양천 구일역 쪽 — festival-venues.json에 적어 좌표를 찾게 한다.
  { id: id(), gu: "구로구", category: "festival", name: "구로G페스티벌", startMonth: 9, endMonth: 9, dateLabel: "9월", note: "안양천(구일역) 일대, 점프!구로 + 아시아문화축제 통합", officialUrl: "https://www.guro.go.kr/www/contents.do?key=2976", monthSource: "구로구 안내 (2026 9.19–20, 2025 9.26–28)", confirmed: true },
  // ⚠️ 달을 **비워 둔다**(2026-09-01). 회차마다 달라서다 —
  // 2023년 5월 13~14일 · 2024년 5월 · **2025년 10월 18~19일**.
  // 시기를 옮긴 것으로 보이지만 한 번뿐이라 "매년 10월"이라고 단정할 수 없다.
  // CLAUDE.md: 숫자가 엇갈리면 숫자를 적지 않는다. 2026년 회차가 공고되면 그때 넣는다.
  // (지금은 계절 화면에 안 나온다 — 그게 틀린 달로 나오는 것보다 낫다.)
  { id: id(), gu: "금천구", category: "festival", name: "금천하모니축제", confirmed: true },
  // "탈축제 · 댄싱노원 거리페스티벌"은 원래 서로 다른 두 축제인 줄 알고 나눴었는데
  // (2026-08-29), 다시 찾아보니 "탈축제"는 옛 이름이고 2023년 새이름 공모로
  // "댄싱노원 거리페스티벌"로 개명한 같은 행사였다(서울문화포털 등 확인, 2026-08-30) —
  // 지금 열리는 건 하나뿐이라 옛 이름은 빼고 지금 이름만 남긴다.
  // 🙈 화면에서 뺐다 (사용자 지시 2026-09-02: "노원도 구청 그때그때 서치 해야해
  //    일단 가려").
  //    **고정된 공식 안내가 없다** — 회차마다 구청이 공고를 따로 내서 그때그때
  //    찾아야 한다. 그러면 우리가 적어 둔 달·장소가 언제 낡았는지 알 수가 없다.
  //    dancingnowon.isweb.co.kr은 그 해 행사용으로 열리는 자리라 다음 회차에는
  //    다른 주소일 수 있다.
  //    안정된 안내가 생기면 hidden을 지우고 근거를 적는다.
  { id: id(), gu: "노원구", category: "festival", name: "댄싱노원 거리페스티벌", startMonth: 9, endMonth: 9, note: "옛 이름 '노원탈축제', 2023년 개명. 9월 이틀간", officialUrl: "https://dancingnowon.isweb.co.kr/", hidden: "회차마다 구청 공고를 새로 찾아야 해 고정된 안내가 없다 (사용자 판단 2026-09-02)", confirmed: true },
  // 🙈 화면에서 뺐다 (사용자 지시 2026-09-02: "도봉 가림").
  //    이유는 댄싱노원과 같다(사용자 확인 2026-09-02: "노원과 같은 이유로 적어") —
  //    회차마다 구청이 공고를 새로 내서 그때그때 찾아야 하므로, 우리가 고정 값으로
  //    들고 있으면 언제 낡았는지 알 수가 없다.
  //    확인된 것: 2025년 6월 13~17일 중랑천(도봉구청~세월교 540m)에서 열렸다
  //    (아시아경제·다음뉴스·도봉구 문화관광 일치). 달 자체가 틀린 것은 아니다.
  { id: id(), gu: "도봉구", category: "festival", name: "도봉별빛축제", startMonth: 6, endMonth: 6, dateLabel: "6월", note: "중랑천(도봉구청~세월교 540m)", officialUrl: "https://tour.dobong.go.kr/Contents.asp?code=10003458", monthSource: "아시아경제·도봉구 (2025 6.13–17)", hidden: "회차마다 구청 공고를 새로 찾아야 해 고정된 안내가 없다 (사용자 판단 2026-09-02, 댄싱노원과 같은 이유)", confirmed: true },
  { id: id(), gu: "동대문구", category: "festival", name: "동대문페스티벌", startMonth: 10, endMonth: 10, note: "공연예술축제 — 거리예술·음악공연", officialUrl: "https://ddmf.co.kr/", monthSource: "문화일보·펀서울·메가경제 (2026 10.3, 장한로 일대). 2025 회차는 10.18", confirmed: true },
  // 10월 확인(2026-09-01): 제8회가 10월 25~26일 노량진수산시장 일대에서 열렸다.
  // 문화일보·헤럴드경제·시정일보와 서울문화포털 자치구브랜드축제 안내가 일치한다.
  { id: id(), gu: "동작구", category: "festival", name: "도심 속 바다축제", startMonth: 10, endMonth: 10, note: "노량진수산시장 일대", monthSource: "펀서울 festacode=670 (2026 제9회 10.24–25, 노량진 수산시장·축구장 일대). 2025 제8회는 10.25–26 — 두 해가 섞여 돌아다녀 한동안 엇갈렸다", confirmed: true },
  { id: id(), gu: "마포구", category: "festival", name: "서울와우북페스티벌", startMonth: 10, endMonth: 10, dateLabel: "10월", note: "책문화예술축제, 구의 유일한 축제는 아닐 수 있음", monthSource: "펀서울 festacode=847 (2026 제22회 10.16–18, 홍대 레드로드 R1·R2). 검색으로는 제22회가 2025인지 2026인지 엇갈렸는데 서울시 쪽이 2026으로 못 박았다", confirmed: true },
  // 🙈 화면에서 뺐다 (사용자 지시 2026-09-02: "불확실 가려").
  //    **지금도 열리는지가 불확실하다.** 우리 자료는 "7월, 연세로"인데 마지막으로
  //    그랬던 것이 2019년(7.6–7)이다:
  //      2020~2021 코로나로 취소 · 2022 개최 · 2023 **8월, 마포 문화비축기지**
  //      2024 **취소** · 2025~2026 개최 확인 안 됨
  //    달도 장소도 옮겨 다니다 멈춘 상태라, 7월 연세로로 안내하면 손님이 아무것도
  //    없는 곳에 간다. 다시 열리는 것이 확인되면 이 줄을 지우고 근거를 적는다.
  //    손으로 박아 둔 좌표(37.5526, 126.9342)도 함께 뺐다 — 근거가 없었다.
  { id: id(), gu: "서대문구", dong: "창천동", category: "festival", name: "신촌물총축제", startMonth: 7, endMonth: 7, dateLabel: "7월 이틀간", note: "2016년 서울시 브랜드축제 선정, 연세로", hidden: "2024년 취소, 이후 개최 확인 안 됨 (2026-09-02)", confirmed: true },
  { id: id(), gu: "서초구", category: "festival", name: "서초뮤직앤아트페스티벌", startMonth: 8, endMonth: 8, dateLabel: "8월", note: "서울고속버스터미널 광장, 무료", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=677", monthSource: "펀서울 festacode=677 (2026 8.29–30). 2025는 6.14–15였다 — 6월에서 8월로 옮겼다", confirmed: true },
  // 🎷 달이 해마다 옮겨 다닌다 — 서울시 문화포털(공식)에서 확인: 2025년 9월 19~21일,
  //    2024년 10월 12~13일. 전에 "9월 말"이라고 적어 뒀는데 두 해 다 아니었고,
  //    9월만 걸어 두는 바람에 10월에 열리는 해에는 10월 목록에서 사라졌다.
  //    period(초·중순·말)는 **비워 둔다** — 해마다 달라서 어느 쪽도 사실이 아니다.
  //    ⚠️ 「서울재즈페스티벌」(올림픽공원, 송파구, 민간 주최)과 다른 축제다. 이름이
  //       비슷해 자료가 자주 섞인다 — 이쪽은 성동문화재단이 서울숲에서 여는 것이다.
  { id: id(), gu: "성동구", dong: "성수동1가", category: "festival", name: "서울숲 JAZZ페스티벌", startMonth: 9, endMonth: 10, monthVaries: true, note: "서울숲 가족마당, 성동문화재단", officialUrl: "https://www.seoulforestjazz.com/", monthSource: "서울시 문화포털 (2025 9.19–21, 2024 10.12–13)", confirmed: true },
  { id: id(), gu: "성동구", category: "festival", name: "세계민속춤축제", startMonth: 9, endMonth: 9, dateLabel: "9월", note: "왕십리광장, 성동구 주최. 2015년 시작, 10~15개국 민속 무용단", monthSource: "성동구 문화관광 — 일시 「매년 9월」(9월 말). 사용자가 화면으로 확인해 줌", confirmed: true },
  // WebSearch로 확인(2026-08-29): 누리마실(성북동, 6월경, 세계 음식·문화)과
  // 다다페스타(석관동, 9월, 성북거리문화축제)는 서로 다른 장소·시기의 별개 행사다
  // — 하나로 합쳐 두면 지도 검색이 안 될뿐더러 시기 정보도 틀리게 섞여 있었다.
  { id: id(), gu: "성북구", dong: "성북동", category: "festival", name: "성북 세계음식축제 누리마실", startMonth: 5, endMonth: 6, monthVaries: true, note: "연도마다 5월 또는 6월(17회 2025.5.18, 18회 2026.6.7 예정)", monthSource: "17회 2025.5.18, 18회 2026.6.7 예정", confirmed: true },
  // 🙈 화면에서 뺐다 (사용자 지시 2026-09-02: "다다도 가려").
  //    노원·도봉과 같은 줄에서 나온 판단이라 이유도 같게 적는다 — 회차마다
  //    구청이 공고를 새로 내서 그때그때 찾아야 하는 축제다. 다른 이유였다면
  //    아래 hidden 문구만 고치면 된다.
  { id: id(), gu: "성북구", dong: "석관동", category: "festival", name: "성북거리문화축제 다다페스타", startMonth: 10, endMonth: 10, note: "이주민·다문화가정·청년이 함께하는 거리문화축제", hidden: "회차마다 구청 공고를 새로 찾아야 해 고정된 안내가 없다 (사용자 판단 2026-09-02, 댄싱노원·도봉별빛과 같은 이유)", confirmed: true },
  { id: id(), gu: "송파구", category: "festival", name: "한성백제문화제", startMonth: 9, endMonth: 10, monthVaries: true, note: "올림픽공원", officialUrl: "https://www.songpa.go.kr/hanseong/", monthSource: "펀서울 festacode=581 (2026 제26회 10.23–25, 올림픽공원 88잔디마당). 2025는 9.26–28, 2024는 9.27–29 — 해마다 9월·10월을 옮겨 다닌다", confirmed: true },
  { id: id(), gu: "양천구", dong: "신정동", category: "festival", name: "양천가족거리축제", startMonth: 10, endMonth: 10, note: "신정네거리역 일대(약 900m 구간), 무료. 별도로 '우리동네축제'(14개 동 개별 개최)도 운영", monthSource: "양천구청·서울신문·신아일보 (2026 10.25, 제3회 · 10:30~21:00). 2025 회차는 10.26", confirmed: true },
  { id: id(), gu: "영등포구", dong: "여의도동", category: "festival", name: "여의도 봄꽃축제", startMonth: 4, endMonth: 4, dateLabel: "4월", note: "여의서로 윤중로 벚꽃길, 무료", monthSource: "네이버 축제정보 (2026 4.3–4.7). 2005년부터 매년 4월 — 사용자가 화면으로 확인해 줌", confirmed: true },
  // 🎆 "9.5"라고 **올해 날짜가 박혀 있었다.** 해마다 옮겨 다니는 축제라 내년에는
  //    그대로 틀린 값이 된다 — 2026년은 9월 5일인데 2025년은 9월 말이었다
  //    (한화 발표: "지난해보다 3주 앞당겨"). 달까지만 적고 날짜는 공식 안내로 보낸다.
  { id: id(), gu: "영등포구", dong: "여의도동", category: "festival", name: "서울세계불꽃축제", startMonth: 9, endMonth: 9, dateLabel: "9월", note: "여의도 한강공원 일대, 무료", officialUrl: "https://hanwhafireworks.com/", monthSource: "한화 공식 발표 (2026 9.5). 2025년은 9월 말", confirmed: true },
  { id: id(), gu: "용산구", category: "festival", name: "이태원 지구촌축제", startMonth: 10, endMonth: 10, note: "매년 10월경, 연도별 정확한 날짜는 미확정", monthSource: "위키백과·서울문화포털 — 매년 10월. 2025년 회차 날짜는 확인 못 함", confirmed: true },
  { id: id(), gu: "은평구", category: "festival", name: "은평누리축제", startMonth: 10, endMonth: 10, dateLabel: "10월", note: "불광천변 일대", monthSource: "서울문화포털·은평문화재단 (2025 10.24–25)", confirmed: true },
  // 🙈 화면에서 뺐다 (사용자 지시 2026-09-02: "연등회도 가리자 종교행사이고
  //    특정 자리가 없는 절 전체").
  //    ① 불교 **종교 행사**다 — 놀러 갈 곳을 찾는 손님에게 축제로 내밀 것이 아니다.
  //    ② 갈 자리가 하나로 안 정해진다 — 조계사·봉은사와 종로 일대 행렬이라
  //       "여기로 가세요"라고 찍을 점이 없다. 손으로 박아 둔 좌표가 있었지만
  //       어디서 온 값인지 근거가 없었다.
  { id: id(), gu: "종로구", dong: "종로1가동", category: "festival", name: "연등회", startMonth: 4, endMonth: 5, monthVaries: true, note: "유네스코 인류무형문화유산, 조계사~종로 일대, 무료", officialUrl: "http://www.llf.or.kr/", monthSource: "음력 4월 8일 기준 — 해마다 4월 또는 5월 (2026 연등회 5.16–17)", hidden: "종교 행사이고 갈 자리가 한 점으로 안 정해진다 (사용자 판단 2026-09-02)", confirmed: true },
  { id: id(), gu: "중구", category: "festival", name: "정동야행", startMonth: 5, endMonth: 10, monthVaries: true, note: "덕수궁 돌담길~정동 일대, 2025년 이틀간 13.3만 명", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=601", monthSource: "펀서울 festacode=601 (2026 10.30–31, 정동 일대). 2025는 5.23–24였다 — 봄에서 가을로 옮겼다. 5월로만 적어 두면 10월 묶음에 아예 안 나온다", confirmed: true },
  { id: id(), gu: "중랑구", category: "festival", name: "중랑 서울장미축제", startMonth: 5, endMonth: 5, dateLabel: "5월", note: "장미터널 5.45km, 국내 최대", officialUrl: "https://www.jnfac.or.kr/rose/index", monthSource: "중랑문화재단 공식 (2026 5.15–23)", confirmed: true },
  { id: id(), gu: "송파구", category: "festival", name: "석촌호수 호수벚꽃축제", startMonth: 4, endMonth: 4, dateLabel: "4월", note: "석촌호수 일대, 무료. 왕벚나무 1,000여 그루", monthSource: "네이버 축제정보 (2026 4.3–4.11). 매년 봄 — 사용자가 화면으로 확인해 줌", confirmed: true },
  // 아래 4개는 2026-08-28 사용자 지시("3월까지 빈것도 서치해서 채우기")로 추가 —
  // 1~3월 축제가 비어 있던 이유를 서치해 보니 실제로 이 시기 서울 자치구 축제는
  // 대부분 '정월대보름'(음력 1월 15일) 무렵에 몰려 있었다. 음력 기준이라 그레고리력
  // 날짜가 해마다 바뀐다(성북구 세계음식축제 항목과 같은 방식으로 표기) — 그래서
  // startMonth~endMonth를 2~3월 범위로 두고, 검증 시점 기준(2026년) 실제 날짜는
  // dateLabel에 참고로만 적는다. 뉴스 매체 다수(6곳 이상)가 겹치는 날짜만 채택했다.
  { id: id(), gu: "노원구", category: "festival", name: "정월대보름 한마당", startMonth: 2, endMonth: 3, monthVaries: true, note: "당현천 하류 일대, 낙화놀이·달집태우기 — 음력 기준이라 해마다 날짜가 바뀜", monthSource: "음력 1월 15일 기준 — 해마다 2월 또는 3월", confirmed: true },
  { id: id(), gu: "송파구", category: "festival", name: "정월대보름 행사(송파다리밟기 · 달집태우기)", startMonth: 2, endMonth: 3, monthVaries: true, note: "석촌호수·서울놀이마당, 서울시 무형문화재 — 음력 기준이라 해마다 날짜가 바뀜", monthSource: "음력 1월 15일 기준 — 해마다 2월 또는 3월", confirmed: true },
  { id: id(), gu: "양천구", category: "festival", name: "정월대보름 민속축제", startMonth: 2, endMonth: 3, monthVaries: true, note: "안양천 둔치 야구장(신정교 아래), 달집태우기 — 음력 기준이라 해마다 날짜가 바뀜", monthSource: "음력 1월 15일 기준 — 해마다 2월 또는 3월", confirmed: true },
  { id: id(), gu: "종로구", dong: "운니동", category: "festival", name: "운현궁 설맞이", startMonth: 1, endMonth: 2, monthVaries: true, note: "운현궁 앞마당, 서울시 주관 — 음력설 기준이라 해마다 날짜가 바뀜", monthSource: "음력설 기준 — 양력 1월 21일~2월 20일 사이 (2025 설 1.29, 2026 설 2.17)", confirmed: true },
];

// ── 02. 전통시장 (25/25 확인, 대표 1곳씩) ─────────────────────────
export const MARKETS: Place[] = [
  { id: id(), gu: "강남구", category: "market", name: "영동전통시장", note: "구내 5곳 중 대표", confirmed: true },
  { id: id(), gu: "강동구", category: "market", name: "암사종합시장", note: "8호선 암사역 1·2번 출구 도보 5분", confirmed: true },
  { id: id(), gu: "강북구", category: "market", name: "수유전통시장", confirmed: true },
  { id: id(), gu: "강서구", category: "market", name: "화곡본동시장", note: "1969년 개설, 약 55개 점포", confirmed: true },
  { id: id(), gu: "관악구", category: "market", name: "신원시장", note: "신림동, 약 120개 점포", confirmed: true },
  { id: id(), gu: "광진구", category: "market", name: "중곡제일시장", confirmed: true },
  { id: id(), gu: "구로구", category: "market", name: "구로시장", note: "1962년, 한복 거리로 유명", confirmed: true },
  { id: id(), gu: "금천구", category: "market", name: "비단길현대시장", note: "약 270개 점포, 금천구 최대", confirmed: true },
  { id: id(), gu: "노원구", category: "market", name: "공릉동도깨비시장", note: "일평균 4천명, 7호선 공릉역", confirmed: true },
  { id: id(), gu: "도봉구", category: "market", name: "방학동 도깨비시장", note: "서울 우수재래시장 8곳 선정", confirmed: true },
  { id: id(), gu: "동대문구", category: "market", name: "경동시장", confirmed: true },
  { id: id(), gu: "동작구", category: "market", name: "노량진수산시장", confirmed: true },
  { id: id(), gu: "마포구", category: "market", name: "망원시장", confirmed: true },
  { id: id(), gu: "서대문구", category: "market", name: "인왕시장", note: "홍제동, 1972년 개설", confirmed: true },
  { id: id(), gu: "서초구", category: "market", name: "양재종합시장", note: "1978년 개설, 양재역 5번 출구", confirmed: true },
  { id: id(), gu: "성동구", category: "market", name: "마장축산물시장", note: "서울 육류유통 60% 이상 담당", confirmed: true },
  { id: id(), gu: "성북구", category: "market", name: "정릉시장", confirmed: true },
  { id: id(), gu: "송파구", category: "market", name: "가락시장", note: "1985년, 서울 최대 농수산물도매시장", confirmed: true },
  { id: id(), gu: "양천구", category: "market", name: "오목교중앙시장", note: "신정동", confirmed: true },
  { id: id(), gu: "영등포구", category: "market", name: "영등포시장", note: "1956년, 서남권 최대", confirmed: true },
  { id: id(), gu: "용산구", category: "market", name: "용문전통시장", note: "1948년 개장", confirmed: true },
  { id: id(), gu: "은평구", category: "market", name: "대조시장", note: "약 172개 점포", confirmed: true },
  { id: id(), gu: "종로구", category: "market", name: "광장시장", note: "100년 상설시장", confirmed: true },
  { id: id(), gu: "종로구", category: "market", name: "통인시장", confirmed: true },
  { id: id(), gu: "중구", category: "market", name: "남대문시장", confirmed: true },
  { id: id(), gu: "중랑구", category: "market", name: "우림시장", note: "구내 12곳 중 대표", confirmed: true },
];

// ── 03. 꽃길 (24/25 확인, 동작구는 확인 못함) ─────────────────────
export const FLOWERS: Place[] = [
  { id: id(), gu: "강남구", category: "flower", name: "양재천 벚꽃길(강남 구간)", confirmed: true },
  { id: id(), gu: "강동구", category: "flower", name: "명일동 삼익그린2차 벚꽃길", confirmed: true },
  { id: id(), gu: "강북구", category: "flower", name: "오동공원", note: "봄꽃길 175선 공식 예시", confirmed: true },
  // 🌧️ **온실이 있어서 비 오는 날에도 볼 것이 있다** (2026-09-12).
  //    사장님이 네이버 장소 화면을 보내 주셨다. 거기 적힌 사실:
  //      주소 강서구 마곡동로 161 · 9호선 양천향교역 8번 출구 917m(걸어서)
  //      09:30 문 엶 · 17:00 입장 마감 · **매주 월요일 휴관**(공휴일 제외)
  //      온실(주제원) 어른 5,000원 · 만 65세 이상·만 5세 이하 무료
  //      공식 https://botanicpark.seoul.go.kr/
  //    🚨 **값과 시간은 화면에 안 적는다** — 바뀌는 값이라 확인한 날짜 없이
  //       적으면 틀린 정보가 된다. 여기 주석으로만 남긴다(다음 사람이 다시 안 찾게).
  //    🚨 **「식물원이니까 야외」가 아니다.** 열린숲·호수원은 야외지만
  //       온실은 건물이다. 그래서 `note` 에 **「온실만 실내」**를 같이 적는다 —
  //       이 말이 빠지면 손님이 비 맞으며 공원을 걷는다.
  { id: id(), gu: "강서구", category: "flower", name: "서울식물원", note: "봄꽃길 175선 공식 예시 · 온실만 실내", indoor: true, confirmed: true },
  { id: id(), gu: "관악구", category: "flower", name: "도림천 벚꽃길", note: "신림동·봉천동 구간", confirmed: true },
  { id: id(), gu: "광진구", category: "flower", name: "서울어린이대공원 벚꽃길", confirmed: true },
  { id: id(), gu: "구로구", category: "flower", name: "안양천 벚꽃길(구로 구간)", confirmed: true },
  { id: id(), gu: "금천구", category: "flower", name: "안양천 벚꽃 뚝방길", note: "휠체어 접근 가능", confirmed: true },
  { id: id(), gu: "노원구", category: "flower", name: "중랑천 송정·응봉지구", confirmed: true },
  { id: id(), gu: "노원구", category: "flower", name: "광진장미정원", confirmed: true },
  { id: id(), gu: "도봉구", category: "flower", name: "우이천변 벚꽃길", confirmed: true },
  { id: id(), gu: "도봉구", category: "flower", name: "발바닥공원", confirmed: true },
  { id: id(), gu: "동대문구", category: "flower", name: "청계천 꽃길", confirmed: true },
  { id: id(), gu: "동작구", category: "flower", name: "국립서울현충원 수양벚꽃길", note: "06:00–18:00 개방, 상시 벚꽃놀이 장소는 아님 — 참배 예절 필요", confirmed: true },
  { id: id(), gu: "마포구", category: "flower", name: "난지천공원", note: "난지천길 1.8km(개나리 위주)", confirmed: true },
  { id: id(), gu: "마포구", category: "flower", name: "홍제천", confirmed: true },
  { id: id(), gu: "서대문구", category: "flower", name: "안산 자락길 벚꽃길", note: "약 3,000그루", confirmed: true },
  { id: id(), gu: "서초구", category: "flower", name: "양재천 벚꽃길(서초 구간)", confirmed: true },
  { id: id(), gu: "성동구", category: "flower", name: "서울숲 벚꽃길", note: "포토존 '바람의 언덕'", confirmed: true },
  { id: id(), gu: "성북구", category: "flower", name: "성북천", confirmed: true },
  { id: id(), gu: "송파구", category: "flower", name: "석촌호수 벚꽃길", confirmed: true },
  { id: id(), gu: "양천구", category: "flower", name: "안양천 벚꽃길(양천 구간)", confirmed: true },
  { id: id(), gu: "영등포구", category: "flower", name: "여의서로", confirmed: true },
  { id: id(), gu: "영등포구", category: "flower", name: "여의천 벚꽃길", confirmed: true },
  { id: id(), gu: "용산구", category: "flower", name: "남산", note: "봄꽃길 175선 공식 예시", confirmed: true },
  { id: id(), gu: "은평구", category: "flower", name: "불광천 벚꽃길", note: "응암역 4번 출구~증산역", confirmed: true },
  { id: id(), gu: "종로구", category: "flower", name: "청계천", confirmed: true },
  { id: id(), gu: "중구", category: "flower", name: "남산", confirmed: true },
  { id: id(), gu: "중랑구", category: "flower", name: "사가정공원", confirmed: true },
  { id: id(), gu: "중랑구", category: "flower", name: "중랑천변 벚꽃길", confirmed: true },
];

// ── 04. 산책로 (24/25 확인, 금천구는 확인 못함) ───────────────────
export const WALKS: Place[] = [
  { id: id(), gu: "강남구", category: "walk", name: "도산근린공원", confirmed: true },
  { id: id(), gu: "강동구", category: "walk", name: "고덕 자갈길", note: "3km, 도보 약 1시간", confirmed: true },
  { id: id(), gu: "강북구", category: "walk", name: "북서울꿈의숲", confirmed: true },
  { id: id(), gu: "강서구", category: "walk", name: "궁산근린공원", note: "소악루, 궁산공원둘레길 1.63km", confirmed: true },
  { id: id(), gu: "관악구", category: "walk", name: "낙성대공원 산책로", note: "6.2km", confirmed: true },
  { id: id(), gu: "광진구", category: "walk", name: "뚝섬한강공원 산책로", confirmed: true },
  { id: id(), gu: "구로구", category: "walk", name: "구로 해피트레일", note: "항동철길 포함, 9개 코스 9.54km", confirmed: true },
  { id: id(), gu: "노원구", category: "walk", name: "경춘선숲길", confirmed: true },
  { id: id(), gu: "도봉구", category: "walk", name: "무수골", confirmed: true },
  { id: id(), gu: "동대문구", category: "walk", name: "홍릉 두물길", confirmed: true },
  { id: id(), gu: "동작구", category: "walk", name: "국립서울현충원", confirmed: true },
  { id: id(), gu: "마포구", category: "walk", name: "경의선숲길(연남동 구간)", note: "'연트럴파크'", confirmed: true },
  { id: id(), gu: "서대문구", category: "walk", name: "연세로(차 없는 거리)", note: "금 14시~일 22시", confirmed: true },
  { id: id(), gu: "서초구", category: "walk", name: "서리풀근린공원", note: "3.31km", confirmed: true },
  { id: id(), gu: "성동구", category: "walk", name: "서울숲길", note: "보행자전용길 22km 지정", confirmed: true },
  { id: id(), gu: "성북구", category: "walk", name: "성북동 인문산책 코스", note: "길상사 등", confirmed: true },
  { id: id(), gu: "송파구", category: "walk", name: "올림픽공원 산책로", confirmed: true },
  { id: id(), gu: "양천구", category: "walk", name: "파리공원 산책로", confirmed: true },
  { id: id(), gu: "영등포구", category: "walk", name: "문래동 예술창작촌 산책로", confirmed: true },
  { id: id(), gu: "용산구", category: "walk", name: "경의선숲길(용산 구간)", confirmed: true },
  { id: id(), gu: "은평구", category: "walk", name: "진관사 계곡~삼천사 산책로", confirmed: true },
  { id: id(), gu: "종로구", category: "walk", name: "북촌로", confirmed: true },
  { id: id(), gu: "종로구", category: "walk", name: "삼청동길", confirmed: true },
  { id: id(), gu: "중구", category: "walk", name: "서울로7017", confirmed: true },
  { id: id(), gu: "중구", category: "walk", name: "정동길", confirmed: true },
  { id: id(), gu: "중랑구", category: "walk", name: "망우역사문화공원 '사색의 길'", note: "4.7km", confirmed: true },
];

// ── 05. 둘레길·등산로 (23/25 확인) ─────────────────────────────
export const HIKES: Place[] = [
  { id: id(), gu: "종로구", category: "hike", name: "한양도성 순성길(백악·낙산·인왕 구간)", note: "18.6km, 창의문~혜화문~흥인지문~돈의문 터", confirmed: true },
  { id: id(), gu: "중구", category: "hike", name: "한양도성 순성길(목멱 구간)", confirmed: true },
  { id: id(), gu: "중구", category: "hike", name: "남산둘레길", note: "장충체육관~백범광장, 3.5km 순환", confirmed: true },
  { id: id(), gu: "성북구", category: "hike", name: "서울둘레길 19코스 — 북한산 성북", confirmed: true },
  { id: id(), gu: "강북구", category: "hike", name: "서울둘레길 20코스 — 북한산 강북", confirmed: true },
  // 서울둘레길 코스명은 서울시 공식 코스 목록(gil.seoul.go.kr) 기준으로 나눴다 —
  // 1코스=수락산, 21코스=북한산 도봉으로 이미 공식적으로 서로 다른 코스다.
  { id: id(), gu: "도봉구", category: "hike", name: "서울둘레길 1코스 — 수락산", confirmed: true },
  { id: id(), gu: "도봉구", category: "hike", name: "서울둘레길 21코스 — 북한산 도봉", confirmed: true },
  { id: id(), gu: "노원구", category: "hike", name: "서울둘레길 1~4코스 — 수락산~망우용마산", confirmed: true },
  { id: id(), gu: "중랑구", category: "hike", name: "서울둘레길 4코스 — 망우·용마산", confirmed: true },
  { id: id(), gu: "광진구", category: "hike", name: "서울둘레길 5코스 — 아차산", confirmed: true },
  { id: id(), gu: "강동구", category: "hike", name: "서울둘레길 6코스 — 고덕산", confirmed: true },
  { id: id(), gu: "강동구", category: "hike", name: "서울둘레길 7코스 — 일자산", confirmed: true },
  { id: id(), gu: "송파구", category: "hike", name: "서울둘레길 7코스 — 일자산", confirmed: true },
  { id: id(), gu: "송파구", category: "hike", name: "서울둘레길 8코스 — 장지·탄천", confirmed: true },
  { id: id(), gu: "강남구", category: "hike", name: "서울둘레길 8코스 — 장지·탄천", confirmed: true },
  { id: id(), gu: "강남구", category: "hike", name: "서울둘레길 9코스 — 대모·구룡산", confirmed: true },
  { id: id(), gu: "서초구", category: "hike", name: "서울둘레길 9코스 — 대모·구룡산", confirmed: true },
  { id: id(), gu: "서초구", category: "hike", name: "서울둘레길 10코스 — 우면산", confirmed: true },
  { id: id(), gu: "관악구", category: "hike", name: "서울둘레길 11코스 — 관악산", confirmed: true },
  { id: id(), gu: "동작구", category: "hike", name: "서울둘레길 11코스 — 관악산(사당역 인근)", confirmed: true },
  { id: id(), gu: "금천구", category: "hike", name: "서울둘레길 13코스 — 안양천 상류", confirmed: true },
  { id: id(), gu: "구로구", category: "hike", name: "서울둘레길 13코스 — 안양천 상류", confirmed: true },
  { id: id(), gu: "구로구", category: "hike", name: "서울둘레길 14코스 — 안양천 하류", confirmed: true },
  { id: id(), gu: "영등포구", category: "hike", name: "서울둘레길 14코스 — 안양천 하류", confirmed: true },
  { id: id(), gu: "양천구", category: "hike", name: "서울둘레길 14코스 — 안양천 하류", confirmed: true },
  { id: id(), gu: "강서구", category: "hike", name: "서울둘레길 14코스 종점 — 가양역 인근", confirmed: true },
  { id: id(), gu: "은평구", category: "hike", name: "서울둘레길 16코스 — 봉산·앵봉산", confirmed: true },
  { id: id(), gu: "은평구", category: "hike", name: "서울둘레길 17코스 — 북한산 은평", confirmed: true },
  { id: id(), gu: "서대문구", category: "hike", name: "안산자락길", note: "무장애 둘레길", confirmed: true },
  { id: id(), gu: "성동구", category: "hike", name: "응봉산", note: "95.4m, 팔각정 — 매봉산과 이름 혼용 주의", confirmed: true },
  { id: id(), gu: "용산구", category: "hike", name: "남산둘레길", confirmed: true },
  { id: id(), gu: "마포구", dong: "상암동", category: "hike", name: "하늘공원", note: "난지도 매립지를 덮은 언덕. 억새밭과 전망대 — 서울둘레길 15코스(노을·하늘공원)", confirmed: true },
];

// ── 06. 박물관·미술관 (20/25 확인) ─────────────────────────────
export const MUSEUMS: Place[] = [
  { id: id(), gu: "종로구", category: "museum", name: "국립현대미술관 서울관", note: "서울 최다 56곳", confirmed: true },
  { id: id(), gu: "종로구", category: "museum", name: "딜쿠샤", confirmed: true },
  { id: id(), gu: "종로구", category: "museum", name: "백인제가옥", confirmed: true },
  { id: id(), gu: "중구", category: "museum", name: "서울시립미술관", note: "17곳", confirmed: true },
  { id: id(), gu: "중구", category: "museum", name: "국립현대미술관 덕수궁관", confirmed: true },
  { id: id(), gu: "용산구", category: "museum", name: "국립중앙박물관", confirmed: true },
  { id: id(), gu: "성북구", category: "museum", name: "간송미술관", note: "훈민정음 해례본 소장. 연 2회(5·10월) 특별전시 때만 유료 개방 — 상시 개방 아님", confirmed: true },
  { id: id(), gu: "마포구", category: "museum", name: "근현대디자인박물관", confirmed: true },
  { id: id(), gu: "마포구", category: "museum", name: "대안공간 루프", confirmed: true },
  { id: id(), gu: "마포구", category: "museum", name: "서강대박물관", confirmed: true },
  { id: id(), gu: "강남구", category: "museum", name: "관세박물관", note: "13곳", confirmed: true },
  { id: id(), gu: "강남구", category: "museum", name: "호림박물관 신사분관", confirmed: true },
  { id: id(), gu: "강남구", category: "museum", name: "도산안창호기념관", confirmed: true },
  { id: id(), gu: "송파구", category: "museum", name: "한성백제박물관", note: "11곳, 올림픽공원 인근", confirmed: true },
  { id: id(), gu: "송파구", category: "museum", name: "소마미술관", confirmed: true },
  { id: id(), gu: "금천구", category: "museum", name: "서울시립 서서울미술관", confirmed: true },
  { id: id(), gu: "양천구", category: "museum", name: "오목한미술관", note: "오목공원 내", confirmed: true },
  { id: id(), gu: "강서구", category: "museum", name: "허준박물관", note: "구립, 허준축제(03-1)와 연계", confirmed: true },
  { id: id(), gu: "강동구", category: "museum", name: "강동아트센터 갤러리 그림", confirmed: true },
  { id: id(), gu: "관악구", category: "museum", name: "서울대미술관", note: "렘 쿨하스 설계, 800점 이상 소장", confirmed: true },
  { id: id(), gu: "광진구", category: "museum", name: "서울상상나라", confirmed: true },
  { id: id(), gu: "광진구", category: "museum", name: "건국대박물관", confirmed: true },
  { id: id(), gu: "광진구", category: "museum", name: "세종대박물관", confirmed: true },
  { id: id(), gu: "노원구", category: "museum", name: "육군박물관", note: "태릉, 육군사관학교 내", confirmed: true },
  { id: id(), gu: "도봉구", category: "museum", name: "도봉구청 갤러리", note: "1층 로비, 무료대관 전시", confirmed: true },
  { id: id(), gu: "동대문구", category: "museum", name: "서울약령시한의약박물관", note: "경동시장(03-6) 한약재 거리와 연계", confirmed: true },
  { id: id(), gu: "서대문구", category: "museum", name: "서대문자연사박물관", confirmed: true },
  { id: id(), gu: "서초구", category: "museum", name: "예술의전당 서울서예박물관", note: "1988년, 국내 유일 서예 전문 전시장", confirmed: true },
  { id: id(), gu: "영등포구", category: "museum", name: "문래예술공장(갤러리M30)", note: "서울문화재단 운영", confirmed: true },
  { id: id(), gu: "은평구", category: "museum", name: "은평역사한옥박물관", confirmed: true },
  // 북서울꿈의숲은 이미 산책로(04)에 별도 항목으로 있다 — 미술관 항목에 공원
  // 이름까지 합쳐 두면 지도 검색도 안 되고 두 카테고리에 같은 곳이 겹친다.
  { id: id(), gu: "강북구", category: "museum", name: "강북구립미술관", note: "북서울꿈의숲 내, 인수동", confirmed: true },
  { id: id(), gu: "구로구", category: "museum", name: "구로문화재단 갤러리", note: "항동철길·구로G페스티벌(03-1) 연계", confirmed: true },
  { id: id(), gu: "동작구", category: "museum", name: "국립서울현충원", note: "역사문화 전시 · 참배 시설", confirmed: true },
  { id: id(), gu: "성동구", category: "museum", name: "한양대학교박물관", note: "서울숲(04-2) 인근", confirmed: true },
  { id: id(), gu: "성동구", category: "museum", name: "성동구청 갤러리", confirmed: true },
  // 망우역사문화공원은 이미 산책로(04)에 별도 항목으로 있다 — 위 강북구
  // 항목과 같은 이유로 미술관 항목은 중랑역사문화센터만 남긴다.
  { id: id(), gu: "중랑구", category: "museum", name: "중랑역사문화센터", note: "망우역사문화공원 내, 서울장미축제(03-2) 인근", confirmed: true },
];

/**
 * 🆕 **나중에 들인 축제** — 여기에만 더한다. 위 FESTIVALS 를 건드리지 않는다.
 *
 * 🚨 **왜 따로 두나 — id 가 자리 순서로 매겨지기 때문이다.**
 *    `id()` 는 이 파일에 적힌 **순서대로** ks_1, ks_2 … 를 준다. 그래서 FESTIVALS
 *    한가운데에 한 줄만 끼워 넣어도 **그 뒤 290곳의 id 가 통째로 한 칸씩 밀린다.**
 *    사진·좌표·블로그 자료가 전부 id 를 열쇠로 붙어 있으니, 밀리는 순간
 *    **남의 집 사진이 뜬다.** (CLAUDE.md: 「id 는 재사용하지 않는다」)
 *    → **새 곳은 늘 맨 뒤에.** 그래야 이미 매겨진 번호가 하나도 안 움직인다.
 *
 * 📌 어디서 왔나 (2026-09-12, 사장님 지시 "진행"):
 *    매일 도는 `fetch-gu-festival-dates` 가 **「구청에는 있는데 우리 화면에 없는
 *    축제」** 목록을 내놓는다. 그중 관광객이 갈 만한 것을 사람이 골라 들인다.
 *    기계가 자동으로 넣지 않는다 — 목록에는 위령제·박람회·도서관 행사도 섞여 있다.
 *
 * 🗺️ **주소·좌표를 여기에 안 적는다.** 구청이 올린 장소를 그대로 쓰기 때문이다
 *    (seed.ts 의 withGuFestival). 확정 회차가 끝나면 아래 addr 만 남는다 —
 *    그래서 addr 에는 **해마다 안 바뀌는 자리**만 적는다(「남산골한옥마을 일대」).
 *
 * ⏳ 「2026 종로한복축제」(9.11~12)는 **일부러 뺐다.** 오늘(9/12)이 마지막 날이라
 *    내일이면 목록에서 사라진다. 내년 회차가 올라오면 그때 들인다.
 */
export const FESTIVALS_ADDED: Place[] = [
  // 🏞️ 2026년부터 **서울광장에서 한강으로 옮겼다** — 뚝섬한강공원·서울숲 일대.
  //    그래서 문화포털에 광진구로 등록돼 있다(성동구 서울숲까지 걸친다).
  //    공식 주소는 일부러 비워 둔다 — 구청이 올린 주소가 인스타그램이라
  //    officialSite.ts 가 거른다. 그러면 화면은 문화포털 안내로 보낸다(guOfficialLink).
  { id: id(), gu: "광진구", category: "festival", name: "서울거리예술축제", startMonth: 9, endMonth: 9, addr: "뚝섬한강공원, 서울숲", note: "국내외 20개 작품, 전 프로그램 무료. 2026년부터 서울광장 → 한강으로 옮겼다", monthSource: "서울시 문화포털·서울문화재단 등록 (2026 9.19–20) + 언론 보도", confirmed: true },
  // 🏮 추석 연휴에 여는 한옥마을 축제. 외국인 손님이 가장 많이 찾는 때다.
  { id: id(), gu: "중구", category: "festival", name: "남산골 추석축제", startMonth: 9, endMonth: 9, addr: "남산골한옥마을 일대", officialUrl: "https://www.hanokmaeul.co.kr", note: "추석 연휴 「남산달빛마당」", monthSource: "서울시 문화포털·남산골한옥마을 등록 (2026 9.25–27)", confirmed: true },
  // 🖼️ 인사동 문화지구 전체가 장터가 된다 — 골목 자체가 볼거리인 자리라 잘 맞는다.
  { id: id(), gu: "종로구", category: "festival", name: "인사동 엔틱&아트페어", startMonth: 10, endMonth: 10, addr: "인사아트프라자, 안녕인사동 및 인사동 문화지구 전 지역", officialUrl: "http://www.hiinsa.com", monthSource: "서울시 문화포털·종로구청 등록 (2026 10.1–4)", confirmed: true },
  // 🍖 난지캠핑장. ⚠️ 요금은 적지 않는다 — 구청 자료에 「홈페이지 참고」로만 돼 있다.
  { id: id(), gu: "마포구", category: "festival", name: "서울 바비큐 페스티벌", startMonth: 10, endMonth: 10, addr: "난지캠핑장", note: "바비큐빌리지(12:00~19:30)에 셰프·맛집 7곳 — 유용욱 바베큐 연구소 · 혼고기 · 양문숯불갈비 · 크라운돼지 · 메쯔거49 · 남산터 · 완도보이. 셀프 바비큐존은 사전예약 마감", officialUrl: "https://www.seoulbbqfesta.com", monthSource: "서울시 문화포털·서울시청 등록 (2026 10.24–25). 참여 7곳·바비큐빌리지 시간은 서울시 문화 누리집 news.seoul.go.kr/culture/archives/534476 (2026-10-21 러너로 원문 확인)", confirmed: true },
  // 🌉 **다리에서 차를 빼고 사람에게 준다.** 9·10월 내내 **매주 일요일**이라
  //    "언제 가지"를 고민할 필요가 없는, 손님에게 가장 말하기 쉬운 축제다.
  //    주최 서울시 미래한강본부.
  //
  //    ⏰ **「매주 일요일」은 반드시 적는다.** 토요일에 가면 아무것도 없다 —
  //       날짜를 안 적는 것과 요일을 안 적는 것은 다르다. 요일이 빠지면 헛걸음이다.
  //
  //    🚫 시작 시각(14:00)은 적지 않는다. 회차마다 바뀌어 왔고(올가을에 두 시간
  //       늦췄다), 공식 누리집이 늘 최신이다. ⚠️ 인스타에 도는 「12:00~24:00」은
  //       **차량 통제** 시간이지 행사 시간이 아니다 — 그걸 보고 낮 12시에 가면
  //       두 시간을 기다린다. 우리는 아예 안 적어서 안 틀린다.
  { id: id(), gu: "서초구", category: "festival", name: "차 없는 잠수교 뚜벅뚜벅 축제", startMonth: 9, endMonth: 10, dateLabel: "9~10월 매주 일요일", addr: "잠수교 및 반포한강공원 일원", officialUrl: "https://www.festa-ddooddoo.com/", note: "매주 일요일 잠수교에서 차를 뺀다. 푸드트럭·공연·미디어아트, 해 지면 달빛무지개분수. 입장 무료(음식은 유료)", monthSource: "서울시 미래한강본부·서울 축제 일정 등록 (2026 9.6–10.25, 매주 일요일)", confirmed: true },

  // ──────────────────────────────────────────────────────────────────────
  // 🎪 **이슈 #2 에 쌓여 있던 것을 들였다** (2026-09-15, 사장님: "축제를 찾았으면
  //    넣어야지. 내용 계속 업로드해")
  //
  //    매일 도는 `fetch-gu-festival-dates` 가 **「구청에는 있는데 우리 화면에 없는
  //    축제 43곳」**을 찾아 이슈 #2 에 올려 두고 있었다. 기계는 제 일을 다 했는데
  //    **읽는 사람이 없어서 석 달치가 그대로 쌓여 있었다.**
  //
  //    43곳 중 **외국인 관광객이 갈 만한 것**만 골랐다. 나머지는 위령제·박람회·
  //    도서관 행사·공연장 내부 프로그램이라 이 앱이 내밀 것이 아니다.
  //
  //    🙅 **「2026 서울어텀페스타」는 일부러 뺐다.** 장소가 「서울 전역」이라
  //       구를 하나로 정할 수 없다. 억지로 한 구에 넣으면 손님이 엉뚱한 구 목록에서
  //       찾게 된다 — 구 단위로 돌아가는 이 앱의 구조에 안 맞는다.
  // ──────────────────────────────────────────────────────────────────────

  // 🌳 서울숲 일대를 통째로 쓴다. 반년을 여는 큰 행사라 아무 때 와도 걸린다.
  { id: id(), gu: "성동구", dong: "성수동1가", category: "festival", name: "서울국제정원박람회", startMonth: 5, endMonth: 10, addr: "서울숲 일대", officialUrl: "https://www.seoul.go.kr/festa/garden/", note: "서울숲 전체가 정원이 된다. 무료", monthSource: "서울시 문화포털 등록 (2026 5.1–10.27, 주최 서울시청)", confirmed: true },
  // 🏝️ 한강 위 섬 하나가 통째로 무대다. 지하철(노들역)에서 바로다.
  { id: id(), gu: "용산구", category: "festival", name: "오픈노들", startMonth: 8, endMonth: 10, addr: "노들섬", officialUrl: "https://nodeul.org/program/%ec%98%a4%ed%94%88%eb%85%b8%eb%93%a4/", note: "한강 노들섬의 공연·전시·마켓", monthSource: "서울시 문화포털 등록 (2026 8.4–10.31, 주최 노들섬)", confirmed: true },
  // 🗿 경복궁 옆 열린송현녹지광장. **야외 조각전이라 말이 안 통해도 볼 수 있다** —
  //    외국인 손님에게 특히 잘 맞는 갈래다.
  { id: id(), gu: "종로구", category: "festival", name: "서울조각페스티벌", startMonth: 8, endMonth: 11, addr: "열린송현녹지광장, 뚝섬한강공원", officialUrl: "https://artinseoul.kr/", note: "야외 조각 전시, 무료. 경복궁 바로 옆 열린송현녹지광장", monthSource: "서울시 문화포털 등록 (2026 8.29–11.30, 주최 서울시청)", confirmed: true },
  // 🥋 **외국인 손님이 가장 보고 싶어 하는 것 중 하나다.** 남산골한옥마을·DDP 에서 한다.
  //    ⚠️ 공식 주소를 비워 뒀다 — 구청이 올린 것이 인스타그램이라 officialSite.ts 가 거른다.
  { id: id(), gu: "중구", category: "festival", name: "서울시 태권도 공연", startMonth: 5, endMonth: 10, addr: "남산골한옥마을, DDP(동대문디자인플라자) 등", note: "야외 태권도 시범 공연, 무료", monthSource: "서울시 문화포털 등록 (2026 5.9–10.18, 주최 서울시청)", confirmed: true },
  // 📚 서울광장 잔디에 눕는 야외 도서관. 돈 안 들고 도심 한가운데라 들르기 쉽다.
  { id: id(), gu: "중구", category: "festival", name: "서울야외도서관", startMonth: 4, endMonth: 11, addr: "서울광장, 광화문광장, 청계천 일대", officialUrl: "https://seouloutdoorlibrary.kr/", note: "「책읽는 서울광장」·「광화문 책마당」·「책읽는 맑은 냇가」. 무료", monthSource: "서울시 문화포털 등록 (2026 4.23–11.1, 주최 서울도서관)", confirmed: true },
  // 🎤 판소리는 유네스코 인류무형문화유산이다. 한옥마을에서 들을 수 있는 자리.
  { id: id(), gu: "중구", category: "festival", name: "월드판소리페스티벌", startMonth: 9, endMonth: 9, addr: "남산골한옥마을, 서울남산국악당", officialUrl: "http://worldpansori.com/", note: "판소리 — 유네스코 인류무형문화유산", monthSource: "서울시 문화포털 등록 (2026 9.25–26, 주최 남산골한옥마을)", confirmed: true },
];

/**
 * 🍁 **서울 단풍길** — 서울시가 해마다 뽑는 「서울 단풍길」(2025년 110곳).
 *    scripts/fetch-season-roads.mjs 가 받아 autumn-roads.json 에 담는다.
 *    구 · 이름 · 수종 · 길이 · 한 줄 설명이 곳마다 다 들어 있다.
 *
 * 🔀 **id 를 `autumn_번호` 로 따로 매긴다.** 여기서 `id()` 를 부르면 안 된다 —
 *    저 함수는 부를 때마다 번호가 올라가는데, 107곳을 중간에 끼우면 그 뒤 항목의
 *    id 가 통째로 밀린다. id 는 좌표·사진을 찾는 열쇠라, 밀리는 순간 **남의
 *    좌표와 남의 사진이 붙는다**(2026-09-02에 7곳이 그렇게 어긋났다).
 *    번호는 서울시가 매긴 그 번호라 자료를 다시 받아도 안 흔들린다.
 *
 * ⚠️ **과천 3곳은 뺀다.** 서울대공원(낙엽의거리·동물원 둘레길·호숫가 둘레길)은
 *    서울시가 운영하지만 자리는 경기도 과천이다. 이 앱은 서울 25개 구가 뼈대라
 *    구 이름이 '과천'인 채로 들어오면 구별 화면에 갈 곳이 없다.
 *    자료(autumn-roads.json)에는 그대로 남아 있으니 나중에 살릴 수 있다.
 */
/**
 * 🌃 **전망·야경 — 손으로 넣는 자리** (2026-10-07에 새로 만들었다).
 *
 * 사장님: *"동네 야경에 반포공원 잠수교 같은 자리인데 없네 /
 *          반포대교 분수 야경도 같은 자리"*
 *
 * 맞는 지적이었다. 재 보니 **서울 전망·야경이 9곳뿐**이고 그중 한강은 하나도 없었다
 * (방화대교·살곶이다리·롯데타워·올림픽대교·국회의사당·한강유람선·선바위·
 *  안녕인사동·채석장전망대).
 *
 * ── 🔎 왜 빠졌나 — 거름망이 아니라 **원본에 없다** ──────────────────────
 *   ① 관광공사 서울 자료 817곳을 뒤졌다. 「반포한강공원」·「잠수교」·
 *      「달빛무지개분수」가 **한 건도 없다.** 우리가 거른 게 아니다.
 *   ② 한강공원은 여섯 곳이 들어와 있는데(난지·뚝섬·뚝섬벽천마당·망원·
 *      여의도·여의도멀티프라자) 전부 **산책 칸**이다(A02020700 → walk).
 *      그래서 **야경으로 찾는 손님에게는 안 보인다.**
 *   ③ 가장 가까운 것이 「플로팅아일랜드」(세빛섬, contentId 2745583,
 *      올림픽대로 2085-14 반포동)인데 분류가 A02030400(이색체험)이라
 *      우리 갈래 어디로도 안 간다. 그 코드는 「국제시장 먹자골목」과 같은 칸이라
 *      코드로는 못 가른다(scripts/lib/tour-categories.mjs 주석 참고).
 *
 * 🚨 **id 는 맨 뒤에서만 늘린다.** 위 FESTIVALS_ADDED 한가운데에 끼우면
 *    뒤쪽 곳들의 id 가 통째로 밀려 남의 좌표·사진이 붙는다.
 *    그래서 새 곳은 **id() 를 쓰는 마지막 목록의 맨 뒤**에 붙인다.
 *    ⚠️ 2026-10-08부터 그 마지막은 이 VIEWS 가 아니라 **아래 FESTIVALS_FROM_MAIL** 이다.
 *       (서울시 소식지에서 받은 행사를 둘 자리를 그 뒤에 새로 만들었다.)
 *
 * ⏳ **좌표는 비워 둔다.** scripts/fetch-coords.mjs 가 카카오·네이버 둘을
 *    대조해서 채운다. 손으로 적으면 틀려도 아무도 모른다 —
 *    「틀린 좌표 < 빈 칸」이 이 저장소의 잣대다.
 */
export const VIEWS: Place[] = [
  // 🌉 사장님이 말한 세 가지가 **한 자리**다 — 반포한강공원은 반포대교(잠수교)를
  //    가운데 두고 한남대교~동작대교 사이 남쪽 강변 7.2km 다. 달빛무지개분수는
  //    그 반포대교 양쪽에 달려 있다. 그래서 곳은 하나로 두고 note 에 셋을 다 적는다.
  //    근거: 서울시 한강사업본부 hangang.seoul.go.kr/archives/46727
  //    ⚠️ **분수 가동 시기·시각은 적지 않는다.** 해마다 바뀐다 —
  //       공식 쪽을 보게 두는 것이 이 앱이 하는 일이다.
  // 🚨 **한 줄로 적는다. 줄을 바꾸면 좌표가 영영 안 붙는다** (2026-10-07에 당했다).
  //    scripts/fetch-coords.mjs 가 `{ id: id(), …[^\n]*? }` 로 읽는다 — 한 줄에
  //    다 있지 않으면 **그 곳을 아예 못 본다.** 보기 좋으라고 줄을 나눴더니
  //    좌표 작업이 성공으로 끝나면서 이 곳만 조용히 빠졌다. 화면엔 아무 표시도 안 난다.
  { id: id(), gu: "서초구", dong: "반포동", category: "view", name: "반포한강공원", addr: "서울특별시 서초구 신반포로11길 40", note: "잠수교·세빛섬이 여기다. 반포대교 양쪽에 달빛무지개분수(1,140m)가 있다. 상시 개방·무료", officialUrl: "https://hangang.seoul.go.kr/archives/46727", confirmed: true },
];

/**
 * 📬 **서울시 소식지(「내손안에 서울」)에서 알게 된 행사.**
 *
 * 사장님 지시 (2026-10-08): "메일도 확인 하루에 한번 서울시 메일에 행사 내용
 * 있으니 확인후 업데이트" — 서울시가 **매일 아침 메일로 보내 주는 것**이
 * 우리가 기계로 받아 오는 자리(문화포털·펀서울)보다 **먼저 오는 경우가 있다.**
 * 서울디자인위크가 그랬다: 열흘 전에 메일로 왔는데 어느 창구에도 없었다.
 *
 * 🚨 **왜 FESTIVALS_ADDED 뒤에 안 붙이고 새 목록을 만들었나**
 *    위 VIEWS 머리말대로 id() 는 **파일에 적힌 순서대로** 매겨진다.
 *    FESTIVALS_ADDED 맨 뒤에 붙이면 그 뒤에 있는 VIEWS(반포한강공원 ks_5f)의
 *    id 가 한 칸 밀려 **사진(manual-photos.json)과 좌표가 남의 곳에 붙는다.**
 *    그래서 **id() 를 쓰는 맨 마지막 자리**인 여기에 따로 둔다.
 *    새 행사는 **이 목록 맨 뒤**에 한 줄로 붙인다.
 *
 * ⚠️ 이 목록도 ALL_FESTIVALS 에 **직접 넣어야** 달·계절 화면에 나온다
 *    (관광공사 축제 57곳이 예전에 그래서 통째로 안 보였다 — 그 함수 머리말 참고).
 */
export const FESTIVALS_FROM_MAIL: Place[] = [
  // 🎨 **서울 전체가 무대인 12일짜리 행사다.** DDP 에서 전시·컨퍼런스·마켓을 하고,
  //    동대문·성수·연희·서촌·압구정 다섯 권역의 디자인 가게 150곳을 잇는
  //    「서울 디자인로드」가 따로 있다. 걸어 다니는 손님에게 바로 쓸모가 있다.
  //    근거 ① 서울시 소식지 제5773호(2026.10.06.) ② 서울시 미디어허브 기사
  //        ③ 요일 대조 — 10.14 은 수요일, 10.25 은 일요일로 2026년 달력과 맞는다.
  //    ✋ **주제·참여 브랜드 수는 적지 않았다.** 자료마다 79개·80여 개로 엇갈리고
  //       「디자인 레시피」가 2026년 주제인지도 한 곳에서만 말한다 — 엇갈리면 안 적는다.
  //    🚨 **한 줄로 적는다.** 줄을 나누면 scripts/fetch-coords.mjs 가 못 읽는다(VIEWS 머리말).
  { id: id(), gu: "중구", dong: "을지로7가", category: "festival", name: "서울디자인위크", startMonth: 10, endMonth: 10, addr: "서울특별시 중구 을지로 281 (DDP)", note: "DDP 전시·마켓 + 동대문·성수·연희·서촌·압구정 디자인 가게 150곳을 잇는 「서울 디자인로드」", officialUrl: "https://mediahub.seoul.go.kr/archives/2019559", monthSource: "서울시 소식지 「내손안에 서울」 제5773호(2026.10.06.) · 서울시 미디어허브 (2026 10.14–25, DDP 중심)", confirmed: true },
  // ❄️ **서울윈터페스티벌(2026.12.11–2027.1.31)의 세부 축제 셋** (2026-10-24).
  //    사장님이 SNS 카드 6장을 보여 주며 「우리꺼 비교 빠진 거 있나」 — 대조해 보니 이 셋이 없었다.
  //    날짜 근거는 SNS 카드가 아니라 **축제 공식 누리집 winta.co.kr 의 「세부 축제」 표**다
  //    (read-page 로 읽었다). 펀서울에는 아직 「(예정) 12월」로만 올라 있다 — 확정되면 펀서울이 이긴다.
  //    ✋ 시간·요금·예약은 **안 적었다.** 공식 세부 안내가 아직 없고, 지난해 값(스케이트장 1,000원)은 올해 것이 아니다.
  { id: id(), gu: "중구", category: "festival", name: "서울빛초롱축제", startMonth: 12, endMonth: 1, addr: "서울특별시 중구 청계천 일대", note: "청계천 물길을 따라 이어지는 등불·빛 조형물 — 서울윈터페스티벌의 하나", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=983", monthSource: "서울윈터페스티벌 공식 누리집 winta.co.kr 「세부 축제」 — 2026.12.11–2027.1.31 · 펀서울 「(예정) 12월, 청계천 일대」", confirmed: true },
  { id: id(), gu: "중구", category: "festival", name: "서울광장 스케이트장", startMonth: 12, endMonth: 2, addr: "서울특별시 중구 세종대로 110 (서울광장)", note: "서울광장의 겨울 야외 스케이트장. 12월 31일 특별 회차는 23:30~1월 1일 01:00에 운영됩니다. 자정에는 보신각·광화문광장·DDP와 동시에 카운트다운 영상을 송출하며, 현장에서 타종하는 행사는 아닙니다. 이용 안내는 공식 운영 누리집에서 확인하세요.", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=355", monthSource: "서울윈터페스티벌 공식 누리집 winta.co.kr 「세부 축제」 — 2026.12.18–2027.2.9", confirmed: true },
  { id: id(), gu: "중구", dong: "을지로7가", category: "festival", name: "서울라이트 DDP 겨울", startMonth: 12, endMonth: 12, addr: "서울특별시 중구 을지로 281 (DDP)", note: "DDP 외벽을 덮는 겨울 미디어파사드. 12월 31일 DDP 어울림광장·전면부에서 무료 야외 새해 카운트다운과 자정 불꽃쇼가 열리며 1월 1일 01:00까지 이어집니다. 실내 유료 서울콘 카운트다운과는 별도 행사입니다.", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=452", monthSource: "서울시 서울윈터페스티벌 안내(news.seoul.go.kr/culture/archives/535603) — 서울라이트 DDP 메인 미디어파사드 2026.12.17–12.31. 1.1–1.31은 별도 「365라이트쇼 애프터」", confirmed: true },
  // 🔎 **검색으로 찾아 자동 반영** (2026-11-17, 사장님: 「이제부터 서치해서 찾은 거는 자동 반영하게 해」).
  //    「행사 수집·보고」 루틴이 18시에 🆕 로 올린 둘. 넣기 전에 다시 찾아 근거를 겹쳐 봤다.
  //    · 서울달빛미식회 — 서울시가 직접 낸 공지(내 손안에 서울 · 서울시 보도자료) 두 곳이 같은 날짜.
  //    · 롯데타운 크리스마스 마켓 — 연합뉴스를 받은 기사 여럿이 같은 날짜. 백화점 행사라 공식 페이지 주소는 못 찾았다.
  //      ✋ 입장료·패스트패스 값은 블로그에만 있어 **안 적었다.**
  { id: id(), gu: "중구", dong: "남창동", category: "festival", name: "서울달빛미식회", startMonth: 11, endMonth: 11, addr: "서울특별시 중구 남대문시장 아케이드 일대", note: "남대문시장 저녁 미식 축제 — 셰프 협업 「달빛주막」·플리마켓·야간 미식투어", officialUrl: "https://mediahub.seoul.go.kr/archives/2019996", monthSource: "서울시 「내 손안에 서울」 · 서울시 보도자료 — 2026.11.14–21 (15일 휴무) 18:00–21:00", confirmed: true },
  { id: id(), gu: "송파구", dong: "잠실동", category: "festival", name: "롯데타운 크리스마스 마켓", startMonth: 11, endMonth: 1, addr: "서울특별시 송파구 잠실 월드파크 야외 잔디광장", note: "19세기 영국풍 크리스마스 시장 — 대형 트리·회전목마·시계탑", monthSource: "연합뉴스 받은 기사 여럿(코리안센터 · 서플) — 2026.11.19–2027.1.3", confirmed: true },
  //    · 언폴드엑스 2026 — 서울시 보도자료 · 코리아타임스 · 연합뉴스가 같은 날짜, 관람 무료(2026-11-23 반영).
  { id: id(), gu: "중구", dong: "봉래동2가", category: "festival", name: "언폴드엑스 2026", startMonth: 11, endMonth: 12, addr: "서울특별시 중구 통일로 1 문화역서울284", note: "옛 서울역에서 열리는 예술·기술 축제 — AI·로봇·미디어아트 전시와 공연", officialUrl: "https://www.seoul.go.kr/news/news_report.do?nttNo=470564", monthSource: "서울시 보도자료 · 코리아타임스 · 연합뉴스 — 2026.11.26–12.9", confirmed: true },
  //    · 제야의 종 타종행사 — 서울시 보도자료(타종인사 추천, 2026.12.31 보신각) · 서울시 12월 행사계획(2026-12-03 루틴 반영).
  { id: id(), gu: "종로구", dong: "관철동", category: "festival", name: "제야의 종 타종행사", startMonth: 12, endMonth: 1, addr: "서울특별시 종로구 종로 54 보신각", note: "한 해의 마지막 밤, 보신각 종을 서른세 번 울려 새해를 맞는 서울의 대표 새해맞이. 12월 31일 23:15~1월 1일 00:25 타종행사. 12월 31일 23:00부터 행사 종료까지 1호선 종각역 무정차 통과 및 출입구 통제 예정(현장 상황에 따라 변경). 귀가 시 안국역·종로3가역·을지로입구역·광화문역 이용. 서울시 운영 1~9호선·우이신설선·신림선은 1월 1일 02:00경까지 연장 운행 예정이며 역별 막차는 TOPIS(topis.seoul.go.kr)에서 확인하세요.", officialUrl: "https://www.seoul.go.kr/news/news_report.do?nttNo=449188", monthSource: "서울시 보도자료 — 2026.12.31 보신각", confirmed: true },
  //    · The GIFT: 크리스마스 소동 — 루틴(12-12 12시)이 찾았다. 예술의전당 공식 공지·보도자료 — 2026.11.28–12.31, 월요일 쉼, 무료 관람.
  { id: id(), gu: "서초구", dong: "서초동", category: "festival", name: "The GIFT: 크리스마스 소동 (예술의전당)", startMonth: 11, endMonth: 12, addr: "서울특별시 서초구 남부순환로 2406 예술의전당 음악광장·미술광장", note: "예술의전당 바깥 광장이 크리스마스 마을로 — 밤 조명, 산타 소원함, 주말 야외 공연", officialUrl: "https://www.sac.or.kr/site/main/board/pressrelease/319678", monthSource: "예술의전당 공지·보도자료 — 2026.11.28–12.31 (월요일 쉼)", confirmed: true },
  // 🌃 **서울시 미디어아트 겨울 전시** (2026-12-16 루틴이 찾았다). 서울시 보도자료·서울문화포털이 같은 기간·장소·시간·무료. 서울라이트 광화문과 이어서 보는 동선이다.
  { id: id(), gu: "종로구", dong: "세종로", category: "festival", name: "아뜰리에 광화 <스미는 빛>", startMonth: 12, endMonth: 3, addr: "서울특별시 종로구 세종대로 175 세종문화회관 외벽", note: "세종문화회관 외벽을 빛의 캔버스로 쓰는 야간 미디어파사드 전시 — 매일 저녁 야외 무료 관람, 서울라이트 광화문 연계 특별전도 함께 상영", officialUrl: "https://news.seoul.go.kr/culture/archives/535498", monthSource: "서울시 보도자료 · 서울문화포털 — 2026.12.1–2027.3.19, 매일 18:00–23:00, 무료", confirmed: true },
  // 🏛️ **서울역사박물관 기증유물 특별전** (2026-12-16 루틴이 찾았다). 서울문화포털·서울시 12월 문화달력이 같은 기간·장소·무료·휴관일. ✋ 운영 시각은 두 자료가 갈려 적지 않았다.
  { id: id(), gu: "종로구", category: "festival", name: "기증유물 특별전 《사대부본색 정원용》 (서울역사박물관)", startMonth: 12, endMonth: 3, addr: "서울특별시 종로구 새문안로 55 서울역사박물관 1층 기획전시실", note: "서울역사박물관이 여는 기증유물 특별전 — 무료 관람, 월요일과 1월 1일은 쉼", officialUrl: "https://culture.seoul.go.kr/culture/culture/cultureEvent/view.do?cultcode=160324&menuNo=200009", monthSource: "서울문화포털 · 서울시 12월 문화달력 — 2026.12.18–2027.3.28, 무료, 월요일·1월 1일 휴관", confirmed: true },
  // 🎨 **삼각산금암미술관 전시** (2026-12-17 루틴이 찾았다). 서울문화포털이 기간·시간·무료를 적었고, 은평역사한옥박물관 누리집이 주소·월요일 휴관을 적었다.
  { id: id(), gu: "은평구", dong: "진관동", category: "festival", name: "빚음, 이음: 손이 지나간 자리 (삼각산금암미술관)", startMonth: 12, endMonth: 2, addr: "서울특별시 은평구 진관길 21-2 삼각산금암미술관", note: "은평한옥마을 한옥 미술관에서 달항아리와 조각보를 만나는 전통 공예 전시 — 무료 관람, 월요일과 1월 1일은 쉼", officialUrl: "https://culture.seoul.go.kr/culture/culture/cultureEvent/view.do?cultcode=160433&menuNo=200009", monthSource: "서울문화포털 · 은평역사한옥박물관 — 2026.12.16–2027.2.21, 10:00–18:00, 무료", confirmed: true },
  // 🎄 **한강페스티벌 겨울의 두 프로그램** (2026-12-17 루틴이 찾았다). 서울시 미래한강본부 누리집(hangang.seoul.go.kr)과 펀서울이 같은 기간·시간·무료를 적었다.
  //    ✋ 한강페스티벌 겨울 전체(401)·로맨틱한강(fs_316)·한강플플 캔디케인은 따로 두고, 여기서는 여의도의 두 곳만 카드로 만든다 — 한 줄로 두 곳을 뭉개면 장소·시간이 갈린다.
  { id: id(), gu: "영등포구", dong: "여의도동", category: "festival", name: "봄ON한강 (2026 겨울 한강페스티벌)", startMonth: 12, endMonth: 12, addr: "서울특별시 영등포구 여의동로 330 (여의도한강공원 이벤트광장 일대)", note: "여의도한강공원 강변에 서는 단청 무늬 대형 돔 — 사진 찍는 포토돔, 쉬어 가는 휴식돔, 떡 디저트 마켓. 예약 없이 무료 입장", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=1004", monthSource: "서울시 미래한강본부 · 펀서울 festacode=1004 — 2026.12.19–27, 13:00–20:00, 무료·예약 없음", confirmed: true },
  { id: id(), gu: "영등포구", dong: "여의도동", category: "festival", name: "한강바람축제 (2026 겨울 한강페스티벌)", startMonth: 12, endMonth: 12, addr: "서울특별시 영등포구 여의동로 330 (여의도한강공원 한강버스 선착장 옆)", note: "새해 소원을 적은 연을 한강 하늘에 띄우는 연날리기 축제 — 무료. 연 만들기는 사전예약이 우선이고 현장 참여는 남은 자리에 한함", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=1005", monthSource: "서울시 미래한강본부 · 펀서울 festacode=1005 — 2026.12.26–27, 13:00–18:00, 연 만들기 무료·사전예약(12.22 17:00 마감)", confirmed: true },
  // 🏛️ **국립고궁박물관 특별전** (2026-12-17 루틴이 찾았다). 박물관 누리집·국가유산청 보도자료(2026-11-04)가 같은 기간·장소·무료·휴관일. 박물관 관람안내가 휴관일을 매월 마지막 월요일(12.28·1.25)로 적는다.
  { id: id(), gu: "종로구", dong: "세종로", category: "festival", name: "만국박람회, 세계 앞에 선 조선과 대한제국 (국립고궁박물관)", startMonth: 12, endMonth: 2, addr: "서울특별시 종로구 효자로 12 국립고궁박물관 2층 기획전시실", note: "1893년 시카고·1900년 파리 만국박람회에 나선 조선과 대한제국의 유물과 기록을 모은 특별전 — 무료 관람, 매월 마지막 월요일은 쉼", officialUrl: "https://www.gogung.go.kr/gogung/bbs/BMSR00002/view.do?boardId=7041&menuNo=800040", monthSource: "국립고궁박물관 누리집 · 국가유산청 보도자료 — 2026.12.5–2027.2.21, 무료", confirmed: true },
  // 🍬 **한강플플 크리스마스 캔디케인** (2026-12-17 루틴이 찾았다). 서울시 미래한강본부 누리집(hangang.seoul.go.kr)이 기간·장소·무료·휴관일을 적었다. 🚨 펀서울 낱장(994)은 구를 영등포구로 적었으나 한강플플은 뚝섬한강공원(광진구 자양동)이라 날짜를 「고정」으로 따로 적었다.
  { id: id(), gu: "광진구", dong: "자양동", category: "festival", name: "한강플플 크리스마스 캔디케인", startMonth: 12, endMonth: 12, addr: "서울특별시 광진구 자양동 97-5 뚝섬한강공원 한강플플 1·3층", note: "자벌레 한강플플이 크리스마스 사탕 마을로 — 포토존, 만들기 체험, 캐럴 공연. 무료, 12월 21일(월)은 쉼, 만들기는 현장 선착순", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=994", monthSource: "서울시 미래한강본부 · 펀서울 festacode=994 — 2026.12.18–27, 무료, 12.21 휴관", confirmed: true },
  // 🍓 **서로잇다 온기마켓** (2026-12-17 루틴이 찾았다). 서울시 소식(news.seoul.go.kr)·펀서울 festacode=998이 같은 기간·장소·시간. ✋ 입장료는 공식 안내에 적혀 있지 않아 「무료」라고 쓰지 않았다(겨울 과일 직거래 장터).
  { id: id(), gu: "종로구", dong: "세종로", category: "festival", name: "서로잇다 온기마켓", startMonth: 12, endMonth: 1, addr: "서울특별시 종로구 세종로 76-14 일원 (의정부지)", note: "서울과 지역을 잇는 겨울 장터 — 딸기·사과·참다래·곶감 같은 겨울 과일을 파는 마켓, 매주 금·토·일 열림", officialUrl: "https://news.seoul.go.kr/gov/archives/582323", monthSource: "서울시 소식 · 펀서울 festacode=998 — 2026.12.11–2027.1.10, 매주 금·토·일 16:00–21:00", confirmed: true },
  // 🗿 **서울조각페스티벌 열린송현 겨울 전시** (2026-12-18 루틴이 찾았다). 서울시 내 손안에 서울(mediahub 2020339)이 「11월 30일까지였던 전시가 열린송현녹지광장에서만 2027.1.25까지 연장」이라 적었다. ✋ 뚝섬 전시는 11월에 끝났고, 연장 기간의 요금은 공식 안내에 없어 「무료」라고 쓰지 않았다.
  { id: id(), gu: "종로구", dong: "송현동", category: "festival", name: "서울조각페스티벌 열린송현 겨울 전시", startMonth: 12, endMonth: 1, addr: "서울특별시 종로구 열린송현녹지광장", note: "열린송현녹지광장에서 겨울에도 이어지는 야외 조각 전시 — 조각 35점과 쉼터 '온기소'(매일 11:00~21:00)를 함께 만남. 뚝섬 전시는 11월에 끝남", officialUrl: "https://mediahub.seoul.go.kr/archives/2020339", monthSource: "서울시 내 손안에 서울 — 2026.12.1–2027.1.25, 열린송현녹지광장", confirmed: true },
  // 🖼️ **송수련 컬렉션 기증기획전 《관조―추상》** (2026-12-18 루틴이 찾았다). 서울시립미술관 누리집이 기간·장소·무료·휴관일을 적었다.
  { id: id(), gu: "중구", dong: "서소문동", category: "festival", name: "송수련컬렉션 기증기획전 《관조―추상》 (서울시립미술관)", startMonth: 12, endMonth: 3, addr: "서울특별시 중구 덕수궁길 61 서울시립미술관 서소문본관 2층", note: "한지와 먹으로 점과 선을 쌓아 온 송수련의 한국화·추상 작품 18점 — 무료 관람, 월요일(공휴일 제외)과 1월 1일은 쉼", officialUrl: "https://sema.seoul.go.kr/kr/whatson/exhibition/detail?exNo=1607616", monthSource: "서울시립미술관 누리집 — 2026.12.17–2027.3.21, 무료, 월요일·1월 1일 휴관", confirmed: true },
  // 🌉 **아뜰리에 노들 《공명하는 도시》** (2026-12-18 루틴이 찾았다). 서울시 문화 소식(news.seoul.go.kr 535444)이 기간을, 내 손안에 서울(mediahub 2020269)이 위치·시간을 적었다. ✋ 요금은 공식 안내에 없어 「무료」라고 쓰지 않았다. 아뜰리에 광화와는 장소가 달라 따로 둔다.
  { id: id(), gu: "용산구", category: "festival", name: "아뜰리에 노들 《공명하는 도시》", startMonth: 12, endMonth: 2, addr: "서울특별시 용산구 양녕로 445 노들섬 남단 한강대교 하부", note: "한강대교 교각 벽면과 바닥에 빛과 소리가 펼쳐지는 야외 미디어파사드 전시 — 매일 저녁 상영", officialUrl: "https://news.seoul.go.kr/culture/archives/535444", monthSource: "서울시 문화 소식 · 내 손안에 서울 — 2026.12.1–2027.2.28, 매일 18:00–23:00", confirmed: true },
  // 🔊 **북서울미술관 국제교류전** (2026-12-19 루틴이 찾았다). 서울시립미술관 누리집이 기간·장소·시간·무료·휴관일을 적었다.
  { id: id(), gu: "노원구", dong: "중계동", category: "festival", name: "국제교류전 《사운드는 언제나 살아있다》 (서울시립 북서울미술관)", startMonth: 12, endMonth: 3, addr: "서울특별시 노원구 동일로 1238 서울시립 북서울미술관 1·2층", note: "라디오와 전자음악부터 사운드 설치·퍼포먼스까지 폴란드·한국·독일 작가의 소리 작품 110여 점 — 무료 관람, 월요일과 1월 1일은 쉼", officialUrl: "https://sema.seoul.go.kr/kr/whatson/exhibition/detail?exNo=1597141", monthSource: "서울시립미술관 누리집 — 2026.12.10–2027.3.21, 무료, 월요일·1월 1일 휴관", confirmed: true },
  // 🌃 **미디어아트 서울 나머지 세 곳** (2026-12-19 루틴이 찾았다). 서울시 내 손안에 서울(mediahub 2020202·2020269)이 기간·위치·시간을 적었고, 2020269가 「모든 전시는 별도 예약이나 관람료 없이」라 밝혔다. 아뜰리에 광화·노들은 앞서 따로 들였다.
  { id: id(), gu: "종로구", dong: "세종로", category: "festival", name: "해치마당 미디어월 《빛으로 살아나는 풍경》", startMonth: 12, endMonth: 3, addr: "서울특별시 종로구 세종대로 172 해치마당 경사로 (광화문역 9번 출구)", note: "광화문역 9번 출구 앞 LED 미디어월에서 만나는 겨울 미디어아트 — 무료, 낮에도 08:00~22:00 상영", officialUrl: "https://news.seoul.go.kr/culture/archives/535473", monthSource: "서울시 문화 소식 · 내 손안에 서울 — 2026.12.1–2027.3.19, 08:00–22:00, 무료", confirmed: true },
  { id: id(), gu: "중구", category: "festival", name: "서울로 미디어캔버스 겨울 전시", startMonth: 12, endMonth: 2, addr: "서울특별시 중구 만리재로 215 우리은행 중림동금융센터 상층부", note: "서울역 만리동광장 맞은편 건물 외벽에서 '서울, 추억' 애니메이션과 '자연, 사계절' 작품을 보는 야외 미디어아트 — 무료", officialUrl: "https://mediahub.seoul.go.kr/archives/2020269", monthSource: "서울시 내 손안에 서울 — 2026.12.1–2027.2.28, 18:00–23:00, 무료", confirmed: true },
  { id: id(), gu: "종로구", category: "festival", name: "오간수교 미디어파사드 《청계 리브(LIVE): 프리즘》", startMonth: 12, endMonth: 2, addr: "서울특별시 종로구 종로6가 오간수교 하부", note: "청계천 오간수교 상·하부에서 만나는 야외 미디어아트", officialUrl: "https://news.seoul.go.kr/culture/archives/535718", monthSource: "서울시 문화 새소식 — 2026.12.1–2027.2.28. 운영시간은 안내마다 달라 적지 않았다", confirmed: true },
  // 🔎 **12-20 루틴이 찾은 겨울 행사 8곳**. 날짜·장소는 서울시·서울시립미술관·한성백제박물관·서울책보고 누리집과 대조했다. 요금은 공식 안내가 적은 곳만 「무료」라 적었다.
  { id: id(), gu: "중구", category: "festival", name: "서울라이트 DDP 365라이트쇼 애프터", startMonth: 1, endMonth: 1, addr: "서울특별시 중구 을지로 281 동대문디자인플라자", note: "12월 메인 미디어파사드가 끝난 뒤 1월 한 달 이어지는 365라이트쇼", officialUrl: "https://news.seoul.go.kr/culture/archives/535603", monthSource: "서울시 2026 서울윈터페스티벌 안내 — 서울라이트 DDP 애프터 2027.1.1–1.31", confirmed: true },
  { id: id(), gu: "금천구", category: "festival", name: "셰자드 다우드 《미래의 기억》 (서서울미술관)", startMonth: 12, endMonth: 2, addr: "서울특별시 금천구 시흥대로79길 65 서울시립 서서울미술관 B1", note: "서서울미술관 첫 뉴미디어 국제전 — 무료 관람, 월요일과 1월 1일은 쉼", officialUrl: "https://culture.seoul.go.kr/culture/culture/cultureEvent/view.do?cultcode=160262&menuNo=200009", monthSource: "서울문화포털 — 2026.12.3–2027.2.28, 무료", confirmed: true },
  { id: id(), gu: "중구", category: "festival", name: "린 허쉬만 리슨 《나의 [나]들》 (서울시립미술관)", startMonth: 10, endMonth: 2, addr: "서울특별시 중구 덕수궁길 61 서울시립미술관 서소문본관 2·3층", note: "기술과 정체성을 살피는 미디어아트 전시 — 무료 관람, 월요일과 1월 1일은 쉼", officialUrl: "https://sema.seoul.go.kr/kr/whatson/exhibition/detail?exNo=1559068", monthSource: "서울시립미술관 누리집 — 2026.10.21–2027.2.21, 무료", confirmed: true },
  { id: id(), gu: "노원구", dong: "중계동", category: "festival", name: "심이다은 《보편타당한 당신》 (북서울미술관)", startMonth: 6, endMonth: 4, addr: "서울특별시 노원구 동일로 1238 서울시립 북서울미술관 2층 유휴공간", note: "관람객이 핸들을 돌려 미술관 주변의 실시간 소리를 듣는 참여형 설치 전시 — 무료 관람, 월요일과 1월 1일은 쉼", officialUrl: "https://sema.seoul.go.kr/kr/whatson/exhibition/detail?exNo=1549929", monthSource: "서울시립미술관 누리집 — 2026.6.25–2027.4.11, 무료", confirmed: true },
  { id: id(), gu: "도봉구", category: "festival", name: "《눈을 감으면》 (서울시립 사진미술관)", startMonth: 12, endMonth: 4, addr: "서울특별시 도봉구 마들로13길 68 서울시립 사진미술관 3층", note: "사진이 무엇을 남기는지 일곱 작가의 작업으로 되짚는 기획전 — 무료 관람, 월요일과 1월 1일은 쉼", officialUrl: "https://sema.seoul.go.kr/kr/whatson/exhibition/detail?exNo=1616117", monthSource: "서울시립미술관 누리집 — 2026.12.18–2027.4.4, 무료", confirmed: true },
  { id: id(), gu: "송파구", category: "festival", name: "《다시, 한성 Hanseong, Once Again》 (한성백제박물관)", startMonth: 12, endMonth: 2, addr: "서울특별시 송파구 위례성대로 71 한성백제박물관 상설전시실 2존 내 기획전시실", note: "상설전시실 재개관 기념 — 백제의 금동관모와 금동신발을 만나는 선사고대기획전 — 무료", officialUrl: "https://culture.seoul.go.kr/culture/culture/cultureEvent/view.do?cultcode=160638&menuNo=200009", monthSource: "서울문화포털 — 2026.12.22–2027.2.21, 09:00–18:00, 무료", confirmed: true },
  { id: id(), gu: "송파구", category: "festival", name: "《겨울밤 책방》 (서울책보고)", startMonth: 12, endMonth: 2, addr: "서울특별시 송파구 오금로 1 서울책보고", note: "저녁 6시부터 새벽 1시까지 시간대별로 책을 고른 팝업 서가 — 무료, 월요일과 1월 1일은 쉼", officialUrl: "https://www.seoulbookbogo.kr/front/index.php?D_IDX=19&act=View&day=20261218&g_page=books&m_page=books01_02", monthSource: "서울책보고 누리집 — 2026.12.8–2027.2.28. 무료는 서울시 웹진 서울진(seoulzine.com/15830)", confirmed: true },
  { id: id(), gu: "구로구", category: "festival", name: "《책마을, 마을책》 (서울아트책보고)", startMonth: 12, endMonth: 2, addr: "서울특별시 구로구 경인로 430 고척스카이돔 지하 1층 서울아트책보고", note: "종이집 22채 사이에서 그림책을 읽고 마을을 꾸미는 겨울방학 전시 — 무료, 월요일과 1월 1일은 쉼", officialUrl: "https://artbookbogo.kr/seoul/menu/10002/contents/40001/contents.do", monthSource: "서울시 웹진 서울진(seoulzine.com/15830)·연합뉴스 — 2026.12.18–2027.2.28, 무료", confirmed: true },
  { id: id(), gu: "관악구", category: "festival", name: "《적응의 역학》 (서울시립 남서울미술관)", startMonth: 12, endMonth: 4, addr: "서울특별시 관악구 남부순환로 2076 서울시립 남서울미술관 2층", note: "회화·조각·설치·영상·미디어 등 19점을 만나는 전시 — 무료, 월요일·1월 1일 휴관", officialUrl: "https://sema.seoul.go.kr/kr/whatson/exhibition/detail?exNo=1614453", monthSource: "서울시립미술관 — 2026.12.9–2027.4.11", confirmed: true },
  { id: id(), gu: "도봉구", category: "festival", name: "《확산의 물결》 (서울시립 사진미술관)", startMonth: 11, endMonth: 3, addr: "서울특별시 도봉구 마들로13길 68 서울시립 사진미술관 2층", note: "사진미술관 1·2전시실과 영상홀의 사진 전시 — 무료, 월요일·1월 1일 휴관", officialUrl: "https://sema.seoul.go.kr/kr/whatson/exhibition/detail?exNo=1607817", monthSource: "서울시립미술관 — 2026.11.25–2027.3.21", confirmed: true },
  { id: id(), gu: "성동구", category: "festival", name: "《도시의 경계, 중랑천》 (청계천박물관)", startMonth: 11, endMonth: 3, addr: "서울특별시 성동구 청계천로 530 청계천박물관 기획전시실", note: "중랑천의 역사와 변화를 살피는 기획전 — 무료, 월요일·1월 1일 휴관", officialUrl: "https://culture.seoul.go.kr/culture/culture/cultureEvent/view.do?cultcode=160328&menuNo=200009", monthSource: "서울문화포털 — 2026.11.17–2027.3.28", confirmed: true },
  { id: id(), gu: "중구", category: "festival", name: "《서울탐험대》 (서울갤러리 내친구서울관)", startMonth: 11, endMonth: 2, addr: "서울특별시 중구 세종대로 110 서울시청 지하 1층 내친구서울관 1·2관 사이 로비", note: "서울의 여러 모습을 발견하는 기획전시 — 무료", officialUrl: "https://culture.seoul.go.kr/culture/culture/cultureEvent/view.do?cultcode=160249&menuNo=200010", monthSource: "서울문화포털 — 2026.11.20–2027.2.28", confirmed: true },
  { id: id(), gu: "중구", category: "festival", name: "BIG 기획전 《MATERIALISM》 (서울도시건축전시관)", startMonth: 11, endMonth: 2, addr: "서울특별시 중구 세종대로 119 서울도시건축전시관", note: "건축 재료 10가지를 중심으로 전시물과 모형을 보는 기획전 — 무료", officialUrl: "https://sca.seoul.go.kr/seoulhour/site/urbanArch/exhibition/exhibitNow/1329", monthSource: "서울도시건축전시관 — 2026.11.7–2027.2.28", confirmed: true },
  { id: id(), gu: "중구", category: "festival", name: "《서울의 공원, 그 이후》 (하늘광장 갤러리)", startMonth: 12, endMonth: 3, addr: "서울특별시 중구 세종대로 110 서울시청 본관 8층 하늘광장 갤러리", note: "서울의 공원을 6인의 작가가 담은 사진전 — 평일 10시~17시", officialUrl: "https://www.seoul.go.kr/news/news_report.do?nttNo=472607", monthSource: "서울시 보도자료 — 2026.12.22–2027.3.11. 이 전시의 요금은 안내에 없어 적지 않았다", confirmed: true },
  { id: id(), gu: "종로구", category: "festival", name: "《Souvenirs: 장소의 기억들》 (서울공예박물관)", startMonth: 12, endMonth: 1, addr: "서울특별시 종로구 율곡로3길 4 서울공예박물관 전시3동 1층 쇼윈도 갤러리", note: "장소의 기억을 도자 오브제와 확대 이미지로 풀어낸 전시", officialUrl: "https://craftmuseum.seoul.go.kr/exhibit/plan/view/207", monthSource: "서울공예박물관 — 2026.12.16–2027.1.31. 이 전시의 요금은 안내에 없어 적지 않았다", confirmed: true },
  { id: id(), gu: "종로구", category: "festival", name: "《딜쿠샤 앳 홈》 (딜쿠샤)", startMonth: 12, endMonth: 6, addr: "서울특별시 종로구 사직로2길 17 딜쿠샤 2층 기획전시실", note: "딜쿠샤 개관 5주년, 테일러 가족의 응접실을 꾸민 작은전시 — 무료, 월요일·1월 1일 휴관", officialUrl: "https://museum.seoul.go.kr/www/board/NR_boardView.do?bbsCd=1002&q_exhSttus=next&seq=20261120192459446", monthSource: "서울역사박물관·서울시 내 손안에 서울·연합뉴스 — 2026.12.1–2027.6.27, 09:00–18:00", confirmed: true },
  { id: id(), gu: "송파구", category: "festival", name: "《삼국사기, 삼국유사 - 백제를 기록하다》 (한성백제박물관)", startMonth: 11, endMonth: 2, addr: "서울특별시 송파구 위례성대로 71 한성백제박물관 기획전시실 1·2", note: "국보 『삼국사기』 옥산서원본과 『삼국유사』를 함께 보는 특별전 — 무료", officialUrl: "https://baekjemuseum.seoul.go.kr/module/index.jsp?boardid=a&code=DP&mmode=content&mpid=SBM0203000000&pid=23715", monthSource: "한성백제박물관·서울문화포털 — 2026.11.27–2027.2.21, 09:00–18:00, 무료", confirmed: true },
  { id: id(), gu: "강서구", category: "festival", name: "《씨앗을 큐레이팅하다》 (서울식물원 씨앗도서관)", startMonth: 12, endMonth: 2, addr: "서울특별시 강서구 마곡동로 161 서울식물원 식물문화센터 1층 씨앗도서관", note: "씨앗과 열매의 다양한 생김새를 살펴보는 겨울 기획전", officialUrl: "https://mediahub.seoul.go.kr/archives/2020265", monthSource: "서울시 내 손안에 서울 시민기자 기사 — 2026.12.1–2027.2.28. 요금은 안내에 없어 적지 않았다", confirmed: true },
  { id: id(), gu: "중구", category: "festival", name: "전국 딸기 모여라! 달콤한 겨울, 아이스링크 딸기 마켓", startMonth: 12, endMonth: 2, addr: "서울특별시 중구 세종대로 110 (서울광장)", note: "서울광장 스케이트장에서 여는 서로장터 딸기 마켓 — 딸기·해치 포토존과 휴게공간이 있고, 주마다 다른 지역 딸기를 팔아요. 스케이트장 이용권 없이도 들를 수 있고, 구매는 별도예요", officialUrl: "https://mediahub.seoul.go.kr/archives/2020322", monthSource: "서울시 내 손안에 서울 서로장터 안내 — 2026.12.18–2027.2.9, 매일 11:00–21:00", confirmed: true },
];

/**
 * 🎪 **펀서울에서 찾아 들인 축제** (2026-10-10).
 *
 * 사장님: *"네이버 안보는거야"* + festacode=542 — 짚어 준 뒤에 세어 봤더니,
 * 펀서울(festival.seoul.go.kr, 서울시가 직접 올리는 축제 누리집)에서
 * **기간이 적힌 올해 축제 149건**을 매일 받아 오면서 우리 자료에 붙는 것은
 * **15곳**뿐이었다. 나머지는 「우리 이름과 안 맞는다」는 이유로 조용히 버려졌다.
 * 그중 **아직 안 끝났고 우리에게 아예 없는 축제가 52개**였다.
 *
 * ✋ **52개를 다 넣지 않았다.** 이 앱은 외국인 손님이 본다 —
 *    「장기요양기관 종사자 어울림 한마당」·「중장년 일자리박람회」·「임산부의 날 기념 행사」·
 *    「서울투자서밋」·「핀테크 위크」 같은 **행정·직능 행사**는 손님과 상관이 없다.
 *    달리기 대회(허준런·러너스 페스티벌·걷기대회)도 뺐다 — 참가 신청이 필요한 경기다.
 * 🚫 **서울대공원 가을축제는 뺐다** — 서울대공원은 **경기 과천시**다. 이 앱은 서울이다.
 * 🔁 **노원달빛산책은 안 넣었다** — 우리 `tour_2862358`(공공미술 빛조각축제
 *    <노원 달빛산책>)과 **같은 축제**다. 이름이 달라 기계가 못 맞췄을 뿐이다.
 *
 * 🆔 **id 를 id() 로 매기지 않는다.** 여기 것은 `fs_<festacode>` 로 **직접 박는다** —
 *    ① 자리에 기대지 않아 위에 한 줄이 끼어도 안 밀린다(사진·좌표가 떨어지는 사고의 뿌리),
 *    ② 어디서 온 것인지 id 만 봐도 알 수 있다.
 * 📅 **날짜는 여기 안 적는다.** 이름이 펀서울과 맞으므로 `fetch-funseoul-dates`(매일 아침)가
 *    **저절로 붙여 준다.** 손으로 적으면 회차가 바뀔 때 아무도 안 고친다.
 * 🚨 **한 줄로 적는다** — 줄을 나누면 scripts/fetch-coords.mjs 가 못 읽는다.
 */
export const FESTIVALS_FROM_FUNSEOUL: Place[] = [
  { id: "fs_612", gu: "은평구", category: "festival", name: "국가무형유산 진관사 국행수륙재", startMonth: 9, endMonth: 10, addr: "서울특별시 은평구 진관길 73 (진관사)", note: "국가무형유산 수륙재 — 절에서 여는 의식, 무료", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=376", monthSource: "펀서울(서울시 축제 누리집) festacode=376 — 2026 9.6–10.25", confirmed: true },
  { id: "fs_485", gu: "광진구", category: "festival", name: "서울어텀페스타", startMonth: 9, endMonth: 11, addr: "서울 전역 (공연장·한강공원·서울문화재단 대학로센터 등)", note: "가을 내내 서울 곳곳에서 이어지는 공연 묶음", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=383", monthSource: "펀서울 festacode=383 — 2026 9.18–11.29", confirmed: true },
  { id: "fs_409", gu: "영등포구", category: "festival", name: "책읽는 한강공원", startMonth: 9, endMonth: 10, addr: "서울특별시 영등포구 여의동로 330 (여의도한강공원 멀티플라자·잔디한강 일대)", note: "한강 잔디밭 야외도서관 — 책과 빈백, 무료", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=407", monthSource: "펀서울 festacode=407 — 2026 9.12–10.31", confirmed: true },
  { id: "fs_343", gu: "중구", dong: "을지로7가", category: "festival", name: "DDP디자인페어", startMonth: 10, endMonth: 10, addr: "서울특별시 중구 을지로 281 (DDP아트홀)", note: "DDP에서 여는 디자인 장터 — 같은 주 서울디자인위크와 이어진다", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=450", monthSource: "펀서울 festacode=450 — 2026 10.14–18", confirmed: true },
  { id: "fs_191", gu: "성동구", category: "festival", name: "서울도시농업박람회", startMonth: 10, endMonth: 10, addr: "서울특별시 성동구 뚝섬로 273 (서울숲)", note: "서울숲에서 여는 도시 텃밭·농업 박람회", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=416", monthSource: "펀서울 festacode=416 — 2026 10.16–17", confirmed: true },
  { id: "fs_820", gu: "영등포구", category: "festival", name: "한강페스티벌-가을", startMonth: 10, endMonth: 10, addr: "한강 수상 및 한강공원 일대 (잠원·강서 중심)", note: "서울시가 여는 한강 가을 축제 — 수상 프로그램", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=400", monthSource: "펀서울 festacode=400 — 2026 10.17–25", confirmed: true },
  { id: "fs_668", gu: "성북구", category: "festival", name: "성북아트위크", startMonth: 10, endMonth: 11, addr: "서울특별시 성북구 성북로 134 (성북구립미술관) 및 성북구 일원", note: "미술관과 동네를 잇는 2주짜리 예술 주간", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=669", monthSource: "펀서울 festacode=669 — 2026 10.20–11.1", confirmed: true },
  { id: "fs_303", gu: "노원구", category: "festival", name: "별빛축제", startMonth: 10, endMonth: 10, addr: "서울특별시 노원구 한글비석로 160 (서울시립과학관)", note: "과학관에서 여는 밤하늘 관측 행사", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=939", monthSource: "펀서울 festacode=939 — 2026 10.24–25", confirmed: true },
  { id: "fs_279", gu: "용산구", category: "festival", name: "서울뮤직페스티벌", startMonth: 10, endMonth: 10, addr: "서울특별시 용산구 양녕로 445 (노들섬)", note: "노들섬에서 여는 하루짜리 음악 축제", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=848", monthSource: "펀서울 festacode=848 — 2026 10.24", confirmed: true },
  { id: "fs_339", gu: "강남구", category: "festival", name: "서울 웰니스 트래블 위크", startMonth: 10, endMonth: 11, addr: "서울특별시 강남구 봉은사로 531 (봉은사) · 필경재 등 강남구 일대", note: "봉은사 명상·요가(10.24–25, 사전 예약) · 필경재 한지등 전시(10.26–11.4) · 보스턴체임버 사운드힐링(11.4). 시작일은 자료마다 갈린다 — 서울시 보도 10.24, 공식 누리집·펀서울 10.29", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=354", monthSource: "펀서울 festacode=354 — 2026 10.29–11.4 · 서울시 소식지 「내손안에 서울」 제5784호(2026.10.22.)는 10.24 개막 · 공식 누리집 seoulwellnesstravel.com 머리말 10.29–11.4. 🔁 2026-10-23: 펀서울이 이름을 「서울뷰티트래블위크」→「서울 웰니스 트래블위크」로 바꿨다(같은 번호 339) — 옛 이름·「K-뷰티」 설명을 고쳤다", confirmed: true },
  { id: "fs_377", gu: "중구", category: "festival", name: "대한민국 성탄축제", startMonth: 11, endMonth: 11, addr: "서울특별시 중구 세종대로 110 (서울광장) · 덕수궁 일대", note: "서울광장 성탄 점등", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=377", monthSource: "펀서울 festacode=377 — 2026 11.16", confirmed: true },
  //    · 2026-12-02 이름·날짜 바로잡음 — 펀서울 715번이 「DDP 영 디자이너 페스티벌 12.2–6」→「내일을 여는 디자인전: DDP NEXT DESIGN 12.1–5」로 바뀌었는데 매일 받기는 이름이 달라 못 따라왔다.
  { id: "fs_715", gu: "중구", dong: "을지로7가", category: "festival", name: "내일을 여는 디자인전: DDP NEXT DESIGN", startMonth: 12, endMonth: 12, addr: "서울특별시 중구 을지로 281 (DDP)", note: "전국 대학 졸업작품을 한자리에 모은 디자인 전시", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=715", monthSource: "펀서울 festacode=715 · 서울시 소식지 제5811·5813호 — 2026.12.1–5 (펀서울이 「DDP 영 디자이너 페스티벌」에서 이름을 바꿨다)", confirmed: true },
  { id: "fs_309", gu: "종로구", category: "festival", name: "서울윈터페스티벌", startMonth: 12, endMonth: 1, addr: "서울특별시 종로구 세종대로 175 (광화문광장) 외 6곳", note: "겨울 두 달 동안 광화문 등 일곱 곳에서 이어진다", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=373", monthSource: "펀서울 festacode=373 — 2026 12.11–2027 1.31. 🔁 2026-12-17: 링크를 309→373 으로 바로잡았다 — 309 는 작년 「2025 서울윈터페스타」 쪽이고, 올해 「2026 서울윈터페스티벌」 쪽은 373 이다(수집기가 같은 계열 다른 축제의 이름·날짜를 읽던 오류)", confirmed: true },
  { id: "fs_351", gu: "중구", dong: "을지로7가", category: "festival", name: "서울콘", startMonth: 12, endMonth: 1, addr: "서울특별시 중구 을지로 281 (DDP)", note: "DDP에서 열리는 연말 크리에이터 축제. 공연 시간과 예매는 공식 프로그램에서 확인하세요.", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=336", monthSource: "펀서울 festacode=336 — 2026 12.29–2027 1.1", confirmed: true },
  { id: "fs_564", gu: "마포구", category: "festival", name: "2027 카운트다운", startMonth: 12, endMonth: 12, addr: "서울특별시 마포구 양화로 (홍대 레드로드 R5~R6)", note: "홍대 레드로드에서 12월 31일 밤부터 1월 1일 새벽까지 열릴 예정인 새해 카운트다운", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=564", monthSource: "펀서울 festacode=564 — 2026 12.31", confirmed: true },
  //    · 2026 서울 한국춤 페스티벌 — 루틴(12-05 18시)이 찾았다. 펀서울(code 167·747·748·855 같은 행사)·관광공사 축제 정보가 같은 날짜·장소. 관람 무료.
  { id: "fs_167", gu: "중구", dong: "필동2가", category: "festival", name: "서울 한국춤 페스티벌", startMonth: 12, endMonth: 12, addr: "서울특별시 중구 퇴계로34길 28 (서울남산국악당·남산골한옥마을 천우각)", note: "한국 전통춤의 어제와 오늘을 한자리에서 — 공연·체험·전통공예 플리마켓", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=991", monthSource: "펀서울 festacode=991 · 한국관광공사 — 2026.12.7–12.8", confirmed: true },
  //    · 서울시향 미라클 서울 크리스마스 공연 — 루틴(12-07 18시)이 찾았다. 펀서울(code 354·358·765·796 같은 행사)·서울문화포털 12월 달력이 같은 날짜·장소. 관람 무료, 별마당 도서관은 쇼핑몰 안 열린 공간.
  { id: "fs_354", gu: "강남구", dong: "삼성동", category: "festival", name: "서울시향 크리스마스 공연 (별마당 도서관)", startMonth: 12, endMonth: 12, addr: "서울특별시 강남구 영동대로 513 코엑스몰 별마당 도서관", note: "서울시립교향악단이 거대한 책장 아래에서 여는 크리스마스 저녁 음악회", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=703", monthSource: "펀서울 festacode=703 · 서울문화포털 — 2026.12.12", confirmed: true },
  //    · 로맨틱한강 크리스마스 마켓 — 루틴(12-09 12시)이 찾았다. 펀서울 316·한강공원 누리집·서울시 한강 겨울 프로그램 자료가 같은 날짜. 시각은 13시/14시로 갈려 안 적는다. 입장 무료(파는 것은 먹거리·소품).
  { id: "fs_316", gu: "광진구", dong: "자양동", category: "festival", name: "로맨틱한강 크리스마스 마켓", startMonth: 12, endMonth: 12, addr: "서울특별시 광진구 자양동 뚝섬한강공원 (한강플플 자벌레·청담대교 하부)", note: "뚝섬 강가에 서는 크리스마스 마켓 — 푸드트럭, 버스킹, 포토존", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=415", monthSource: "펀서울 festacode=415 · 한강공원 누리집 · 서울시 한강 겨울 프로그램 — 2026.12.24–27", confirmed: true },
  //    · 커튼 콜 가든 겨울시즌 — 루틴(11-27 18시)이 찾았다. 펀서울·서울시 보도자료·헤럴드경제가 같은 기간. 야외 정원이라 입장권이 없다(파는 것은 간식·수공예품).
  { id: "fs_333", gu: "종로구", dong: "세종로", category: "festival", name: "커튼 콜 가든 겨울시즌", startMonth: 11, endMonth: 1, addr: "서울특별시 종로구 세종대로 175 세종문화회관 예술의 정원", note: "세종문화회관 뒤뜰 겨울마켓 — 붕어빵·뱅쇼 같은 겨울 간식, 수공예품, 산타 포토존", officialUrl: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=987", monthSource: "펀서울 festacode=987 · 서울시 보도자료 · 헤럴드경제 — 2026.11.17–2027.1.3 매일 11:00–21:00", confirmed: true },
];

interface AutumnRow {
  번호: number;
  구: string;
  이름: string;
  수종: string | null;
  길이: string | null;
  설명: string | null;
}

export const AUTUMN_ROADS: Place[] = (autumnRoads.길 as AutumnRow[])
  .filter((r) => r.구.endsWith("구"))
  .map((r) => ({
    id: `autumn_${r.번호}`,
    gu: r.구,
    category: "autumn" as const,
    name: r.이름,
    // 수종·길이를 앞에 둔다 — "갈까 말까"를 가르는 건 그 두 가지다.
    // 없는 칸은 지어내지 않고 그냥 빠진다.
    note: [
      [r.수종, r.길이].filter(Boolean).join(" · ") || null,
      r.설명,
    ]
      .filter(Boolean)
      .join(" — ") || undefined,
    confirmed: true,
  }));

/**
 * 🌙 **전통시장 야간·먹거리 축제** (2026-10-17).
 *
 * 사장님이 인스타 「10월 야간축제 달력」 화면 두 장을 보내 주셨다. 대조해 보니
 * **17곳 중 0곳**이 우리에게 있었다 — 우리 축제 533개 중 하나도 없었다.
 *
 * 🧭 왜 하나도 없었나 — **주최가 다르다.** 이건 **시장 상인회**가 여는 것이라
 *    우리 창구 넷(문화포털·펀서울·구청 보도자료 RSS·손으로)에 안 올라온다.
 *    구청 수집기는 같은 날에도 35건을 잡았는데 이 17개는 하나도 없었다.
 *    공공데이터포털에도 **전통시장 '행사 일정' 창구는 없다** — 시장 현황(위치·점포)뿐이다.
 *
 * 📌 근거는 **서울시 보도자료**다(2026-09-29, 「전통시장 야간·음식문화 활성화 지원사업」,
 *    12개 자치구 23곳). 그 보도자료를 **복수 매체가 같이 전한 것**을 근거로 적었다.
 *    ⚠️ 서울시 원문(mediahub.seoul.go.kr)은 **이 작업 환경에서 안 열린다**(DNS).
 *       그래서 원문을 직접 읽지는 못했다 — 기사 쪽을 근거로 적었다는 뜻이다.
 *
 * 🚫 **인스타 게시물은 근거로 쓰지 않았다.** 집계 계정이라 근거 등급이 블로그와 같다.
 *    단서로만 쓰고, 날짜·장소는 기사에서 다시 확인했다. 사진도 쓰지 않는다(저작권).
 *    · 실제로 **인스타와 기사가 엇갈린 것이 있다** — 인스타 「까맥축제 10/30~31」 ↔
 *      기사 「까치산시장 10/29~31」. **이름이 갈려서 인스타 이름은 안 썼다.**
 *
 * 🔢 **id 를 `nm_` 로 따로 매긴다.** `id()` 는 정의 순서로 번호를 주므로 여기서 쓰면
 *    뒤에 오는 자리의 번호가 밀린다. 번호가 밀리면 blog·photos·날짜 파일이 **남의
 *    항목을 물려받는다**(CLAUDE.md 🔀). 따로 매기면 그 위험이 아예 없다.
 *
 * 🏷️ **이름은 기사가 쓴 대로 「시장 이름 + 야시장」이다.** 강서 6곳은 기사가
 *    시장 이름만 주고 행사 제목은 안 줬다 — 없는 제목을 지어내지 않는다.
 */
export const FESTIVALS_NIGHT_MARKET: Place[] = [
  // ── 강서구 릴레이 야시장 6곳 (한 달에 걸쳐 차례로 연다)
  { id: "nm_1", gu: "강서구", category: "festival", name: "남부골목시장 야시장", startMonth: 10, endMonth: 10, note: "서울시 전통시장 야간·음식문화 축제", monthSource: "서울시 보도자료(2026-09-29) — 강서경제신문·한국사회복지저널·국제뉴스가 같이 전함", confirmed: true },
  { id: "nm_2", gu: "강서구", category: "festival", name: "화곡본동시장 야시장", startMonth: 10, endMonth: 10, note: "서울시 전통시장 야간·음식문화 축제", monthSource: "서울시 보도자료(2026-09-29) — 복수 매체", confirmed: true },
  { id: "nm_3", gu: "강서구", category: "festival", name: "송화벽화시장 야시장", startMonth: 10, endMonth: 10, note: "서울시 전통시장 야간·음식문화 축제", monthSource: "서울시 보도자료(2026-09-29) — 복수 매체", confirmed: true },
  { id: "nm_4", gu: "강서구", category: "festival", name: "방신전통시장 야시장", startMonth: 10, endMonth: 10, note: "서울시 전통시장 야간·음식문화 축제", monthSource: "서울시 보도자료(2026-09-29) — 복수 매체", confirmed: true },
  { id: "nm_5", gu: "강서구", category: "festival", name: "화곡중앙시장 야시장", startMonth: 10, endMonth: 10, note: "서울시 전통시장 야간·음식문화 축제", monthSource: "서울시 보도자료(2026-09-29) — 복수 매체", confirmed: true },
  { id: "nm_6", gu: "강서구", category: "festival", name: "까치산시장 야시장", startMonth: 10, endMonth: 10, note: "서울시 전통시장 야간·음식문화 축제", monthSource: "서울시 보도자료(2026-09-29) — 복수 매체. ⚠️ 인스타 집계에는 「까맥축제 10/30~31」로 적혀 있었는데 이름·날짜가 갈려 기사 쪽을 따랐다", confirmed: true },
  // ── 그 밖의 구
  { id: "nm_7", gu: "노원구", category: "festival", name: "상계중앙시장 야시장", startMonth: 10, endMonth: 10, note: "당현천 공공미술축제 「노원달빛산책」과 연계. 시장 먹거리·문화공연·체험", monthSource: "서울시 보도자료(2026-09-29) — 국제뉴스·파이낸셜뉴스", confirmed: true },
  { id: "nm_8", gu: "동작구", category: "festival", name: "잘~돼지 냉수육 축제", startMonth: 10, endMonth: 10, note: "남성역골목시장. 냉수육 먹거리존, 냉수육·수제 소스 만들기 체험", monthSource: "서울시 보도자료(2026-09-29) — 국제뉴스·파이낸셜뉴스", confirmed: true },
  { id: "nm_9", gu: "구로구", category: "festival", name: "개봉중앙골목시장 야식축제", startMonth: 10, endMonth: 10, note: "제3회. 개봉중앙 골목형상점가, 16~20시. 공연·체험·먹거리", monthSource: "구로구 보도자료 — 웹이코노미·산경일보·G밸리타임스가 같이 전함", confirmed: true },
];

// Keep the disputed event's detail URL, not a recommendation.
// Exact ended editions remain as archive detail URLs, not active recommendations.
const ENDED_EDITION_ARCHIVES: Record<string, Place> = {
  "tour_3439947": {"id":"tour_3439947","gu":"강남구","name":"강남 미디어 윈터페스타","addr":"삼성역 5번 출구·코엑스 일대","officialUrl":"https://www.gangnam.go.kr/board/B_000031/1075661/view.do?mid=ID01_0313","note":"2026년 강남아이즈 미디어 윈터페스타는 12월 3일~27일 12:00~22:00에 열렸으며 종료됐습니다. 이 페이지는 지난 회차 기록입니다.","startMonth":12,"endMonth":12,"category":"festival","city":"seoul","confirmed":true,"monthSource":"주최 기관 공식 지난 회차 기록"},
  "cf_364875": {"id":"cf_364875","gu":"종로구","name":"2026 국립경찰박물관 겨울방학 문화행사 '온 가족이 함께하는 드로잉 서커스쇼'","addr":"경찰박물관 4층 폴리스홀","officialUrl":"https://www.policemuseum.go.kr/pm_images/upload/2025drawingcircus3.png","note":"2026년 1월 31일 국립경찰박물관 드로잉 서커스쇼는 종료된 지난 회차입니다. 2027년 행사가 아닙니다.","startMonth":1,"endMonth":1,"category":"festival","city":"seoul","confirmed":true,"monthSource":"주최 기관 공식 지난 회차 기록"},
  "cf_357252": {"id":"cf_357252","gu":"종로구","name":"제22회 서울 아시테지 겨울축제","addr":"대학로극장 쿼드, 종로 아이들극장, NC문화재단, 한예극장","officialUrl":"https://assitejkorea.org/business_festival_winter_info.html","note":"제22회 서울 아시테지 겨울축제는 2025년 12월 26일~2026년 1월 4일 열렸으며 종료됐습니다. 2027년 겨울 일정으로 확인된 행사가 아닙니다.","startMonth":12,"endMonth":1,"category":"festival","city":"seoul","confirmed":true,"monthSource":"주최 기관 공식 지난 회차 기록"},
};
export const isArchivedFestival = (id: string) => id === "fs_564" || Object.prototype.hasOwnProperty.call(ENDED_EDITION_ARCHIVES, id);

const ALL_PLACES_RAW: Place[] = [
  ...FESTIVALS,
  ...MARKETS,
  ...FLOWERS,
  ...WALKS,
  ...HIKES,
  ...MUSEUMS,
  // 🆕 맨 뒤에 붙인다 — 위 주석 참고. 순서를 바꾸면 id 가 밀린다.
  ...FESTIVALS_ADDED,
  // 🌃 전망·야경. id() 를 쓰는 **마지막** 목록이다 — VIEWS 머리말 참고.
  ...VIEWS,
  // 📬 서울시 소식지에서 알게 된 행사. id() 를 쓰는 **진짜 마지막** 자리다.
  ...FESTIVALS_FROM_MAIL,
  ...FESTIVALS_FROM_FUNSEOUL,
  // 🌙 전통시장 야간·먹거리 축제. id 를 `nm_` 로 따로 매기므로 순서에 영향을 주지 않는다.
  ...FESTIVALS_NIGHT_MARKET,
  // 🍁 단풍길은 id 를 따로 매기므로 순서에 영향을 주지 않는다.
  ...AUTUMN_ROADS,
  // 🌊 부산 202곳. id 가 관광공사 contentId 라 **순서에 영향을 주지 않는다**
  //    (서울 id 304개와 하나도 안 겹치는 것을 확인했다).
  //    지금은 아래 launchScope 게이트가 **전부 걸러 낸다** — 화면에 한 곳도 안 나온다.
  //    일부러 그렇게 뒀다. 이유와 여는 법은 busanPlaces.ts 머리말에 있다.
  ...BUSAN_PLACES,
  // 🏙️ 서울 346곳 — 관광공사 자료를 **분류 코드**로 다시 갈라 찾아낸 것들이다.
  //    옛 이름 규칙으로는 어느 칸에도 못 들어가 그동안 통째로 빠져 있었다
  //    (절 36곳 · 성문과 옛 가옥 147곳 · 공원과 산책로 106곳).
  //    id 는 관광공사 contentId 라 순서에 영향을 주지 않고, 이미 있는 304곳과는
  //    **번호와 이름 둘 다로** 걸러 놨다(seoulPlaces.ts 머리말 참고).
  ...SEOUL_TOUR_PLACES,
  // 🏙️ 2026-10-01에 연 일곱 곳 — 제주·광주·대구·대전·경북(경주)·전북(전주)·강원.
  //    id 가 관광공사 contentId 라 순서에 영향을 주지 않는다. cityPlaces.ts 참고.
  ...CITY_PLACES_2026_10,
  // 🗺️ 2026-10-05에 연 일곱 — 인천·울산·세종·경기·충북·경남·전남 (2,837곳).
  //    이것으로 빈 칸이 있던 시·도가 (충남만 빼고) 사라진다. cityPlaces.ts 참고.
  ...CITY_PLACES_2026_10_05,
  // 🎪 전국 축제 357곳 (한국문화정보원). 🚨 **여기에 안 넣으면 한 곳도 안 보인다** —
  //    2026-10-05에 자료 파일만 만들고 빠뜨려 「화면 0곳」이 났던 것과 같은 자리다.
  ...CULTURE_FESTIVAL_PLACES.map((p) => p.id === "cf_414484" ? { ...p, note: "2027년 1월 16일 마술쇼, 1월 24일 드로잉 서커스쇼가 각각 14:00에 열립니다. 13:40까지 국립경찰박물관 4층 폴리스홀에 도착하세요. 매일 공연하거나 현장 접수하는 행사가 아닙니다. 1월 12일까지 공식 포스터의 공연별 QR코드로 신청하고, 추첨 결과는 1월 14일 17:00 이후 확인하세요.", officialUrl: "https://www.policemuseum.go.kr/pm_promotion_new/notice_view.asp?board_type=N&idx=3731" } : p),
  // 🛣️ 서울시 「관광거리」 128곳 (2026-10-03). 피맛골 · 명동거리 · 삼청동문화거리 ·
  //    논현동포차골목 · 먹자골목 여섯 군데 — 2026-09-14에 받아 두고 **앱에 넣는
  //    단계를 안 해서** 134곳 중 128곳이 잠들어 있었다.
  //    id 가 `sst_` + 서울시 열쇠라 순서에 영향을 주지 않는다. seoulStreets.ts 참고.
  //    ⚠️ 사진이 없으므로 **showsWithoutPhoto 면제가 없으면 한 곳도 안 보인다.**
  ...SEOUL_STREET_PLACES,
];

// scripts/fetch-coords.mjs가 채운 좌표를 덧씌운다 — seed.ts에 이미 직접 박아 둔
// 좌표(현재 5곳)는 그대로 두고, 없는 곳만 coords.json 값으로 채운다.
function withFetchedCoords(p: Place): Place {
  if (p.lat != null && p.lng != null) return p;
  // 이름을 함께 넘긴다 — id만 믿으면 seed에서 항목 하나만 지워도 그 뒤 좌표가
  // 통째로 남의 것이 된다(lib/coords.ts 주석: 2026-09-02에 7곳이 그랬다).
  const c = getCoords(p.id, p.name);
  return c ? { ...p, lat: c.lat, lng: c.lng } : p;
}

/**
 * 🏛️ **구청이 올린 올해 회차로 자리를 고친다** (2026-09-12).
 *
 * 🚨 이게 왜 필요했나 — 「서울라이트 한강 빛섬축제」는 **한강 6개 섬을 해마다
 *    순회**한다(난지·여의·선유도·서래·노들·뚝섬). 2025년은 뚝섬(광진구),
 *    **2026년은 노들섬(용산구)**. 우리 자료는 관광공사에서 받은 **작년 회차**라
 *    광진구 강변북로로 적혀 있었다 — 손님을 **한강 건너편**으로 보낼 뻔했다.
 *    사장님이 공식 사이트에서 직접 확인해 줬다: 「2026.10.2~10.11 · 노들섬」.
 *
 * 📌 **손으로 안 고친다.** 손으로 고치면 내년에 또 틀리고, 그때는 아무도 모른다.
 *    매일 아침 받아 오는 자료가 따라가게 둔다.
 *
 * ⚠️ 날짜만 고치고 자리를 그냥 두면 **「올해 날짜 · 작년 장소」**가 된다 —
 *    아무것도 안 적은 것보다 나쁘다. 그래서 **구·주소·좌표를 한 세트로** 바꾼다.
 *    (달 정보 startMonth·period 는 화면이 확정 날짜를 직접 쓰므로 건드리지 않는다.)
 */
function withGuFestival(p: Place): Place {
  if (p.category !== "festival") return p;
  const d = guFestivalDate(p.id);
  if (!d) return p;
  // 🚨 **구가 옮겨졌는데 예전 주소·좌표가 남으면 그게 제일 나쁘다.**
  //    처음 만들 때 딱 이 사고가 났다 — 곳 페이지에 이렇게 찍혔다:
  //      동네: 용산구   주소: 서울특별시 **광진구** 강변북로 2273 (자양동)
  //    한 카드가 서로 다른 말을 한다. 게다가 좌표가 남아 있으면 **길찾기 단추가
  //    작년 자리(뚝섬)로 보낸다** — 손님이 한강을 건너간다.
  //    그래서 구가 바뀌었는데 새 값이 없으면 **비운다.** 빈 칸이 틀린 값보다 낫다.
  const moved = !!d.gu && d.gu !== p.gu;
  const addr = d.place ?? (moved ? undefined : p.addr);
  const hasNewCoord = d.lat != null && d.lng != null;
  // 🔗 **공식 주소도 구청 것이 이긴다.**
  //    🐞 안 그러면 손님이 **작년 축제 페이지**로 간다. 실제로 그랬다 —
  //       관광공사가 등록해 둔 주소가 `bitseomfestival.com/2025/` 였다.
  //       구청이 올린 것은 올해 것(`bitseomfestival.com`)이다.
  //    여기서 한 번 고치면 카드 이름 링크·곳 페이지·기사 카드가 **다 같이** 따라온다 —
  //    화면마다 따로 고치면 잣대가 둘이 되고, 그러면 반쪽 적용이 생긴다.
  const official = guOfficialLink(d);
  return {
    ...p,
    gu: d.gu || p.gu,
    // 장소 이름이 「노들섬」처럼 짧아도 그게 주최 측이 적은 자리다. 예전 지번보다 낫다.
    addr,
    lat: hasNewCoord ? d.lat : moved ? undefined : p.lat,
    lng: hasNewCoord ? d.lng : moved ? undefined : p.lng,
    officialUrl: official ?? p.officialUrl,
  };
}

// ── 관광공사 자료와 합치기 (2026-09-01, 사용자 지시 "합치자") ──────────────
//
// 위 185곳은 사람이 25개 구를 직접 조사한 것이고, TOUR_PLACES는 관광공사에서 받은 269곳이다.
// 통째로 갈아엎지 않고 합치는 이유는 칸별로 강한 쪽이 다르기 때문이다 —
// 축제·시장·박물관·골목은 관광공사가 훨씬 많지만, **꽃길은 사람 조사가 30곳 대 2곳**이고
// 등산로(33 대 20)·산책로(27 대 21)도 사람 쪽이 많다. 어느 한쪽을 버리면 그만큼이 사라진다.
//
// 이름이 같은 곳은 10곳뿐이다(185곳의 5%). 그 10곳은 **사람이 적은 항목을 남기고**
// (note·축제 기간처럼 관광공사에 없는 정보가 붙어 있다), 관광공사 쪽에서는
// **사진과 좌표만 가져와 덧입힌다.**
function mergeWithTourPlaces(hand: Place[]): Place[] {
  const used = new Set<string>();
  const merged = hand.map((p) => {
    // 기호·공백을 털어낸 이름으로 맞춘다(+ 별명표). 왜 그런지는 tourPlaces.ts의
    // nameKey 주석 참고 — "<다다페스타>"가 두 장으로 뜨던 사고를 막는다.
    const t = findTourPlace(p.name);
    if (!t) return p;
    used.add(t.id);
    return {
      ...p,
      image: p.image ?? t.image,
      thumb: p.thumb ?? t.thumb,
      addr: p.addr ?? t.addr,
      lat: p.lat ?? t.lat,
      lng: p.lng ?? t.lng,
      // 사진 여러 장을 찾는 열쇠 — 안 들고 오면 합쳐진 곳만 사진이 한 장이 된다.
      tourContentId: p.tourContentId ?? t.tourContentId,
      // 사람이 적어 둔 공식 주소가 이긴다. 없을 때만 관광공사가 등록해 둔 것을 쓴다.
      officialUrl: p.officialUrl ?? t.officialUrl,
    };
  });
  return [...merged, ...TOUR_PLACES.filter((t) => !used.has(t.id))];
}

// 사람이 직접 찾아 넣은 사진(구청 공공누리 등)을 덧입힌다 — manual-photos.json.
// 관광공사에서 이미 사진을 받은 곳은 그대로 두고, 없는 곳만 채운다.
function withManualPhoto(p: Place): Place {
  if (p.image) return p;
  // 이름을 함께 넘긴다 — id만 믿으면 화면에 남의 집 사진이 뜬다
  // (lib/manualPhotos.ts 주석: 2026-09-02에 11곳이 그랬다).
  const m = getManualPhoto(p.id, p.name);
  return m ? { ...p, image: m.image, thumb: m.image, photoCredit: m.source } : p;
}

/**
 * 📷 **관광사진 갤러리(포토코리아) 사진을 대표 사진으로 올린다**
 * (사용자 지시 2026-09-04: "사진 있으면 여기 사진을 우선으로 띄워").
 *
 * 여기까지 와서도 사진이 없는 곳에만 붙인다 — 즉 **빈 자리만 채운다.**
 * 사람이 직접 확인해 넣은 사진(manual-photos)이나 관광공사 대표 이미지가
 * 이미 있으면 밀어내지 않는다. 갤러리에서 사진을 찾은 곳은 애초에 사진이
 * 하나도 없던 149곳 안에서 나온 것이라, 실제로 부딪힐 일도 없다.
 *
 * 이 한 줄로 그 곳들이 **사진 게이트를 통과해 화면에 다시 나타난다** —
 * 국립중앙박물관·남산·청계천·통인시장처럼 손님이 당연히 찾을 곳들이다.
 *
 * 나머지 사진은 galleryOf(lib/tourGallery.ts)가 뒤에 붙여 넘겨 볼 수 있게 한다.
 * 출처는 관광공사 그대로라 photoCredit을 따로 안 바꾼다(기본값이 한국관광공사다).
 */
function withGalleryPhoto(p: Place): Place {
  if (p.image ?? p.thumb) return p;
  const shots = galleryShotsFor(p.name, p.gu);
  if (!shots.length) return p;
  return { ...p, image: shots[0].url, thumb: shots[0].url };
}

// 🚨 사진 게이트 (사용자 결정 2026-09-01: "사진 없는장소 일단 가리기 앱에 안보이게",
// "이미지 채운 것은 보임으로").
//
// 사진이 없다는 건 대체로 덜 알려진 곳이라는 뜻이고, 목록에서 자리만 차지한다.
// 그래서 **사진이 있는 곳만 화면에 내보낸다.** 자료를 지우는 게 아니라 가리는 것이라,
// manual-photos.json에 사진을 한 줄 넣는 순간 그 곳은 다시 나타난다.
//
// ⚠️ 지금은 이 게이트로 443곳 중 179곳이 가려진다. 특히 **꽃길이 32곳 → 2곳**으로
// 준다(사람이 조사한 25개 구 꽃길에 사진이 없어서다). 하루 3곳씩 채우는 작업에서
// 꽃길을 먼저 채우면 열흘이면 되살아난다 — docs가 아니라 여기 적어 두는 이유는,
// 다음 세션이 "꽃길 탭이 왜 비었지?" 하고 자료가 없어진 줄 오해하지 않게 하기 위해서다.
function hasPhoto(p: Place): boolean {
  return Boolean(p.image ?? p.thumb);
}

/**
 * 🍁 **단풍길은 사진 게이트를 면제한다** (2026-09-14).
 *
 * 게이트를 건 이유는 "사진이 없으면 빈 상자가 남는다"였다. 그런데 단풍길은
 * 그 경우가 아니다 —
 *   · PlacePhoto 는 사진이 없으면 **아무것도 안 그리고 비켜선다**(null 반환).
 *     빈 상자가 남지 않는다.
 *   · 카드에 **수종 · 길이 · 서울시 한 줄 설명**이 들어간다.
 *     「은행나무 · 1.2km」는 흐릿한 사진 한 장보다 "갈까 말까"에 더 도움이 된다.
 *
 * 면제하지 않으면 107곳 중 **106곳이 사라진다.** 꽃길이 32곳 → 2곳으로 죽어
 * 칩까지 합쳐야 했던 그 일이 그대로 되풀이된다(위 주석 참고).
 *
 * ⚠️ 이건 "사진을 안 채운다"는 뜻이 아니다. 채우면 그대로 뜬다 —
 *    다만 사진이 붙을 때까지 **107곳을 숨기지는 않는다.**
 */
function showsWithoutPhoto(p: Place): boolean {
  // 🛣️ **이름만 있는 곳도 면제한다** (2026-10-03, 사장님: *"자료없는거 이름 만 넣고
  //    안내문구 넣어"*). 서울시 관광거리 128곳이 여기 걸린다.
  //
  //    위 단풍길과 같은 이유다 — PlacePhoto 는 사진이 없으면 아무것도 안 그리고
  //    비켜서므로 **빈 상자가 남지 않고**, 카드에는 **이름 · 자치구 · 지번 주소 ·
  //    안내 한 줄**이 들어간다. 「종로구 청진동 일대」는 없는 것보다 낫다.
  //
  //    면제하지 않으면 **128곳이 한 곳도 안 나온다.** 단풍길 107곳 중 106곳이
  //    그렇게 사라졌던 일이 그대로 되풀이된다.
  return p.category === "autumn" || p.nameOnly === true;
}

// 출시 범위 게이트(launchScope.ts) — 서울 외 지역이 seed.ts에 섞여 들어와도
// LAUNCH_REGIONS를 넓히기 전까지는 화면에 노출되지 않는다.
/**
 * 🚧 아직 못 채운 자리표시자는 화면에 내보내지 않는다.
 *
 * 이 파일 맨 위에 적어 둔 대로 `confirmed: false`는 "값"이 아니라 **빈 칸**이다.
 * 그런데 걸러 주는 곳이 없어서, 이름이 「확인 필요」인 항목 셋이 그대로 목록에
 * 섞여 있었다(2026-09-02 사용자가 158곳 목록을 훑다 잡았다). 사진이 없어 지금은
 * 가려져 있었을 뿐, 사진이 붙는 순간 손님 화면에 "확인 필요"가 떴을 것이다.
 *
 * 셋은 채우거나 지웠고, 앞으로 새 자리표시자를 적어 두더라도 여기서 막힌다.
 */
const isPlaceholder = (p: Place) => p.confirmed === false;

/**
 * 🌗 **두 칸에 걸치는 곳을 표에서 읽어 덧입힌다** — src/data/also-categories.json.
 *
 * 왜 표로 두나: 한강공원 넉 곳은 **기계가 만드는 파일**(seoul-places.json)에 있어
 * 거기 적으면 다음 실행에 덮어써진다. 사람이 정한 것은 사람 자리에 둔다.
 */
function withAlsoCategories(p: Place): Place {
  const row = (alsoCats as { 곳?: Record<string, { 더?: string[] }> })["곳"]?.[p.id];
  const 더 = row?.더?.filter((c) => c !== p.category) as Category[] | undefined;
  return 더?.length ? { ...p, alsoCategories: 더 } : p;
}

/**
 * 🔎 **그 곳이 이 칸들에 드나.** 대표 갈래 하나와 덧붙인 갈래를 함께 본다.
 *
 * 🚨 **잣대를 한 군데 둔다.** 구별 찾기와 근처 코스가 같은 함수를 쓴다 —
 *    따로 적으면 한쪽만 고쳐져 「산책에선 보이는데 야경에선 안 보이는」 반쪽이 생긴다.
 *    이 저장소가 이름 대조에서 여러 번 겪은 일이다.
 */
export function inCategories(p: Place, cats: readonly string[]): boolean {
  return cats.includes(p.category) || (p.alsoCategories?.some((c) => cats.includes(c)) ?? false);
}

const ALL_PLACES_PREP: Place[] = mergeWithTourPlaces(ALL_PLACES_RAW)
  .filter((p) => !isPlaceholder(p))
  // 🙈 사람이 "이건 안 내보낸다"고 정한 것(Place.hidden). 자료는 남아 있지만
  //    어느 화면에도 안 나온다 — 이유는 그 항목의 hidden에 적혀 있다.
  .filter((p) => !p.hidden)
  .filter((p) => isInLaunchScope(sidoOf(p.gu, p.city ?? "seoul")))
  .map(withFetchedCoords)
  // 🏛️ 구청이 올린 올해 회차가 **좌표까지 이긴다** — 위 주석 참고.
  //    withFetchedCoords 뒤에 둔다: 저쪽은 빈 칸만 채우고, 이쪽은 덮어쓴다.
  .map(withGuFestival)
  .map(withManualPhoto)
  .map(withGalleryPhoto)
  // 🌗 두 칸에 걸치는 곳 — withAlsoCategories 주석 참고.
  .map(withAlsoCategories);

/**
 * 📝 **사진이 없어도 글자 카드로 내보낸다** (2026-10-26, 사장님: *"텍스트로 채워 /
 *    이미지 없어도 번역도"*).
 *
 * 그때까지 사진 게이트로 가려진 곳이 전국 **521곳**(서울 205)이었다 — 강남페스티벌·
 * 정동야행·가락시장·양재천 벚꽃길이 「동네」 화면에서 통째로 빠져 있었다. 단풍길·
 * 이름만 있는 곳과 같은 이유로 빈 상자는 남지 않는다(PlacePhoto 가 비켜선다). 카드에는
 * 이름·구·주소·설명이 12개 언어로 들어간다 — 521곳 모두 영어 이름이 이미 있었다.
 *
 * 🚨 **같은 곳이 두 장 되는 것만 막는다.** 가려져 있던 곳 중에는 사진 있는 곳과
 *    **같은 구·같은 이름**이 있었다(정동길·삼청동길·여의서로·국립서울현충원·
 *    오대호 아트팩토리 — 열어 보니 곳 페이지 제목이 겹쳐 배포 검사가 막았다).
 *    사진 없이 새로 나오는 쪽이 이미 있는 이름과 겹치면 **새로 나오는 쪽을 뺀다.**
 *    이미 보이던 곳끼리의 겹침은 건드리지 않는다 — 이 변경의 몫이 아니다.
 *
 * ⚠️ 사진 채우기는 그대로 한다 — 채우면 그날부터 사진이 붙는다(manual-photos.json).
 */
const shownBefore = (p: Place) => hasPhoto(p) || showsWithoutPhoto(p);

/**
 * 📝 **설명이 없는 곳에 관광공사 소개글의 첫 문장을 붙인다** (tour-overview.json).
 *    글자 카드로 나온 곳 중 415곳이 설명 한 줄도 없었다 — 이름·구만으로는 무엇을 하는
 *    곳인지 모른다. 사람이 적은 note 가 있으면 그대로 둔다. 이름이 달랐던 줄(이름다름)은
 *    쓰지 않는다 — 남의 곳 설명이 붙는다. 50곳씩 받는다(Actions → Fetch tour overview).
 */
const OVERVIEW = (tourOverview as { 곳?: Record<string, { name?: string; short?: string; 이름다름?: boolean; 안씀?: string }> })["곳"] ?? {};
function withOverview(p: Place): Place {
  if (p.note) return p;
  const o = OVERVIEW[p.id];
  // 「안씀」 — 사람이 읽고 뺀 줄(이유가 그 칸에 적혀 있다). 홍보 문구·추측·남의 곳 이야기.
  if (!o?.short || o.이름다름 || o.안씀 || nameKey(o.name ?? "") !== nameKey(p.name)) return p;
  return { ...p, note: o.short };
}
const twinKey = (p: Place) => `${p.city ?? "seoul"}|${p.gu}|${nameKey(p.name)}`;
function withTextOnlyPlaces(list: Place[]): Place[] {
  const taken = new Set(list.filter(shownBefore).map(twinKey));
  return list.filter((p) => {
    if (shownBefore(p)) return true;
    const k = twinKey(p);
    if (taken.has(k)) return false;
    taken.add(k);
    return true;
  });
}
/** 🙈 사람이 「관광 앱에 안 맞다」고 정한 곳 — place-hide-list.json (이유가 거기 적혀 있다). */
const HIDE = (hiddenPlaces as { 곳?: Record<string, string> })["곳"] ?? {};
export const ALL_PLACES: Place[] = withTextOnlyPlaces(ALL_PLACES_PREP.filter((p) => !HIDE[p.id] && !isArchivedFestival(p.id))).map(withOverview);
export const ARCHIVED_FESTIVALS: Place[] = [
  ...FESTIVALS_FROM_FUNSEOUL.filter((p) => p.id === "fs_564"),
  ...Object.values(ENDED_EDITION_ARCHIVES).map((archive) => ({
    ...ALL_PLACES_PREP.find((p) => p.id === archive.id), ...archive,
  })),
];
const SHOWN_IDS = new Set(ALL_PLACES.map((p) => p.id));

/** 사진이 없어 가려진 곳 — 2026-10-26 부터는 이름이 겹쳐 빠진 쌍둥이만 남는다. */
export const HIDDEN_NO_PHOTO: Place[] = mergeWithTourPlaces(ALL_PLACES_RAW)
  .filter((p) => !isPlaceholder(p))
  // 🙈 사람이 "이건 안 내보낸다"고 정한 것(Place.hidden). 자료는 남아 있지만
  //    어느 화면에도 안 나온다 — 이유는 그 항목의 hidden에 적혀 있다.
  .filter((p) => !p.hidden)
  .filter((p) => isInLaunchScope(sidoOf(p.gu, p.city ?? "seoul")))
  .map(withManualPhoto)
  .map(withGalleryPhoto)
  // 🌗 가려진 곳도 **같은 손질을 거친다.** 여기만 빼 두면 「표에는 적혀 있는데
  //    곳에는 안 붙은」 어긋남이 생기고, 사진이 붙어 화면에 나오는 날
  //    조용히 달라진다. 두 목록은 같은 줄로 만든다.
  .map(withAlsoCategories)
  // 🍁 단풍길은 "사진 없어 가려진 곳"이 아니다(이미 화면에 나온다).
  //    여기 섞이면 '하루 3곳 채우기' 목록이 107곳으로 불어나 쓸모가 없어진다.
  .filter((p) => !hasPhoto(p) && !showsWithoutPhoto(p))
  // 📝 2026-10-26 부터 사진 없는 곳도 글자 카드로 나온다(withTextOnlyPlaces).
  //    그래서 여기 남는 것은 **이름이 겹쳐 빠진 쌍둥이**뿐이다.
  .filter((p) => !SHOWN_IDS.has(p.id));

/**
 * 계절 화면(「봄 여름 가을 겨울 그리고 서울」)이 쓰는 축제 전체.
 *
 * 🚨 여기에는 **사진 게이트를 걸지 않는다** — 위 ALL_PLACES와 다른 점이다.
 * 사진 없는 곳을 가리기로 한 것은(2026-09-01) 장소 카드 이야기였다. 거기서는
 * 사진이 없으면 빈 상자가 남지만, 축제 카드는 사진이 없으면 **계절 일러스트**
 * (SeasonArt)가 대신 그려져 빈 자리가 안 생긴다.
 * 게다가 사진이 있는 축제는 관광공사에서 온 57곳뿐이고 그게 전부 9~12월이라,
 * 게이트를 걸면 **봄·여름이 통째로 비어 버린다**(2월 4곳·4월 3곳·5월 4곳이 전부
 * 사람이 조사한 것이다).
 *
 * 예전에는 이 화면이 seed.ts의 FESTIVALS 33곳만 봤다. 관광공사 축제 57곳은
 * ALL_PLACES 안에 들어 있었는데 어느 화면도 안 그려서 **통째로 안 보이고 있었다.**
 */
export const ALL_FESTIVALS: Place[] = (() => {
  // ⚠️ 위의 mergeWithTourPlaces를 그대로 쓰면 안 된다 — 그 함수는 안 쓰인 관광공사
  // 자료를 **전부**(시장·박물관·골목까지) 뒤에 붙인다. 여기서는 축제만 골라 합친다.
  const tourFestivals = TOUR_PLACES.filter((p) => p.category === "festival");
  // 🔁 축제도 같은 열쇠를 쓴다 — 여기만 옛 방식으로 두면 축제에서만 카드가 두 장
  // 뜬다(실제로 성북거리문화축제가 그랬다). 잣대가 둘이면 반쪽만 고쳐진다.
  const byName = new Map(tourFestivals.map((p) => [nameKey(p.name), p]));
  const used = new Set<string>();
  // 🆕 나중에 들인 축제(FESTIVALS_ADDED)도 여기 들어와야 계절·달 화면에 뜬다.
  //    ⚠️ 빼먹으면 **자료는 있는데 어느 화면에도 안 나온다** — 관광공사 축제 57곳이
  //       예전에 그랬다(이 함수 맨 위 주석). 같은 실수를 되풀이하지 않는다.
  const merged = [...FESTIVALS, ...FESTIVALS_ADDED, ...FESTIVALS_FROM_MAIL, ...FESTIVALS_FROM_FUNSEOUL].map((p) => {
    const t = findTourPlace(p.name) ?? byName.get(nameKey(p.name));
    if (!t || t.category !== "festival") return p;
    used.add(t.id);
    // 사람이 적은 값이 이긴다 — note·기간처럼 관광공사에 없는 것이 붙어 있고,
    // 달도 사람이 근거를 확인해 적은 것이다. 관광공사에서는 빈 칸만 채워 온다.
    return {
      ...p,
      image: p.image ?? t.image,
      thumb: p.thumb ?? t.thumb,
      addr: p.addr ?? t.addr,
      lat: p.lat ?? t.lat,
      lng: p.lng ?? t.lng,
      startMonth: p.startMonth ?? t.startMonth,
      endMonth: p.endMonth ?? t.endMonth,
      period: p.period ?? t.period,
      // 🔒 관광공사 축제 창구에서 온 달은 그 자체가 근거다 — 하루 한 번 대조되므로
      //    사람이 따로 적지 않아도 통과시킨다(monthSource 주석 참고).
      monthSource: p.monthSource ?? (t.startMonth != null ? "한국관광공사 축제 창구" : undefined),
      tourContentId: p.tourContentId ?? t.tourContentId,
      // 사람이 적어 둔 공식 주소가 이긴다. 없을 때만 관광공사가 등록해 둔 것을 쓴다.
      officialUrl: p.officialUrl ?? t.officialUrl,
    };
  });
  // 🏙️ **서울 밖 도시의 축제** — 부산·경기·전북… 이들은 위 어느 줄에도 안 들어 있었다.
  //    FESTIVALS 는 서울 것이고, tourFestivals 는 **서울 관광공사 자료**(TOUR_PLACES)다.
  //    부산·일곱 도시·일곱 도시는 따로 들어오는 목록이라 **축제 화면에 한 곳도 안 떴다.**
  //
  //    🚨 2026-10-08에 숫자를 세다가 찾았다. 곳 목록에는 76곳이 멀쩡히 있어서
  //       「동네 → 축제」 칩에서는 보였다 — 그래서 **아무도 몰랐다.**
  //       비어 있던 것은 계절·달 화면 하나뿐이었고, 그 화면은 조용히 "없다"고만 말했다.
  //       이 함수 맨 위 주석이 경고하던 바로 그 일이 **다시** 일어난 것이다.
  //
  //    ⏳ 들어와도 **달이 없으면 달 화면에는 안 뜬다**(opensIn 이 거른다).
  //       76곳 전부 달이 비어 있다 — 관광공사 축제 날짜가 2025년에 멈춰 있어서다.
  //       그래서 화면 쪽에 **「날짜가 아직 안 적힌 축제」 자리**를 따로 뒀다.
  //       지어내서 아무 달에나 넣지 않는다.
  const 서울밖축제 = ALL_PLACES_RAW.filter(
    (p) => p.category === "festival" && ((p.city ?? "seoul") !== "seoul" || p.id === "cf_414484"),
  );
  const 이미있음 = new Set([...merged, ...tourFestivals].map((p) => p.id));
  return [
    ...merged,
    ...tourFestivals.filter((t) => !used.has(t.id)),
    ...서울밖축제.filter((p) => !이미있음.has(p.id)),
  ];
})()
  .filter((p) => !isPlaceholder(p) && !isArchivedFestival(p.id))
  // 🙈 사람이 "이건 안 내보낸다"고 정한 것(Place.hidden). 자료는 남아 있지만
  //    어느 화면에도 안 나온다 — 이유는 그 항목의 hidden에 적혀 있다.
  .filter((p) => !p.hidden)
  .filter((p) => isInLaunchScope(sidoOf(p.gu, p.city ?? "seoul")))
  // 🔒 **달의 근거가 없는 축제는 안 내보낸다** (사용자 지시 2026-09-02:
  //    "부정확한건 가리고 서치가 맞을때 개시").
  //
  //    같은 날 두 곳의 달이 틀린 것을 찾았다 — 한성백제문화제는 10월로 적혀
  //    있었지만 두 해 다 9월이었고, 허준축제는 9월로 적혀 있었지만 그건
  //    사전행사였다. 둘 다 **근거 없이 적힌 값**이었고 아무것도 그걸 막지 못했다.
  //
  //    이 화면은 "몇 월에 뭐가 있나"를 보는 곳이라, 달이 틀리면 화면 전체가
  //    거짓말이 된다. 근거를 확인해 monthSource에 적으면 그날부터 다시 나온다.
  //    가려진 목록은 `npm run festival-todo`로 본다.
  .filter((p) => p.startMonth == null || p.monthSource)
  .map(withFetchedCoords)
  // 🏛️ 구청이 올린 올해 회차가 **좌표까지 이긴다** — 위 주석 참고.
  //    withFetchedCoords 뒤에 둔다: 저쪽은 빈 칸만 채우고, 이쪽은 덮어쓴다.
  .map(withGuFestival)
  .map(withManualPhoto)
  .map(withGalleryPhoto);

export const CATEGORY_META: Record<
  Category,
  { label: string; icon: string; iconImage?: string; color: string }
> = {
  festival: { label: "축제", icon: "🎪", color: "var(--festival)" },
  market: { label: "시장", icon: "🏮", iconImage: "icons/categories/market.png", color: "var(--market)" },
  flower: { label: "꽃길", icon: "🌸", iconImage: "icons/categories/flower.png", color: "var(--flower)" },
  walk: { label: "산책로", icon: "🚶", iconImage: "icons/categories/walk.png", color: "var(--walk)" },
  hike: { label: "둘레길", icon: "🥾", iconImage: "icons/categories/hike.png", color: "var(--hike)" },
  museum: { label: "박물관", icon: "🏛", iconImage: "icons/categories/museum.png", color: "var(--museum)" },
  // 전용 아이콘 이미지는 아직 없다 — 만들기 전까지 이모지로 둔다(icons/categories/ 참고).
  street: { label: "골목·거리", icon: "🍢", color: "var(--street)" },
  // 🏬 상가·몰·아울렛 (2026-09-12). 색은 골목·거리와 같은 칸을 쓴다 —
  //    새 색을 만들면 12개 언어 화면·지도·카드를 다 다시 봐야 한다.
  //    ⚠️ 전용 아이콘 이미지는 아직 없다. 만들 때까지 이모지로 둔다.
  shop: { label: "상가", icon: "🏬", color: "var(--street)" },
  // 🍁 단풍길 (2026-09-14). 서울시 「서울 단풍길」 107곳.
  //    전용 색 --autumn 을 네 테마 블록 모두에 넣어 뒀다(tokens.css).
  //    ⚠️ 전용 아이콘 이미지는 아직 없다. 만들 때까지 이모지로 둔다.
  autumn: { label: "단풍길", icon: "🍁", color: "var(--autumn)" },
  // 🌊🛕🌃 부산을 열면서 들어온 셋 (2026-09-16).
  //    색은 tokens.css 에 **비어 있던 색상각**을 재서 새로 넣었다 —
  //    작은 칩에서 색이 비슷하면 손님은 둘을 같은 것으로 본다.
  //    ⚠️ 전용 아이콘 이미지는 아직 없다. 만들 때까지 이모지로 둔다.
  temple: { label: "절·사찰", icon: "🛕", color: "var(--temple)" },
  beach: { label: "바다·해변", icon: "🌊", color: "var(--beach)" },
  view: { label: "전망·야경", icon: "🌃", color: "var(--view)" },
};
