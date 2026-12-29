import type { Program } from "./explore";
import type { PublicActivity } from "./public-activities";

export type FieldPhoto = {
  large: string;
  small: string;
  smallWidth?: number;
  mobileAvif?: string;
  width: number;
  height: number;
  alt: string;
  credit?: {
    title: string;
    sourceUrl: string;
    photographer: string;
    license: string;
    licenseUrl: string;
    changes: string;
  };
};

export const homePhotos = {
  education: {
    large: "/photos/event-wide-2026/pangyo-startup-launch-1360.webp",
    small: "/photos/event-wide-2026/pangyo-startup-launch-720.webp",
    smallWidth: 720, width: 1360, height: 765,
    alt: "판교 창업존의 객석을 가득 채운 참가자들 너머로 모두의 창업 2기 출범식의 파란 무대가 보인다.",
  },
  product: {
    large: "/photos/event-wide-2026/daegu-field-dive-1440.webp",
    small: "/photos/event-wide-2026/daegu-field-dive-800.webp",
    smallWidth: 800, width: 1440, height: 810,
    alt: "대구 필드 다이브 참가자들이 사람과 로봇의 손이 그려진 벽을 따라 한국로봇산업진흥원 전시 공간으로 들어간다.",
  },
  global: {
    large: "/photos/event-wide-2026/dream-mall-atrium-1600.webp",
    small: "/photos/event-wide-2026/dream-mall-atrium-800.webp",
    mobileAvif: "/photos/event-wide-2026/dream-mall-atrium-800.avif",
    width: 1600, height: 900,
    alt: "대만 가오슝 드림몰 중앙 홀에 색색의 깃발이 걸려 있고, 에스컬레이터 아래 전시 부스 사이로 관람객이 지나간다.",
  },
} satisfies Record<Program["field"], FieldPhoto>;

export const programPhotos = {
  teamwork: {
    large: "/photos/programs/teamwork-1400.webp",
    small: "/photos/programs/teamwork-700.webp",
    width: 1400, height: 933,
    alt: "수원대 모두의창업 교육에서 화면을 가리키며 발표하는 참가자와 테이블에 둘러앉은 청중",
  },
  workshop: {
    large: "/photos/programs/workshop-1440.webp",
    small: "/photos/programs/workshop-720.webp",
    width: 1440, height: 960,
    alt: "한경국립대 창업 스케일업 멘토링에서 테이블에 마주 앉아 작은 물건을 보며 대화하는 두 사람",
  },
  planning: {
    large: "/photos/programs/planning-1440.webp",
    small: "/photos/programs/planning-720.webp",
    width: 1440, height: 1080,
    alt: "수원대 로컬콘텐츠 해커톤에서 노트북을 가운데 두고 의견을 나누는 팀원들",
  },
  prototype: {
    large: "/photos/programs/prototype-1440.webp",
    small: "/photos/programs/prototype-720.webp",
    width: 1440, height: 960,
    alt: "필드 다이브 참가자들이 시연 장비 앞에 모여 로봇의 작동을 살펴보는 모습",
  },
  presentation: {
    large: "/photos/programs/presentation-1400.webp",
    small: "/photos/programs/presentation-700.webp",
    width: 1400, height: 933,
    alt: "수원대 WoW! 스타트업 페스타에서 무대의 우수기업 사례 발표를 듣는 청중",
  },
  global: {
    large: "/photos/event-wide-2026/lisbon-web-summit-1920.webp",
    small: "/photos/event-wide-2026/lisbon-web-summit-800.webp",
    smallWidth: 800, width: 1920, height: 1080,
    alt: "리스본 웹서밋 개막식에서 주황색과 초록색 조명이 켜진 무대 위로 로봇들이 퍼포먼스를 펼친다.",
    credit: {
      title: "2026 리스본 웹서밋 개막식",
      sourceUrl: "https://www.flickr.com/photos/websummit/55643479995/",
      photographer: "Shauna Clinton/Web Summit via Sportsfile",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      changes: "가로 크롭·크기 조정·WebP 변환",
    },
  },
} satisfies Record<Program["photo"], FieldPhoto>;

type ActivityPhoto = FieldPhoto & { caption: string };

export const activityPhotos: Partial<Record<PublicActivity["slug"], ActivityPhoto[]>> = {
  "anseong-dreammaru": [
    {
      large: "/photos/activities/anseong-dreammaru/classroom-1600.webp",
      small: "/photos/activities/anseong-dreammaru/classroom-800.webp",
      width: 1600, height: 1200,
      alt: "안성시 꿈마루 강의실에서 참가자들이 화면의 도식을 보며 설명을 듣는 모습",
      caption: "창업 기초교육",
    },
    {
      large: "/photos/activities/anseong-dreammaru/online-marketing-1600.webp",
      small: "/photos/activities/anseong-dreammaru/online-marketing-800.webp",
      width: 1600, height: 1200,
      alt: "안성시 꿈마루 강사가 상품 상세페이지 제작 수업에서 화면의 예시를 가리키는 모습",
      caption: "온라인 마케팅 수업",
    },
    {
      large: "/photos/activities/anseong-dreammaru/benchmark-visit-1600.webp",
      small: "/photos/activities/anseong-dreammaru/benchmark-visit-800.webp",
      width: 1600, height: 1200,
      alt: "안성시 꿈마루 벤치마킹 방문지인 핸드아티코리아 전시장 입구",
      caption: "전시회 벤치마킹",
    },
  ],
  "suwon-wow-festival": [
    {
      large: "/photos/activities/suwon-wow-festival/festival-booth-1600.webp",
      small: "/photos/activities/suwon-wow-festival/festival-booth-800.webp",
      width: 1600, height: 1200,
      alt: "수원대 WoW! 창업축제 현수막을 따라 이어진 야외 홍보 부스",
      caption: "창업학 홍보 부스",
    },
    {
      large: "/photos/activities/suwon-wow-festival/ox-quiz-1600.webp",
      small: "/photos/activities/suwon-wow-festival/ox-quiz-800.webp",
      width: 1600, height: 1200,
      alt: "수원대 학생회관 앞 광장의 OX 퀴즈 구역에 모인 창업축제 참가자들",
      caption: "광장 OX 퀴즈",
    },
    {
      large: "/photos/activities/suwon-wow-festival/group-1600.webp",
      small: "/photos/activities/suwon-wow-festival/group-800.webp",
      width: 1600, height: 1200,
      alt: "수원대 WoW! 창업축제 참가자들이 학생회관 앞 광장에서 촬영한 단체사진",
      caption: "축제 기념사진",
    },
  ],
  "youth-innovators-workshop": [
    {
      large: "/photos/activities/youth-innovators-workshop/lecture-1600.webp",
      small: "/photos/activities/youth-innovators-workshop/lecture-800.webp",
      width: 1600, height: 1200,
      alt: "시군청년혁신가 워크숍에서 마이크를 든 강사가 화면을 가리키며 설명하는 모습",
      caption: "창업 워크숍 강의",
    },
    {
      large: "/photos/activities/youth-innovators-workshop/company-visit-1440.webp",
      small: "/photos/activities/youth-innovators-workshop/company-visit-720.webp",
      width: 1440, height: 1081,
      alt: "쿠키아를 방문한 워크숍 참가자들이 긴 테이블에 둘러앉아 전시 제품을 살펴보는 모습",
      caption: "쿠키아 기업 방문",
    },
    {
      large: "/photos/activities/youth-innovators-workshop/group-1440.webp",
      small: "/photos/activities/youth-innovators-workshop/group-720.webp",
      width: 1440, height: 1081,
      alt: "쿠키아를 방문한 참가자들이 시군청년혁신가 워크숍 현수막을 들고 선 모습",
      caption: "기업 방문 기념사진",
    },
  ],
  "local-content-hackathon": [
    {
      large: "/photos/activities/local-content-hackathon/team-discussion-1440.webp",
      small: "/photos/activities/local-content-hackathon/team-discussion-720.webp",
      width: 1440, height: 1081,
      alt: "로컬콘텐츠 해커톤에서 팀원들이 테이블에 둘러앉아 노트와 자료를 펼쳐 놓고 토론하는 모습",
      caption: "팀별 아이디어 회의",
    },
    {
      large: "/photos/activities/local-content-hackathon/team-pitch-1440.webp",
      small: "/photos/activities/local-content-hackathon/team-pitch-720.webp",
      width: 1440, height: 1081,
      alt: "로컬콘텐츠 해커톤 무대에서 참가자가 발표 자료를 띄우고 심사위원 앞에서 설명하는 모습",
      caption: "팀 발표와 심사",
    },
    {
      large: "/photos/activities/local-content-hackathon/awards-1440.webp",
      small: "/photos/activities/local-content-hackathon/awards-720.webp",
      width: 1440, height: 1081,
      alt: "수원대 로컬콘텐츠 해커톤 참가자들이 수상 표지판을 들고 촬영한 단체사진",
      caption: "해커톤 시상",
    },
  ],
};
