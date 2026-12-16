export type Language = 'ko' | 'en' | 'ja' | 'zh' | 'zh-TW' | 'vi' | 'es' | 'fr' | 'de' | 'ru' | 'id' | 'th';

export interface Translations {
  // Header & navigation
  themeSwitchLabel: string;
  searchLabel: string;
  notificationLabel: string;
  homeTab: string;
  calendarTab: string;
  savedPlacesTab: string;
  saveLabel: string;
  unsaveLabel: string;
  savedEmptyTitle: string;
  savedEmptyBody: string;
  savedOnThisPhone: string;
  /**
   * 🪪 **가입이 필요 없다는 안심 신호** — 화면 맨 아래 소개 한 줄(.app-note).
   *
   * 💸 **「평생 무료」를 2026-10-17에 떼어 냈다** (사장님: *"5번은 가입없음 만해"*).
   *    점검서가 짚은 자리다 — 앱이 무료라는 말이 **행사·장소도 다 무료**라는 뜻으로
   *    읽힌다. 실제로는 입장료가 있는 곳이 섞여 있다(seed.ts 의 note 에 곳마다
   *    「무료」가 따로 적혀 있는 이유가 그것이다).
   *    · 🚨 **정책이 바뀐 게 아니다.** 앱은 여전히 평생 무료·가입 없음·결제 없음이다
   *      (2026-09-04 사장님 결정). **화면에서 말하지 않기로 한 것**이다.
   *    · 사장님은 2026-09-05에도 *"대표 이름 있는데 평생 무료 이런 것도 별로야"* 라고
   *      하신 적이 있다 — 같은 결이다.
   *    · 열쇠 이름도 `freeNoSignup` → `noSignup` 으로 바꿨다. 이름에 free 가 남아 있으면
   *      다음 사람이 또 무료라고 적는다.
   */
  noSignup: string;

  // 🗺️ 도시 고르는 칸 (CityPicker.tsx)
  //    도시 **이름 자체**는 여기 안 넣는다 — cities.ts 의 ko/en 을 쓴다.
  //    17곳 × 12언어 = 204칸을 손으로 채우면 반드시 어긋난다. 로마자 표기는
  //    한국 안내판에 실제로 쓰는 것이라 어느 나라 손님에게도 통한다.
  cityPickerTitle: string;
  /** 📍 머리줄 아래 「지금 보는 도시」 칸의 작은 글씨. **짧게** — 세 칸이 한 줄에 선다(CityCard.tsx). */
  cityCardLabel: string;
  cityPickerNote: string;
  cityGroupBig: string;
  cityGroupProvince: string;
  cityReady: string;
  citySoon: string;
  cityLater: string;
  /** ▶️ 유튜브 사용법 영상 카드에 적히는 말 (VideoCard.tsx) */
  watchVideo: string;
  /** 🌤️ 날씨 칸에 적히는 짧은 말 — 누르면 「비 와도 갈 곳」이 열린다 (WeatherCard.tsx) */
  rainyDay: string;
  installTitle: string;
  installBody: string;
  installBodyIos: string;
  installAction: string;
  installDismiss: string;
  settingsTab: string;

  // Monthly Festival Panel
  monthlyEditorLabel: string;
  monthlyTitle: (month: number) => string;
  noFestivalsMessage: (month: number) => string;
  /** 🈳 **열리는 것은 맞는데 올해 날짜를 아직 못 확인한 축제.** 지어내서 아무 달에나
   *  넣지 않고 달력 아래에 따로 모아 둔다 — 서울 밖 76곳이 전부 이 꼴이다. */
  /** 🚗 옆 지역(이웃 시·도) 축제 묶음의 제목. 지방 달 칸의 37%가 비어 만들었다. */
  nearbyFestivalsTitle: (count: number) => string;
  nearbyFestivalsNote: string;
  undatedFestivalsTitle: (count: number) => string;
  undatedFestivalsNote: string;
  /** 🗓️ 오늘 · 이번 주말 · 이번 주 칩과 그 목록의 안내 (요청서 2026-10-20 ②). 확정 날짜가 있는 행사만 넣는다. */
  whenToday: string;
  whenWeekend: string;
  whenWeek: string;
  whenListNote: (count: number) => string;
  whenEmpty: string;
  whenSeeMonth: string;
  /** ⏳ 2주 넘게 이어지는 행사 묶음 — 그 기간 중 매일 여는지 모른다. */
  whenLongTitle: (count: number) => string;
  whenLongNote: string;
  /** 🧭 메인 맨 위 바로가기 4칸 (요청서 2026-10-20 「메인 화면 개편」). 글자로 쓴다 — 아이콘만으로는 못 알아본다. */
  quickNear: string;
  quickWeekend: string;
  quickToday: string;
  quickWalk: string;
  quickNavLabel: string;
  /** 🎪 추천 축제 팝업 (RecommendPopup.tsx) */
  recTitle: string;
  recNext: string;
  recClose: string;
  recSkipToday: string;
  recDatesMayChange: string;
  /** ⏳ 올해 회차가 끝난 축제 카드에 붙는 띠. 감추지 않고 흑백으로 남긴다. */
  festivalEndedThisYearLabel: string;
  /** 📍 축제가 제 사진이 없어 **장소 사진**을 빌렸을 때 사진 위에 적는 줄. */
  venuePhotoCredit: (place: string) => string;
  photoCredit: string;
  /** 사진이 여러 장일 때 그 자리를 눌러 넘길 수 있다고 알려 주는 말(화면에 안 보이고 읽어 주는 용). */
  morePhotos: (count: number) => string;

  // 🔀 맨 위 화면 전환 단추(HomeSwitch). 자리가 좁으니 **한두 낱말**로 짧게 적는다.
  /** 계절 화면 — 「봄 여름 가을 겨울 그리고 서울」 쪽 */
  viewSeason: string;
  /** 동네 화면 — 육각 지도로 구를 고르는 쪽 */
  viewDistrict: string;
  /**
   * 🗄️ **지금은 안 쓴다.** 「계절 | 동네」 옆 세 번째 칸으로 넣었다가 되돌렸다
   * (사장님: "비는 어쩌다 오는데 두 번째 줄은 너무 과하고"). 비 오는 날은
   * 머리줄 ☂️ 로 갔다(App.tsx).
   *
   * 🚨 **그래도 지우지 않는다.** 12개 언어가 채워진 칸이라, 지우면 되살릴 때
   *    12개를 다시 번역해야 한다. 감춘 검색·알림 문구를 남겨 둔 것과 같은 이유다.
   *    ⚠️ 짧게 유지할 것 — 탭에 쓰면 한 줄에 셋이 들어간다.
   */
  viewRainy: string;

  // District Explorer
  exploreNowLabel: string;
  exploreTitle: string;
  /**
   * 👆 **육각 지도 바로 위**에 붙는 한 줄 (2026-09-05 사장님: "동네지도 사용 은
   * 어떤건지 한번에 이해하기 힘들수도 있다는 생각이 드네").
   *
   * 설명은 원래도 있었는데 **지도 아래**에 있었다. 벌집을 다 지나친 다음에야
   * 나오니, 헷갈릴 사람은 이미 헷갈린 뒤였다. 안내는 **막히기 전에** 보여야 한다.
   *
   * 그래서 한 문장을 둘로 갈랐다 — 「누르면 나온다」는 지도 위로 올리고,
   * 색 설명(진한 색·옅은 색)은 그 색이 보이는 지도 아래에 남긴다.
   * 각자 설명하는 것 옆에 두는 것이다.
   */
  tapDistrictHint: string;
  mapDisclaimerStart: string;
  mapDisclaimerBold: string;
  mapDisclaimerEnd: string;
  noPlacesInDistrictMessage: (gu: string) => string;
  flowerBloomDisclaimer: string;
  mapAppNote: string;
  /** 지도가 화면 밖으로 나갔을 때 뜨는 "지도로 돌아가기" 버튼 */
  backToMap: string;
  /** 지도 버튼 이름. 두 회사가 정한 공식 표기를 쓴다 — 지어내지 않는다. */
  kakaoMapLabel: string;
  naverMapLabel: string;

  // 계절 화면 「봄 여름 가을 겨울 그리고 서울」
  /** 표지 아랫줄 — "그리고 서울". 윗줄의 계절 넷은 seasonNames를 그대로 쓴다. */
  seasonTitleAnd: string;
  seasonNames: Record<string, string>;
  seasonSubtitle: (season: string, month: string, count: number) => string;
  themeAll: string;
  themeLabels: Record<string, string>;
  /** "10월 중순" — 정확한 날짜는 일부러 안 적는다(Place.period 주석 참고) */
  monthPeriod: (month: string, period: "early" | "mid" | "late") => string;
  /**
   * 🗓️ 축제 목록 맨 위 안내 한 줄.
   *
   * 세 가지가 **다 들어가야 한다** (2026-09-12 사장님 지적:
   * "축제가 고지가 몇일전에 올라오거나 하니 정확한 정보 확인하라고"):
   *   ① 날짜는 해마다 바뀐다
   *   ② **확정 일정은 며칠 전에야 공지되기도 한다** ← 이게 빠져 있었다
   *   ③ 가기 전에 공식 안내에서 확인하라
   *
   * ②가 왜 필요한가 — 우리가 「9월」이라고만 적어 둔 것을 손님은 **우리가 대충
   * 적었다**로 읽는다. 사실은 주최 측도 아직 안 정한 것이다. 그 사정을 말해 줘야
   * 손님이 「그럼 언제 다시 봐야 하나」를 안다.
   * 같은 문장이 곳 페이지에도 있다 — scripts/lib/page-strings.ts 의 datesShift.
   */
  festivalDateDisclaimer: string;
  /** 🚨 **자료를 보여 주는 화면에는 이 줄이 있어야 한다** (사장님 지시 2026-09-26:
   *  "자료도 100 프로 믿을수 없으니 안내문 필수야"). 우리가 모아 둔 값이라 틀릴 수 있다. */
  dataMayBeWrong: string;
  /**
   * ⚠️ 열리는 달이 해마다 옮겨 다니는 축제에만 붙는 안내.
   * months에는 걸린 달이 그 언어로 들어온다("9월 · 10월").
   * **그해에는 둘 중 한 달만 열린다**는 뜻이 반드시 드러나야 한다 — 이 줄이 없으면
   * 9월에 온 손님이 그해 10월 축제를 보러 헛걸음한다.
   */
  festivalMonthVaries: (months: string) => string;
  /**
   * 🌸 **꽃 축제**에만 붙는 안내. 벚꽃·장미는 그 해 날씨에 따라 피는 때가 달라져
   * 주최 측도 날짜를 미리 못 박는다. 위 festivalMonthVaries와 뜻이 다르다 —
   * 이쪽은 달이 아니라 **날짜가** 꽃 따라 움직인다.
   *
   * 카드에 한 줄로 들어가므로 짧게. 자세한 설명은 목록 위 안내(flowerBloomDisclaimer)에 있다.
   */
  festivalBloomVaries: string;
  /**
   * 🔎 날짜 옆에 붙는 **작은 링크** 글자. 누르면 그 축제의 네이버 검색으로 간다.
   *
   * 사용자 지시(2026-09-02): "날짜에 너무 신경쓰지말고 네이버 링크 달아서 직접
   * 확인해야한다 / 달라질수있다 작게적어".
   *
   * 우리가 적어 둔 달은 **어느 철에 열리나**를 보여 줄 뿐이고, 그해 날짜는
   * 주최 측 사정으로 바뀐다. 손님이 한 번만 눌러 지금 날짜를 볼 수 있어야 한다.
   * 자리를 많이 먹지 않게 한두 낱말로.
   */
  festivalCheckDates: string;
  /**
   * 🏛️ 구청이 확정 일정을 올린 축제에만 붙는 두 줄 (2026-09-12).
   *
   * 사장님 지시: "항상 공식 페이지 링크 주고 직접 확인 가능하게"
   * 우리가 「10월 2일~11일」이라고 단정해 놓고 근거를 안 보여 주면, 우리가 틀렸을 때
   * 손님이 확인할 길이 없다. **확정 날짜와 공식 링크는 늘 한 세트로 나간다.**
   *
   * org 에는 「서울시청」·「구로구청」처럼 **한국어 기관 이름**이 그대로 들어온다.
   * 번역하지 않는다 — 역 이름(안국역 3호선)과 같은 이유로, 손님이 현지에서
   * 그대로 보여 주고 물어볼 수 있어야 한다.
   */
  festivalOfficialNotice: string;
  festivalConfirmedBy: (org: string) => string;
  /**
   * 🖼️ **사진이 없는 축제 카드**에 붙는 한 줄 설명 (사용자 지시 2026-09-04:
   * "이미지가 사용권한이 없어서 홈페이지 링크로 연결합니다 라든가").
   *
   * 왜 필요한가 — 80곳 중 24곳은 관광공사에 사진 자료가 아예 없다. 구청 보도자료
   * 사진은 공공누리 제2·4유형이라 우리가 쓸 수 없고, 블로그·인스타 사진은 더더욱
   * 안 된다. 그래서 **빈 자리에 아무 말 없이 그림만 그려 두면** 손님은 "앱이
   * 부실하다"고 읽는다 — 이유를 적으면 "권리를 지키는 앱"으로 읽힌다.
   *
   * 카드 한 줄에 들어가므로 짧게. 마지막은 늘 "이름을 누르면 공식 안내로 간다"로
   * 끝난다 — 이 줄의 목적은 변명이 아니라 **다음 행동을 알려 주는 것**이다.
   */
  festivalNoPhoto: string;
  /**
   * 📝 **이름과 자리밖에 없는 곳**에 붙는 한 줄 (사장님 지시 2026-10-03:
   * *"자료없는거 이름 만 넣고 안내문구 넣어"*).
   *
   * 서울시 「관광거리」 128곳이 여기 걸린다. 서울시가 등록한 것은 **이름 · 자치구 ·
   * 법정동 · 지번 주소**뿐이고, 사진 · 소개 글 · 영업시간은 **자료가 없다.**
   * 지어내지 않고 빈 칸으로 두는 대신 이 한 줄을 띄운다 —
   * 아무 말 없이 이름만 두면 손님은 "앱이 부실하다"고 읽고,
   * 이유를 적으면 "지어내지 않는 앱"으로 읽는다.
   *
   * `festivalNoPhoto` 와 같은 결이다. 끝은 늘 **다음 행동**으로 — 변명이 아니다.
   */
  /**
   * 🤖 **AI 가 만든 그림**에 붙는 구석 글자 (사장님 지시 2026-10-17:
   * *"ai제작 문구도 구석에 얼마나 작게 넣을지 포함"*).
   *
   * 사진이 없는 607곳(8%)에 갈래별 그림을 띄운다. **그 곳의 사진이 아니다** —
   * 같은 갈래의 곳들이 같은 그림을 쓴다. 그래서 밝히지 않으면 손님이 그 곳
   * 풍경으로 읽는다. 값이 틀린 것과 같은 줄이다.
   *
   * 📐 자리·크기는 사진 출처와 **같은 칩**을 쓴다(.fc-photo-credit) —
   *    오른쪽 아래, 9px, 흰 글자 85%, 검정 45% 알약. 밝은 사진에서도 읽힌다.
   * 🚫 **그림 안에 구워 넣지 않는다** — ① AI 가 한글을 거의 못 쓴다
   *    ② 한국어로 박으면 12개 언어 손님 화면에 한국어가 남는다
   *    ③ 문구를 바꾸려면 그림을 다 다시 만들어야 한다.
   */
  aiImageNote: string;
  nameOnlyNote: string;
  /**
   * 🥾 **등산·산에 붙는 한 줄** (사장님 지시 2026-10-17: *"추측없고 사실만
   * 모르면 표기안하고 안내문구"*).
   *
   * 왜 `nameOnlyNote` 를 그대로 못 쓰는가 — 그 줄은 **"서울시에 등록된"**이라고
   * 출처를 말한다. 서울시 관광거리 114곳에는 맞지만, 등산 408곳에는 **부산 금정산·
   * 가덕도 연대봉처럼 서울시와 무관한 곳**이 섞여 있다. 그 줄을 붙이면
   * **없는 출처를 적는 셈**이다 — 값이 틀린 것보다 나쁜 자리다.
   *
   * 🚨 **등산은 틀리면 사람이 위험하다.** 거리·소요시간·난이도를 짐작으로 적으면
   * 두 시간짜리로 알고 올라간 손님이 해 질 때까지 산에 있는다. 그래서 확인된
   * 자료가 없으면 **빈 칸으로 두고 이 줄을 띄운다.**
   *
   * 끝은 늘 **다음 행동**으로 — 변명이 아니다(`festivalNoPhoto`·`nameOnlyNote` 와 같은 결).
   */
  hikeNoDetailNote: string;
  /**
   * ✉️ **문의 메일** (사장님 지시 2026-10-03: *"사용자가 문의 메일 보낼수 있게 해"*).
   *
   * 화면 맨 아래 소개 줄(.app-note) 옆에 작게 붙는다. 서버가 없는 앱이라
   * **입력 양식이 아니라 `mailto:` 링크**다 — 돈이 안 들고 고장날 게 없다.
   * 손님의 메일 앱이 열리고, 제목은 미리 채워진다. **보내기 전에 손님이 다 본다.**
   *
   * 🚨 **아무것도 몰래 담지 않는다.** 이 앱은 「K-Street collects nothing」을
   *    약속해 두었다(/privacy/). 위치·기기 정보는 넣지 않고, 지금 보고 있는
   *    페이지 주소 한 줄만 넣는다 — 그것도 손님이 지울 수 있다.
   */
  contactLabel: string;
  /** 메일 제목. 받은메일함에서 한눈에 갈라 보려고 앱 이름을 앞에 붙인다. */
  contactSubject: string;
  /** 메일 본문 첫 줄 — 무엇을 적어 주면 되는지 알려 준다. 길게 쓰지 않는다. */
  contactBodyHint: string;
  /**
   * 🚕 **택시 기사에게 보여 주는 화면**(2026-09-04 사용자 지시: "기사보여주기도 진행").
   *
   * 왜 만들었나 — 카카오맵·우버 어느 쪽도 택시 호출로 이어지지 않는 것을
   * 사장님 폰에서 직접 확인했다(카카오맵 자동차 경로에는 택시 탭이 아예 없고,
   * 우버 앱은 열리기는 하지만 픽업·도착이 비어 있었다). 남의 앱 연동을
   * 기다리는 대신, **손님이 실제로 겪는 문제**를 우리 화면 안에서 푼다 —
   * 기사와 말이 안 통해 목적지를 못 대는 것.
   *
   * 그래서 이 화면은 **한국어 상호와 주소만** 크게 띄운다. 번역되는 것은
   * 버튼 이름과 안내 한 줄뿐이고, 기사가 읽는 부분은 언제나 한국어다.
   */
  showToDriver: string;
  /** 🔗 이 곳을 친구에게 보내기 — 곳 페이지 주소를 공유한다(shareLink.ts). */
  shareLabel: string;
  /** 공유창이 없는 기기에서 링크를 복사했을 때 잠깐 뜨는 말. */
  shareCopied: string;
  /**
   * 🏠 **앱 자체**를 친구에게 보내는 단추 (2026-09-06 사장님: "우리 앱을 링크
   * 공유가없네"). 곳 하나를 보내는 shareLabel 과 **쓰임이 다르다** —
   * 이쪽은 "이거 써 봐"다.
   *
   * ⚠️ 그림(🔗)만 두지 않고 **낱말을 같이** 적는다. 머리줄 아이콘이 무슨 뜻인지
   *    모르겠다는 지적을 두 번 받았다 — 화면 맨 아래 한 줄이라 자리는 넉넉하다.
   */
  shareAppLabel: string;
  /**
   * 🍚 **그 구의 맛집 목록으로 가는 단추** (2026-09-09 사장님: "안보이는데" —
   * 웹 페이지에만 붙여 놨더니 앱 화면에서 안 보였다).
   *
   * ⚠️ **한두 낱말로.** 이 줄에 이미 「기사에게 보여 주기」와 「공유」가 있다.
   *    길게 적으면 셋이 서로 밀어내 세 개가 다 안 읽힌다
   *    (칸 차지 지적을 두 번 받은 자리다).
   * 🚪 남의 앱으로 나가는 문이라 화살표(↗)를 붙인다 — 앱이 이미 쓰는 표시다.
   *
   * 🗣️ 한국어는 처음에 「밥집」으로 적었는데 사장님이 "밥집이 모야"라고 하셨다.
   *    → **「맛집」**으로 바꿨다. 한국 사람이 실제로 검색하는 말이고, 저쪽 앱이
   *    하는 일(광고를 걸러낸 맛집)과도 맞는다. 낱말이 안 와닿으면 그게 답이다.
   */
  eatNearbyLabel: string;
  /** 🚇 카드 한 줄 — 「가까운 역」. 자세한 것(요금·칸 크기·앱)은 짐 보관 안내 화면에 있다. */
  nearestStationLabel: string;
  /** 🚇 그 역의 네이버 검색으로 보내는 링크의 말. **한국어 화면**이라 그 사실을 담는다. */
  stationInfoLabel: string;
  viewByDistance: string;
  viewByTheme: string;
  /** 「광화문역 5호선 기준 · 직선거리」 — 걸어가는 거리가 아니라는 것을 밝힌다 */
  fromStationNote: (station: string) => string;

  /**
   * 🧭 **내 주변 코스** — 지금 서 있는 자리에서 가까운 곳들을 이어 준다.
   *
   * 🚨 **시간을 뜻하는 말이 하나도 없다.** 「2시간 코스」·「예상 소요시간」은
   *    사장님이 2026-09-11에 못박아 뺀 것이다 — 머무는 시간은 사람마다 다르고
   *    우리 자료에 없다. 여기 있는 것은 **곳 수와 미터**뿐이고 둘 다 좌표에서 나온다.
   *    번역할 때도 「금방」·「잠깐이면」 같은 말을 **넣지 말 것**. src/lib/nearbyCourse.ts.
   */
  nearbyCourseTitle: string;
  /** 한 줄 설명 — **직선거리라는 사실을 여기서 밝힌다.** 실제로 걸으면 더 멀다 */
  nearbyCourseIntro: string;
  nearbyCourseHowMany: string;
  /** 「3곳」 — 시간 대신 이것을 고른다 */
  nearbyCourseStops: (n: number) => string;
  /** 🚶 한 구간을 짧게 잇는다. **「도보 15분」이라고 옮기지 말 것** — 시간은 안 쓴다 */
  nearbyCourseReachWalk: string;
  /** 🚇 한 구간을 넓게 잇는다 */
  nearbyCourseReachTransit: string;
  /** 갈래를 안 고른 상태 */
  nearbyCourseAnyTheme: string;
  nearbyCourseMake: string;
  /** 위치를 받아오는 동안 */
  nearbyCourseFinding: string;
  /** 첫 구간 딱지 — 내 위치에서 첫 곳까지 */
  nearbyCourseFromMe: string;
  /** 「모두 직선 1.8 km」 */
  nearbyCourseTotal: (dist: string) => string;
  /** 한도 안에 한 곳도 없을 때. **억지로 먼 곳을 끌어오지 않는다** */
  nearbyCourseNone: string;
  /** 부탁받은 곳 수를 못 채웠을 때 — 있는 만큼만 내놓고 그렇다고 말한다 */
  nearbyCourseShort: (n: number) => string;
  /** 그 줄 끝의 작은 링크 — 짐 보관 안내로 간다 */
  luggageLinkLabel: string;
  /** 🚨 1.5km 안에 역이 없을 때. **빈칸으로 두지 않는다** — 이것도 답이다 */
  stationNoneShort: string;
  /** 🚨 「없다」가 아니라 **「모른다」**. 둘을 같은 말로 쓰면 손님이 헛걸음한다. */
  stationUnknownShort: string;
  /** 🔒 짐 보관 카드 한 줄. 「있습니다」로 단정하지 않는다 — 273역 / 약 340역이다 */
  lockerNote: string;
  /** 공식 페이지로 나가는 링크 이름. 자세한 것은 우리가 안 적고 여기로 보낸다 */
  lockerOfficialLabel: string;
  /** 🧳 또타러기지 카드 제목 — 또타라커(무인함)와 **다른 것**이다. 섞으면 안 된다 */
  luggageOfficialTitle: string;
  /** 한 줄 설명. 6개 역뿐이라는 것을 먼저 말한다 */
  luggageOfficialWhat: string;
  /** 「1번 출구」. ⚠️ 출구가 숫자가 아닌 곳이 있다(김포공항역 「I-센터」) — 그건 이걸 안 거친다 */
  exitNumber: (exit: string) => string;
  /** 「B1층 · 1번 출구 방면」 */
  branchWhere: (floor: string, towards: string) => string;
  /** 예약·안내 사이트(tluggage.co.kr)로 나가는 링크 이름 */
  bookOnlineLabel: string;
  /** 「기본 4시간」 */
  priceBaseHours: (hours: number) => string;
  priceWeekdayLabel: string;
  priceWeekendLabel: string;
  /** 「이후 1시간마다 1,000원」 — 주중·주말이 같다 */
  priceExtraLine: (won: string) => string;
  /** 「매일 09:00–22:00」. ⚠️ 또타라커(05~24시)와 다르다 */
  openHoursLine: (from: string, to: string) => string;
  /** 🚨 값을 적은 이상 **반드시** 함께 띄운다 — 「바뀔 수 있습니다 + 확인한 날」 */
  priceMayChangeOn: (date: string) => string;
  /** 손님에게 — "이 화면을 기사에게 보여 주세요". 손님 언어로 나온다. */
  driverCardHint: string;
  /** 기사 화면을 닫는 버튼. 손님 언어로 나온다. */
  driverCardClose: string;
  /** 내 위치의 구를 찾는 버튼 */
  myLocationFind: string;
  /** 구를 찾았을 때 — "지금 용산구에 계세요" */
  myLocationHere: (gu: string) => string;
  /** 위치는 받았는데 서울이 아닐 때. 가까운 구를 억지로 대지 않는다. */
  myLocationOutside: string;
  /** 위치를 못 받았거나 구 조회가 실패했을 때 */
  myLocationFailed: string;
  /**
   * 📍 **위치 자체를 못 받았을 때** — 권한 거절·실내·기기 미지원·시간 초과.
   *
   * 🚨 아래 myLocationFailed 와 **반드시 다른 말이어야 한다** (2026-09-04에 당했다).
   * myDistrict.ts 는 결과를 네 가지로 나눠 두고 주석에 "뭉뚱그리지 말라"고까지
   * 적어 뒀는데, 정작 화면에서 noPosition 과 failed 를 **같은 문구로 합쳐** 놨었다.
   * 그래서 「위치를 못 찾았어요」가 떴을 때 **폰 권한 문제인지 지도 열쇠 문제인지
   * 아무도 몰랐다** — 도메인을 바꾼 날 이걸 확인하려다 막혔다.
   *
   * 이쪽은 **손님이 고칠 수 있는 문제**라, 무엇을 하면 되는지까지 적는다.
   */
  myLocationNoPermission: string;
  /**
   * 🗺️ **지도 열쇠·도메인 인증이 막혔을 때** — 손님 잘못이 아니라 **우리 잘못**이다.
   *
   * 네이버는 인증 실패를 window.navermap_authFailure 로만 알려 준다(lib/naverMaps.ts).
   * 그 신호가 오면 손님이 아무리 다시 눌러도 안 되므로, "다시 눌러 보세요"라고
   * 하면 안 된다 — 헛수고를 시키는 말이다.
   *
   * 그래서 **우리가 고치겠다고 말한다.** 손님이 할 일은 없다.
   */
  myLocationMapProblem: string;

  // Categories
  /** 길찾기 버튼이 내 위치를 받아오는 동안 보여줄 글자 */
  mapLocating: string;
  categoryLabels: Record<string, string>;

  /**
   * 🌸🍁 **이 계절의 길** — 봄 꽃길 · 가을 단풍길 (사장님 지시 2026-09-14:
   * "테마로 빼서 강추 — 봄 꽃길, 가을 단풍길 추천. 이게 있으면 좋겠는데").
   *
   * 왜 테마로 빼는가 — 장소 칸에 넣으면 **안 보인다.** ALL_PLACES 끝에
   * `.filter(hasPhoto)` 가 걸려 있어서 사진 없는 곳은 화면에 아예 안 나오는데,
   * 단풍길 110곳 중 109곳이 사진이 없다. 테마 띠는 축제 카드처럼 사진 없이도
   * 그려지므로, **빼는 것이 곧 푸는 것이다.**
   */
  seasonRoadsSpring: string;
  seasonRoadsAutumn: string;
  /**
   * 🍁 계절 화면 **맨 윗칸(광고 자리)**에 걸리는 한 줄.
   * 사장님 (2026-09-14): *"예를 들어 가을이니 「걸어서 가을 속으로 — 서울의 단풍」
   * 이런 식으로. 사진 걸고 … 클릭하면 동네 섹션 가을단풍으로 넘어가게."*
   */
  seasonThemeAutumnLine: string;
  seasonThemeSpringLine: string;
  /** 그 칸 아래 줄 — 누르면 어디로 가는지 미리 알려 준다. */
  seasonThemeGo: string;
  /** "110곳" 처럼 곳 수를 세는 말 */
  seasonRoadsCount: (n: number) => string;
  seasonRoadsShowAll: string;
  seasonRoadsShowLess: string;
  /** 단풍길 자료에만 있는 두 칸. 꽃길에는 없으니 있을 때만 보여준다. */
  seasonRoadsSpecies: string;
  seasonRoadsLength: string;

  /**
   * 🗓️ 이름에 지난 연도가 박힌 행사 (2026-09-10).
   *    badge = 카드에 붙는 짧은 딱지, note = 눌렀을 때 보이는 설명.
   *    아는 것(그 해에 열렸다)과 모르는 것(올해도 열리는지)을 갈라서 말한다.
   */
  pastEditionBadge: (year: number) => string;
  pastEditionNote: (year: number) => string;

  // Months
  months: Record<number, string>;

  // Weather
  feelsLike: string;
  weatherUpdatedAt: string;
  /** 🌧️ 비 오는 날 (2026-09-12). 묶음 페이지와 **같은 말**을 쓴다 — scripts/lib/page-strings.ts 의 HUB_STRINGS.
   *  갈리면 검색으로 들어온 손님과 앱을 쓰는 손님이 다른 말을 읽는다. */
  rainyH1: string;
  rainyIndoorGroup: string;
  rainyArcadeGroup: string;
  rainyArcadeNote: string;
  rainyMissing: string;
  /** 단추에 적히는 말. 곳 수가 늘면 저절로 바뀐다 — 손으로 적지 않는다. */
  rainyCta: (n: number) => string;
  /** 우리가 어떻게 골랐나 한 줄 — 안 적으면 손님은 기준을 모른다. */
  rainySub: string;
  /** 지금 비가 오고 있을 때 */
  rainyNow: string;
  /** 🚨 **「예보」라고 적는다.** 사장님: "날씨는 기상청도 못 맞춰" —
   *  안 오면 우리가 틀린 말을 한 것이 되므로, 사실(비)과 예보를 갈라서 말한다. */
  rainyForecast: string;
  /** 🚇 1~9호선이 아닌 노선들을 한 칸에 모을 때의 이름(경의중앙선·분당선…).
   *  ⚠️ 노선 이름 자체는 여기 두지 않는다 — src/lib/stationName.ts 의 `lineLabel` 하나가 맡는다. */
  rainyOtherLines: string;
}

const translations: Record<Language, Translations> = {
  ko: {
    themeSwitchLabel: '테마 전환',
    searchLabel: '검색(준비 중)',
    notificationLabel: '알림(준비 중)',
    homeTab: '홈',
    calendarTab: '캘린더',
    savedPlacesTab: '저장한 곳',
    saveLabel: '저장하기',
    unsaveLabel: '저장 해제',
    savedEmptyTitle: '아직 저장한 곳이 없어요',
    savedEmptyBody: '마음에 드는 곳의 🤍 를 누르면 여기에 모입니다.',
    savedOnThisPhone: '저장한 곳은 이 기기에만 남습니다.',
    noSignup: '가입 없음',
    cityPickerTitle: '한국, 어디로 가세요?',
    cityCardLabel: '위치 선택',
    cityPickerNote: '도시를 하나씩 늘려 갑니다.',
    cityGroupBig: '대도시',
    cityGroupProvince: '도',
    cityReady: '지금 볼 수 있어요',
    citySoon: '준비 중',
    cityLater: '아직',
    watchVideo: '사용법 영상',
    rainyDay: '비 오는 날',
    installTitle: '앱처럼 쓰기',
    installBody: '홈 화면에 두면 인터넷이 없어도 열립니다.',
    installBodyIos: '공유 버튼 → "홈 화면에 추가"',
    installAction: '설치',
    installDismiss: '닫기',
    settingsTab: '설정',

    monthlyEditorLabel: '이달의 편집',
    monthlyTitle: (month) => `${month}월에 놓치면 안 되는 것`,
    noFestivalsMessage: (month) =>
      `이번 세션 조사에서는 ${month}월에 확인된 축제가 없다 — 없는 게 아니라 아직 확인을 못 한 것일 수 있다.`,
    whenToday: "오늘",
    whenWeekend: "이번 주말",
    whenWeek: "이번 주",
    whenListNote: (n) => `날짜가 확정된 행사 ${n}곳 · 날짜가 아직 안 정해진 행사는 달별 보기에 있어요`,
    whenEmpty: "이 기간에 날짜가 확정된 행사가 아직 없어요.",
    whenSeeMonth: "이번 달 전체 보기",
    whenLongTitle: (n) => `기간 중 열리는 행사 ${n}곳`,
    whenLongNote: "몇 주씩 이어지는 행사예요. 그 기간 중 여는 요일과 시간은 공식 안내에서 확인하세요.",
    quickNear: "내 주변",
    quickWeekend: "이번 주말",
    quickToday: "오늘 열리는",
    quickWalk: "걷는 길",
    quickNavLabel: "바로가기",
    recTitle: "추천 축제",
    recNext: "다음 축제",
    recClose: "닫기",
    recSkipToday: "오늘 그만 보기",
    recDatesMayChange: "날짜는 주최 측 사정으로 바뀔 수 있습니다",
    nearbyFestivalsTitle: (n) => `옆 지역에서도 ${n}곳`,
    nearbyFestivalsNote:
      "차로 한두 시간이면 닿는 이웃 시·도의 축제예요. 카드마다 어느 지역인지 적어 뒀어요.",
    undatedFestivalsTitle: (n) => `날짜가 아직 안 적힌 축제 ${n}곳`,
    undatedFestivalsNote:
      '열리는 것은 맞는데 올해 날짜를 아직 확인하지 못했습니다. 확인되는 대로 위 달력에 올립니다.',
    festivalEndedThisYearLabel: '올해는 끝났어요 · 내년에 또 열려요',
    venuePhotoCredit: (place) => `📍 ${place} 사진 (축제가 열리는 곳)`,
    photoCredit: '사진: 한국관광공사',
    morePhotos: (n: number) => `사진 ${n}장 — 눌러서 넘기기`,

    viewSeason: '계절',
    viewDistrict: '동네',
    viewRainy: '비 오는 날',
    exploreNowLabel: '지금 갈 수 있는 곳',
    exploreTitle: '동네마다 다른 {city}',
    tapDistrictHint: '구를 눌러 보세요 — 그 동네의 장소가 나옵니다',
    mapDisclaimerStart: '진한 색은 ',
    mapDisclaimerBold: '지금 볼 곳이 있는 구',
    mapDisclaimerEnd: ', 옅은 색은 아직 준비 중인 구다.',
    noPlacesInDistrictMessage: (gu) => `${gu}는 아직 확인 못했다.`,
    flowerBloomDisclaimer:
      '벚꽃 등 개화 시기는 그 해 날씨에 따라 매년 달라져 특정 날짜를 미리 정할 수 없다. 보통 3~5월 사이이니, 방문 전 서울시·구청 공식 채널에서 실시간 개화 소식을 확인할 것.',
    mapAppNote: '지도 앱이 바로 안 열리면, 이름으로 다시 검색해 보세요.',
    backToMap: '다른 동네 고르기',
    kakaoMapLabel: '카카오맵',
    naverMapLabel: '네이버지도',
    seasonTitleAnd: '그리고 {city}',
    seasonNames: { spring: '봄', summer: '여름', autumn: '가을', winter: '겨울' },
    seasonSubtitle: (season, month, count) => `${season} · ${month}에 열리는 축제 ${count}곳`,
    themeAll: '전체',
    themeLabels: { nature: '꽃·자연', light: '빛·불꽃', music: '음악·춤', food: '먹거리', history: '역사·전통', street: '동네·거리' },
    monthPeriod: (month, period) => `${month} ${period === 'early' ? '초' : period === 'mid' ? '중순' : '말'}`,
    festivalDateDisclaimer: '날짜는 해마다 바뀌고, 확정된 뒤에도 주최 측 사정으로 바뀔 수 있습니다. 가시기 전에 공식 안내에서 꼭 확인하세요.',
    dataMayBeWrong: '우리가 모아 둔 자료라 틀릴 수 있습니다. 가시기 전에 한 번 더 확인하세요.',
    festivalMonthVaries: (m) => `해마다 ${m} 중 한 달에 열립니다 — 올해 날짜는 이름을 눌러 확인하세요.`,
    festivalBloomVaries: '꽃이 피는 때에 따라 날짜가 바뀝니다 — 이름을 눌러 올해 일정을 확인하세요.',
    festivalCheckDates: '날짜 확인',
    festivalOfficialNotice: '공식 안내',
    festivalConfirmedBy: (org) => `${org} 확정 일정입니다`,
    festivalNoPhoto: '사진은 사용 권한이 없어 싣지 못했습니다. 이름을 누르면 공식 안내로 갑니다.',
    nameOnlyNote: '서울시에 등록된 이름과 자리만 있습니다. 이름을 누르면 더 찾아볼 수 있습니다.',
    aiImageNote: 'AI 생성 연출 이미지 · 실제 행사 사진 아님',
    hikeNoDetailNote: '거리·소요시간·난이도는 확인된 자료가 없어 적지 않았습니다. 이름을 누르면 공식 안내를 찾아볼 수 있습니다.',
    contactLabel: '문의하기',
    contactSubject: '[K-Street] 문의',
    contactBodyHint: '안녕하세요. 아래에 문의 내용을 적어 주세요.',
    showToDriver: '목적지 보여주기',
    shareLabel: '공유',
    shareCopied: '복사됨',
    shareAppLabel: '친구에게 이 앱 보내기',
    eatNearbyLabel: '주변 먹거리',
    nearestStationLabel: '가까운 역',
    stationInfoLabel: '역 시설 보기 (보관함·엘리베이터·출구)',
    viewByDistance: '가까운 순',
    viewByTheme: '갈래별',
    fromStationNote: (station: string) => `${station} 기준 · 직선거리`,
    nearbyCourseTitle: "내 주변 코스",
    nearbyCourseIntro: "지금 자리에서 가까운 곳부터 이어 줍니다. 모두 직선거리라 실제로 걸으면 더 멉니다.",
    nearbyCourseHowMany: "몇 곳",
    nearbyCourseStops: (n: number) => `${n}곳`,
    nearbyCourseReachWalk: "걸어서",
    nearbyCourseReachTransit: "지하철도 탄다",
    nearbyCourseAnyTheme: "아무거나",
    nearbyCourseMake: "코스 만들기",
    nearbyCourseFinding: "위치를 찾는 중…",
    nearbyCourseFromMe: "내 위치에서",
    nearbyCourseTotal: (dist: string) => `모두 직선 ${dist}`,
    nearbyCourseNone: "이 주변에는 아직 우리 자료가 없어요. 위 지도에서 동네를 골라 보세요.",
    nearbyCourseShort: (n: number) => `이 주변에서는 ${n}곳까지만 찾았어요.`,
    luggageLinkLabel: '짐보관 · 편의시설',
    stationNoneShort: '가까운 지하철역 없음',
    stationUnknownShort: '가까운 역을 아직 확인 못 했어요 — 지도에서 찾아보세요',
    lockerNote: '대부분의 역에 물품보관함(또타라커)이 있습니다.',
    lockerOfficialLabel: '서울교통공사 안내',
    luggageOfficialTitle: '또타러기지 (서울교통공사)',
    luggageOfficialWhat: '직원이 받아 주는 보관소가 6개 역에 있습니다.',
    exitNumber: (e) => `${e}번 출구`,
    branchWhere: (f, w) => `${f}층 · ${w} 방면`,
    bookOnlineLabel: '예약·안내',
    priceBaseHours: (h) => `기본 ${h}시간`,
    priceWeekdayLabel: '주중',
    priceWeekendLabel: '주말',
    priceExtraLine: (w) => `이후 1시간마다 ${w}원`,
    openHoursLine: (a, b) => `매일 ${a}–${b}`,
    priceMayChangeOn: (d) => `요금은 바뀔 수 있습니다. 확인한 날 ${d}`,
    driverCardHint: '이 화면을 택시 기사에게 보여 주세요.',
    driverCardClose: '닫기',
    myLocationFind: '📍 내 위치',
    myLocationHere: (gu) => `지금 ${gu}에 계세요`,
    myLocationOutside: '{city} 밖에 계세요',
    myLocationFailed: '위치를 못 찾았어요. 다시 눌러 보세요.',
    myLocationNoPermission: '위치 권한이 꺼져 있어요. 브라우저에서 위치 허용을 켜고 다시 눌러 주세요.',
    myLocationMapProblem: '지도 서비스에 문제가 있어요. 곧 고치겠습니다.',
    mapLocating: '위치 확인 중…',

    seasonThemeAutumnLine: '걸어서 가을 속으로 · 서울의 단풍',
    seasonThemeSpringLine: '걸어서 봄 속으로 · 서울의 꽃길',
    seasonThemeGo: '구별로 보기',
    // 🌸🍁 이 계절의 길 (ko)
    seasonRoadsSpring: '봄 꽃길',
    seasonRoadsAutumn: '가을 단풍길',
    seasonRoadsCount: (n) => `${n}곳`,
    seasonRoadsShowAll: '전체 보기',
    seasonRoadsShowLess: '접기',
    seasonRoadsSpecies: '수종',
    seasonRoadsLength: '길이',

    categoryLabels: {
      market: '시장',
      flower: '꽃길',
      walk: '산책길',
      walkFlower: '꽃길·산책길',
      hike: '등산로',
      museum: '박물관',
      shop: '상가',
      festival: '축제',
      street: '골목·거리',
      autumn: '단풍길',
      temple: '절·사찰',
      beach: '바다·해변',
      view: '전망·야경',
    },
    pastEditionBadge: (y) => `${y}년 기준`,
    pastEditionNote: (y) => `${y}년 회차 기록입니다. 올해도 열리는지는 공식 안내를 확인하세요`,

    months: {
      1: '1월', 2: '2월', 3: '3월', 4: '4월', 5: '5월', 6: '6월',
      7: '7월', 8: '8월', 9: '9월', 10: '10월', 11: '11월', 12: '12월',
    },

    feelsLike: '체감',
    weatherUpdatedAt: '업데이트',
    rainyH1: '비 와도 괜찮은 서울',
    rainyIndoorGroup: '건물 안 — 비를 아예 안 맞습니다',
    rainyArcadeGroup: '지붕 있는 시장 — 중앙 통로',
    rainyArcadeNote: '중앙 통로에 지붕이 있습니다. 통로가 꽤 길어 비를 피해 둘러보기에 충분합니다. 다만 안쪽 골목은 하늘이 열려 있을 수 있으니 우산은 챙기세요.',
    rainyMissing: '지하상가는 아직 없습니다. 서울시설공단이 25곳을 운영하는데, 한 곳씩 확인되는 대로 넣겠습니다 — 확인 못 한 것은 넣지 않습니다.',
    rainyCta: (n) => `비 와도 갈 곳 ${n}곳`,
    rainySub: '지붕 있고 역에서 가까운 곳만',
    rainyNow: '지금 비',
    rainyForecast: '오늘 비 예보',
    rainyOtherLines: '그 밖의 노선',
  },

  en: {
    themeSwitchLabel: 'Toggle theme',
    searchLabel: 'Search (coming soon)',
    notificationLabel: 'Notifications (coming soon)',
    homeTab: 'Home',
    calendarTab: 'Calendar',
    savedPlacesTab: 'Saved',
    saveLabel: 'Save',
    unsaveLabel: 'Remove from saved',
    savedEmptyTitle: 'Nothing saved yet',
    savedEmptyBody: 'Tap 🤍 on any place and it shows up here.',
    savedOnThisPhone: 'Saved places stay on this device only.',
    noSignup: 'No sign-up',
    cityPickerTitle: 'Where in Korea?',
    cityCardLabel: 'Choose city',
    cityPickerNote: 'We add cities one at a time.',
    cityGroupBig: 'Major cities',
    cityGroupProvince: 'Provinces',
    cityReady: 'Open now',
    citySoon: 'Coming soon',
    cityLater: 'Not yet',
    watchVideo: 'How to use',
    rainyDay: 'Rainy day',
    installTitle: 'Use it like an app',
    installBody: 'Add it to your home screen — it opens even offline.',
    installBodyIos: 'Share button → "Add to Home Screen"',
    installAction: 'Install',
    installDismiss: 'Close',
    settingsTab: 'Settings',

    monthlyEditorLabel: "This Month's Picks",
    monthlyTitle: (month) => `Must not miss in ${getMonthName('en', month)}`,
    noFestivalsMessage: (month) =>
      `No festivals confirmed for ${getMonthName('en', month)} in this session — but there may be events we haven't documented yet.`,
    whenToday: "Today",
    whenWeekend: "This weekend",
    whenWeek: "This week",
    whenListNote: (n) => `${n} events with confirmed dates · events without a set date are in the monthly view`,
    whenEmpty: "No events with confirmed dates in this period yet.",
    whenSeeMonth: "See all of this month",
    whenLongTitle: (n) => `${n} longer-running events`,
    whenLongNote: "These run for weeks. Check the official notice for which days and hours they are open.",
    quickNear: "Near me",
    quickWeekend: "This weekend",
    quickToday: "On today",
    quickWalk: "Walking routes",
    quickNavLabel: "Shortcuts",
    recTitle: "Festivals to catch",
    recNext: "Next festival",
    recClose: "Close",
    recSkipToday: "Don\u2019t show again today",
    recDatesMayChange: "Dates may change at the organiser\u2019s discretion",
    nearbyFestivalsTitle: (n) => `${n} more in nearby regions`,
    nearbyFestivalsNote:
      "Festivals in neighbouring regions, one or two hours away by car. Each card says which region it is in.",
    undatedFestivalsTitle: (n) => `${n} festivals without a confirmed date`,
    undatedFestivalsNote:
      'These do run, but this year\u2019s dates are not confirmed yet. They move up into the calendar above as soon as they are.',
    festivalEndedThisYearLabel: 'This year\'s run has ended · it returns next year',
    venuePhotoCredit: (place) => `📍 Photo of ${place}, where the festival is held`,
    photoCredit: 'Photo: Korea Tourism Organization',
    morePhotos: (n: number) => `${n} photos — tap to see the next`,

    viewSeason: 'Seasons',
    viewDistrict: 'Neighborhoods',
    viewRainy: 'Rainy day',
    exploreNowLabel: 'Where you can go now',
    exploreTitle: 'A different {city} in every neighborhood',
    tapDistrictHint: 'Tap a district to see its places',
    mapDisclaimerStart: 'Bold districts ',
    mapDisclaimerBold: 'have places to visit now',
    mapDisclaimerEnd: '; faded ones are still being added.',
    noPlacesInDistrictMessage: (gu) => `${gu} hasn't been researched yet.`,
    flowerBloomDisclaimer:
      "Bloom dates (cherry blossoms, etc.) shift every year with the weather, so no fixed date can be given. They generally fall between March and May — check the official Seoul city or district channels for real-time bloom updates before you go.",
    mapAppNote: "If the map app doesn't open directly, try searching the name yourself.",
    backToMap: 'Pick another district',
    kakaoMapLabel: 'KakaoMap',
    naverMapLabel: 'Naver Map',
    seasonTitleAnd: 'and {city}',
    seasonNames: { spring: 'Spring', summer: 'Summer', autumn: 'Fall', winter: 'Winter' },
    seasonSubtitle: (season, month, count) => `${season} · ${count} festival${count === 1 ? '' : 's'} in ${month}`,
    themeAll: 'All',
    themeLabels: { nature: 'Flowers & nature', light: 'Lights & fireworks', music: 'Music & dance', food: 'Food & drink', history: 'History & tradition', street: 'Streets & neighborhoods' },
    monthPeriod: (month, period) => `${period === 'early' ? 'Early' : period === 'mid' ? 'Mid' : 'Late'} ${month}`,
    festivalDateDisclaimer: "Dates shift every year, and even confirmed dates can change at the organiser's discretion. Check the official notice before you go.",
    dataMayBeWrong: 'This is data we compiled, so it can be wrong. Please double-check before you go.',
    festivalMonthVaries: (m) => `Held in one of ${m}, and which one changes each year — tap the name for this year's dates.`,
    festivalBloomVaries: 'Dates shift with the bloom each year — tap the name for this year\'s schedule.',
    festivalCheckDates: 'Check dates',
    festivalOfficialNotice: 'Official notice',
    festivalConfirmedBy: (org) => `Dates confirmed by ${org}`,
    festivalNoPhoto: 'No photo — we don’t have the image rights. Tap the name for the official page.',
    nameOnlyNote: 'Only the name and location, as registered by Seoul city. Tap the name to look it up.',
    aiImageNote: 'AI-generated concept image · not an event photo',
    hikeNoDetailNote: 'Distance, duration and difficulty are left blank — we have no confirmed source. Tap the name to find the official guide.',
    contactLabel: 'Contact us',
    contactSubject: '[K-Street] Inquiry',
    contactBodyHint: 'Hello. Please write your question below.',
    showToDriver: 'Show destination',
    shareLabel: 'Share',
    shareCopied: 'Copied',
    shareAppLabel: 'Send this app to a friend',
    eatNearbyLabel: 'Food nearby',
    nearestStationLabel: 'Nearest station',
    stationInfoLabel: 'Station facilities (Korean) — lockers, lifts, exits',
    viewByDistance: 'By distance',
    viewByTheme: 'By theme',
    fromStationNote: (station: string) => `Straight-line distance from ${station}`,
    nearbyCourseTitle: "A course near me",
    nearbyCourseIntro: "We chain up the closest places from where you are now. All distances are straight-line — walking there takes longer.",
    nearbyCourseHowMany: "How many stops",
    nearbyCourseStops: (n: number) => `${n} stops`,
    nearbyCourseReachWalk: "On foot",
    nearbyCourseReachTransit: "Subway too",
    nearbyCourseAnyTheme: "Anything",
    nearbyCourseMake: "Build the course",
    nearbyCourseFinding: "Finding you…",
    nearbyCourseFromMe: "From you",
    nearbyCourseTotal: (dist: string) => `${dist} in all, straight-line`,
    nearbyCourseNone: "We have nothing near you yet. Pick a district on the map above.",
    nearbyCourseShort: (n: number) => `We could only find ${n} near you.`,
    luggageLinkLabel: 'Lockers & facilities',
    stationNoneShort: 'No station within 1.5 km',
    stationUnknownShort: 'Nearest station not checked yet — look it up on the map',
    lockerNote: 'Most stations have coin lockers (T-Locker).',
    lockerOfficialLabel: 'Official page — Seoul Metro',
    luggageOfficialTitle: 'T-Luggage (Seoul Metro)',
    luggageOfficialWhat: 'Staffed storage counters at six stations.',
    exitNumber: (e) => `exit ${e}`,
    branchWhere: (f, w) => `${f} · towards ${w}`,
    bookOnlineLabel: 'Book and read more',
    priceBaseHours: (h) => `First ${h} hours`,
    priceWeekdayLabel: 'Mon–Fri',
    priceWeekendLabel: 'Sat–Sun',
    priceExtraLine: (w) => `Then ₩${w} for each extra hour`,
    openHoursLine: (a, b) => `Open ${a}–${b} daily`,
    priceMayChangeOn: (d) => `Prices can change. Checked on ${d}`,
    driverCardHint: 'Show this screen to your taxi driver — it is written in Korean.',
    driverCardClose: 'Close',
    myLocationFind: '📍 My location',
    myLocationHere: (gu) => `You're in ${gu}`,
    myLocationOutside: "You're outside {city}",
    myLocationFailed: 'Could not find your location. Tap to try again.',
    myLocationNoPermission: 'Location access is off. Allow location in your browser, then tap again.',
    myLocationMapProblem: 'Our map service is having trouble. We’re fixing it.',
    mapLocating: 'Locating…',

    seasonThemeAutumnLine: 'Walk into autumn · Seoul in colour',
    seasonThemeSpringLine: 'Walk into spring · Seoul in bloom',
    seasonThemeGo: 'See by district',
    // 🌸🍁 이 계절의 길 (en)
    seasonRoadsSpring: 'Spring blossom walks',
    seasonRoadsAutumn: 'Autumn foliage walks',
    seasonRoadsCount: (n) => `${n} places`,
    seasonRoadsShowAll: 'Show all',
    seasonRoadsShowLess: 'Show less',
    seasonRoadsSpecies: 'Trees',
    seasonRoadsLength: 'Length',

    categoryLabels: {
      market: 'Markets',
      flower: 'Flower paths',
      walk: 'Walking trails',
      walkFlower: 'Walks & flowers',
      hike: 'Hiking routes',
      museum: 'Museums',
      shop: 'Shopping',
      festival: 'Festivals',
      street: 'Alleys & streets',
      autumn: 'Autumn roads',
      temple: 'Temples',
      beach: 'Beaches & coast',
      view: 'Views & night scenes',
    },
    pastEditionBadge: (y) => `${y} edition`,
    pastEditionNote: (y) => `Record of the ${y} edition. Check the official notice to see if it runs this year`,

    months: {
      1: 'January', 2: 'February', 3: 'March', 4: 'April', 5: 'May', 6: 'June',
      7: 'July', 8: 'August', 9: 'September', 10: 'October', 11: 'November', 12: 'December',
    },

    feelsLike: 'Feels like',
    weatherUpdatedAt: 'Updated',
    rainyH1: 'Seoul on a rainy day',
    rainyIndoorGroup: 'Fully indoors — you stay dry',
    rainyArcadeGroup: 'Markets with a covered main aisle',
    rainyArcadeNote: 'The main aisle is covered — and it runs long enough for a proper look around without getting wet. Side lanes may still be open to the sky, so keep an umbrella with you.',
    rainyMissing: 'Underground shopping arcades are not here yet. Seoul Facilities Corporation runs 25 of them; we will add each once verified — we do not list what we have not checked.',
    rainyCta: (n) => `${n} places that work in the rain`,
    rainySub: 'Covered, and close to a station',
    rainyNow: 'Raining now',
    rainyForecast: 'Rain forecast today',
    rainyOtherLines: 'Other lines',
  },

  ja: {
    themeSwitchLabel: 'テーマの切り替え',
    searchLabel: '検索（近日公開）',
    notificationLabel: '通知（近日公開）',
    homeTab: 'ホーム',
    calendarTab: 'カレンダー',
    savedPlacesTab: '保存済み',
    saveLabel: '保存する',
    unsaveLabel: '保存を解除',
    savedEmptyTitle: 'まだ保存した場所がありません',
    savedEmptyBody: '気になる場所の 🤍 を押すと、ここに集まります。',
    savedOnThisPhone: '保存した場所はこの端末にのみ残ります。',
    noSignup: '登録不要',
    cityPickerTitle: '韓国、どこへ行きますか？',
    cityCardLabel: '都市を選ぶ',
    cityPickerNote: '都市を一つずつ増やしていきます。',
    cityGroupBig: '大都市',
    cityGroupProvince: '道',
    cityReady: '今すぐ見られます',
    citySoon: '準備中',
    cityLater: 'まだです',
    watchVideo: '使い方',
    rainyDay: '雨の日',
    installTitle: 'アプリのように使う',
    installBody: 'ホーム画面に追加すると、オフラインでも開けます。',
    installBodyIos: '共有ボタン →「ホーム画面に追加」',
    installAction: 'インストール',
    installDismiss: '閉じる',
    settingsTab: '設定',

    monthlyEditorLabel: 'この月の編集',
    monthlyTitle: (month) => `${getMonthName('ja', month)}で見逃せないもの`,
    noFestivalsMessage: (month) =>
      `このセッションの調査では${getMonthName('ja', month)}に確認されたフェスティバルはありません。ただし、まだ記録していないイベントがある可能性があります。`,
    whenToday: "今日",
    whenWeekend: "今週末",
    whenWeek: "今週",
    whenListNote: (n) => `日程が確定したイベント ${n}件 · 日程未定のイベントは月別表示にあります`,
    whenEmpty: "この期間に日程が確定したイベントはまだありません。",
    whenSeeMonth: "今月をすべて見る",
    whenLongTitle: (n) => `期間中に開催中のイベント ${n}件`,
    whenLongNote: "数週間続くイベントです。開催曜日と時間は公式案内でご確認ください。",
    quickNear: "近くで",
    quickWeekend: "今週末",
    quickToday: "今日開催",
    quickWalk: "散歩道",
    quickNavLabel: "ショートカット",
    recTitle: "おすすめのお祭り",
    recNext: "次のお祭り",
    recClose: "閉じる",
    recSkipToday: "今日は表示しない",
    recDatesMayChange: "日程は主催者の都合で変更される場合があります",
    nearbyFestivalsTitle: (n) => `近くの地域にも ${n}件`,
    nearbyFestivalsNote:
      "車で1〜2時間の隣接地域のお祭りです。カードごとにどの地域かを記しています。",
    undatedFestivalsTitle: (n) => `日程が未確認のお祭り ${n}件`,
    undatedFestivalsNote:
      '開催はされますが、今年の日程がまだ確認できていません。確認でき次第、上のカレンダーに掲載します。',
    festivalEndedThisYearLabel: '今年の開催は終了しました · 来年また開かれます',
    venuePhotoCredit: (place) => `📍 ${place}の写真（お祭りの会場）`,
    photoCredit: '写真：韓国観光公社',
    morePhotos: (n: number) => `写真${n}枚 — タップで次へ`,

    viewSeason: '季節',
    viewDistrict: '街めぐり',
    viewRainy: '雨の日',
    exploreNowLabel: '今行ける場所',
    exploreTitle: '街ごとに違う{city}',
    tapDistrictHint: '区をタップすると、その街の場所が出てきます',
    mapDisclaimerStart: '濃い色は',
    mapDisclaimerBold: '今行ける場所がある区',
    mapDisclaimerEnd: '、薄い色はまだ準備中の区です。',
    noPlacesInDistrictMessage: (gu) => `${gu}はまだ調査していません。`,
    flowerBloomDisclaimer:
      '桜などの開花時期はその年の天気によって毎年変わるため、特定の日付を決められません。だいたい3〜5月の間なので、訪れる前にソウル市・区の公式チャンネルでリアルタイムの開花情報を確認してください。',
    mapAppNote: '地図アプリがすぐに開かない場合は、名前でもう一度検索してみてください。',
    backToMap: '別の地域を選ぶ',
    kakaoMapLabel: 'KakaoMap',
    naverMapLabel: 'NAVER Map',
    seasonTitleAnd: 'そして{city}',
    seasonNames: { spring: '春', summer: '夏', autumn: '秋', winter: '冬' },
    seasonSubtitle: (season, month, count) => `${season} · ${month}に開かれる祭り ${count}件`,
    themeAll: 'すべて',
    themeLabels: { nature: '花・自然', light: '光・花火', music: '音楽・踊り', food: 'グルメ', history: '歴史・伝統', street: '街・通り' },
    monthPeriod: (month, period) => `${month}${period === 'early' ? '上旬' : period === 'mid' ? '中旬' : '下旬'}`,
    festivalDateDisclaimer: '日程は毎年変わり、確定後も主催者の都合で変更になる場合があります。おでかけ前に公式案内をご確認ください。',
    dataMayBeWrong: 'こちらで集めた情報のため、誤りがある場合があります。おでかけ前にもう一度ご確認ください。',
    festivalMonthVaries: (m) => `毎年 ${m} のいずれか1か月に開催されます。今年の日程は名前をタップしてご確認ください。`,
    festivalBloomVaries: '開花時期によって日程が変わります。名前をタップして今年の日程をご確認ください。',
    festivalCheckDates: '日程を確認',
    festivalOfficialNotice: '公式案内',
    festivalConfirmedBy: (org) => `${org}が登録した確定日程です`,
    festivalNoPhoto: '写真は使用許諾がないため掲載していません。名前をタップすると公式案内に移動します。',
    nameOnlyNote: 'ソウル市に登録された名称と場所のみです。名前をタップすると詳しく調べられます。',
    aiImageNote: 'AI生成画像',
    hikeNoDetailNote: '距離・所要時間・難易度は確認できる資料がないため記載していません。名前をタップすると公式案内を探せます。',
    contactLabel: 'お問い合わせ',
    contactSubject: '[K-Street] お問い合わせ',
    contactBodyHint: 'こんにちは。下にご質問をお書きください。',
    showToDriver: '目的地を表示',
    shareLabel: '共有',
    shareCopied: 'コピーしました',
    shareAppLabel: 'このアプリを友だちに送る',
    eatNearbyLabel: '周辺のグルメ',
    nearestStationLabel: '最寄り駅',
    stationInfoLabel: '駅の設備（韓国語）— コインロッカー・エレベーター・出口',
    viewByDistance: '近い順',
    viewByTheme: 'テーマ別',
    fromStationNote: (station: string) => `${station} からの直線距離`,
    nearbyCourseTitle: "近くのコース",
    nearbyCourseIntro: "今いる場所から近い順につなぎます。すべて直線距離なので、実際に歩くともう少しかかります。",
    nearbyCourseHowMany: "何か所",
    nearbyCourseStops: (n: number) => `${n}か所`,
    nearbyCourseReachWalk: "歩いて",
    nearbyCourseReachTransit: "地下鉄も使う",
    nearbyCourseAnyTheme: "なんでも",
    nearbyCourseMake: "コースを作る",
    nearbyCourseFinding: "現在地を探しています…",
    nearbyCourseFromMe: "現在地から",
    nearbyCourseTotal: (dist: string) => `合計 直線 ${dist}`,
    nearbyCourseNone: "この近くにはまだ情報がありません。上の地図から地域を選んでください。",
    nearbyCourseShort: (n: number) => `この近くでは${n}か所しか見つかりませんでした。`,
    luggageLinkLabel: '荷物預け・駅設備',
    stationNoneShort: '近くに駅がありません',
    stationUnknownShort: '最寄り駅は未確認です — 地図でお確かめください',
    lockerNote: '多くの駅にコインロッカー（T-Locker）があります。',
    lockerOfficialLabel: 'ソウル交通公社の公式ページ',
    luggageOfficialTitle: 'T-Luggage（ソウル交通公社）',
    luggageOfficialWhat: '係員が預かる荷物カウンターが6駅にあります。',
    exitNumber: (e) => `${e}番出口`,
    branchWhere: (f, w) => `${f}階 · ${w}方面`,
    bookOnlineLabel: '予約・案内',
    priceBaseHours: (h) => `基本${h}時間`,
    priceWeekdayLabel: '平日',
    priceWeekendLabel: '土日',
    priceExtraLine: (w) => `以降1時間ごとに${w}ウォン`,
    openHoursLine: (a, b) => `毎日 ${a}–${b}`,
    priceMayChangeOn: (d) => `料金は変わることがあります。確認日 ${d}`,
    driverCardHint: 'この画面をタクシーの運転手に見せてください。韓国語で書かれています。',
    driverCardClose: '閉じる',
    myLocationFind: '📍 現在地',
    myLocationHere: (gu) => `いま ${gu} にいます`,
    myLocationOutside: '{city}の外にいます',
    myLocationFailed: '現在地を取得できませんでした。もう一度押してください。',
    myLocationNoPermission: '位置情報が許可されていません。ブラウザで位置情報を許可してから、もう一度タップしてください。',
    myLocationMapProblem: '地図サービスに問題が発生しています。まもなく修正します。',
    mapLocating: '現在地を確認中…',

    seasonThemeAutumnLine: '歩いて秋の中へ · ソウルの紅葉',
    seasonThemeSpringLine: '歩いて春の中へ · ソウルの花の道',
    seasonThemeGo: '区ごとに見る',
    // 🌸🍁 이 계절의 길 (ja)
    seasonRoadsSpring: '春の花の道',
    seasonRoadsAutumn: '秋の紅葉の道',
    seasonRoadsCount: (n) => `${n}か所`,
    seasonRoadsShowAll: 'すべて見る',
    seasonRoadsShowLess: '閉じる',
    seasonRoadsSpecies: '樹種',
    seasonRoadsLength: '距離',

    categoryLabels: {
      market: '市場',
      flower: '花の小道',
      walk: '散歩道',
      walkFlower: '散歩道・花の小道',
      hike: 'ハイキングコース',
      museum: '博物館',
      shop: 'ショッピング',
      festival: 'フェスティバル',
      street: '路地・通り',
      autumn: '紅葉の道',
      temple: '寺院',
      beach: '海とビーチ',
      view: '展望・夜景',
    },
    pastEditionBadge: (y) => `${y}年開催分`,
    pastEditionNote: (y) => `${y}年開催分の記録です。今年も開催されるかは公式案内をご確認ください`,

    months: {
      1: '1月', 2: '2月', 3: '3月', 4: '4月', 5: '5月', 6: '6月',
      7: '7月', 8: '8月', 9: '9月', 10: '10月', 11: '11月', 12: '12月',
    },

    feelsLike: '体感温度',
    weatherUpdatedAt: '更新時刻',
    rainyH1: '雨の日のソウル',
    rainyIndoorGroup: '建物の中 — 雨に当たりません',
    rainyArcadeGroup: '屋根のある市場 — 中央通路',
    rainyArcadeNote: '中央通路に屋根があります。通路はかなり長く、雨に当たらずにひと通り見て回れます。ただし脇の路地は空が開いていることがあるので、傘はお持ちください。',
    rainyMissing: '地下商店街はまだありません。ソウル施設公団が25か所を運営しています。一つずつ確認できしだい載せます — 確認できていないものは載せません。',
    rainyCta: (n) => `雨でも行ける${n}件`,
    rainySub: '屋根があって駅から近い所だけ',
    rainyNow: '今、雨',
    rainyForecast: '今日は雨の予報',
    rainyOtherLines: 'その他の路線',
  },

  zh: {
    themeSwitchLabel: '切换主题',
    searchLabel: '搜索（即将推出）',
    notificationLabel: '通知（即将推出）',
    homeTab: '首页',
    calendarTab: '日历',
    savedPlacesTab: '已保存',
    saveLabel: '收藏',
    unsaveLabel: '取消收藏',
    savedEmptyTitle: '还没有收藏的地方',
    savedEmptyBody: '点一下喜欢的地方的 🤍，就会出现在这里。',
    savedOnThisPhone: '收藏内容仅保存在本设备上。',
    noSignup: '无需注册',
    cityPickerTitle: '韩国，你要去哪里？',
    cityCardLabel: '选择城市',
    cityPickerNote: '我们会一座城市一座城市地增加。',
    cityGroupBig: '大城市',
    cityGroupProvince: '道（省）',
    cityReady: '现在就能看',
    citySoon: '筹备中',
    cityLater: '尚未开放',
    watchVideo: '使用方法',
    rainyDay: '下雨天',
    installTitle: '像应用一样使用',
    installBody: '添加到主屏幕后，没有网络也能打开。',
    installBodyIos: '分享按钮 →「添加到主屏幕」',
    installAction: '安装',
    installDismiss: '关闭',
    settingsTab: '设置',

    monthlyEditorLabel: '本月精选',
    monthlyTitle: (month) => `${getMonthName('zh', month)}不容错过的`,
    noFestivalsMessage: (month) =>
      `本次调查中未发现${getMonthName('zh', month)}的节庆活动 — 但可能还有我们尚未记录的活动。`,
    whenToday: "今天",
    whenWeekend: "本周末",
    whenWeek: "本周",
    whenListNote: (n) => `已确定日期的活动 ${n} 个 · 日期未定的活动请看按月浏览`,
    whenEmpty: "这段时间暂无已确定日期的活动。",
    whenSeeMonth: "查看本月全部",
    whenLongTitle: (n) => `持续举办中的活动 ${n} 个`,
    whenLongNote: "这些活动持续数周。具体开放日和时间请查看官方公告。",
    quickNear: "我附近",
    quickWeekend: "本周末",
    quickToday: "今天举办",
    quickWalk: "步行路线",
    quickNavLabel: "快捷入口",
    recTitle: "推荐节庆",
    recNext: "下一个节庆",
    recClose: "关闭",
    recSkipToday: "今天不再显示",
    recDatesMayChange: "日期可能因主办方原因而变更",
    nearbyFestivalsTitle: (n) => `邻近地区还有 ${n} 个`,
    nearbyFestivalsNote:
      "开车一两个小时可达的邻近地区庆典。每张卡片都标明所属地区。",
    undatedFestivalsTitle: (n) => `尚未确认日期的庆典 ${n} 个`,
    undatedFestivalsNote:
      '这些庆典确实会举办，但今年的日期尚未确认。确认后会移到上方日历中。',
    festivalEndedThisYearLabel: '今年已结束 · 明年会再举办',
    venuePhotoCredit: (place) => `📍 ${place}照片（庆典举办地）`,
    photoCredit: '照片：韩国旅游组织',
    morePhotos: (n: number) => `照片 ${n} 张 — 点击查看下一张`,

    viewSeason: '季节',
    viewDistrict: '街区',
    viewRainy: '雨天',
    exploreNowLabel: '现在可以去的地方',
    exploreTitle: '每个街区都不一样的{city}',
    tapDistrictHint: '点击一个区，即可查看该区的地点',
    mapDisclaimerStart: '深色表示',
    mapDisclaimerBold: '现在就能去的区',
    mapDisclaimerEnd: '，浅色表示还在整理中的区。',
    noPlacesInDistrictMessage: (gu) => `${gu}尚未调查。`,
    flowerBloomDisclaimer:
      '樱花等开花时间会因当年天气而每年不同，无法提前确定具体日期。大致在3~5月之间，出发前请通过首尔市·区厅官方渠道确认实时花讯。',
    mapAppNote: '如果地图App没有直接打开，请尝试用名称重新搜索。',
    backToMap: '选择其他区',
    kakaoMapLabel: 'KakaoMap',
    naverMapLabel: 'Naver地图',
    seasonTitleAnd: '和{city}',
    seasonNames: { spring: '春', summer: '夏', autumn: '秋', winter: '冬' },
    seasonSubtitle: (season, month, count) => `${season} · ${month}举办的庆典 ${count}个`,
    themeAll: '全部',
    themeLabels: { nature: '花与自然', light: '灯光与烟花', music: '音乐与舞蹈', food: '美食', history: '历史与传统', street: '街区' },
    monthPeriod: (month, period) => `${month}${period === 'early' ? '上旬' : period === 'mid' ? '中旬' : '下旬'}`,
    festivalDateDisclaimer: '日期每年不同，即使已公布也可能因主办方原因变更。出发前请查看官方公告。',
    dataMayBeWrong: '这是我们整理的资料，可能有误。出发前请再确认一次。',
    festivalMonthVaries: (m) => `每年在 ${m} 中的某一个月举办，具体月份逐年不同 — 点击名称查看今年日期。`,
    festivalBloomVaries: '日期随开花时间每年变动 — 点击名称查看今年日程。',
    festivalCheckDates: '查看日期',
    festivalOfficialNotice: '官方公告',
    festivalConfirmedBy: (org) => `由${org}发布的确定日程`,
    festivalNoPhoto: '因图片使用权未获授权，暂不提供照片。点击名称可前往官方介绍页。',
    nameOnlyNote: '仅有首尔市登记的名称和位置。点击名称可进一步查询。',
    aiImageNote: 'AI 生成图片',
    hikeNoDetailNote: '距离、所需时间和难度因无确认资料而未标注。点击名称可查找官方指南。',
    contactLabel: '联系我们',
    contactSubject: '[K-Street] 咨询',
    contactBodyHint: '您好。请在下面写下您的问题。',
    showToDriver: '出示目的地',
    shareLabel: '分享',
    shareCopied: '已复制',
    shareAppLabel: '把这个应用发给朋友',
    eatNearbyLabel: '附近美食',
    nearestStationLabel: '最近车站',
    stationInfoLabel: '车站设施（韩语）— 储物柜、电梯、出口',
    viewByDistance: '按距离',
    viewByTheme: '按主题',
    fromStationNote: (station: string) => `从${station}的直线距离`,
    nearbyCourseTitle: "附近路线",
    nearbyCourseIntro: "从你现在的位置由近到远串起来。均为直线距离，实际步行会更远。",
    nearbyCourseHowMany: "几个地点",
    nearbyCourseStops: (n: number) => `${n}个地点`,
    nearbyCourseReachWalk: "步行",
    nearbyCourseReachTransit: "也坐地铁",
    nearbyCourseAnyTheme: "不限",
    nearbyCourseMake: "生成路线",
    nearbyCourseFinding: "正在定位…",
    nearbyCourseFromMe: "从你的位置",
    nearbyCourseTotal: (dist: string) => `共 直线 ${dist}`,
    nearbyCourseNone: "你附近暂时还没有我们的资料。请在上方地图选择一个区。",
    nearbyCourseShort: (n: number) => `附近只找到 ${n} 个地点。`,
    luggageLinkLabel: '寄存 · 车站设施',
    stationNoneShort: '附近没有地铁站',
    stationUnknownShort: '最近的地铁站尚未确认 — 请在地图上查看',
    lockerNote: '多数车站设有自助储物柜（T-Locker）。',
    lockerOfficialLabel: '首尔交通公社官方页面',
    luggageOfficialTitle: 'T-Luggage（首尔交通公社）',
    luggageOfficialWhat: '六个车站设有人工寄存柜台。',
    exitNumber: (e) => `${e}号出口`,
    branchWhere: (f, w) => `${f}层 · ${w}方向`,
    bookOnlineLabel: '预约与说明',
    priceBaseHours: (h) => `基本${h}小时`,
    priceWeekdayLabel: '平日',
    priceWeekendLabel: '周末',
    priceExtraLine: (w) => `之后每小时加${w}韩元`,
    openHoursLine: (a, b) => `每天 ${a}–${b}`,
    priceMayChangeOn: (d) => `价格可能变动。确认日期 ${d}`,
    driverCardHint: '请把这个画面给出租车司机看，上面是韩语。',
    driverCardClose: '关闭',
    myLocationFind: '📍 我的位置',
    myLocationHere: (gu) => `您现在在${gu}`,
    myLocationOutside: '您在{city}以外',
    myLocationFailed: '无法获取位置，请再点一次。',
    myLocationNoPermission: '定位权限已关闭。请在浏览器中允许定位后再次点击。',
    myLocationMapProblem: '地图服务出现问题，我们会尽快修复。',
    mapLocating: '正在定位…',

    seasonThemeAutumnLine: '走进秋天 · 首尔的枫叶',
    seasonThemeSpringLine: '走进春天 · 首尔的花路',
    seasonThemeGo: '按区查看',
    // 🌸🍁 이 계절의 길 (zh)
    seasonRoadsSpring: '春季赏花步道',
    seasonRoadsAutumn: '秋季赏枫步道',
    seasonRoadsCount: (n) => `${n}处`,
    seasonRoadsShowAll: '查看全部',
    seasonRoadsShowLess: '收起',
    seasonRoadsSpecies: '树种',
    seasonRoadsLength: '长度',

    categoryLabels: {
      market: '市场',
      flower: '花路',
      walk: '散步路线',
      walkFlower: '散步路线与花路',
      hike: '登山路线',
      museum: '博物馆',
      shop: '购物',
      festival: '节庆',
      street: '小巷·街道',
      autumn: '赏枫步道',
      temple: '寺庙',
      beach: '海滨与海滩',
      view: '观景与夜景',
    },
    pastEditionBadge: (y) => `${y}年那一届`,
    pastEditionNote: (y) => `这是${y}年那一届的记录。今年是否举办请查看官方公告`,

    months: {
      1: '1月', 2: '2月', 3: '3月', 4: '4月', 5: '5月', 6: '6月',
      7: '7月', 8: '8月', 9: '9月', 10: '10月', 11: '11月', 12: '12月',
    },

    feelsLike: '体感温度',
    weatherUpdatedAt: '更新时间',
    rainyH1: '下雨天的首尔',
    rainyIndoorGroup: '在建筑内 — 完全淋不到雨',
    rainyArcadeGroup: '有顶棚的市场 — 中央通道',
    rainyArcadeNote: '中央通道有顶棚，而且相当长，足够你淋不到雨地逛上一圈。不过旁边的小巷可能是露天的，还是带把伞吧。',
    rainyMissing: '地下商街尚未收录。首尔设施公团运营着25处，我们会逐一核实后加入 — 没有核实过的不收录。',
    rainyCta: (n) => `下雨也能去的${n}处`,
    rainySub: '有屋顶、离地铁站近的地方',
    rainyNow: '正在下雨',
    rainyForecast: '今天有雨',
    rainyOtherLines: '其他线路',
  },

  'zh-TW': {
    themeSwitchLabel: '切換主題',
    searchLabel: '搜尋（即將推出）',
    notificationLabel: '通知（即將推出）',
    homeTab: '首頁',
    calendarTab: '日曆',
    savedPlacesTab: '已儲存',
    saveLabel: '收藏',
    unsaveLabel: '取消收藏',
    savedEmptyTitle: '還沒有收藏的地方',
    savedEmptyBody: '點一下喜歡的地方的 🤍，就會出現在這裡。',
    savedOnThisPhone: '收藏內容僅保存在本裝置上。',
    noSignup: '無需註冊',
    cityPickerTitle: '韓國，你要去哪裡？',
    cityCardLabel: '選擇城市',
    cityPickerNote: '我們會一座城市一座城市地增加。',
    cityGroupBig: '大城市',
    cityGroupProvince: '道（省）',
    cityReady: '現在就能看',
    citySoon: '籌備中',
    cityLater: '尚未開放',
    watchVideo: '使用方法',
    rainyDay: '下雨天',
    installTitle: '像應用程式一樣使用',
    installBody: '加到主畫面後，沒有網路也能開啟。',
    installBodyIos: '分享按鈕 →「加入主畫面」',
    installAction: '安裝',
    installDismiss: '關閉',
    settingsTab: '設定',

    monthlyEditorLabel: '本月精選',
    monthlyTitle: (month) => `${getMonthName('zh-TW', month)}不容錯過的`,
    noFestivalsMessage: (month) =>
      `本次調查中未發現${getMonthName('zh-TW', month)}的節慶活動 — 但可能還有我們尚未記錄的活動。`,
    whenToday: "今天",
    whenWeekend: "本週末",
    whenWeek: "本週",
    whenListNote: (n) => `已確定日期的活動 ${n} 個 · 日期未定的活動請看按月瀏覽`,
    whenEmpty: "這段期間暫無已確定日期的活動。",
    whenSeeMonth: "查看本月全部",
    whenLongTitle: (n) => `持續舉辦中的活動 ${n} 個`,
    whenLongNote: "這些活動持續數週。開放日與時間請查看官方公告。",
    quickNear: "我附近",
    quickWeekend: "本週末",
    quickToday: "今天舉辦",
    quickWalk: "步行路線",
    quickNavLabel: "快捷入口",
    recTitle: "推薦節慶",
    recNext: "下一個節慶",
    recClose: "關閉",
    recSkipToday: "今天不再顯示",
    recDatesMayChange: "日期可能因主辦單位因素而變更",
    nearbyFestivalsTitle: (n) => `鄰近地區還有 ${n} 個`,
    nearbyFestivalsNote:
      '開車一兩個小時可達的鄰近地區慶典。每張卡片都標明所屬地區。',
    undatedFestivalsTitle: (n) => `尚未確認日期的慶典 ${n} 個`,
    undatedFestivalsNote:
      '這些慶典確實會舉辦，但今年的日期尚未確認。確認後會移到上方日曆中。',
    festivalEndedThisYearLabel: '今年已結束 · 明年會再舉辦',
    venuePhotoCredit: (place) => `📍 ${place}照片（慶典舉辦地）`,
    photoCredit: '照片：韓國觀光公社',
    morePhotos: (n: number) => `照片 ${n} 張 — 點擊查看下一張`,

    viewSeason: '季節',
    viewDistrict: '街區',
    viewRainy: '雨天',
    exploreNowLabel: '現在可以去的地方',
    exploreTitle: '每個街區都不一樣的{city}',
    tapDistrictHint: '點擊一個區，即可查看該區的地點',
    mapDisclaimerStart: '深色表示',
    mapDisclaimerBold: '現在就能去的區',
    mapDisclaimerEnd: '，淺色表示還在整理中的區。',
    noPlacesInDistrictMessage: (gu) => `${gu}尚未調查。`,
    flowerBloomDisclaimer:
      '櫻花等開花時間會因當年天氣而每年不同，無法提前確定具體日期。大致在3~5月之間，出發前請透過首爾市·區廳官方管道確認即時花訊。',
    mapAppNote: '如果地圖App沒有直接開啟，請嘗試用名稱重新搜尋。',
    backToMap: '選擇其他區',
    kakaoMapLabel: 'KakaoMap',
    naverMapLabel: 'Naver地圖',
    seasonTitleAnd: '和{city}',
    seasonNames: { spring: '春', summer: '夏', autumn: '秋', winter: '冬' },
    seasonSubtitle: (season, month, count) => `${season} · ${month}舉辦的慶典 ${count}個`,
    themeAll: '全部',
    themeLabels: { nature: '花與自然', light: '燈光與煙火', music: '音樂與舞蹈', food: '美食', history: '歷史與傳統', street: '街區' },
    monthPeriod: (month, period) => `${month}${period === 'early' ? '上旬' : period === 'mid' ? '中旬' : '下旬'}`,
    festivalDateDisclaimer: '日期每年不同，即使已公布也可能因主辦單位原因變更。出發前請查看官方公告。',
    dataMayBeWrong: '這是我們整理的資料，可能有誤。出發前請再確認一次。',
    festivalMonthVaries: (m) => `每年在 ${m} 其中一個月舉辦，實際月份逐年不同 — 點擊名稱查看今年日期。`,
    festivalBloomVaries: '日期隨開花時間逐年變動 — 點擊名稱查看今年日程。',
    festivalCheckDates: '查看日期',
    festivalOfficialNotice: '官方公告',
    festivalConfirmedBy: (org) => `由${org}發布的確定日程`,
    festivalNoPhoto: '因圖片使用權未取得授權，暫不提供照片。點擊名稱可前往官方介紹頁。',
    nameOnlyNote: '僅有首爾市登記的名稱和位置。點擊名稱可進一步查詢。',
    aiImageNote: 'AI 生成圖片',
    hikeNoDetailNote: '距離、所需時間和難度因無確認資料而未標註。點擊名稱可查找官方指南。',
    contactLabel: '聯絡我們',
    contactSubject: '[K-Street] 諮詢',
    contactBodyHint: '您好。請在下面寫下您的問題。',
    showToDriver: '出示目的地',
    shareLabel: '分享',
    shareCopied: '已複製',
    shareAppLabel: '把這個應用程式傳給朋友',
    eatNearbyLabel: '附近美食',
    nearestStationLabel: '最近車站',
    stationInfoLabel: '車站設施（韓語）— 置物櫃、電梯、出口',
    viewByDistance: '按距離',
    viewByTheme: '按主題',
    fromStationNote: (station: string) => `從${station}的直線距離`,
    nearbyCourseTitle: "附近路線",
    nearbyCourseIntro: "從你現在的位置由近到遠串起來。皆為直線距離，實際步行會更遠。",
    nearbyCourseHowMany: "幾個地點",
    nearbyCourseStops: (n: number) => `${n}個地點`,
    nearbyCourseReachWalk: "步行",
    nearbyCourseReachTransit: "也搭地鐵",
    nearbyCourseAnyTheme: "不限",
    nearbyCourseMake: "產生路線",
    nearbyCourseFinding: "正在定位…",
    nearbyCourseFromMe: "從你的位置",
    nearbyCourseTotal: (dist: string) => `共 直線 ${dist}`,
    nearbyCourseNone: "你附近目前還沒有我們的資料。請在上方地圖選擇一個區。",
    nearbyCourseShort: (n: number) => `附近只找到 ${n} 個地點。`,
    luggageLinkLabel: '寄放 · 車站設施',
    stationNoneShort: '附近沒有地鐵站',
    stationUnknownShort: '最近的地鐵站尚未確認 — 請在地圖上查看',
    lockerNote: '多數車站設有自助置物櫃（T-Locker）。',
    lockerOfficialLabel: '首爾交通公社官方頁面',
    luggageOfficialTitle: 'T-Luggage（首爾交通公社）',
    luggageOfficialWhat: '六個車站設有人工寄放櫃檯。',
    exitNumber: (e) => `${e}號出口`,
    branchWhere: (f, w) => `${f}樓 · ${w}方向`,
    bookOnlineLabel: '預約與說明',
    priceBaseHours: (h) => `基本${h}小時`,
    priceWeekdayLabel: '平日',
    priceWeekendLabel: '週末',
    priceExtraLine: (w) => `之後每小時加${w}韓元`,
    openHoursLine: (a, b) => `每天 ${a}–${b}`,
    priceMayChangeOn: (d) => `價格可能變動。確認日期 ${d}`,
    driverCardHint: '請把這個畫面給計程車司機看，上面是韓文。',
    driverCardClose: '關閉',
    myLocationFind: '📍 我的位置',
    myLocationHere: (gu) => `您現在在${gu}`,
    myLocationOutside: '您在{city}以外',
    myLocationFailed: '無法取得位置，請再點一次。',
    myLocationNoPermission: '定位權限已關閉。請在瀏覽器中允許定位後再次點擊。',
    myLocationMapProblem: '地圖服務發生問題，我們會盡快修復。',
    mapLocating: '正在定位…',

    seasonThemeAutumnLine: '走進秋天 · 首爾的楓葉',
    seasonThemeSpringLine: '走進春天 · 首爾的花路',
    seasonThemeGo: '按區查看',
    // 🌸🍁 이 계절의 길 (zh-TW)
    seasonRoadsSpring: '春季賞花步道',
    seasonRoadsAutumn: '秋季賞楓步道',
    seasonRoadsCount: (n) => `${n}處`,
    seasonRoadsShowAll: '查看全部',
    seasonRoadsShowLess: '收合',
    seasonRoadsSpecies: '樹種',
    seasonRoadsLength: '長度',

    categoryLabels: {
      market: '市場',
      flower: '花路',
      walk: '散步路線',
      walkFlower: '散步路線與花路',
      hike: '登山路線',
      museum: '博物館',
      shop: '購物',
      festival: '節慶',
      street: '小巷‧街道',
      autumn: '賞楓步道',
      temple: '寺廟',
      beach: '海濱與海灘',
      view: '觀景與夜景',
    },
    pastEditionBadge: (y) => `${y}年那一屆`,
    pastEditionNote: (y) => `這是${y}年那一屆的紀錄。今年是否舉辦請查看官方公告`,

    months: {
      1: '1月', 2: '2月', 3: '3月', 4: '4月', 5: '5月', 6: '6月',
      7: '7月', 8: '8月', 9: '9月', 10: '10月', 11: '11月', 12: '12月',
    },

    feelsLike: '體感溫度',
    weatherUpdatedAt: '更新時間',
    rainyH1: '下雨天的首爾',
    rainyIndoorGroup: '在建築內 — 完全淋不到雨',
    rainyArcadeGroup: '有頂棚的市場 — 中央通道',
    rainyArcadeNote: '中央通道有頂棚，而且相當長，足夠你淋不到雨地逛上一圈。不過旁邊的小巷可能是露天的，還是帶把傘吧。',
    rainyMissing: '地下商街尚未收錄。首爾設施公團經營著25處，我們會逐一確認後加入 — 沒有確認過的不收錄。',
    rainyCta: (n) => `下雨也能去的${n}處`,
    rainySub: '有屋頂、離地鐵站近的地方',
    rainyNow: '正在下雨',
    rainyForecast: '今天有雨',
    rainyOtherLines: '其他線路',
  },

  vi: {
    themeSwitchLabel: 'Chuyển đổi chủ đề',
    searchLabel: 'Tìm kiếm (sắp ra mắt)',
    notificationLabel: 'Thông báo (sắp ra mắt)',
    homeTab: 'Trang chủ',
    calendarTab: 'Lịch',
    savedPlacesTab: 'Đã lưu',
    saveLabel: 'Lưu',
    unsaveLabel: 'Bỏ lưu',
    savedEmptyTitle: 'Chưa lưu địa điểm nào',
    savedEmptyBody: 'Nhấn 🤍 ở địa điểm bạn thích, nó sẽ hiện ở đây.',
    savedOnThisPhone: 'Địa điểm đã lưu chỉ nằm trên thiết bị này.',
    noSignup: 'Không cần đăng ký',
    cityPickerTitle: 'Bạn đi đâu ở Hàn Quốc?',
    cityCardLabel: 'Chọn thành phố',
    cityPickerNote: 'Chúng tôi thêm từng thành phố một.',
    cityGroupBig: 'Thành phố lớn',
    cityGroupProvince: 'Tỉnh',
    cityReady: 'Xem được ngay',
    citySoon: 'Sắp có',
    cityLater: 'Chưa có',
    watchVideo: 'Hướng dẫn',
    rainyDay: 'Ngày mưa',
    installTitle: 'Dùng như một ứng dụng',
    installBody: 'Thêm vào màn hình chính — mở được cả khi không có mạng.',
    installBodyIos: 'Nút chia sẻ → "Thêm vào MH chính"',
    installAction: 'Cài đặt',
    installDismiss: 'Đóng',
    settingsTab: 'Cài đặt',

    monthlyEditorLabel: 'Lựa chọn tháng này',
    monthlyTitle: (month) => `Điều không được bỏ lỡ trong tháng ${getMonthName('vi', month)}`,
    noFestivalsMessage: (month) =>
      `Không có lễ hội nào được xác nhận vào tháng ${getMonthName('vi', month)} trong phiên này — nhưng có thể có các sự kiện mà chúng tôi chưa ghi lại.`,
    whenToday: "Hôm nay",
    whenWeekend: "Cuối tuần này",
    whenWeek: "Tuần này",
    whenListNote: (n) => `${n} sự kiện đã xác nhận ngày · sự kiện chưa có ngày nằm trong mục xem theo tháng`,
    whenEmpty: "Chưa có sự kiện nào được xác nhận ngày trong khoảng này.",
    whenSeeMonth: "Xem cả tháng này",
    whenLongTitle: (n) => `${n} sự kiện kéo dài nhiều tuần`,
    whenLongNote: "Các sự kiện này kéo dài nhiều tuần. Hãy xem thông báo chính thức để biết ngày và giờ mở cửa.",
    quickNear: "Gần tôi",
    quickWeekend: "Cuối tuần này",
    quickToday: "Diễn ra hôm nay",
    quickWalk: "Đường đi bộ",
    quickNavLabel: "Lối tắt",
    recTitle: "Lễ hội gợi ý",
    recNext: "Lễ hội tiếp theo",
    recClose: "Đóng",
    recSkipToday: "Hôm nay không hiện nữa",
    recDatesMayChange: "Ngày có thể thay đổi tùy ban tổ chức",
    nearbyFestivalsTitle: (n) => `${n} lễ hội ở vùng lân cận`,
    nearbyFestivalsNote:
      "Lễ hội ở các tỉnh lân cận, cách khoảng một đến hai giờ lái xe. Mỗi thẻ đều ghi rõ thuộc vùng nào.",
    undatedFestivalsTitle: (n) => `${n} lễ hội chưa có ngày xác nhận`,
    undatedFestivalsNote:
      'Các lễ hội này vẫn diễn ra, nhưng ngày của năm nay chưa được xác nhận. Khi có, chúng sẽ được đưa lên lịch ở trên.',
    festivalEndedThisYearLabel: 'Năm nay đã kết thúc · sẽ trở lại vào năm sau',
    venuePhotoCredit: (place) => `📍 Ảnh ${place} — nơi diễn ra lễ hội`,
    photoCredit: 'Ảnh: Tổ chức Du lịch Hàn Quốc',
    morePhotos: (n: number) => `${n} ảnh — chạm để xem tiếp`,

    viewSeason: 'Mùa',
    viewDistrict: 'Khu phố',
    viewRainy: 'Ngày mưa',
    exploreNowLabel: 'Các địa điểm bạn có thể đến ngay',
    exploreTitle: 'Mỗi khu phố một {city} khác',
    tapDistrictHint: 'Chạm vào một quận để xem các địa điểm ở đó',
    mapDisclaimerStart: 'Màu đậm là ',
    mapDisclaimerBold: 'quận đã có nơi để đi',
    mapDisclaimerEnd: ', màu nhạt là quận đang được cập nhật.',
    noPlacesInDistrictMessage: (gu) => `${gu} chưa được điều tra.`,
    flowerBloomDisclaimer:
      'Thời điểm hoa nở (như hoa anh đào) thay đổi mỗi năm tùy theo thời tiết, nên không thể ấn định ngày cụ thể trước. Thường rơi vào khoảng tháng 3-5, hãy kiểm tra thông tin nở hoa theo thời gian thực qua kênh chính thức của thành phố Seoul hoặc quận trước khi đến.',
    mapAppNote: 'Nếu ứng dụng bản đồ không mở trực tiếp, hãy thử tìm kiếm lại bằng tên.',
    backToMap: 'Chọn quận khác',
    kakaoMapLabel: 'KakaoMap',
    naverMapLabel: 'Naver Map',
    seasonTitleAnd: 'và {city}',
    seasonNames: { spring: 'Xuân', summer: 'Hè', autumn: 'Thu', winter: 'Đông' },
    seasonSubtitle: (season, month, count) => `${season} · ${count} lễ hội trong ${month}`,
    themeAll: 'Tất cả',
    themeLabels: { nature: 'Hoa & thiên nhiên', light: 'Ánh sáng & pháo hoa', music: 'Âm nhạc & vũ điệu', food: 'Ẩm thực', history: 'Lịch sử & truyền thống', street: 'Phố & khu dân cư' },
    monthPeriod: (month, period) => `${period === 'early' ? 'Đầu' : period === 'mid' ? 'Giữa' : 'Cuối'} ${month}`,
    festivalDateDisclaimer: 'Ngày tổ chức thay đổi mỗi năm, và ngay cả lịch đã công bố cũng có thể thay đổi tùy ban tổ chức. Hãy xem thông báo chính thức trước khi đi.',
    dataMayBeWrong: 'Đây là dữ liệu do chúng tôi tổng hợp nên có thể sai. Hãy kiểm tra lại trước khi đi.',
    festivalMonthVaries: (m) => `Được tổ chức vào một trong các tháng ${m}, thay đổi theo từng năm — nhấn vào tên để xem ngày năm nay.`,
    festivalBloomVaries: 'Ngày tổ chức thay đổi theo mùa hoa nở — nhấn vào tên để xem lịch năm nay.',
    festivalCheckDates: 'Xem ngày',
    festivalOfficialNotice: 'Thông báo chính thức',
    festivalConfirmedBy: (org) => `Lịch đã được ${org} xác nhận`,
    festivalNoPhoto: 'Không có ảnh vì chưa có bản quyền sử dụng. Nhấn vào tên để mở trang chính thức.',
    nameOnlyNote: 'Chỉ có tên và vị trí do thành phố Seoul đăng ký. Nhấn vào tên để tìm hiểu thêm.',
    aiImageNote: 'Ảnh do AI tạo',
    hikeNoDetailNote: 'Khoảng cách, thời gian và độ khó để trống vì chưa có nguồn xác thực. Nhấn vào tên để tìm hướng dẫn chính thức.',
    contactLabel: 'Liên hệ',
    contactSubject: '[K-Street] Liên hệ',
    contactBodyHint: 'Xin chào. Vui lòng viết câu hỏi của bạn bên dưới.',
    showToDriver: 'Hiện điểm đến',
    shareLabel: 'Chia sẻ',
    shareCopied: 'Đã sao chép',
    shareAppLabel: 'Gửi ứng dụng này cho bạn bè',
    eatNearbyLabel: 'Ăn gần đây',
    nearestStationLabel: 'Ga gần nhất',
    stationInfoLabel: 'Tiện ích tại ga (tiếng Hàn) — tủ khoá, thang máy, lối ra',
    viewByDistance: 'Theo khoảng cách',
    viewByTheme: 'Theo chủ đề',
    fromStationNote: (station: string) => `Khoảng cách đường thẳng từ ${station}`,
    nearbyCourseTitle: "Lộ trình quanh đây",
    nearbyCourseIntro: "Chúng tôi nối các điểm gần bạn nhất từ vị trí hiện tại. Tất cả là khoảng cách đường thẳng — đi bộ sẽ xa hơn.",
    nearbyCourseHowMany: "Bao nhiêu điểm",
    nearbyCourseStops: (n: number) => `${n} điểm`,
    nearbyCourseReachWalk: "Đi bộ",
    nearbyCourseReachTransit: "Có cả tàu điện",
    nearbyCourseAnyTheme: "Bất kỳ",
    nearbyCourseMake: "Tạo lộ trình",
    nearbyCourseFinding: "Đang tìm vị trí…",
    nearbyCourseFromMe: "Từ vị trí của bạn",
    nearbyCourseTotal: (dist: string) => `Tổng ${dist} đường thẳng`,
    nearbyCourseNone: "Quanh đây chúng tôi chưa có dữ liệu. Hãy chọn một quận trên bản đồ phía trên.",
    nearbyCourseShort: (n: number) => `Quanh đây chỉ tìm được ${n} điểm.`,
    luggageLinkLabel: 'Gửi đồ · tiện ích ga',
    stationNoneShort: 'Không có ga gần đây',
    stationUnknownShort: 'Chưa xác định ga gần nhất — hãy xem trên bản đồ',
    lockerNote: 'Phần lớn các ga có tủ khoá tự động (T-Locker).',
    lockerOfficialLabel: 'Trang chính thức của Seoul Metro',
    luggageOfficialTitle: 'T-Luggage (Seoul Metro)',
    luggageOfficialWhat: 'Quầy gửi hành lý có nhân viên tại sáu ga.',
    exitNumber: (e) => `lối ra ${e}`,
    branchWhere: (f, w) => `${f} · hướng ${w}`,
    bookOnlineLabel: 'Đặt chỗ và xem thêm',
    priceBaseHours: (h) => `${h} giờ đầu`,
    priceWeekdayLabel: 'Thứ 2–6',
    priceWeekendLabel: 'Thứ 7–CN',
    priceExtraLine: (w) => `Sau đó ${w} won mỗi giờ`,
    openHoursLine: (a, b) => `Mở cửa ${a}–${b} hằng ngày`,
    priceMayChangeOn: (d) => `Giá có thể thay đổi. Kiểm tra ngày ${d}`,
    driverCardHint: 'Hãy đưa màn hình này cho tài xế taxi xem — nội dung bằng tiếng Hàn.',
    driverCardClose: 'Đóng',
    myLocationFind: '📍 Vị trí của tôi',
    myLocationHere: (gu) => `Bạn đang ở ${gu}`,
    myLocationOutside: 'Bạn đang ở ngoài {city}',
    myLocationFailed: 'Không tìm được vị trí. Hãy nhấn lại.',
    myLocationNoPermission: 'Quyền truy cập vị trí đang tắt. Hãy bật trong trình duyệt rồi nhấn lại.',
    myLocationMapProblem: 'Dịch vụ bản đồ đang gặp sự cố. Chúng tôi sẽ khắc phục sớm.',
    mapLocating: 'Đang định vị…',

    seasonThemeAutumnLine: 'Bước vào mùa thu · Seoul rực lá',
    seasonThemeSpringLine: 'Bước vào mùa xuân · Seoul nở hoa',
    seasonThemeGo: 'Xem theo quận',
    // 🌸🍁 이 계절의 길 (vi)
    seasonRoadsSpring: 'Đường hoa mùa xuân',
    seasonRoadsAutumn: 'Đường lá vàng mùa thu',
    seasonRoadsCount: (n) => `${n} địa điểm`,
    seasonRoadsShowAll: 'Xem tất cả',
    seasonRoadsShowLess: 'Thu gọn',
    seasonRoadsSpecies: 'Loại cây',
    seasonRoadsLength: 'Chiều dài',

    categoryLabels: {
      market: 'Chợ',
      flower: 'Lối đi hoa',
      walk: 'Lối đi bộ',
      walkFlower: 'Đi dạo & hoa',
      hike: 'Tuyến leo núi',
      museum: 'Bảo tàng',
      shop: 'Mua sắm',
      festival: 'Lễ hội',
      street: 'Ngõ & phố',
      autumn: 'Đường lá thu',
      temple: 'Chùa',
      beach: 'Biển & bờ biển',
      view: 'Ngắm cảnh & cảnh đêm',
    },
    pastEditionBadge: (y) => `Kỳ ${y}`,
    pastEditionNote: (y) => `Ghi nhận của kỳ ${y}. Hãy xem thông báo chính thức để biết năm nay có tổ chức không`,

    months: {
      1: 'Tháng 1', 2: 'Tháng 2', 3: 'Tháng 3', 4: 'Tháng 4', 5: 'Tháng 5', 6: 'Tháng 6',
      7: 'Tháng 7', 8: 'Tháng 8', 9: 'Tháng 9', 10: 'Tháng 10', 11: 'Tháng 11', 12: 'Tháng 12',
    },

    feelsLike: 'Cảm thấy như',
    weatherUpdatedAt: 'Cập nhật',
    rainyH1: 'Seoul ngày mưa',
    rainyIndoorGroup: 'Trong nhà — không bị ướt',
    rainyArcadeGroup: 'Chợ có mái che ở lối đi chính',
    rainyArcadeNote: 'Lối đi chính có mái che, và đủ dài để bạn dạo một vòng mà không bị ướt. Tuy vậy các ngõ bên có thể lộ thiên, nên hãy mang theo ô.',
    rainyMissing: 'Phố mua sắm ngầm chưa có ở đây. Seoul Facilities Corporation vận hành 25 khu; chúng tôi sẽ thêm sau khi kiểm chứng từng khu — chưa kiểm tra thì chưa đưa vào.',
    rainyCta: (n) => `${n} chỗ vẫn đi được khi mưa`,
    rainySub: 'Có mái che và gần ga tàu',
    rainyNow: 'Đang mưa',
    rainyForecast: 'Dự báo có mưa hôm nay',
    rainyOtherLines: 'Các tuyến khác',
  },

  es: {
    themeSwitchLabel: 'Cambiar tema',
    searchLabel: 'Buscar (próximamente)',
    notificationLabel: 'Notificaciones (próximamente)',
    homeTab: 'Inicio',
    calendarTab: 'Calendario',
    savedPlacesTab: 'Guardados',
    saveLabel: 'Guardar',
    unsaveLabel: 'Quitar de guardados',
    savedEmptyTitle: 'Aún no has guardado nada',
    savedEmptyBody: 'Toca 🤍 en cualquier lugar y aparecerá aquí.',
    savedOnThisPhone: 'Los lugares guardados solo quedan en este dispositivo.',
    noSignup: 'Sin registro',
    cityPickerTitle: '¿A dónde vas en Corea?',
    cityCardLabel: 'Elegir ciudad',
    cityPickerNote: 'Añadimos ciudades una a una.',
    cityGroupBig: 'Ciudades principales',
    cityGroupProvince: 'Provincias',
    cityReady: 'Ya disponible',
    citySoon: 'Próximamente',
    cityLater: 'Todavía no',
    watchVideo: 'Cómo funciona',
    rainyDay: 'Día de lluvia',
    installTitle: 'Úsala como una app',
    installBody: 'Añádela a tu pantalla de inicio: abre incluso sin conexión.',
    installBodyIos: 'Botón compartir → "Añadir a inicio"',
    installAction: 'Instalar',
    installDismiss: 'Cerrar',
    settingsTab: 'Configuración',

    monthlyEditorLabel: 'Selecciones del mes',
    monthlyTitle: (month) => `No te pierdas en ${getMonthName('es', month)}`,
    noFestivalsMessage: (month) =>
      `No hay festivales confirmados en ${getMonthName('es', month)} en esta sesión — pero puede haber eventos que aún no hemos documentado.`,
    whenToday: "Hoy",
    whenWeekend: "Este fin de semana",
    whenWeek: "Esta semana",
    whenListNote: (n) => `${n} eventos con fecha confirmada · los que aún no tienen fecha están en la vista por meses`,
    whenEmpty: "Aún no hay eventos con fecha confirmada en este periodo.",
    whenSeeMonth: "Ver todo este mes",
    whenLongTitle: (n) => `${n} eventos de larga duración`,
    whenLongNote: "Duran varias semanas. Consulta el aviso oficial para saber qué días y a qué hora abren.",
    quickNear: "Cerca de mí",
    quickWeekend: "Este fin de semana",
    quickToday: "Hoy",
    quickWalk: "Rutas a pie",
    quickNavLabel: "Accesos rápidos",
    recTitle: "Festivales recomendados",
    recNext: "Siguiente festival",
    recClose: "Cerrar",
    recSkipToday: "No mostrar más hoy",
    recDatesMayChange: "Las fechas pueden cambiar según el organizador",
    nearbyFestivalsTitle: (n) => `${n} más en regiones cercanas`,
    nearbyFestivalsNote:
      "Festivales en regiones vecinas, a una o dos horas en coche. Cada tarjeta indica a qué región pertenece.",
    undatedFestivalsTitle: (n) => `${n} festivales sin fecha confirmada`,
    undatedFestivalsNote:
      'Sí se celebran, pero las fechas de este año aún no están confirmadas. Pasarán al calendario de arriba en cuanto lo estén.',
    festivalEndedThisYearLabel: 'La edición de este año ha terminado · vuelve el año que viene',
    venuePhotoCredit: (place) => `📍 Foto de ${place}, donde se celebra el festival`,
    photoCredit: 'Foto: Organización de Turismo de Corea',
    morePhotos: (n: number) => `${n} fotos — toca para ver la siguiente`,

    viewSeason: 'Temporadas',
    viewDistrict: 'Barrios',
    viewRainy: 'Lluvia',
    exploreNowLabel: 'Lugares donde puedes ir ahora',
    exploreTitle: 'Un {city} distinto en cada barrio',
    tapDistrictHint: 'Toca un distrito para ver sus lugares',
    mapDisclaimerStart: 'Los distritos en color ',
    mapDisclaimerBold: 'ya tienen lugares que visitar',
    mapDisclaimerEnd: '; los más claros aún están en preparación.',
    noPlacesInDistrictMessage: (gu) => `${gu} aún no ha sido investigado.`,
    flowerBloomDisclaimer:
      'Las fechas de floración (como los cerezos) cambian cada año según el clima, por lo que no se puede fijar una fecha exacta. Suele ser entre marzo y mayo — consulta los canales oficiales de la ciudad de Seúl o del distrito para conocer el estado de floración en tiempo real antes de ir.',
    mapAppNote: 'Si la app de mapas no se abre directamente, prueba a buscar el nombre tú mismo.',
    backToMap: 'Elegir otro distrito',
    kakaoMapLabel: 'KakaoMap',
    naverMapLabel: 'Naver Map',
    seasonTitleAnd: 'y {city}',
    seasonNames: { spring: 'Primavera', summer: 'Verano', autumn: 'Otoño', winter: 'Invierno' },
    seasonSubtitle: (season, month, count) => `${season} · ${count} festival${count === 1 ? '' : 'es'} en ${month}`,
    themeAll: 'Todos',
    themeLabels: { nature: 'Flores y naturaleza', light: 'Luces y fuegos artificiales', music: 'Música y danza', food: 'Gastronomía', history: 'Historia y tradición', street: 'Calles y barrios' },
    monthPeriod: (month, period) => `${period === 'early' ? 'Principios' : period === 'mid' ? 'Mediados' : 'Finales'} de ${month}`,
    festivalDateDisclaimer: 'Las fechas cambian cada año y, incluso una vez confirmadas, pueden cambiar por decisión de la organización. Consulta el aviso oficial antes de ir.',
    dataMayBeWrong: 'Son datos recopilados por nosotros, así que pueden contener errores. Compruébalo otra vez antes de ir.',
    festivalMonthVaries: (m) => `Se celebra en uno de estos meses (${m}) y cambia cada año: toca el nombre para ver las fechas de este año.`,
    festivalBloomVaries: 'Las fechas cambian con la floración cada año: toca el nombre para ver el calendario de este año.',
    festivalCheckDates: 'Ver fechas',
    festivalOfficialNotice: 'Aviso oficial',
    festivalConfirmedBy: (org) => `Fechas confirmadas por ${org}`,
    festivalNoPhoto: 'Sin foto: no tenemos los derechos de imagen. Toca el nombre para ver la página oficial.',
    nameOnlyNote: 'Solo el nombre y la ubicación registrados por la ciudad de Seúl. Toca el nombre para buscar más.',
    aiImageNote: 'Imagen generada por IA',
    hikeNoDetailNote: 'Dejamos en blanco distancia, duración y dificultad: no tenemos una fuente confirmada. Toca el nombre para ver la guía oficial.',
    contactLabel: 'Contacto',
    contactSubject: '[K-Street] Consulta',
    contactBodyHint: 'Hola. Escriba su pregunta a continuación.',
    showToDriver: 'Ver destino',
    shareLabel: 'Compartir',
    shareCopied: 'Copiado',
    shareAppLabel: 'Enviar esta app a un amigo',
    eatNearbyLabel: 'Comer cerca',
    nearestStationLabel: 'Estación más cercana',
    stationInfoLabel: 'Instalaciones de la estación (en coreano): taquillas, ascensores, salidas',
    viewByDistance: 'Por distancia',
    viewByTheme: 'Por tema',
    fromStationNote: (station: string) => `Distancia en línea recta desde ${station}`,
    nearbyCourseTitle: "Una ruta cerca de ti",
    nearbyCourseIntro: "Encadenamos los lugares más cercanos desde donde estás. Todas las distancias son en línea recta; andando se tarda más.",
    nearbyCourseHowMany: "Cuántas paradas",
    nearbyCourseStops: (n: number) => `${n} paradas`,
    nearbyCourseReachWalk: "A pie",
    nearbyCourseReachTransit: "También en metro",
    nearbyCourseAnyTheme: "Cualquiera",
    nearbyCourseMake: "Crear la ruta",
    nearbyCourseFinding: "Buscando tu ubicación…",
    nearbyCourseFromMe: "Desde ti",
    nearbyCourseTotal: (dist: string) => `${dist} en total, en línea recta`,
    nearbyCourseNone: "Todavía no tenemos nada cerca de ti. Elige un distrito en el mapa de arriba.",
    nearbyCourseShort: (n: number) => `Cerca de ti solo encontramos ${n}.`,
    luggageLinkLabel: 'Consigna y servicios',
    stationNoneShort: 'Sin estación cerca',
    stationUnknownShort: 'Estación más cercana sin verificar — búscala en el mapa',
    lockerNote: 'La mayoría de las estaciones tienen taquillas (T-Locker).',
    lockerOfficialLabel: 'Página oficial del metro de Seúl',
    luggageOfficialTitle: 'T-Luggage (metro de Seúl)',
    luggageOfficialWhat: 'Mostradores de consigna atendidos en seis estaciones.',
    exitNumber: (e) => `salida ${e}`,
    branchWhere: (f, w) => `${f} · hacia ${w}`,
    bookOnlineLabel: 'Reservar y saber más',
    priceBaseHours: (h) => `Primeras ${h} horas`,
    priceWeekdayLabel: 'Lun–Vie',
    priceWeekendLabel: 'Sáb–Dom',
    priceExtraLine: (w) => `Después ${w} wones por hora`,
    openHoursLine: (a, b) => `Abierto ${a}–${b} todos los días`,
    priceMayChangeOn: (d) => `Los precios pueden cambiar. Comprobado el ${d}`,
    driverCardHint: 'Muestra esta pantalla al taxista: está escrita en coreano.',
    driverCardClose: 'Cerrar',
    myLocationFind: '📍 Mi ubicación',
    myLocationHere: (gu) => `Estás en ${gu}`,
    myLocationOutside: 'Estás fuera de {city}',
    myLocationFailed: 'No se pudo obtener tu ubicación. Toca para reintentar.',
    myLocationNoPermission: 'El acceso a la ubicación está desactivado. Actívalo en tu navegador y vuelve a tocar.',
    myLocationMapProblem: 'Nuestro servicio de mapas tiene problemas. Lo estamos solucionando.',
    mapLocating: 'Ubicando…',

    seasonThemeAutumnLine: 'Caminar hacia el otoño · Seúl en color',
    seasonThemeSpringLine: 'Caminar hacia la primavera · Seúl en flor',
    seasonThemeGo: 'Ver por distrito',
    // 🌸🍁 이 계절의 길 (es)
    seasonRoadsSpring: 'Paseos de flores de primavera',
    seasonRoadsAutumn: 'Paseos de hojas de otoño',
    seasonRoadsCount: (n) => `${n} lugares`,
    seasonRoadsShowAll: 'Ver todo',
    seasonRoadsShowLess: 'Ver menos',
    seasonRoadsSpecies: 'Árboles',
    seasonRoadsLength: 'Longitud',

    categoryLabels: {
      market: 'Mercados',
      flower: 'Caminos florales',
      walk: 'Rutas a pie',
      walkFlower: 'Paseos y flores',
      hike: 'Rutas de senderismo',
      museum: 'Museos',
      shop: 'Compras',
      festival: 'Festivales',
      street: 'Callejones',
      autumn: 'Rutas de otoño',
      temple: 'Templos',
      beach: 'Playas y costa',
      view: 'Miradores y vistas nocturnas',
    },
    pastEditionBadge: (y) => `Edición ${y}`,
    pastEditionNote: (y) => `Registro de la edición de ${y}. Consulta el aviso oficial para saber si se celebra este año`,

    months: {
      1: 'Enero', 2: 'Febrero', 3: 'Marzo', 4: 'Abril', 5: 'Mayo', 6: 'Junio',
      7: 'Julio', 8: 'Agosto', 9: 'Septiembre', 10: 'Octubre', 11: 'Noviembre', 12: 'Diciembre',
    },

    feelsLike: 'Sensación térmica',
    weatherUpdatedAt: 'Actualizado',
    rainyH1: 'Seúl en un día de lluvia',
    rainyIndoorGroup: 'Bajo techo — no te mojas nada',
    rainyArcadeGroup: 'Mercados con el pasillo central cubierto',
    rainyArcadeNote: 'El pasillo central está cubierto y es lo bastante largo para dar una vuelta completa sin mojarte. Aun así, los callejones laterales pueden estar al aire libre: lleva paraguas.',
    rainyMissing: 'Las galerías comerciales subterráneas aún no están aquí. La Corporación de Instalaciones de Seúl gestiona 25; las añadiremos cuando hayamos comprobado cada una: no publicamos lo que no hemos comprobado.',
    rainyCta: (n) => `${n} lugares que funcionan con lluvia`,
    rainySub: 'Cubiertos y cerca del metro',
    rainyNow: 'Está lloviendo',
    rainyForecast: 'Lluvia prevista hoy',
    rainyOtherLines: 'Otras líneas',
  },

  fr: {
    themeSwitchLabel: 'Changer de thème',
    searchLabel: 'Rechercher (bientôt)',
    notificationLabel: 'Notifications (bientôt)',
    homeTab: 'Accueil',
    calendarTab: 'Calendrier',
    savedPlacesTab: 'Enregistrés',
    saveLabel: 'Enregistrer',
    unsaveLabel: 'Retirer des enregistrés',
    savedEmptyTitle: 'Rien d\'enregistré pour l\'instant',
    savedEmptyBody: 'Touchez 🤍 sur un lieu et il apparaîtra ici.',
    savedOnThisPhone: 'Les lieux enregistrés restent sur cet appareil uniquement.',
    noSignup: 'Sans inscription',
    cityPickerTitle: 'Où allez-vous en Corée ?',
    cityCardLabel: 'Choisir la ville',
    cityPickerNote: 'Nous ajoutons les villes une par une.',
    cityGroupBig: 'Grandes villes',
    cityGroupProvince: 'Provinces',
    cityReady: 'Disponible',
    citySoon: 'Bientôt',
    cityLater: 'Pas encore',
    watchVideo: "Mode d'emploi",
    rainyDay: 'Jour de pluie',
    installTitle: 'Utilisez-la comme une appli',
    installBody: 'Ajoutez-la à l\'écran d\'accueil : elle s\'ouvre même hors ligne.',
    installBodyIos: 'Bouton partager → "Sur l\'écran d\'accueil"',
    installAction: 'Installer',
    installDismiss: 'Fermer',
    settingsTab: 'Paramètres',

    monthlyEditorLabel: 'Sélections du mois',
    monthlyTitle: (month) => `À ne pas manquer en ${getMonthName('fr', month)}`,
    noFestivalsMessage: (month) =>
      `Aucun festival confirmé en ${getMonthName('fr', month)} dans cette session — mais il peut y avoir des événements que nous n'avons pas encore documentés.`,
    whenToday: "Aujourd'hui",
    whenWeekend: "Ce week-end",
    whenWeek: "Cette semaine",
    whenListNote: (n) => `${n} événements à date confirmée · ceux sans date fixée sont dans la vue par mois`,
    whenEmpty: "Aucun événement à date confirmée sur cette période pour l'instant.",
    whenSeeMonth: "Voir tout ce mois",
    whenLongTitle: (n) => `${n} événements de longue durée`,
    whenLongNote: "Ils durent plusieurs semaines. Consultez l'annonce officielle pour les jours et horaires d'ouverture.",
    quickNear: "Près de moi",
    quickWeekend: "Ce week-end",
    quickToday: "Aujourd'hui",
    quickWalk: "Balades à pied",
    quickNavLabel: "Raccourcis",
    recTitle: "Festivals à ne pas manquer",
    recNext: "Festival suivant",
    recClose: "Fermer",
    recSkipToday: "Ne plus afficher aujourd\u2019hui",
    recDatesMayChange: "Les dates peuvent changer selon l\u2019organisateur",
    nearbyFestivalsTitle: (n) => `${n} autres dans les régions voisines`,
    nearbyFestivalsNote:
      "Festivals des régions voisines, à une ou deux heures de route. Chaque carte indique sa région.",
    undatedFestivalsTitle: (n) => `${n} festivals sans date confirmée`,
    undatedFestivalsNote:
      'Ils ont bien lieu, mais les dates de cette année ne sont pas encore confirmées. Ils rejoindront le calendrier ci-dessus dès que ce sera le cas.',
    festivalEndedThisYearLabel: 'L\'édition de cette année est terminée · elle revient l\'an prochain',
    venuePhotoCredit: (place) => `📍 Photo de ${place}, lieu du festival`,
    photoCredit: 'Photo : Organisation du Tourisme de Corée',
    morePhotos: (n: number) => `${n} photos — appuyez pour la suivante`,

    viewSeason: 'Saisons',
    viewDistrict: 'Quartiers',
    viewRainy: 'Pluie',
    exploreNowLabel: 'Où vous pouvez aller maintenant',
    exploreTitle: 'Un {city} différent dans chaque quartier',
    tapDistrictHint: 'Touchez un arrondissement pour voir ses lieux',
    mapDisclaimerStart: 'Les arrondissements colorés ',
    mapDisclaimerBold: 'ont déjà des lieux à visiter',
    mapDisclaimerEnd: ' ; les plus pâles sont encore en préparation.',
    noPlacesInDistrictMessage: (gu) => `${gu} n'a pas encore été enquêté.`,
    flowerBloomDisclaimer:
      "Les dates de floraison (cerisiers, etc.) changent chaque année selon la météo, il n'est donc pas possible de fixer une date précise. Cela se situe généralement entre mars et mai — consultez les canaux officiels de la ville de Séoul ou du district pour connaître l'état de la floraison en temps réel avant de vous y rendre.",
    mapAppNote: "Si l'application de carte ne s'ouvre pas directement, essayez de rechercher le nom vous-même.",
    backToMap: 'Choisir un autre quartier',
    kakaoMapLabel: 'KakaoMap',
    naverMapLabel: 'Naver Map',
    seasonTitleAnd: 'et {city}',
    seasonNames: { spring: 'Printemps', summer: 'Été', autumn: 'Automne', winter: 'Hiver' },
    seasonSubtitle: (season, month, count) => `${season} · ${count} festival${count === 1 ? '' : 's'} en ${month}`,
    themeAll: 'Tous',
    themeLabels: { nature: 'Fleurs et nature', light: 'Lumières et feux d’artifice', music: 'Musique et danse', food: 'Gastronomie', history: 'Histoire et tradition', street: 'Rues et quartiers' },
    monthPeriod: (month, period) => `${period === 'early' ? 'Début' : period === 'mid' ? 'Mi-' : 'Fin'} ${month}`,
    festivalDateDisclaimer: 'Les dates changent chaque année et, même confirmées, peuvent être modifiées par l’organisateur. Consultez l’annonce officielle avant de partir.',
    dataMayBeWrong: 'Ce sont des données que nous avons rassemblées, elles peuvent donc comporter des erreurs. Vérifiez encore une fois avant de partir.',
    festivalMonthVaries: (m) => `A lieu l'un de ces mois (${m}), et cela change chaque année — appuyez sur le nom pour les dates de cette année.`,
    festivalBloomVaries: 'Les dates changent avec la floraison chaque année — appuyez sur le nom pour le calendrier de cette année.',
    festivalCheckDates: 'Voir les dates',
    festivalOfficialNotice: 'Avis officiel',
    festivalConfirmedBy: (org) => `Dates confirmées par ${org}`,
    festivalNoPhoto: 'Pas de photo : nous n’avons pas les droits d’image. Appuyez sur le nom pour la page officielle.',
    nameOnlyNote: 'Seuls le nom et le lieu enregistrés par la ville de Séoul. Appuyez sur le nom pour en savoir plus.',
    aiImageNote: 'Image générée par IA',
    hikeNoDetailNote: 'Distance, durée et difficulté sont laissées vides : aucune source confirmée. Appuyez sur le nom pour la notice officielle.',
    contactLabel: 'Nous contacter',
    contactSubject: '[K-Street] Question',
    contactBodyHint: 'Bonjour. Veuillez écrire votre question ci-dessous.',
    showToDriver: 'Voir destination',
    shareLabel: 'Partager',
    shareCopied: 'Copié',
    shareAppLabel: 'Envoyer cette appli à un ami',
    eatNearbyLabel: 'Où manger',
    nearestStationLabel: 'Station la plus proche',
    stationInfoLabel: 'Équipements de la station (en coréen) : casiers, ascenseurs, sorties',
    viewByDistance: 'Par distance',
    viewByTheme: 'Par thème',
    fromStationNote: (station: string) => `Distance à vol d\'oiseau depuis ${station}`,
    nearbyCourseTitle: "Un parcours près de vous",
    nearbyCourseIntro: "Nous relions les lieux les plus proches depuis votre position. Toutes les distances sont à vol d'oiseau — à pied, c'est plus long.",
    nearbyCourseHowMany: "Combien d'étapes",
    nearbyCourseStops: (n: number) => `${n} étapes`,
    nearbyCourseReachWalk: "À pied",
    nearbyCourseReachTransit: "Métro aussi",
    nearbyCourseAnyTheme: "Peu importe",
    nearbyCourseMake: "Créer le parcours",
    nearbyCourseFinding: "Localisation en cours…",
    nearbyCourseFromMe: "Depuis vous",
    nearbyCourseTotal: (dist: string) => `${dist} au total, à vol d'oiseau`,
    nearbyCourseNone: "Nous n'avons encore rien près de vous. Choisissez un arrondissement sur la carte ci-dessus.",
    nearbyCourseShort: (n: number) => `Près de vous, nous n'avons trouvé que ${n}.`,
    luggageLinkLabel: 'Consigne et services',
    stationNoneShort: 'Pas de station à proximité',
    stationUnknownShort: 'Station la plus proche non vérifiée — cherchez sur la carte',
    lockerNote: 'La plupart des stations ont des casiers (T-Locker).',
    lockerOfficialLabel: 'Page officielle du métro de Séoul',
    luggageOfficialTitle: 'T-Luggage (métro de Séoul)',
    luggageOfficialWhat: 'Comptoirs de consigne avec personnel dans six stations.',
    exitNumber: (e) => `sortie ${e}`,
    branchWhere: (f, w) => `${f} · vers ${w}`,
    bookOnlineLabel: 'Réserver et en savoir plus',
    priceBaseHours: (h) => `${h} premières heures`,
    priceWeekdayLabel: 'Lun–Ven',
    priceWeekendLabel: 'Sam–Dim',
    priceExtraLine: (w) => `Ensuite ${w} wons par heure`,
    openHoursLine: (a, b) => `Ouvert ${a}–${b} tous les jours`,
    priceMayChangeOn: (d) => `Les tarifs peuvent changer. Vérifié le ${d}`,
    driverCardHint: 'Montrez cet écran au chauffeur de taxi : il est rédigé en coréen.',
    driverCardClose: 'Fermer',
    myLocationFind: '📍 Ma position',
    myLocationHere: (gu) => `Vous êtes à ${gu}`,
    myLocationOutside: 'Vous êtes hors de {city}',
    myLocationFailed: 'Position introuvable. Appuyez pour réessayer.',
    myLocationNoPermission: 'L’accès à la position est désactivé. Autorisez-le dans votre navigateur, puis appuyez à nouveau.',
    myLocationMapProblem: 'Notre service de cartes rencontre un problème. Nous le corrigeons.',
    mapLocating: 'Localisation…',

    seasonThemeAutumnLine: 'Entrer dans l\'automne · Séoul en couleurs',
    seasonThemeSpringLine: 'Entrer dans le printemps · Séoul en fleurs',
    seasonThemeGo: 'Voir par arrondissement',
    // 🌸🍁 이 계절의 길 (fr)
    seasonRoadsSpring: 'Balades fleuries du printemps',
    seasonRoadsAutumn: 'Balades d\'automne',
    seasonRoadsCount: (n) => `${n} lieux`,
    seasonRoadsShowAll: 'Tout afficher',
    seasonRoadsShowLess: 'Réduire',
    seasonRoadsSpecies: 'Arbres',
    seasonRoadsLength: 'Longueur',

    categoryLabels: {
      market: 'Marchés',
      flower: 'Chemins fleuris',
      walk: 'Sentiers pédestres',
      walkFlower: 'Balades et fleurs',
      hike: 'Sentiers de randonnée',
      museum: 'Musées',
      shop: 'Shopping',
      festival: 'Festivals',
      street: 'Ruelles',
      autumn: 'Routes d\'automne',
      temple: 'Temples',
      beach: 'Plages et littoral',
      view: 'Panoramas et vues nocturnes',
    },
    pastEditionBadge: (y) => `Édition ${y}`,
    pastEditionNote: (y) => `Trace de l’édition ${y}. Consultez l’avis officiel pour savoir si elle a lieu cette année`,

    months: {
      1: 'Janvier', 2: 'Février', 3: 'Mars', 4: 'Avril', 5: 'Mai', 6: 'Juin',
      7: 'Juillet', 8: 'Août', 9: 'Septembre', 10: 'Octobre', 11: 'Novembre', 12: 'Décembre',
    },

    feelsLike: 'Ressenti',
    weatherUpdatedAt: 'Mis à jour',
    rainyH1: 'Séoul un jour de pluie',
    rainyIndoorGroup: 'À l\'intérieur — on ne se mouille pas du tout',
    rainyArcadeGroup: 'Marchés à l\'allée centrale couverte',
    rainyArcadeNote: 'L\'allée centrale est couverte, et assez longue pour faire le tour sans se mouiller. Les ruelles latérales peuvent toutefois être à ciel ouvert : gardez un parapluie.',
    rainyMissing: 'Les galeries commerçantes souterraines n\'y figurent pas encore. La Seoul Facilities Corporation en gère 25 ; nous les ajouterons après avoir vérifié chacune — nous ne publions pas ce que nous n\'avons pas vérifié.',
    rainyCta: (n) => `${n} lieux qui marchent sous la pluie`,
    rainySub: 'Couverts et près du métro',
    rainyNow: 'Il pleut',
    rainyForecast: 'Pluie prévue aujourd’hui',
    rainyOtherLines: 'Autres lignes',
  },

  de: {
    themeSwitchLabel: 'Design wechseln',
    searchLabel: 'Suchen (in Kürze)',
    notificationLabel: 'Benachrichtigungen (in Kürze)',
    homeTab: 'Startseite',
    calendarTab: 'Kalender',
    savedPlacesTab: 'Gespeichert',
    saveLabel: 'Speichern',
    unsaveLabel: 'Aus Gespeichert entfernen',
    savedEmptyTitle: 'Noch nichts gespeichert',
    savedEmptyBody: 'Tippe bei einem Ort auf 🤍 – er erscheint dann hier.',
    savedOnThisPhone: 'Gespeicherte Orte bleiben nur auf diesem Gerät.',
    noSignup: 'Ohne Anmeldung',
    cityPickerTitle: 'Wohin in Korea?',
    cityCardLabel: 'Stadt wählen',
    cityPickerNote: 'Weitere Städte kommen nach und nach dazu.',
    cityGroupBig: 'Großstädte',
    cityGroupProvince: 'Provinzen',
    cityReady: 'Jetzt verfügbar',
    citySoon: 'Demnächst',
    cityLater: 'Noch nicht',
    watchVideo: "So geht's",
    rainyDay: 'Regentag',
    installTitle: 'Wie eine App nutzen',
    installBody: 'Zum Startbildschirm hinzufügen – öffnet auch offline.',
    installBodyIos: 'Teilen-Button → "Zum Home-Bildschirm"',
    installAction: 'Installieren',
    installDismiss: 'Schließen',
    settingsTab: 'Einstellungen',

    monthlyEditorLabel: 'Auswahl des Monats',
    monthlyTitle: (month) => `Darf man im ${getMonthName('de', month)} nicht verpassen`,
    noFestivalsMessage: (month) =>
      `Keine Festivals im ${getMonthName('de', month)} in dieser Sitzung bestätigt — es kann aber Veranstaltungen geben, die wir noch nicht dokumentiert haben.`,
    whenToday: "Heute",
    whenWeekend: "Dieses Wochenende",
    whenWeek: "Diese Woche",
    whenListNote: (n) => `${n} Veranstaltungen mit bestätigtem Datum · ohne festes Datum: siehe Monatsansicht`,
    whenEmpty: "In diesem Zeitraum gibt es noch keine Veranstaltungen mit bestätigtem Datum.",
    whenSeeMonth: "Ganzen Monat ansehen",
    whenLongTitle: (n) => `${n} länger laufende Veranstaltungen`,
    whenLongNote: "Sie laufen über Wochen. Öffnungstage und -zeiten stehen in der offiziellen Ankündigung.",
    quickNear: "In meiner Nähe",
    quickWeekend: "Dieses Wochenende",
    quickToday: "Heute",
    quickWalk: "Spazierwege",
    quickNavLabel: "Schnellzugriff",
    recTitle: "Festival-Tipps",
    recNext: "Nächstes Festival",
    recClose: "Schließen",
    recSkipToday: "Heute nicht mehr anzeigen",
    recDatesMayChange: "Termine können sich je nach Veranstalter ändern",
    nearbyFestivalsTitle: (n) => `${n} weitere in Nachbarregionen`,
    nearbyFestivalsNote:
      "Feste in benachbarten Regionen, ein bis zwei Autostunden entfernt. Jede Karte nennt die Region.",
    undatedFestivalsTitle: (n) => `${n} Feste ohne bestätigtes Datum`,
    undatedFestivalsNote:
      'Sie finden statt, aber die diesjährigen Termine sind noch nicht bestätigt. Sobald sie es sind, erscheinen sie oben im Kalender.',
    festivalEndedThisYearLabel: 'Die diesjährige Ausgabe ist vorbei · sie kehrt nächstes Jahr zurück',
    venuePhotoCredit: (place) => `📍 Foto von ${place}, dem Veranstaltungsort`,
    photoCredit: 'Foto: Korea Tourism Organization',
    morePhotos: (n: number) => `${n} Fotos — zum Weiterblättern tippen`,

    viewSeason: 'Jahreszeiten',
    viewDistrict: 'Stadtviertel',
    viewRainy: 'Regen',
    exploreNowLabel: 'Orte, die Sie jetzt besuchen können',
    exploreTitle: 'In jedem Viertel ein anderes {city}',
    tapDistrictHint: 'Tippen Sie auf einen Bezirk, um seine Orte zu sehen',
    mapDisclaimerStart: 'Farbige Bezirke ',
    mapDisclaimerBold: 'haben bereits Orte zu besuchen',
    mapDisclaimerEnd: '; blassere werden noch ergänzt.',
    noPlacesInDistrictMessage: (gu) => `${gu} wurde noch nicht untersucht.`,
    flowerBloomDisclaimer:
      'Die Blütezeiten (z. B. Kirschblüten) verschieben sich jedes Jahr je nach Wetter, daher kann kein festes Datum angegeben werden. Meist liegt sie zwischen März und Mai — bitte vor dem Besuch die offiziellen Kanäle der Stadt Seoul bzw. des Bezirks für aktuelle Blüteninformationen prüfen.',
    mapAppNote: 'Wenn die Karten-App nicht direkt öffnet, versuchen Sie, den Namen selbst zu suchen.',
    backToMap: 'Anderen Bezirk wählen',
    kakaoMapLabel: 'KakaoMap',
    naverMapLabel: 'Naver Map',
    seasonTitleAnd: 'und {city}',
    seasonNames: { spring: 'Frühling', summer: 'Sommer', autumn: 'Herbst', winter: 'Winter' },
    seasonSubtitle: (season, month, count) => `${season} · ${count} Feste im ${month}`,
    themeAll: 'Alle',
    themeLabels: { nature: 'Blüten & Natur', light: 'Lichter & Feuerwerk', music: 'Musik & Tanz', food: 'Essen & Trinken', history: 'Geschichte & Tradition', street: 'Straßen & Viertel' },
    monthPeriod: (month, period) => `${period === 'early' ? 'Anfang' : period === 'mid' ? 'Mitte' : 'Ende'} ${month}`,
    festivalDateDisclaimer: 'Die Termine ändern sich jedes Jahr und können auch nach der Bestätigung vom Veranstalter geändert werden. Bitte vor dem Besuch die offizielle Ankündigung prüfen.',
    dataMayBeWrong: 'Das sind von uns zusammengetragene Daten, sie können Fehler enthalten. Bitte vor dem Besuch noch einmal prüfen.',
    festivalMonthVaries: (m) => `Findet in einem dieser Monate statt (${m}) und wechselt jedes Jahr – tippen Sie auf den Namen für die diesjährigen Termine.`,
    festivalBloomVaries: 'Die Termine richten sich nach der Blüte und ändern sich jedes Jahr – tippen Sie auf den Namen für den diesjährigen Termin.',
    festivalCheckDates: 'Termine prüfen',
    festivalOfficialNotice: 'Offizielle Ankündigung',
    festivalConfirmedBy: (org) => `Termine bestätigt von ${org}`,
    festivalNoPhoto: 'Kein Foto – die Bildrechte liegen uns nicht vor. Tippen Sie auf den Namen für die offizielle Seite.',
    nameOnlyNote: 'Nur Name und Lage, wie von der Stadt Seoul erfasst. Tippen Sie auf den Namen, um mehr zu finden.',
    aiImageNote: 'KI-generiertes Bild',
    hikeNoDetailNote: 'Entfernung, Dauer und Schwierigkeit bleiben leer — keine bestätigte Quelle. Tippen Sie auf den Namen für die offizielle Auskunft.',
    contactLabel: 'Kontakt',
    contactSubject: '[K-Street] Anfrage',
    contactBodyHint: 'Hallo. Bitte schreiben Sie Ihre Frage unten.',
    showToDriver: 'Ziel zeigen',
    shareLabel: 'Teilen',
    shareCopied: 'Kopiert',
    shareAppLabel: 'Diese App an Freunde senden',
    eatNearbyLabel: 'Essen in der Nähe',
    nearestStationLabel: 'Nächste Station',
    stationInfoLabel: 'Ausstattung der Station (Koreanisch): Schließfächer, Aufzüge, Ausgänge',
    viewByDistance: 'Nach Entfernung',
    viewByTheme: 'Nach Thema',
    fromStationNote: (station: string) => `Luftlinie ab ${station}`,
    nearbyCourseTitle: "Eine Route in deiner Nähe",
    nearbyCourseIntro: "Wir reihen die nächstgelegenen Orte von deinem Standort aus auf. Alle Angaben sind Luftlinie — zu Fuß ist es weiter.",
    nearbyCourseHowMany: "Wie viele Stationen",
    nearbyCourseStops: (n: number) => `${n} Stationen`,
    nearbyCourseReachWalk: "Zu Fuß",
    nearbyCourseReachTransit: "Auch U-Bahn",
    nearbyCourseAnyTheme: "Egal",
    nearbyCourseMake: "Route erstellen",
    nearbyCourseFinding: "Standort wird gesucht…",
    nearbyCourseFromMe: "Von dir aus",
    nearbyCourseTotal: (dist: string) => `${dist} insgesamt, Luftlinie`,
    nearbyCourseNone: "In deiner Nähe haben wir noch nichts. Wähl oben auf der Karte einen Bezirk.",
    nearbyCourseShort: (n: number) => `In deiner Nähe haben wir nur ${n} gefunden.`,
    luggageLinkLabel: 'Schließfächer & Service',
    stationNoneShort: 'Keine Station in der Nähe',
    stationUnknownShort: 'Nächste Station noch nicht geprüft — auf der Karte suchen',
    lockerNote: 'Die meisten Stationen haben Schließfächer (T-Locker).',
    lockerOfficialLabel: 'Offizielle Seite der Seouler U-Bahn',
    luggageOfficialTitle: 'T-Luggage (Seouler U-Bahn)',
    luggageOfficialWhat: 'Betreute Gepäckschalter in sechs Stationen.',
    exitNumber: (e) => `Ausgang ${e}`,
    branchWhere: (f, w) => `${f} · Richtung ${w}`,
    bookOnlineLabel: 'Buchen und mehr lesen',
    priceBaseHours: (h) => `Erste ${h} Stunden`,
    priceWeekdayLabel: 'Mo–Fr',
    priceWeekendLabel: 'Sa–So',
    priceExtraLine: (w) => `Danach ${w} Won je weitere Stunde`,
    openHoursLine: (a, b) => `Täglich ${a}–${b} geöffnet`,
    priceMayChangeOn: (d) => `Preise können sich ändern. Geprüft am ${d}`,
    driverCardHint: 'Zeigen Sie diesen Bildschirm dem Taxifahrer – er ist auf Koreanisch.',
    driverCardClose: 'Schließen',
    myLocationFind: '📍 Mein Standort',
    myLocationHere: (gu) => `Sie sind in ${gu}`,
    myLocationOutside: 'Sie sind außerhalb von {city}',
    myLocationFailed: 'Standort nicht gefunden. Zum Wiederholen tippen.',
    myLocationNoPermission: 'Der Standortzugriff ist deaktiviert. Erlauben Sie ihn im Browser und tippen Sie erneut.',
    myLocationMapProblem: 'Unser Kartendienst hat gerade ein Problem. Wir beheben es.',
    mapLocating: 'Standort…',

    seasonThemeAutumnLine: 'Hinein in den Herbst · Seoul in Farbe',
    seasonThemeSpringLine: 'Hinein in den Frühling · Seoul in Blüte',
    seasonThemeGo: 'Nach Bezirk ansehen',
    // 🌸🍁 이 계절의 길 (de)
    seasonRoadsSpring: 'Frühlingsblüten-Wege',
    seasonRoadsAutumn: 'Herbstlaub-Wege',
    seasonRoadsCount: (n) => `${n} Orte`,
    seasonRoadsShowAll: 'Alle anzeigen',
    seasonRoadsShowLess: 'Weniger anzeigen',
    seasonRoadsSpecies: 'Bäume',
    seasonRoadsLength: 'Länge',

    categoryLabels: {
      market: 'Märkte',
      flower: 'Blumenwege',
      walk: 'Wanderwege',
      walkFlower: 'Spazier- & Blütenwege',
      hike: 'Wanderstrecken',
      museum: 'Museen',
      shop: 'Einkaufen',
      festival: 'Festivals',
      street: 'Gassen',
      autumn: 'Herbstlaub-Wege',
      temple: 'Tempel',
      beach: 'Strände & Küste',
      view: 'Aussichtspunkte & Nachtblick',
    },
    pastEditionBadge: (y) => `Ausgabe ${y}`,
    pastEditionNote: (y) => `Aufzeichnung der Ausgabe ${y}. Bitte die offizielle Ankündigung prüfen, ob sie dieses Jahr stattfindet`,

    months: {
      1: 'Januar', 2: 'Februar', 3: 'März', 4: 'April', 5: 'Mai', 6: 'Juni',
      7: 'Juli', 8: 'August', 9: 'September', 10: 'Oktober', 11: 'November', 12: 'Dezember',
    },

    feelsLike: 'Gefühlte Temperatur',
    weatherUpdatedAt: 'Aktualisiert',
    rainyH1: 'Seoul an einem Regentag',
    rainyIndoorGroup: 'Im Gebäude — man wird gar nicht nass',
    rainyArcadeGroup: 'Märkte mit überdachtem Hauptgang',
    rainyArcadeNote: 'Der Hauptgang ist überdacht und lang genug, um sich in Ruhe trocken umzusehen. Die Seitengassen können aber offen sein — nehmen Sie einen Schirm mit.',
    rainyMissing: 'Unterirdische Einkaufspassagen fehlen noch. Die Seoul Facilities Corporation betreibt 25 davon; wir nehmen sie auf, sobald wir jede geprüft haben — was wir nicht geprüft haben, nehmen wir nicht auf.',
    rainyCta: (n) => `${n} Orte, die bei Regen funktionieren`,
    rainySub: 'Überdacht und nahe an einer Station',
    rainyNow: 'Es regnet',
    rainyForecast: 'Heute Regen erwartet',
    rainyOtherLines: 'Weitere Linien',
  },

  ru: {
    themeSwitchLabel: 'Изменить тему',
    searchLabel: 'Поиск (скоро)',
    notificationLabel: 'Уведомления (скоро)',
    homeTab: 'Главная',
    calendarTab: 'Календарь',
    savedPlacesTab: 'Сохраненные',
    saveLabel: 'Сохранить',
    unsaveLabel: 'Убрать из сохранённых',
    savedEmptyTitle: 'Пока ничего не сохранено',
    savedEmptyBody: 'Нажмите 🤍 у любого места — оно появится здесь.',
    savedOnThisPhone: 'Сохранённые места остаются только на этом устройстве.',
    noSignup: 'Без регистрации',
    cityPickerTitle: 'Куда в Корее?',
    cityCardLabel: 'Выбрать город',
    cityPickerNote: 'Города добавляем по одному.',
    cityGroupBig: 'Крупные города',
    cityGroupProvince: 'Провинции',
    cityReady: 'Уже доступно',
    citySoon: 'Скоро',
    cityLater: 'Пока нет',
    watchVideo: 'Видеогид',
    rainyDay: 'Дождь',
    installTitle: 'Пользуйтесь как приложением',
    installBody: 'Добавьте на главный экран — откроется даже без интернета.',
    installBodyIos: 'Кнопка «Поделиться» → «На экран «Домой»»',
    installAction: 'Установить',
    installDismiss: 'Закрыть',
    settingsTab: 'Настройки',

    monthlyEditorLabel: 'Выбор месяца',
    monthlyTitle: (month) => `Не пропустите в ${getMonthName('ru', month)}`,
    noFestivalsMessage: (month) =>
      `В этой сессии на ${getMonthName('ru', month)} не подтверждено никаких фестивалей — но могут быть события, которые мы еще не задокументировали.`,
    whenToday: "Сегодня",
    whenWeekend: "В эти выходные",
    whenWeek: "На этой неделе",
    whenListNote: (n) => `Событий с подтверждённой датой: ${n} · события без даты — в просмотре по месяцам`,
    whenEmpty: "В этот период пока нет событий с подтверждённой датой.",
    whenSeeMonth: "Весь этот месяц",
    whenLongTitle: (n) => `Долгие события: ${n}`,
    whenLongNote: "Они идут несколько недель. Дни и часы работы уточняйте в официальном объявлении.",
    quickNear: "Рядом со мной",
    quickWeekend: "В эти выходные",
    quickToday: "Сегодня",
    quickWalk: "Пешие маршруты",
    quickNavLabel: "Быстрый доступ",
    recTitle: "Рекомендуемые фестивали",
    recNext: "Следующий фестиваль",
    recClose: "Закрыть",
    recSkipToday: "Сегодня больше не показывать",
    recDatesMayChange: "Даты могут измениться по решению организатора",
    nearbyFestivalsTitle: (n) => `Ещё ${n} в соседних регионах`,
    nearbyFestivalsNote:
      "Фестивали в соседних регионах — один-два часа на машине. На каждой карточке указан регион.",
    undatedFestivalsTitle: (n) => `Фестивалей без подтверждённой даты: ${n}`,
    undatedFestivalsNote:
      'Они проводятся, но даты этого года ещё не подтверждены. Как только они появятся, фестивали попадут в календарь выше.',
    festivalEndedThisYearLabel: 'В этом году уже завершился · снова пройдёт в следующем году',
    venuePhotoCredit: (place) => `📍 Фото места проведения — ${place}`,
    photoCredit: 'Фото: Организация туризма Кореи',
    morePhotos: (n: number) => `${n} фото — нажмите, чтобы посмотреть следующее`,

    viewSeason: 'Сезоны',
    viewDistrict: 'Районы',
    viewRainy: 'Дождь',
    exploreNowLabel: 'Куда вы можете пойти сейчас',
    exploreTitle: 'В каждом районе — свой {city}',
    tapDistrictHint: 'Нажмите на район, чтобы увидеть места',
    mapDisclaimerStart: 'Яркие районы ',
    mapDisclaimerBold: 'уже содержат места для посещения',
    mapDisclaimerEnd: '; бледные ещё готовятся.',
    noPlacesInDistrictMessage: (gu) => `${gu} еще не был исследован.`,
    flowerBloomDisclaimer:
      'Даты цветения (например, сакуры) каждый год меняются в зависимости от погоды, поэтому точную дату указать нельзя. Обычно это период с марта по май — перед посещением уточните актуальную информацию о цветении на официальных каналах города Сеул или округа.',
    mapAppNote: 'Если приложение карты не открывается напрямую, попробуйте найти название самостоятельно.',
    backToMap: 'Выбрать другой район',
    kakaoMapLabel: 'KakaoMap',
    naverMapLabel: 'Naver Map',
    seasonTitleAnd: 'и {city}',
    seasonNames: { spring: 'Весна', summer: 'Лето', autumn: 'Осень', winter: 'Зима' },
    seasonSubtitle: (season, month, count) => `${season} · фестивалей в ${month}: ${count}`,
    themeAll: 'Все',
    themeLabels: { nature: 'Цветы и природа', light: 'Огни и фейерверки', music: 'Музыка и танцы', food: 'Еда и напитки', history: 'История и традиции', street: 'Улицы и кварталы' },
    monthPeriod: (month, period) => `${period === 'early' ? 'Начало' : period === 'mid' ? 'Середина' : 'Конец'} — ${month}`,
    festivalDateDisclaimer: 'Даты меняются каждый год, и даже подтверждённые даты организатор может изменить. Перед поездкой проверьте официальное объявление.',
    dataMayBeWrong: 'Это собранные нами данные, в них возможны ошибки. Перед поездкой проверьте ещё раз.',
    festivalMonthVaries: (m) => `Проводится в один из этих месяцев (${m}), и каждый год месяц разный — нажмите на название, чтобы узнать даты этого года.`,
    festivalBloomVaries: 'Даты меняются каждый год вместе с цветением — нажмите на название, чтобы узнать расписание этого года.',
    festivalCheckDates: 'Уточнить даты',
    festivalOfficialNotice: 'Официальное объявление',
    festivalConfirmedBy: (org) => `Даты подтверждены: ${org}`,
    festivalNoPhoto: 'Фото нет — у нас нет прав на изображение. Нажмите на название, чтобы открыть официальную страницу.',
    nameOnlyNote: 'Только название и место по данным города Сеула. Нажмите на название, чтобы узнать больше.',
    aiImageNote: 'Изображение создано ИИ',
    hikeNoDetailNote: 'Расстояние, время и сложность не указаны — нет подтверждённого источника. Нажмите на название, чтобы найти официальную информацию.',
    contactLabel: 'Связаться с нами',
    contactSubject: '[K-Street] Вопрос',
    contactBodyHint: 'Здравствуйте. Напишите ваш вопрос ниже.',
    showToDriver: 'Показать адрес',
    shareLabel: 'Поделиться',
    shareCopied: 'Скопировано',
    shareAppLabel: 'Отправить приложение другу',
    eatNearbyLabel: 'Еда рядом',
    nearestStationLabel: 'Ближайшая станция',
    stationInfoLabel: 'Оснащение станции (на корейском): камеры хранения, лифты, выходы',
    viewByDistance: 'По расстоянию',
    viewByTheme: 'По темам',
    fromStationNote: (station: string) => `По прямой от ${station}`,
    nearbyCourseTitle: "Маршрут рядом",
    nearbyCourseIntro: "Соединяем ближайшие места от того места, где вы сейчас. Все расстояния по прямой — пешком выйдет дальше.",
    nearbyCourseHowMany: "Сколько точек",
    nearbyCourseStops: (n: number) => `${n} точек`,
    nearbyCourseReachWalk: "Пешком",
    nearbyCourseReachTransit: "И на метро",
    nearbyCourseAnyTheme: "Любое",
    nearbyCourseMake: "Составить маршрут",
    nearbyCourseFinding: "Определяем местоположение…",
    nearbyCourseFromMe: "От вас",
    nearbyCourseTotal: (dist: string) => `Всего ${dist} по прямой`,
    nearbyCourseNone: "Рядом с вами у нас пока ничего нет. Выберите район на карте выше.",
    nearbyCourseShort: (n: number) => `Рядом нашлось только ${n}.`,
    luggageLinkLabel: 'Хранение и услуги',
    stationNoneShort: 'Рядом нет станции',
    stationUnknownShort: 'Ближайшая станция не проверена — посмотрите на карте',
    lockerNote: 'На большинстве станций есть камеры хранения (T-Locker).',
    lockerOfficialLabel: 'Официальная страница метро Сеула',
    luggageOfficialTitle: 'T-Luggage (метро Сеула)',
    luggageOfficialWhat: 'Стойки хранения с сотрудником на шести станциях.',
    exitNumber: (e) => `выход ${e}`,
    branchWhere: (f, w) => `${f} · в сторону ${w}`,
    bookOnlineLabel: 'Бронирование и подробности',
    priceBaseHours: (h) => `Первые ${h} часа`,
    priceWeekdayLabel: 'Пн–Пт',
    priceWeekendLabel: 'Сб–Вс',
    priceExtraLine: (w) => `Далее ${w} вон за каждый час`,
    openHoursLine: (a, b) => `Открыто ${a}–${b} ежедневно`,
    priceMayChangeOn: (d) => `Цены могут измениться. Проверено ${d}`,
    driverCardHint: 'Покажите этот экран таксисту — текст написан по-корейски.',
    driverCardClose: 'Закрыть',
    myLocationFind: '📍 Моё местоположение',
    myLocationHere: (gu) => `Вы в районе ${gu}`,
    myLocationOutside: 'Вы за пределами {cityOf}',
    myLocationFailed: 'Не удалось определить местоположение. Нажмите ещё раз.',
    myLocationNoPermission: 'Доступ к геолокации выключен. Разрешите его в браузере и нажмите ещё раз.',
    myLocationMapProblem: 'Сервис карт временно не работает. Мы это исправляем.',
    mapLocating: 'Определение…',

    seasonThemeAutumnLine: 'Войти в осень · Сеул в красках',
    seasonThemeSpringLine: 'Войти в весну · Сеул в цвету',
    seasonThemeGo: 'Смотреть по районам',
    // 🌸🍁 이 계절의 길 (ru)
    seasonRoadsSpring: 'Весенние цветущие маршруты',
    seasonRoadsAutumn: 'Осенние маршруты листопада',
    seasonRoadsCount: (n) => `${n} мест`,
    seasonRoadsShowAll: 'Показать все',
    seasonRoadsShowLess: 'Свернуть',
    seasonRoadsSpecies: 'Деревья',
    seasonRoadsLength: 'Длина',

    categoryLabels: {
      market: 'Рынки',
      flower: 'Цветочные дорожки',
      walk: 'Пешеходные маршруты',
      walkFlower: 'Прогулки и цветы',
      hike: 'Маршруты пеших прогулок',
      museum: 'Музеи',
      shop: 'Шопинг',
      festival: 'Фестивали',
      street: 'Улочки',
      autumn: 'Осенние маршруты',
      temple: 'Храмы',
      beach: 'Пляжи и побережье',
      view: 'Смотровые площадки',
    },
    pastEditionBadge: (y) => `Выпуск ${y}`,
    pastEditionNote: (y) => `Запись о выпуске ${y} года. Смотрите официальное объявление, проводится ли он в этом году`,

    months: {
      1: 'Январь', 2: 'Февраль', 3: 'Март', 4: 'Апрель', 5: 'Май', 6: 'Июнь',
      7: 'Июль', 8: 'Август', 9: 'Сентябрь', 10: 'Октябрь', 11: 'Ноябрь', 12: 'Декабрь',
    },

    feelsLike: 'Ощущается как',
    weatherUpdatedAt: 'Обновлено',
    rainyH1: 'Сеул в дождливый день',
    rainyIndoorGroup: 'В здании — совсем не намокнете',
    rainyArcadeGroup: 'Рынки с крытым центральным проходом',
    rainyArcadeNote: 'Центральный проход крытый и достаточно длинный, чтобы спокойно всё обойти, не намокнув. Боковые переулки всё же могут быть под открытым небом — зонт возьмите.',
    rainyMissing: 'Подземных торговых галерей здесь пока нет. Корпорация городских объектов Сеула управляет 25; мы добавим их, проверив каждую, — непроверенное мы не публикуем.',
    rainyCta: (n) => `${n} мест, куда можно и в дождь`,
    rainySub: 'Под крышей и рядом со станцией',
    rainyNow: 'Сейчас дождь',
    rainyForecast: 'Сегодня обещают дождь',
    rainyOtherLines: 'Другие линии',
  },

  id: {
    themeSwitchLabel: 'Ganti tema',
    searchLabel: 'Cari (segera)',
    notificationLabel: 'Pemberitahuan (segera)',
    homeTab: 'Beranda',
    calendarTab: 'Kalender',
    savedPlacesTab: 'Disimpan',
    saveLabel: 'Simpan',
    unsaveLabel: 'Hapus dari simpanan',
    savedEmptyTitle: 'Belum ada yang disimpan',
    savedEmptyBody: 'Ketuk 🤍 pada tempat yang kamu suka, nanti muncul di sini.',
    savedOnThisPhone: 'Tempat yang disimpan hanya tersimpan di perangkat ini.',
    noSignup: 'Tanpa daftar',
    cityPickerTitle: 'Mau ke mana di Korea?',
    cityCardLabel: 'Pilih kota',
    cityPickerNote: 'Kami menambah kota satu per satu.',
    cityGroupBig: 'Kota besar',
    cityGroupProvince: 'Provinsi',
    cityReady: 'Sudah bisa dibuka',
    citySoon: 'Segera hadir',
    cityLater: 'Belum ada',
    watchVideo: 'Cara pakai',
    rainyDay: 'Hari hujan',
    installTitle: 'Pakai seperti aplikasi',
    installBody: 'Tambahkan ke layar utama — bisa dibuka walau offline.',
    installBodyIos: 'Tombol bagikan → "Tambah ke Layar Utama"',
    installAction: 'Pasang',
    installDismiss: 'Tutup',
    settingsTab: 'Pengaturan',

    monthlyEditorLabel: 'Pilihan bulan ini',
    monthlyTitle: (month) => `Jangan lewatkan di ${getMonthName('id', month)}`,
    noFestivalsMessage: (month) =>
      `Tidak ada festival yang dikonfirmasi pada ${getMonthName('id', month)} dalam sesi ini — tetapi mungkin ada acara yang belum kami dokumentasikan.`,
    whenToday: "Hari ini",
    whenWeekend: "Akhir pekan ini",
    whenWeek: "Minggu ini",
    whenListNote: (n) => `${n} acara dengan tanggal pasti · acara yang belum bertanggal ada di tampilan bulanan`,
    whenEmpty: "Belum ada acara dengan tanggal pasti pada periode ini.",
    whenSeeMonth: "Lihat semua bulan ini",
    whenLongTitle: (n) => `${n} acara berlangsung lama`,
    whenLongNote: "Acara ini berlangsung berminggu-minggu. Cek pengumuman resmi untuk hari dan jam bukanya.",
    quickNear: "Di dekat saya",
    quickWeekend: "Akhir pekan ini",
    quickToday: "Hari ini",
    quickWalk: "Rute jalan kaki",
    quickNavLabel: "Pintasan",
    recTitle: "Festival pilihan",
    recNext: "Festival berikutnya",
    recClose: "Tutup",
    recSkipToday: "Jangan tampilkan lagi hari ini",
    recDatesMayChange: "Tanggal dapat berubah sesuai penyelenggara",
    nearbyFestivalsTitle: (n) => `${n} lagi di wilayah sekitar`,
    nearbyFestivalsNote:
      "Festival di wilayah tetangga, satu sampai dua jam berkendara. Setiap kartu mencantumkan wilayahnya.",
    undatedFestivalsTitle: (n) => `${n} festival tanpa tanggal pasti`,
    undatedFestivalsNote:
      'Festival ini tetap digelar, tetapi tanggal tahun ini belum dipastikan. Begitu dipastikan, akan naik ke kalender di atas.',
    festivalEndedThisYearLabel: 'Penyelenggaraan tahun ini sudah selesai · akan kembali tahun depan',
    venuePhotoCredit: (place) => `📍 Foto ${place}, tempat festival berlangsung`,
    photoCredit: 'Foto: Organisasi Pariwisata Korea',
    morePhotos: (n: number) => `${n} foto — ketuk untuk berikutnya`,

    viewSeason: 'Musim',
    viewDistrict: 'Lingkungan',
    viewRainy: 'Hujan',
    exploreNowLabel: 'Tempat yang bisa Anda kunjungi sekarang',
    exploreTitle: '{city} yang berbeda di tiap lingkungan',
    tapDistrictHint: 'Ketuk sebuah distrik untuk melihat tempatnya',
    mapDisclaimerStart: 'Distrik berwarna ',
    mapDisclaimerBold: 'sudah punya tempat untuk dikunjungi',
    mapDisclaimerEnd: '; yang pudar masih disiapkan.',
    noPlacesInDistrictMessage: (gu) => `${gu} belum diteliti.`,
    flowerBloomDisclaimer:
      'Tanggal mekar (seperti bunga sakura) berubah setiap tahun tergantung cuaca, jadi tanggal pastinya tidak bisa ditentukan. Biasanya terjadi antara Maret-Mei — periksa kabar mekar terkini melalui kanal resmi Kota Seoul atau distrik sebelum berkunjung.',
    mapAppNote: 'Jika aplikasi peta tidak langsung terbuka, coba cari namanya sendiri.',
    backToMap: 'Pilih distrik lain',
    kakaoMapLabel: 'KakaoMap',
    naverMapLabel: 'Naver Map',
    seasonTitleAnd: 'dan {city}',
    seasonNames: { spring: 'Musim Semi', summer: 'Musim Panas', autumn: 'Musim Gugur', winter: 'Musim Dingin' },
    seasonSubtitle: (season, month, count) => `${season} · ${count} festival pada ${month}`,
    themeAll: 'Semua',
    themeLabels: { nature: 'Bunga & alam', light: 'Cahaya & kembang api', music: 'Musik & tari', food: 'Kuliner', history: 'Sejarah & tradisi', street: 'Jalan & kampung' },
    monthPeriod: (month, period) => `${period === 'early' ? 'Awal' : period === 'mid' ? 'Pertengahan' : 'Akhir'} ${month}`,
    festivalDateDisclaimer: 'Tanggal berubah setiap tahun, dan meski sudah dipastikan pun bisa berubah sesuai keputusan penyelenggara. Cek pengumuman resmi sebelum berangkat.',
    dataMayBeWrong: 'Ini data yang kami kumpulkan, jadi bisa saja keliru. Cek sekali lagi sebelum berangkat.',
    festivalMonthVaries: (m) => `Diadakan pada salah satu bulan ${m}, dan bulannya berubah tiap tahun — ketuk nama untuk melihat tanggal tahun ini.`,
    festivalBloomVaries: 'Tanggalnya berubah mengikuti masa mekar tiap tahun — ketuk nama untuk melihat jadwal tahun ini.',
    festivalCheckDates: 'Cek tanggal',
    festivalOfficialNotice: 'Pengumuman resmi',
    festivalConfirmedBy: (org) => `Tanggal dikonfirmasi oleh ${org}`,
    festivalNoPhoto: 'Tidak ada foto karena hak gambar belum diperoleh. Ketuk nama untuk membuka halaman resmi.',
    nameOnlyNote: 'Hanya nama dan lokasi yang terdaftar di kota Seoul. Ketuk nama untuk mencari lebih lanjut.',
    aiImageNote: 'Gambar buatan AI',
    hikeNoDetailNote: 'Jarak, durasi, dan tingkat kesulitan dibiarkan kosong karena tidak ada sumber terverifikasi. Ketuk nama untuk panduan resmi.',
    contactLabel: 'Hubungi kami',
    contactSubject: '[K-Street] Pertanyaan',
    contactBodyHint: 'Halo. Silakan tulis pertanyaan Anda di bawah ini.',
    showToDriver: 'Tunjukkan tujuan',
    shareLabel: 'Bagikan',
    shareCopied: 'Tersalin',
    shareAppLabel: 'Kirim aplikasi ini ke teman',
    eatNearbyLabel: 'Makan dekat',
    nearestStationLabel: 'Stasiun terdekat',
    stationInfoLabel: 'Fasilitas stasiun (bahasa Korea): loker, lift, pintu keluar',
    viewByDistance: 'Menurut jarak',
    viewByTheme: 'Menurut tema',
    fromStationNote: (station: string) => `Jarak garis lurus dari ${station}`,
    nearbyCourseTitle: "Rute di dekat Anda",
    nearbyCourseIntro: "Kami merangkai tempat terdekat dari posisi Anda sekarang. Semua jarak adalah garis lurus — berjalan kaki akan lebih jauh.",
    nearbyCourseHowMany: "Berapa tempat",
    nearbyCourseStops: (n: number) => `${n} tempat`,
    nearbyCourseReachWalk: "Jalan kaki",
    nearbyCourseReachTransit: "Boleh naik kereta",
    nearbyCourseAnyTheme: "Apa saja",
    nearbyCourseMake: "Buat rute",
    nearbyCourseFinding: "Mencari lokasi Anda…",
    nearbyCourseFromMe: "Dari posisi Anda",
    nearbyCourseTotal: (dist: string) => `Total ${dist} garis lurus`,
    nearbyCourseNone: "Belum ada data kami di dekat Anda. Pilih distrik pada peta di atas.",
    nearbyCourseShort: (n: number) => `Di dekat Anda hanya ditemukan ${n}.`,
    luggageLinkLabel: 'Loker & fasilitas',
    stationNoneShort: 'Tidak ada stasiun di dekat sini',
    stationUnknownShort: 'Stasiun terdekat belum dicek — cari di peta',
    lockerNote: 'Sebagian besar stasiun punya loker (T-Locker).',
    lockerOfficialLabel: 'Halaman resmi Seoul Metro',
    luggageOfficialTitle: 'T-Luggage (Seoul Metro)',
    luggageOfficialWhat: 'Loket penitipan berpetugas di enam stasiun.',
    exitNumber: (e) => `pintu keluar ${e}`,
    branchWhere: (f, w) => `${f} · arah ${w}`,
    bookOnlineLabel: 'Pesan dan baca selengkapnya',
    priceBaseHours: (h) => `${h} jam pertama`,
    priceWeekdayLabel: 'Sen–Jum',
    priceWeekendLabel: 'Sab–Min',
    priceExtraLine: (w) => `Selanjutnya ${w} won per jam`,
    openHoursLine: (a, b) => `Buka ${a}–${b} setiap hari`,
    priceMayChangeOn: (d) => `Harga dapat berubah. Diperiksa ${d}`,
    driverCardHint: 'Tunjukkan layar ini kepada sopir taksi — tulisannya dalam bahasa Korea.',
    driverCardClose: 'Tutup',
    myLocationFind: '📍 Lokasi saya',
    myLocationHere: (gu) => `Anda di ${gu}`,
    myLocationOutside: 'Anda di luar {city}',
    myLocationFailed: 'Lokasi tidak ditemukan. Ketuk untuk mencoba lagi.',
    myLocationNoPermission: 'Akses lokasi mati. Izinkan akses lokasi di browser, lalu ketuk lagi.',
    myLocationMapProblem: 'Layanan peta sedang bermasalah. Kami sedang memperbaikinya.',
    mapLocating: 'Mencari lokasi…',

    seasonThemeAutumnLine: 'Melangkah ke musim gugur · Seoul berwarna',
    seasonThemeSpringLine: 'Melangkah ke musim semi · Seoul berbunga',
    seasonThemeGo: 'Lihat per distrik',
    // 🌸🍁 이 계절의 길 (id)
    seasonRoadsSpring: 'Jalur bunga musim semi',
    seasonRoadsAutumn: 'Jalur daun musim gugur',
    seasonRoadsCount: (n) => `${n} tempat`,
    seasonRoadsShowAll: 'Lihat semua',
    seasonRoadsShowLess: 'Tutup',
    seasonRoadsSpecies: 'Jenis pohon',
    seasonRoadsLength: 'Panjang',

    categoryLabels: {
      market: 'Pasar',
      flower: 'Jalur bunga',
      walk: 'Jalur jalan',
      walkFlower: 'Jalan santai & bunga',
      hike: 'Rute pendakian',
      museum: 'Museum',
      shop: 'Belanja',
      festival: 'Festival',
      street: 'Gang & jalan',
      autumn: 'Jalur musim gugur',
      temple: 'Kuil & vihara',
      beach: 'Pantai & pesisir',
      view: 'Panorama & pemandangan malam',
    },
    pastEditionBadge: (y) => `Edisi ${y}`,
    pastEditionNote: (y) => `Catatan edisi ${y}. Cek pengumuman resmi apakah tahun ini digelar`,

    months: {
      1: 'Januari', 2: 'Februari', 3: 'Maret', 4: 'April', 5: 'Mei', 6: 'Juni',
      7: 'Juli', 8: 'Agustus', 9: 'September', 10: 'Oktober', 11: 'November', 12: 'Desember',
    },

    feelsLike: 'Terasa seperti',
    weatherUpdatedAt: 'Diperbarui',
    rainyH1: 'Seoul saat hujan',
    rainyIndoorGroup: 'Di dalam ruangan — tidak kehujanan sama sekali',
    rainyArcadeGroup: 'Pasar dengan lorong utama beratap',
    rainyArcadeNote: 'Lorong utama beratap, dan cukup panjang untuk berkeliling tanpa kehujanan. Namun gang-gang di sampingnya bisa terbuka ke langit, jadi tetap bawa payung.',
    rainyMissing: 'Pusat belanja bawah tanah belum ada di sini. Seoul Facilities Corporation mengelola 25 lokasi; kami akan menambahkannya setelah memverifikasi satu per satu — yang belum kami periksa tidak kami cantumkan.',
    rainyCta: (n) => `${n} tempat yang tetap enak saat hujan`,
    rainySub: 'Beratap dan dekat stasiun',
    rainyNow: 'Sedang hujan',
    rainyForecast: 'Hari ini diprakirakan hujan',
    rainyOtherLines: 'Jalur lain',
  },

  th: {
    themeSwitchLabel: 'เปลี่ยนธีม',
    searchLabel: 'ค้นหา (เร็วๆ นี้)',
    notificationLabel: 'การแจ้งเตือน (เร็วๆ นี้)',
    homeTab: 'หน้าแรก',
    calendarTab: 'ปฏิทิน',
    savedPlacesTab: 'บันทึก',
    saveLabel: 'บันทึก',
    unsaveLabel: 'เอาออกจากที่บันทึก',
    savedEmptyTitle: 'ยังไม่มีที่บันทึกไว้',
    savedEmptyBody: 'แตะ 🤍 ที่สถานที่ที่ชอบ แล้วจะมาอยู่ตรงนี้',
    savedOnThisPhone: 'ที่บันทึกไว้จะอยู่บนเครื่องนี้เท่านั้น',
    noSignup: 'ไม่ต้องสมัคร',
    cityPickerTitle: 'ไปที่ไหนในเกาหลี',
    cityCardLabel: 'เลือกเมือง',
    cityPickerNote: 'เราจะเพิ่มเมืองทีละแห่ง',
    cityGroupBig: 'เมืองใหญ่',
    cityGroupProvince: 'จังหวัด',
    cityReady: 'เปิดแล้ว',
    citySoon: 'เร็ว ๆ นี้',
    cityLater: 'ยังไม่มี',
    watchVideo: 'วิธีใช้งาน',
    rainyDay: 'วันฝนตก',
    installTitle: 'ใช้เหมือนแอป',
    installBody: 'เพิ่มลงหน้าจอหลัก เปิดได้แม้ไม่มีเน็ต',
    installBodyIos: 'ปุ่มแชร์ → "เพิ่มไปยังหน้าจอโฮม"',
    installAction: 'ติดตั้ง',
    installDismiss: 'ปิด',
    settingsTab: 'การตั้งค่า',

    monthlyEditorLabel: 'บรรณาธิการของเดือนนี้',
    monthlyTitle: (month) => `สิ่งที่ต้องไม่พลาดในเดือน${getMonthName('th', month)}`,
    noFestivalsMessage: (month) =>
      `ไม่มีเทศกาลที่ยืนยันสำหรับเดือน${getMonthName('th', month)}ในเซสชันนี้ — แต่อาจมีกิจกรรมที่เรายังไม่ได้บันทึก`,
    whenToday: "วันนี้",
    whenWeekend: "สุดสัปดาห์นี้",
    whenWeek: "สัปดาห์นี้",
    whenListNote: (n) => `งานที่ยืนยันวันแล้ว ${n} งาน · งานที่ยังไม่กำหนดวันดูได้ในมุมมองรายเดือน`,
    whenEmpty: "ช่วงนี้ยังไม่มีงานที่ยืนยันวันแล้ว",
    whenSeeMonth: "ดูทั้งเดือนนี้",
    whenLongTitle: (n) => `งานที่จัดต่อเนื่อง ${n} งาน`,
    whenLongNote: "งานเหล่านี้จัดหลายสัปดาห์ ตรวจสอบวันและเวลาเปิดจากประกาศทางการ",
    quickNear: "ใกล้ฉัน",
    quickWeekend: "สุดสัปดาห์นี้",
    quickToday: "วันนี้",
    quickWalk: "เส้นทางเดิน",
    quickNavLabel: "ทางลัด",
    recTitle: "เทศกาลแนะนำ",
    recNext: "เทศกาลถัดไป",
    recClose: "ปิด",
    recSkipToday: "วันนี้ไม่ต้องแสดงอีก",
    recDatesMayChange: "วันที่อาจเปลี่ยนแปลงตามผู้จัดงาน",
    nearbyFestivalsTitle: (n) => `อีก ${n} งานในพื้นที่ใกล้เคียง`,
    nearbyFestivalsNote:
      "เทศกาลในจังหวัดใกล้เคียง ขับรถราวหนึ่งถึงสองชั่วโมง การ์ดแต่ละใบระบุว่าอยู่พื้นที่ใด",
    undatedFestivalsTitle: (n) => `เทศกาลที่ยังไม่ยืนยันวันที่ ${n} งาน`,
    undatedFestivalsNote:
      'เทศกาลเหล่านี้จัดจริง แต่ยังไม่ได้ยืนยันวันที่ของปีนี้ เมื่อยืนยันแล้วจะย้ายขึ้นไปในปฏิทินด้านบน',
    festivalEndedThisYearLabel: 'ปีนี้จบไปแล้ว · จะจัดอีกครั้งในปีหน้า',
    venuePhotoCredit: (place) => `📍 ภาพของ ${place} สถานที่จัดงาน`,
    photoCredit: 'ภาพ: องค์การท่องเที่ยวเกาหลี',
    morePhotos: (n: number) => `${n} ภาพ — แตะเพื่อดูภาพถัดไป`,

    viewSeason: 'ฤดูกาล',
    viewDistrict: 'ย่าน',
    viewRainy: 'วันฝนตก',
    exploreNowLabel: 'สถานที่ที่คุณสามารถไปได้ตอนนี้',
    exploreTitle: '{city}ที่แตกต่างในทุกย่าน',
    tapDistrictHint: 'แตะเขตเพื่อดูสถานที่ในย่านนั้น',
    mapDisclaimerStart: 'สีเข้มคือ',
    mapDisclaimerBold: 'เขตที่มีที่ให้ไปแล้ว',
    mapDisclaimerEnd: ' ส่วนสีจางคือเขตที่ยังเตรียมอยู่',
    noPlacesInDistrictMessage: (gu) => `${gu}ยังไม่ได้รับการสอบสวน`,
    flowerBloomDisclaimer:
      'ช่วงเวลาดอกไม้บาน (เช่น ซากุระ) จะเปลี่ยนไปทุกปีตามสภาพอากาศ จึงไม่สามารถระบุวันที่แน่นอนล่วงหน้าได้ โดยทั่วไปจะอยู่ในช่วงเดือนมีนาคม-พฤษภาคม กรุณาตรวจสอบข่าวการบานของดอกไม้แบบเรียลไทม์จากช่องทางทางการของกรุงโซลหรือเขตก่อนไปเยือน',
    mapAppNote: 'หากแอปแผนที่ไม่เปิดโดยตรง โปรดลองค้นหาชื่อด้วยตัวเองอีกครั้ง',
    backToMap: 'เลือกเขตอื่น',
    kakaoMapLabel: 'KakaoMap',
    naverMapLabel: 'Naver Map',
    seasonTitleAnd: 'และ{city}',
    seasonNames: { spring: 'ฤดูใบไม้ผลิ', summer: 'ฤดูร้อน', autumn: 'ฤดูใบไม้ร่วง', winter: 'ฤดูหนาว' },
    seasonSubtitle: (season, month, count) => `${season} · เทศกาลใน${month} ${count} งาน`,
    themeAll: 'ทั้งหมด',
    themeLabels: { nature: 'ดอกไม้และธรรมชาติ', light: 'แสงไฟและพลุ', music: 'ดนตรีและการเต้น', food: 'อาหาร', history: 'ประวัติศาสตร์และประเพณี', street: 'ย่านและถนน' },
    monthPeriod: (month, period) => `${period === 'early' ? 'ต้น' : period === 'mid' ? 'กลาง' : 'ปลาย'}${month}`,
    festivalDateDisclaimer: 'วันจัดงานเปลี่ยนทุกปี และแม้ประกาศแล้วก็อาจเปลี่ยนตามเหตุผลของผู้จัดงาน โปรดตรวจสอบประกาศทางการก่อนเดินทาง',
    dataMayBeWrong: 'นี่คือข้อมูลที่เรารวบรวมไว้ จึงอาจมีข้อผิดพลาด โปรดตรวจสอบอีกครั้งก่อนเดินทาง',
    festivalMonthVaries: (m) => `จัดขึ้นในเดือนใดเดือนหนึ่งของ ${m} ซึ่งเปลี่ยนไปในแต่ละปี — แตะที่ชื่อเพื่อดูวันที่ของปีนี้`,
    festivalBloomVaries: 'วันจัดงานเปลี่ยนไปตามช่วงดอกไม้บานในแต่ละปี — แตะที่ชื่อเพื่อดูกำหนดการปีนี้',
    festivalCheckDates: 'ดูวันที่',
    festivalOfficialNotice: 'ประกาศทางการ',
    festivalConfirmedBy: (org) => `กำหนดการยืนยันโดย ${org}`,
    festivalNoPhoto: 'ไม่มีรูปภาพเนื่องจากยังไม่ได้รับสิทธิ์ใช้ภาพ แตะที่ชื่อเพื่อไปยังหน้าทางการ',
    nameOnlyNote: 'มีเฉพาะชื่อและตำแหน่งที่กรุงโซลขึ้นทะเบียนไว้ แตะที่ชื่อเพื่อค้นหาเพิ่มเติม',
    aiImageNote: 'ภาพสร้างโดย AI',
    hikeNoDetailNote: 'ไม่ได้ระบุระยะทาง เวลา และระดับความยาก เพราะไม่มีแหล่งข้อมูลที่ยืนยันได้ แตะที่ชื่อเพื่อดูคำแนะนำอย่างเป็นทางการ',
    contactLabel: 'ติดต่อเรา',
    contactSubject: '[K-Street] สอบถาม',
    contactBodyHint: 'สวัสดีค่ะ กรุณาเขียนคำถามของคุณด้านล่าง',
    showToDriver: 'แสดงจุดหมาย',
    shareLabel: 'แชร์',
    shareCopied: 'คัดลอกแล้ว',
    shareAppLabel: 'ส่งแอปนี้ให้เพื่อน',
    eatNearbyLabel: 'ร้านอาหารใกล้ๆ',
    nearestStationLabel: 'สถานีใกล้สุด',
    stationInfoLabel: 'สิ่งอำนวยความสะดวกในสถานี (ภาษาเกาหลี) — ล็อกเกอร์ ลิฟต์ ทางออก',
    viewByDistance: 'ตามระยะทาง',
    viewByTheme: 'ตามหมวด',
    fromStationNote: (station: string) => `ระยะเส้นตรงจาก ${station}`,
    nearbyCourseTitle: "เส้นทางใกล้คุณ",
    nearbyCourseIntro: "เราเรียงสถานที่ที่ใกล้ที่สุดจากจุดที่คุณอยู่ ระยะทางทั้งหมดเป็นเส้นตรง — เดินจริงจะไกลกว่านี้",
    nearbyCourseHowMany: "กี่แห่ง",
    nearbyCourseStops: (n: number) => `${n} แห่ง`,
    nearbyCourseReachWalk: "เดิน",
    nearbyCourseReachTransit: "นั่งรถไฟฟ้าด้วย",
    nearbyCourseAnyTheme: "อะไรก็ได้",
    nearbyCourseMake: "สร้างเส้นทาง",
    nearbyCourseFinding: "กำลังหาตำแหน่งของคุณ…",
    nearbyCourseFromMe: "จากตำแหน่งคุณ",
    nearbyCourseTotal: (dist: string) => `รวม ${dist} เส้นตรง`,
    nearbyCourseNone: "ใกล้คุณยังไม่มีข้อมูลของเรา เลือกเขตจากแผนที่ด้านบน",
    nearbyCourseShort: (n: number) => `ใกล้คุณพบเพียง ${n} แห่ง`,
    luggageLinkLabel: 'ล็อกเกอร์ · สิ่งอำนวยความสะดวก',
    stationNoneShort: 'ไม่มีสถานีใกล้เคียง',
    stationUnknownShort: 'ยังไม่ได้ตรวจสอบสถานีที่ใกล้ที่สุด — ดูในแผนที่',
    lockerNote: 'สถานีส่วนใหญ่มีตู้ล็อกเกอร์ (T-Locker)',
    lockerOfficialLabel: 'หน้าทางการของ Seoul Metro',
    luggageOfficialTitle: 'T-Luggage (Seoul Metro)',
    luggageOfficialWhat: 'จุดฝากกระเป๋าที่มีเจ้าหน้าที่ใน 6 สถานี',
    exitNumber: (e) => `ทางออก ${e}`,
    branchWhere: (f, w) => `${f} · ไปทาง ${w}`,
    bookOnlineLabel: 'จองและดูรายละเอียด',
    priceBaseHours: (h) => `${h} ชั่วโมงแรก`,
    priceWeekdayLabel: 'จ–ศ',
    priceWeekendLabel: 'ส–อา',
    priceExtraLine: (w) => `หลังจากนั้นชั่วโมงละ ${w} วอน`,
    openHoursLine: (a, b) => `เปิด ${a}–${b} ทุกวัน`,
    priceMayChangeOn: (d) => `ราคาอาจเปลี่ยนแปลง ตรวจสอบเมื่อ ${d}`,
    driverCardHint: 'แสดงหน้าจอนี้ให้คนขับแท็กซี่ดู ข้อความเป็นภาษาเกาหลี',
    driverCardClose: 'ปิด',
    myLocationFind: '📍 ตำแหน่งของฉัน',
    myLocationHere: (gu) => `คุณอยู่ใน ${gu}`,
    myLocationOutside: 'คุณอยู่นอก{city}',
    myLocationFailed: 'ไม่พบตำแหน่ง แตะเพื่อลองอีกครั้ง',
    myLocationNoPermission: 'สิทธิ์เข้าถึงตำแหน่งถูกปิดอยู่ กรุณาอนุญาตในเบราว์เซอร์แล้วแตะอีกครั้ง',
    myLocationMapProblem: 'บริการแผนที่ขัดข้อง เรากำลังแก้ไขอยู่',
    mapLocating: 'กำลังหาตำแหน่ง…',

    seasonThemeAutumnLine: 'เดินเข้าสู่ฤดูใบไม้ร่วง · โซลเปลี่ยนสี',
    seasonThemeSpringLine: 'เดินเข้าสู่ฤดูใบไม้ผลิ · โซลผลิบาน',
    seasonThemeGo: 'ดูตามเขต',
    // 🌸🍁 이 계절의 길 (th)
    seasonRoadsSpring: 'เส้นทางชมดอกไม้ฤดูใบไม้ผลิ',
    seasonRoadsAutumn: 'เส้นทางชมใบไม้เปลี่ยนสี',
    seasonRoadsCount: (n) => `${n} แห่ง`,
    seasonRoadsShowAll: 'ดูทั้งหมด',
    seasonRoadsShowLess: 'ย่อ',
    seasonRoadsSpecies: 'ชนิดต้นไม้',
    seasonRoadsLength: 'ความยาว',

    categoryLabels: {
      market: 'ตลาด',
      flower: 'ทางดอกไม้',
      walk: 'เส้นทางเดิน',
      walkFlower: 'เส้นทางเดินและดอกไม้',
      hike: 'เส้นทางเดินป่า',
      museum: 'พิพิธภัณฑ์',
      shop: 'ช้อปปิ้ง',
      festival: 'เทศกาล',
      street: 'ตรอกและถนน',
      autumn: 'เส้นทางใบไม้เปลี่ยนสี',
      temple: 'วัด',
      beach: 'ชายหาด',
      view: 'จุดชมวิว',
    },
    pastEditionBadge: (y) => `ครั้งปี ${y}`,
    pastEditionNote: (y) => `บันทึกของครั้งปี ${y} โปรดตรวจสอบประกาศทางการว่าปีนี้จัดหรือไม่`,

    months: {
      1: 'มกราคม', 2: 'กุมภาพันธ์', 3: 'มีนาคม', 4: 'เมษายน', 5: 'พฤษภาคม', 6: 'มิถุนายน',
      7: 'กรกฎาคม', 8: 'สิงหาคม', 9: 'กันยายน', 10: 'ตุลาคม', 11: 'พฤศจิกายน', 12: 'ธันวาคม',
    },

    feelsLike: 'อุณหภูมิที่รู้สึก',
    weatherUpdatedAt: 'อัปเดต',
    rainyH1: 'โซลในวันฝนตก',
    rainyIndoorGroup: 'อยู่ในอาคาร — ไม่โดนฝนเลย',
    rainyArcadeGroup: 'ตลาดที่มีหลังคาคลุมทางเดินกลาง',
    rainyArcadeNote: 'ทางเดินกลางมีหลังคาคลุม และยาวพอให้เดินชมได้ทั่วโดยไม่เปียกฝน แต่ซอยด้านข้างอาจเปิดโล่ง จึงควรพกร่มติดตัวไว้',
    rainyMissing: 'ย่านการค้าใต้ดินยังไม่มีที่นี่ Seoul Facilities Corporation ดูแลอยู่ 25 แห่ง เราจะเพิ่มเมื่อตรวจสอบทีละแห่ง — สิ่งที่ยังไม่ได้ตรวจสอบ เราจะไม่ลง',
    rainyCta: (n) => `${n} ที่ที่ไปได้แม้ฝนตก`,
    rainySub: 'มีหลังคาและใกล้สถานีรถไฟฟ้า',
    rainyNow: 'ฝนตกอยู่',
    rainyForecast: 'วันนี้มีพยากรณ์ฝน',
    rainyOtherLines: 'สายอื่น ๆ',
  },
};

export function getTranslations(language: Language): Translations {
  return translations[language];
}

function getMonthName(language: Language, month: number): string {
  return translations[language].months[month] || month.toString();
}
