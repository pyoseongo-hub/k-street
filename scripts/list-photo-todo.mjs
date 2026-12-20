#!/usr/bin/env node
// 실사진이 없어서 글자 카드로 나오는 곳 중, 오늘 채울 3곳을 뽑는다.
//
// 사용자 결정(2026-09-01): "하루에 수동 몇개씩 구청 서치 무료 이미지있는거 사용 /
// 루틴으로 하루 세개씩 시작 / 이미지 채운 것은 보임으로".
// 🔁 정책이 바뀌었다(2026-10-26, "텍스트로 채워 / 이미지 없어도 번역도"). 사진 없는 곳도
//    이제 가려지지 않고 글자 카드로 나온다(seed.ts withTextOnlyPlaces). 그래서 이 목록은
//    「가려진 곳」이 아니라 **「실사진이 아직 없는 곳」** 이다 — 사진을 채우면 그날부터
//    글자 카드 대신 사진이 붙는다(manual-photos.json).
//
//   node scripts/list-photo-todo.mjs           # 오늘의 3곳
//   node scripts/list-photo-todo.mjs --count=5 # 개수 바꾸기
//   node scripts/list-photo-todo.mjs --all     # 남은 곳 전부 보기(진행 상황 확인용)
//
// 사진이 있다고 보는 자리 — 앱이 사진을 찾는 자리와 같게 맞췄다:
//   ① 관광공사 목록 사진(tour-places-raw.json 의 image, 이름이 같을 때)
//   ② 관광공사 여러 장 사진(tour-gallery.json, 그 이름의 contentId 로 찾는다)
//   ③ 관광사진 갤러리(photo-gallery.json, 「구|이름」 열쇠)
//   ④ 사람이 채운 사진(manual-photos.json, id)
// 빼는 곳: 사람이 안 내보내기로 한 곳(place-hide-list.json · hidden), 서울 밖,
//   같은 구·같은 이름이라 이미 한 장으로 나오는 쌍둥이.
//
// 🚩 꽃길을 맨 앞에 둔다. 꽃길은 사람이 조사한 25개 구 꽃길에 사진이 없어 사실상 비어 있다.

import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA = join(__dirname, "..", "src", "data");
const read = (f, fallback) => {
  const p = join(DATA, f);
  return existsSync(p) ? JSON.parse(readFileSync(p, "utf-8")) : fallback;
};
const SEED_TS = join(DATA, "seed.ts");

const COUNT = Number(process.argv.find((a) => a.startsWith("--count="))?.split("=")[1] ?? 3);
const ALL = process.argv.includes("--all");

// 어느 칸부터 채울지. 앞에 있을수록 먼저 나온다. 목록에 없는 칸은 맨 뒤로 간다.
const PRIORITY = ["flower", "hike", "walk", "festival", "market", "museum", "street", "view", "temple", "beach"];
const LABEL = {
  flower: "🌸 꽃길",
  hike: "⛰️ 등산로",
  walk: "🚶 산책길",
  festival: "🎪 축제",
  market: "🛒 시장",
  museum: "🏛️ 박물관",
  street: "🍢 골목·거리",
  view: "🌃 전망·야경",
  temple: "🛕 절·사찰",
  beach: "🌊 바다·해변",
};
const rank = (c) => {
  const i = PRIORITY.indexOf(c);
  return i === -1 ? PRIORITY.length : i;
};

// 이름 비교 — 공백·기호를 빼고 NFC 로 맞춘다(앱의 nameKey/sameName 과 같은 생각).
const norm = (s) => String(s ?? "").normalize("NFC").replace(/[^가-힣a-zA-Z0-9]/g, "");

// seed.ts는 TS라 그냥 못 읽는다 — 다른 스크립트들과 같은 방식으로 정규식으로 뽑는다.
// id()는 파일에 나오는 순서대로 ks_1, ks_2… 로 매겨지므로 그 순서를 그대로 센다.
// 🚨 줄 맨 앞이 `{ id: id(),` 인 **데이터 줄만** 센다. 주석에 같은 글이 적혀 있어도
//    세면 그 뒤 id 가 전부 한 칸씩 밀려 엉뚱한 곳에 사진을 붙이게 된다.
function extractPlaces(src) {
  const out = [];
  let seq = 0;
  for (const line of src.split("\n")) {
    if (!/^\s*\{\s*id:\s*id\(\)/.test(line)) continue;
    seq++;
    const pick = (k) => line.match(new RegExp(`${k}:\\s*"([^"]+)"`))?.[1];
    const name = pick("name");
    if (!name) continue;
    out.push({
      id: `ks_${seq.toString(36)}`,
      name,
      gu: pick("gu") ?? "",
      dong: pick("dong"),
      category: pick("category") ?? "",
      city: pick("city"),
      hidden: /\bhidden:/.test(line),
    });
  }
  return out;
}

const seed = readFileSync(SEED_TS, "utf-8");
const tour = read("tour-places-raw.json", {});
const manual = read("manual-photos.json", {});
const photoGallery = read("photo-gallery.json", {});
const tourGallery = read("tour-gallery.json", {});
const hideList = read("place-hide-list.json", {})["곳"] ?? {};

const tourItems = Object.values(tour).flat();
// ① 관광공사 목록 사진이 있는 이름
const tourPhotoNames = new Set(tourItems.filter((p) => p.image).map((p) => norm(p.name)));
// ② 관광공사 여러 장 사진이 있는 이름 (열쇠가 contentId)
const galleryIds = new Set(Object.keys(tourGallery).filter((k) => !k.startsWith("_")));
const tourGalleryNames = new Set(
  tourItems.filter((p) => p.contentId && galleryIds.has(String(p.contentId))).map((p) => norm(p.name))
);
// ③ 관광사진 갤러리 — 「구|이름」
const photoGalleryKeys = new Set(
  Object.keys(photoGallery)
    .filter((k) => !k.startsWith("_"))
    .map((k) => {
      const [gu, ...rest] = k.split("|");
      return `${norm(gu)}|${norm(rest.join("|"))}`;
    })
);
// ④ 사람이 채운 사진
const done = new Set(Object.keys(manual).filter((k) => !k.startsWith("_")));

const all = extractPlaces(seed).filter((p) => !p.hidden && !hideList[p.id] && (!p.city || p.city === "seoul"));
const hasPhoto = (p) =>
  done.has(p.id) ||
  tourPhotoNames.has(norm(p.name)) ||
  tourGalleryNames.has(norm(p.name)) ||
  photoGalleryKeys.has(`${norm(p.gu)}|${norm(p.name)}`);

// 같은 구·같은 이름은 한 곳으로 센다. 사진 있는 쪽이 하나라도 있으면 쌍둥이도 뺀다.
const twinKey = (p) => `${norm(p.gu)}|${norm(p.name)}`;
const photoTwins = new Set(all.filter(hasPhoto).map(twinKey));
const seen = new Set();
const todo = all
  .filter((p) => {
    if (hasPhoto(p)) return false;
    const k = twinKey(p);
    if (photoTwins.has(k) || seen.has(k)) return false;
    seen.add(k);
    return true;
  })
  .sort((a, b) => {
    const d = rank(a.category) - rank(b.category);
    return d !== 0 ? d : a.gu.localeCompare(b.gu, "ko");
  });

const guSite = (gu) => `https://www.google.com/search?q=${encodeURIComponent(`${gu}청 ${gu} 공공누리 사진`)}`;
const nameSearch = (p) =>
  `https://www.google.com/search?q=${encodeURIComponent(`${p.name} ${p.gu} site:seoul.go.kr OR 공공누리`)}`;

const remaining = todo.length;
console.log(`실사진이 없어 글자 카드로 나오는 곳(서울, 쌍둥이·숨김 뺌): ${remaining}곳`);
if (remaining === 0) {
  console.log("🎉 전부 채웠다.");
  process.exit(0);
}
const byCat = {};
for (const p of todo) byCat[p.category] = (byCat[p.category] ?? 0) + 1;
console.log(
  "  칸별 남은 수 — " +
    Object.keys(byCat)
      .sort((a, b) => rank(a) - rank(b))
      .map((c) => `${LABEL[c] ?? c} ${byCat[c]}`)
      .join(" · ")
);
console.log(`  하루 ${COUNT}곳이면 약 ${Math.ceil(remaining / COUNT)}일`);
console.log("  ※ 이 곳들은 가려진 것이 아니라 글자 카드로 이미 나온다. 사진을 채우면 그날부터 사진이 붙는다.");
console.log("");

const pick = ALL ? todo : todo.slice(0, COUNT);
console.log(ALL ? "════ 남은 곳 전부 ════" : `════ 오늘 채울 ${pick.length}곳 ════`);
for (const [i, p] of pick.entries()) {
  console.log("");
  console.log(`${i + 1}. ${LABEL[p.category] ?? p.category}  ${p.name}`);
  console.log(`   id: ${p.id}   |   ${p.gu}${p.dong ? " " + p.dong : ""}`);
  if (!ALL) {
    console.log(`   찾아볼 곳: ${nameSearch(p)}`);
    console.log(`   구청 자료: ${guSite(p.gu)}`);
  }
}

if (!ALL) {
  console.log("");
  console.log("════ 사진을 찾으면 manual-photos.json에 이렇게 적는다 ════");
  console.log(
    JSON.stringify(
      Object.fromEntries(
        pick.map((p) => [
          p.id,
          {
            image: "여기에 사진 주소",
            source: `${p.gu}청`,
            license: "공공누리 제1유형",
            pageUrl: "여기에 원본 페이지 주소",
          },
        ])
      ),
      null,
      2
    )
  );
  console.log("");
  console.log("🚨 공공기관이 공공누리로 공개한 사진만 쓴다. 블로그·인스타·구글 이미지 검색 결과는 안 된다.");
  console.log("   출처(source)와 이용 조건(license)을 못 적는 사진은 넣지 않는다.");
}
