// 경력 섹션. 글은 src/data/experience.ts에서 고칩니다.
// - 위: 백엔드 경력 회사 카드 (회사 → 성과 한 줄 → 프로젝트별 업무와 기술 태그)
// - 아래: '이전 경력' 묶음 (퍼블리싱·프론트엔드 시절 회사를 한 행씩)
import React from 'react';
import {Experience, experiences, PastCareer, pastCareerNote, pastCareers} from '../../data/experience';
import {ArchiveHead, BulletList, DateAside, Section, TagList} from '../shared/ui';

// 주요 경력 회사 카드 하나
const ExperienceCard = ({exp}: {exp: Experience}) => (
    <article className="card card--split">
        <DateAside date={exp.period} sub={exp.duration}/>
        <div className="card__body">
            <h3 className="card__title">{exp.company}</h3>
            <p className="card__meta">{exp.role}</p>
            {/* 성과는 눈에 잘 띄도록 파란 상자로 회사 이름 바로 아래에 둡니다 */}
            {exp.highlight && <p className="exp-highlight">{exp.highlight}</p>}
            {/* 한 회사에서 맡은 프로젝트를 구분선으로 나눠 보여 줍니다 */}
            {exp.projects.map((project) => (
                <div key={project.name} className="exp-project">
                    <h4 className="exp-project__name">{project.name}</h4>
                    {project.summary && <p className="card__desc">{project.summary}</p>}
                    <BulletList items={project.tasks}/>
                    {project.tags && project.tags.length > 0 && <TagList items={project.tags}/>}
                </div>
            ))}
        </div>
    </article>
);

// 이전 경력 한 행. 주요 경력보다 한 단계 낮춰 작은 글씨로 보여 줍니다.
const PastCareerRow = ({career}: {career: PastCareer}) => (
    <article className="archive__item card--split">
        <DateAside date={career.period} sub={career.duration}/>
        <div className="card__body">
            <h3 className="card__title card__title--sm">
                {career.company}<span className="card__meta card__meta--inline">{career.role}</span>
            </h3>
            <p className="card__desc">{career.summary}</p>
            <BulletList items={career.tasks} small/>
            <TagList items={career.tags}/>
        </div>
    </article>
);

const ExperienceSection = () => (
    <Section id="experience" label="EXPERIENCE" title="경력">
        <div className="stack">
            {experiences.map((exp) => <ExperienceCard key={exp.company} exp={exp}/>)}
        </div>

        {/* 진행 중 프로젝트 상자와 같은 형태지만 회색 톤입니다 */}
        <div className="archive">
            <ArchiveHead badge="이전 경력" note={pastCareerNote}/>
            {pastCareers.map((c) => <PastCareerRow key={c.company} career={c}/>)}
        </div>
    </Section>
);

export default ExperienceSection;
