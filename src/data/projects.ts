// 프로젝트 섹션(ProjectsSection)에 보여 줄 내용입니다.
// 구성: ① 진행 중 프로젝트 → ② 완료한 대표 프로젝트(이미지 카드) → ③ 그 외 작업(한 줄 목록)
// 진행 중 프로젝트와 완료한 대표 프로젝트는 각각 시작일 기준 최신순으로 표시합니다.

// 대표 프로젝트 카드에 쓰는 이미지. 이미지를 바꾸려면 src/assets에 넣고 경로만 바꿉니다.
import petnerImg from '../assets/petner_main.png';
import beanShopImg from '../assets/projects/bean-shop/card.webp';
// Library App 카드를 숨기면서 이미지 import도 함께 주석 처리 (다시 보이게 하려면 아래 카드와 같이 해제)
// import libraryImg from '../assets/libraryApp/main_img.png';

// 버튼처럼 보이는 링크 하나. label은 화면에 보이는 글자, url은 이동할 주소입니다.
export type ProjectLink = {label: string; url: string};

// ① 지금 개발하고 있는 프로젝트 (파란 테두리 상자 안에 표시)
export type OngoingProject = {
    name: string;
    // 상세 페이지 주소(/projects/<slug>/). 내용은 src/data/projectDetails/에 있습니다.
    slug: string;
    // 기간, 예) '2026.08 – 현재'
    period: string;
    // 개인 / 팀 등 프로젝트 성격
    type: string;
    // 어떤 서비스인지 한 줄 설명
    summary: string;
    // 구현한 내용 (점 목록)
    points: string[];
    // 포인트색으로 강조되는 핵심 기능 한 줄
    highlight?: string;
    // 사용 기술 태그
    tags: string[];
    // 백엔드 링크를 먼저 둡니다.
    links?: ProjectLink[];
    // 링크 아래에 보여 줄 안내 한 줄 (비공개 저장소 안내, 설치 방법 등)
    linkNote?: string;
};

// ② 완료한 대표 프로젝트 (이미지가 있는 카드)
export type FeaturedProject = {
    name: string;
    // 상세 페이지 주소(/projects/<slug>/). 내용은 src/data/projectDetails/에 있습니다.
    slug: string;
    period: string;
    type: string;
    summary: string;
    image: string;
    imageAlt: string;
    // 카드 안의 '역할 / 구현' 같은 짧은 설명 줄들
    details: {label: string; value: string}[];
    tags: string[];
    github: string;
};

// 진행 중 상자 머리에 붙는 설명 한 줄
export const ongoingNote = '2026년 현재 개발하고 있는 프로젝트';

export const ongoingProjects: OngoingProject[] = [
    {
        name: '반장 (Banjang)',
        slug: 'banjang',
        period: '2026.12 – 현재',
        type: '개인 · AI 코딩 도구 활용',
        summary: '여러 AI 코딩 에이전트에게 정해진 순서대로 일을 시키고, 테스트와 사람 승인을 통과해야 다음 단계로 넘기는 로컬 오케스트레이션 엔진',
        points: [
            '작업 순서를 YAML로 정의하고 단계 간 의존 관계로 실행 순서를 계산하는 구조 설계 (정식 엔진 개발 중)',
            'AI 도구를 비대화형 모드로 실행하고 종료 코드와 JSON으로 결과를 확정',
            '외부 명령 결과를 성공, 명령 실패, 실행 불가, 시간 초과로 나눠 재시도 여부 판단',
            '작업마다 Git Worktree를 새로 만들어 원본 작업 폴더를 보호하고, 실행 과정을 SQLite 이벤트로 기록',
        ],
        highlight: '회사 경력 기간에 포함하지 않는 개인 프로젝트 · AI 코딩 도구 활용',
        tags: ['Python 3.12', 'asyncio', 'Pydantic', 'SQLAlchemy', 'SQLite', 'Git Worktree', 'pytest'],
        links: [{label: 'GitBook 문서', url: 'https://dbwls-0811.gitbook.io/banjang/'}],
        linkNote: '가능성 확인(PoC) 단계라 공개 저장소와 실행 화면은 아직 없습니다.',
    },
    {
        name: '폼체크 (FormCheck)',
        slug: 'formcheck',
        period: '2026.12 – 현재',
        type: '개인 · AI 코딩 도구 활용',
        summary: '스마트폰 카메라로 스쿼트 자세 변화를 실시간 음성으로 알려 주는 운동 자세 코칭 iPhone 앱',
        points: [
            'MediaPipe로 기기 안에서 관절을 인식하고, 첫 반복 대비 스쿼트 깊이 변화를 음성으로 안내',
            '웹에서 먼저 검증한 JavaScript 판정 규칙을 iPhone 앱과 공유하고, 카메라는 Swift·AVFoundation 모듈로 구성',
            '걷는 동작을 스쿼트로 잘못 세던 문제를 무릎 굽힘과 허벅지 비율을 함께 확인해 해결',
            'FastAPI·PostgreSQL로 계정·운동 기록 API, 기록 재전송, 비밀번호 변경 시 이전 토큰 즉시 차단 구성',
        ],
        highlight: '회사 경력 기간에 포함하지 않는 개인 프로젝트 · AI 코딩 도구 활용',
        tags: ['React Native', 'Expo', 'TypeScript', 'Swift', 'MediaPipe', 'Python', 'FastAPI', 'PostgreSQL'],
        links: [{label: 'GitBook 문서', url: 'https://dbwls-0811.gitbook.io/formcheck/'}],
        linkNote: '앱과 서버 저장소는 비공개입니다. 설치 링크는 공개 후 추가합니다.',
    },
    {
        name: '루핏 (Rufit)',
        slug: 'rufit',
        period: '2026.09 – 현재',
        type: '개인 · AI 코딩 도구 활용',
        summary: '운동 루틴·세트·휴식 기록과 저장 복구를 지원하는 운동 기록 앱',
        points: [
            'AI 코딩 도구를 활용해 운동 루틴·이력·세트/휴식·저장 복구 API와 PostgreSQL 스키마 구성',
            '프로젝트에 Flyway 마이그레이션과 자동 테스트·CI 구성',
            'Expo·React Native로 앱 화면 구성',
        ],
        highlight: '회사 경력 기간에 포함하지 않는 개인 프로젝트 · AI 코딩 도구 활용',
        tags: ['Java 21', 'Spring Boot', 'Spring Data JPA', 'PostgreSQL', 'Flyway', 'React Native', 'Expo', 'TypeScript'],
        links: [
            {label: '아이폰 설치 (TestFlight)', url: 'https://testflight.apple.com/join/pYtQMuAQ'},
            {label: '안드로이드 설치 (APK)', url: 'https://api.rufit.yjinee.com/android'},
            {label: 'GitHub · 백엔드', url: 'https://github.com/yoo-jin-k/rufit-backend'},
            {label: 'GitHub · 프론트', url: 'https://github.com/yoo-jin-k/rufit-frontend'},
            {label: 'GitBook 문서', url: 'https://dbwls-0811.gitbook.io/rufit/'},
        ],
        linkNote: '설치 링크는 프로젝트 배포 링크입니다. 회사 실무 배포·운영 경력과 구분합니다.',
    },
    {
        name: 'MOVRIT',
        slug: 'movrit',
        period: '2026.08 – 현재',
        type: '개인 · AI 코딩 도구 활용',
        summary: '브랜드가 체험단 캠페인을 열고 참여자가 신청부터 콘텐츠 제출까지 진행하는 플랫폼 + LLM 작성·점검 도우미',
        points: [
            'AI 코딩 도구와 함께 Java/Spring 백엔드와 화면 개발: 참여자·업체·운영자의 신청·선정·제출·검토·승인 흐름 구성',
            'Claude API로 캠페인 초안·제출 전 점검 기능 구성: LlmClient로 모델 연결 분리, 서버 응답 검증, 하루 호출 한도와 토큰 기록',
            '선착순 신청은 캠페인 행 잠금으로 처리하고, 동시 수정의 버전 불일치는 HTTP 409로 알리는 구조',
            '프로젝트에 Flyway 마이그레이션·자동 테스트·GitHub Actions 검증 구성',
            '공개 시연 서버 배포는 AI 코딩 도구에 지시해 진행',
        ],
        highlight: '회사 실무와 별도로 진행한 개인 프로젝트 · AI 코딩 도구 활용',
        tags: ['Java 17', 'Spring Boot', 'Spring Data JPA', 'PostgreSQL', 'Flyway', 'Claude API', 'Docker', 'React', 'Vite'],
        links: [
            {label: '공개 시연', url: 'https://movrit.yjinee.com'},
            {label: 'GitHub · 백엔드', url: 'https://github.com/yoo-jin-k/movrit-backend'},
            {label: 'GitHub · 프론트', url: 'https://github.com/yoo-jin-k/movrit-frontend'},
            {label: 'GitBook 문서', url: 'https://dbwls-0811.gitbook.io/movrit/'},
        ],
    },
];

// '완료' 표시 옆에 붙는 설명 한 줄
export const pastNote = '교육 과정과 개인 학습으로 만든 프로젝트';

export const featuredProjects: FeaturedProject[] = [
    {
        name: 'Bean Shop',
        slug: 'bean-shop',
        period: '2023.03 – 04',
        type: '개인',
        summary: '원두 판매 쇼핑몰. 회원, 상품, 장바구니, 주문, 관리자 기능 전체 구현',
        image: beanShopImg,
        imageAlt: 'Bean Shop 메인 이미지',
        details: [
            {label: '역할', value: '설계 · 백엔드 · 화면 전체'},
            {label: '설계', value: '회원·상품·장바구니·주문·이미지 5개 테이블로 주문 흐름 전체 구성'},
        ],
        tags: ['Spring', 'MyBatis', 'Oracle', 'Bootstrap'],
        github: 'https://github.com/yoo-jin-k/BeanShop',
    },
    {
        name: 'Petner',
        slug: 'petner',
        period: '2022.10 – 12',
        type: '팀 · KOSTA 과정',
        summary: '위치 기반으로 보호자와 펫시터를 연결하는 매칭 플랫폼',
        image: petnerImg,
        imageAlt: 'Petner 메인 화면',
        details: [
            {label: '기능', value: '위치 기반 시터·반려동물 찾기, 1:1 채팅(WebSocket), 관리자 페이지'},
            {label: '역할', value: '화면 디자인 · DB 설계, 관리자 · 공지 · Q&A · 게시판 댓글 개발'},
        ],
        tags: ['Spring', 'MyBatis', 'Oracle', 'jQuery'],
        github: 'https://github.com/kostapetner/petner',
    },
    // {
    //     name: 'Library App',
    //     period: '2023.03 – 04',
    //     type: '개인',
    //     summary: '개인 도서관리 서비스. Spring Boot로 만들고 AWS 리눅스 서버에 배포',
    //     image: libraryImg,
    //     imageAlt: 'Library App 화면',
    //     details: [
    //         {label: '역할', value: '설계 · 개발 · 배포'},
    //         {label: '배포', value: 'CRUD 기능을 만든 뒤 AWS 리눅스 서버에 직접 올려 운영 환경 경험'},
    //     ],
    //     tags: ['Spring Boot', 'MySQL', 'AWS', 'Linux'],
    //     github: 'https://github.com/yoo-jin-k/library-app',
    // },
];

// 메인 화면에 실제로 보이는 프로젝트의 slug (진행 중 → 완료 순서).
// 상세 페이지의 이전·다음 이동은 이 목록 안에서만 합니다. 그 외 작업을 다시 보이게 하면 여기에도 otherWork를 더합니다.
export const mainProjectSlugs = [...ongoingProjects, ...featuredProjects].map((p) => p.slug);

// ③ 그 외 작업 (이미지 없이 이름·설명·링크만 한 줄로 표시). 지금은 메인에서 숨겨 두었습니다.
export type OtherWorkItem = {
    name: string;
    // 상세 페이지 주소(/projects/<slug>/). 내용은 src/data/projectDetails/에 있습니다.
    slug: string;
    // 프로젝트 성격과 주요 기술, 예) '개인 · Spring · MyBatis'
    type: string;
    summary: string;
    // GitHub, 사이트 등 링크 (여러 개 가능)
    links: ProjectLink[];
};

export const otherWork: {label: string; items: OtherWorkItem[]} = {
    label: '그 외 작업',
    items: [
        {
            name: 'Basic Blog',
            slug: 'basic-blog',
            type: '개인 · Spring · MyBatis',
            summary: '카테고리·게시글 관리와 블로그 주인 권한 확인이 있는 개인 블로그',
            links: [{label: 'GitHub', url: 'https://github.com/yoo-jin-k/basicBlog'}],
        },
        {
            name: 'NERDY 리뉴얼',
            slug: 'nerdy',
            type: '퍼블리싱 · jQuery',
            summary: '모바일 우선으로 다시 설계한 쇼핑몰 반응형 퍼블리싱',
            links: [{label: 'GitHub', url: 'https://github.com/yoo-jin-k/NERDY.githun.io'}],
        },
        {
            name: 'MOONGKLE 리뉴얼',
            slug: 'moongkle',
            type: '퍼블리싱 · SCSS',
            summary: '복잡한 메뉴를 정리하고 SCSS로 구조화한 쇼핑몰 반응형 퍼블리싱',
            links: [{label: 'GitHub', url: 'https://github.com/yoo-jin-k/moongkle.github.io'}],
        },
    ],
};
