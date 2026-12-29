// 프로젝트 상세 페이지(/projects/<slug>/)의 데이터 구조입니다.
// 모든 상세 페이지가 같은 템플릿(ProjectDetailPage)을 쓰고, 값이 없는 항목은 화면에서 빠집니다.

export type DetailMedia = {
    src: string;
    alt: string;
    caption?: string;
    // 움직이는 이미지일 때만 넣습니다. 멈춘 상태에서 보여 줄 정지 화면입니다.
    poster?: string;
    // 세로로 긴 휴대폰 화면이면 'phone'
    shape?: 'wide' | 'phone';
    width: number;
    height: number;
};

export type TitledText = {title: string; text: string};

export type DetailFeature = {
    title: string;
    points: string[];
    media?: DetailMedia;
};

export type DetailDecision = {
    kind?: 'design' | 'trouble';
    title: string;
    problem: string;
    solution: string;
    result?: string;
    // 핵심 코드 (설명용으로 줄인 코드)
    code?: {label: string; url: string; body: string};
};

export type ProjectDetail = {
    slug: string;
    name: string;
    // 이름 위에 붙는 작은 글자, 예) '개인 프로젝트 · 진행 중'
    label: string;
    tagline: string;
    lead: string;
    // 기간·역할·형태 같은 요약표
    facts: {label: string; value: string}[];
    links: {label: string; url: string}[];
    // 대표 이미지가 준비되기 전에도 프로젝트 소개를 표시할 수 있도록 합니다.
    hero?: DetailMedia;
    // 진행 상태, 맡은 일, 알려 둘 점
    status: {label: string; value: string}[];
    problems: TitledText[];
    approaches: TitledText[];
    features: DetailFeature[];
    // 규모를 보여 주는 숫자와 기준일
    metrics?: {note: string; items: {value: string; label: string}[]};
    decisions: DetailDecision[];
    decisionsTitle?: string;
    // 요청이나 업무가 흘러가는 순서
    flow?: {title: string; steps: TitledText[]};
    // ERD 같은 구조 그림
    diagram?: DetailMedia;
    stack: {title: string; items: string[]}[];
    // 만들고 나서 배운 점
    learned?: string;
};
