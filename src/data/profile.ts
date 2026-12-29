// 상단 바 · 히어로 · 연락처에 쓰이는 기본 정보.
// 내용만 고치면 화면에 그대로 반영됩니다.

export const profile = {
    name: '김유진',
    label: 'BACKEND DEVELOPER · 개발 경력 4년 5개월',
    subtitle: '화면과 서버를 함께 이해하는 백엔드 개발자',
    // 이력서에서 사용자가 공개하기로 확정한 범위만 표시합니다.
    birthYear: '1994년생',
    residence: '경기도 화성시',
    // 승인된 정적 시안의 소개와 API 응답 예시 문구입니다.
    greeting: ['BACKEND DEV.'],
    artPlaceholder: '임시',
    closing: 'Thank you.',
    aboutLead: '백엔드 개발자',
    role: 'Backend Developer',
    kicker: 'BACKEND DEVELOPER · PORTFOLIO · 2026',
    intro:
        '웹 퍼블리싱과 React·React Native 개발을 거쳐 Java/Spring 백엔드와 데이터 마이그레이션까지 경험을 넓혀 왔습니다. ' +
        '사내 업무 시스템에서 원가 계산·비용 집계, 다단계 결재, 프로젝트 자금 현황, 연차·휴가 같은 업무 규칙을 구현했고, ' +
        '설비 데이터 이관 자동화로 설비당 매핑 시간을 40~50분에서 약 15분으로 줄였습니다.',
    // 첫 화면의 '지금 하고 있는 일' 배지. 누르면 진행 중 프로젝트로 이동합니다.
    nowBadge: '지금은 반장, 폼체크, 루핏, MOVRIT 네 개의 개인 프로젝트를 개발하고 있어요',
    // 첫 화면 아래 네 칸짜리 요약표
    summary: [
        {label: '경력', value: '총 4년 5개월'},
        {label: '주력 기술', value: 'Java · Spring Boot · JPA'},
        {label: '도메인', value: '원가 · 결재 · 자금 · 연차'},
        {label: '최근 업무', value: '사내 EMS 기능 확장'},
    ],
    email: 'dbwls.g4o8@gmail.com',
    github: 'https://github.com/yoo-jin-k',
    // '이력서 PDF' 버튼이 내려받는 파일입니다.
    // public/resume.pdf는 따로 받은 이력서 PDF를 그대로 넣은 파일입니다.
    // `npm run resume:pdf`를 실행하면 resume/resume.html 기준으로 덮어쓰니 주의합니다.
    resumePdf: `${process.env.PUBLIC_URL}/resume.pdf`,
    // 내려받을 때 저장되는 파일 이름
    resumeFileName: '김유진_백엔드개발자_이력서.pdf',
    contactTitle: '함께 일할 기회를 기다리고 있습니다',
};

// 상단 메뉴: 같은 페이지 안의 섹션 id로 이동합니다.
export const navItems = [
    {id: 'about', label: 'ABOUT'},
    {id: 'experience', label: 'EXPERIENCE'},
    {id: 'projects', label: 'PROJECTS'},
    {id: 'skills', label: 'SKILLS'},
    {id: 'contact', label: 'CONTACT ↗'},
];

// 승인된 정적 시안에서 업무 분야별 소개와 이동 대상을 가져왔습니다.
export const focusIntro = '회사에서 맡은 업무 시스템과 개인 프로젝트로 나누어 정리했습니다.';
export const focusCards = [
    {target: 'experience', icon: '✳', title: '업무 시스템 백엔드', text: profile.summary[2].value},
    {target: 'migration', icon: '▤', title: '데이터 이관 자동화', text: '설비당 매핑 40~50분 → 약 15분'},
    {target: 'projects', filter: '완료', icon: '✦', title: '개인 프로젝트', text: '완료된 개인/팀 프로젝트'},
    {target: 'projects', filter: '진행 중', icon: '◎', title: '진행 중 프로젝트', text: '반장, 폼체크, 루핏, MOVRIT'},
];
