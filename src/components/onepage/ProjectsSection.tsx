// 프로젝트 섹션. 글은 src/data/projects.ts에서 고칩니다.
// ① 진행 중(파란 테두리 상자) → ② 완료한 대표 프로젝트(이미지 카드) → ③ 그 외 작업(한 줄 목록, 지금은 숨김)
// 프로젝트 이름을 누르면 상세 페이지(/projects/<slug>/)로 이동합니다.
import React from 'react';
import {featuredProjects, FeaturedProject, ongoingNote, ongoingProjects, OngoingProject, pastNote} from '../../data/projects';
import {projectPath} from '../../data/projectDetails';
import {ArchiveHead, BulletList, DateAside, LinkList, Section, TagList} from '../shared/ui';

// 프로젝트 이름에 거는 상세 페이지 링크.
// CSS(.detail-link::after)로 누를 수 있는 영역을 카드 전체로 넓혀서, 카드 어디를 눌러도 이동합니다.
const DetailLink = ({slug, children}: {slug: string; children: string}) => (
    <a href={projectPath(slug)} className="detail-link">{children}<span className="sr-only"> 자세히 보기</span></a>
);

// ① 진행 중 프로젝트 한 개
const OngoingCard = ({project: p}: {project: OngoingProject}) => (
    <article className="ongoing__item card--split">
        <DateAside date={p.period} sub={p.type}/>
        <div className="card__body">
            <h3 className="card__title"><DetailLink slug={p.slug}>{p.name}</DetailLink></h3>
            <p className="card__desc">{p.summary}</p>
            <BulletList items={p.points}>
                {p.highlight && <li className="bullets__accent">{p.highlight}</li>}
            </BulletList>
            <div className="card__foot">
                <TagList items={p.tags}/>
                {p.links && <LinkList links={p.links} owner={p.name}/>}
                {/* 링크 아래 안내 문구 (비공개 저장소 안내 등) */}
                {p.linkNote && <p className="link-note">{p.linkNote}</p>}
            </div>
        </div>
    </article>
);

// ② 완료한 대표 프로젝트 카드 한 개
const FeaturedCard = ({project: p}: {project: FeaturedProject}) => (
    <article className="card project-card">
        <div className="project-card__img">
            <img src={p.image} alt={p.imageAlt} loading="lazy"/>
        </div>
        <div className="project-card__body">
            <div className="project-card__head">
                <h3 className="card__title"><DetailLink slug={p.slug}>{p.name}</DetailLink></h3>
                <p className="mono-date">{p.type} · {p.period}</p>
            </div>
            <p className="card__desc">{p.summary}</p>
            <dl className="details">
                {p.details.map((d) => (
                    <div key={d.label} className="details__row">
                        <dt>{d.label}</dt>
                        <dd>{d.value}</dd>
                    </div>
                ))}
            </dl>
            <TagList items={p.tags}/>
            <LinkList links={[{label: 'GitHub에서 코드 보기', url: p.github}]} owner={p.name}/>
        </div>
    </article>
);

/*
// ③ 그 외 작업 한 줄. 다시 보이게 하려면 이 컴포넌트와 아래 섹션의 주석을 풀고,
// import에 otherWork, OtherWorkItem을 추가합니다.
// 상세 페이지 이전·다음 이동에도 넣으려면 src/data/projects.ts의 mainProjectSlugs에 otherWork를 더합니다.
const OtherWorkRow = ({item}: {item: OtherWorkItem}) => (
    <li className="archive__row">
        <div>
            <h3 className="card__title card__title--sm">
                <DetailLink slug={item.slug}>{item.name}</DetailLink><span className="card__meta card__meta--inline">{item.type}</span>
            </h3>
            <p className="card__desc">{item.summary}</p>
        </div>
        <LinkList links={item.links} owner={item.name}/>
    </li>
);
*/

const ProjectsSection = () => (
    <Section id="projects" label="SELECTED PROJECTS" title="프로젝트">
        {/* ① 첫 화면 배지를 누르면 id="ongoing" 위치로 이동합니다 */}
        <div className="ongoing" id="ongoing">
            <p className="ongoing__head">
                <span className="ongoing__badge"><span className="dot" aria-hidden="true"/>진행 중</span>
                {ongoingNote}
            </p>
            {ongoingProjects.map((p) => <OngoingCard key={p.name} project={p}/>)}
        </div>

        {/* ② '진행 중'과 짝이 되는 '완료' 머리 줄 */}
        <ArchiveHead badge="완료" note={pastNote} bare/>
        <div className="grid grid--projects">
            {featuredProjects.map((p) => <FeaturedCard key={p.name} project={p}/>)}
        </div>

        {/* ③ 그 외 작업 (지금은 메인에서 숨김)
        <div className="archive archive--compact">
            <ArchiveHead badge={otherWork.label}/>
            <ul>
                {otherWork.items.map((item) => <OtherWorkRow key={item.name} item={item}/>)}
            </ul>
        </div>
        */}
    </Section>
);

export default ProjectsSection;
