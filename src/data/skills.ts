// 기술 섹션(SkillsSection)에 보여 줄 내용입니다. 그룹 하나가 카드 하나가 됩니다.
export type SkillGroup = {
    // 카드 제목, 예) '언어'
    title: string;
    // 카드 안에 태그로 보여 줄 기술 이름들
    items: string[];
};

export const skillGroups: SkillGroup[] = [
    {title: '언어', items: ['Java', 'TypeScript', 'Python']},
    {
        title: '프레임워크',
        items: ['Spring Boot', 'Spring Data JPA', 'Querydsl', 'Spring Security', 'FastAPI', 'React', 'React Native'],
    },
    {title: 'DB', items: ['MySQL', 'PostgreSQL', 'Flyway']},
    {title: '인프라', items: ['AWS EC2', 'Docker', 'GitHub Actions']},
    {title: 'AI', items: ['Claude API 연동 (LLM 기능 개발)']},
];
