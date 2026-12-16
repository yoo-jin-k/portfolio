import React, {useEffect} from 'react';
import {profile} from '../../data/profile';
import {projectDetails, projectPath} from '../../data/projectDetails';
import {featuredProjects, ongoingProjects} from '../../data/projects';
import pages from '../../data/projectDetails/pages.json';
import {DetailDecision, DetailFeature, ProjectDetail, TitledText} from '../../data/projectDetails/types';
import {ExternalLink, SectionHeader, TagList} from '../onepage/common';
import useScrollToHash from '../useScrollToHash';
import ProjectMedia from './ProjectMedia';
import '../../styles/project-detail.css';

const home = `${process.env.PUBLIC_URL}/`;

const Facts = ({items, className}: {items: {label: string; value: string}[]; className: string}) => (
    <dl className={className}>
        {items.map((item) => (
            <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
            </div>
        ))}
    </dl>
);

const Column = ({title, items}: {title: string; items: TitledText[]}) => (
    <div>
        <h3 className="pd-why__label">{title}</h3>
        <ul className="pd-why__list">
            {items.map((item) => (
                <li key={item.title}>
                    <strong>{item.title}</strong>
                    <p>{item.text}</p>
                </li>
            ))}
        </ul>
    </div>
);

const Feature = ({feature}: {feature: DetailFeature}) => (
    <article className={`pd-feature${feature.media ? '' : ' pd-feature--text'}`}>
        {feature.media && <ProjectMedia media={feature.media}/>}
        <div>
            <h3 className="pd-feature__title">{feature.title}</h3>
            <ul className="bullets">
                {feature.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
        </div>
    </article>
);

const Decision = ({decision}: {decision: DetailDecision}) => (
    <article className="pd-decision">
        <h3 className="pd-decision__title">{decision.title}</h3>
        <div className="pd-decision__body">
            <Facts
                className="pd-decision__rows"
                items={[
                    {label: '문제', value: decision.problem},
                    {label: '해결', value: decision.solution},
                    ...(decision.result ? [{label: '결과', value: decision.result}] : []),
                ]}
            />
            {decision.code && (
                <div className="pd-code">
                    <p>
                        <span>설명용으로 줄인 코드</span>
                        <ExternalLink href={decision.code.url}>{decision.code.label} 전체 보기</ExternalLink>
                    </p>
                    <pre tabIndex={0} aria-label={`${decision.title} 코드`}><code>{decision.code.body}</code></pre>
                </div>
            )}
        </div>
    </article>
);

// 모든 프로젝트 상세 페이지가 함께 쓰는 템플릿입니다.
// 내용은 src/data/projectDetails/의 프로젝트별 파일에서 고칩니다.
const ProjectDetailPage = ({project}: {project: ProjectDetail}) => {
    // 이전·다음 이동은 메인에 보이는 프로젝트(진행 중·완료 카드) 사이에서만 합니다.
    // 메인에서 숨긴 프로젝트는 주소로 열 수는 있지만 이동 버튼은 보이지 않습니다.
    const mainSlugs = [...ongoingProjects, ...featuredProjects].map((p) => p.slug);
    const listed = projectDetails.filter((p) => mainSlugs.includes(p.slug));
    const index = listed.findIndex((p) => p.slug === project.slug);
    const prev = index > 0 ? listed[index - 1] : undefined;
    const next = index >= 0 ? listed[index + 1] : undefined;
    const phone = project.hero.shape === 'phone';
    // 휴대폰 화면은 세로로 길어 여러 장을 나란히, 넓은 화면은 크게 번갈아 보여 줍니다
    const featureLayout = project.features.some((f) => f.media?.shape === 'phone')
        ? 'phone'
        : project.features.some((f) => f.media) ? 'wide' : 'text';

    useScrollToHash();
    useEffect(() => {
        const page = pages.find((p) => p.slug === project.slug);
        document.title = `${page?.title ?? project.name} | ${profile.name} 포트폴리오`;
    }, [project]);

    return (
        <>
            <header className="topbar">
                <div className="container topbar__inner">
                    <a href={home} className="topbar__name">{profile.name}</a>
                    <nav className="topbar__nav" aria-label="프로젝트 상세 이동">
                        <ul>
                            <li><a href="#overview">개요</a></li>
                            <li><a href="#features">기능</a></li>
                            <li><a href="#engineering">구현</a></li>
                            <li><a href="#tech">기술</a></li>
                        </ul>
                        <a href={`${home}#projects`} className="btn btn--sm">프로젝트 목록</a>
                    </nav>
                </div>
            </header>

            <main className="pd">
                <section className="pd-hero" id="top">
                    <div className={`container pd-hero__grid${phone ? ' pd-hero__grid--phone' : ''}`}>
                        <div>
                            <p className="pd-hero__label">{project.label}</p>
                            <h1 className="pd-hero__name">{project.name}</h1>
                            <p className="pd-hero__tagline">{project.tagline}</p>
                            <p className="pd-hero__lead">{project.lead}</p>
                            <div className="btn-row">
                                {project.links.map((link, i) => (
                                    <ExternalLink key={link.url} href={link.url} className={`btn${i === 0 ? ' btn--primary' : ''}`}>
                                        {link.label}
                                    </ExternalLink>
                                ))}
                            </div>
                        </div>
                        <ProjectMedia media={project.hero} eager/>
                    </div>
                    <div className="container"><Facts items={project.facts} className="pd-facts"/></div>
                </section>

                <section className="section" id="overview">
                    <div className="container">
                        <SectionHeader label="OVERVIEW" title="프로젝트 개요"/>
                        <Facts items={project.status} className="card pd-status"/>
                    </div>
                </section>

                <section className="pd-why" aria-label="문제와 해결 방향">
                    <div className="container pd-why__grid">
                        <Column title="풀고 싶었던 문제" items={project.problems}/>
                        <Column title="해결 방향" items={project.approaches}/>
                    </div>
                </section>

                <section className="section" id="features">
                    <div className="container">
                        <SectionHeader label="FEATURES" title="주요 기능"/>
                        <div className={`pd-features pd-features--${featureLayout}`}>
                            {project.features.map((f) => <Feature key={f.title} feature={f}/>)}
                        </div>
                    </div>
                </section>

                <section className="section" id="engineering">
                    <div className="container">
                        <SectionHeader label="ENGINEERING" title={project.decisionsTitle ?? '기술적으로 고민한 점'}/>
                        {project.metrics && (
                            <div className="pd-metrics">
                                <Facts items={project.metrics.items} className="pd-metrics__list"/>
                                <p>{project.metrics.note}</p>
                            </div>
                        )}
                        <div className="card">
                            {project.decisions.map((d) => <Decision key={d.title} decision={d}/>)}
                        </div>
                        {project.flow && (
                            <div className="pd-block">
                                <h3 className="pd-block__title">{project.flow.title}</h3>
                                <ol className="pd-flow">
                                    {project.flow.steps.map((step) => (
                                        <li key={step.title}>
                                            <strong>{step.title}</strong>
                                            <span>{step.text}</span>
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        )}
                        {project.diagram && (
                            <div className="pd-block pd-diagram">
                                <h3 className="pd-block__title">데이터 구조</h3>
                                <ProjectMedia media={project.diagram}/>
                                <ExternalLink href={project.diagram.src} className="text-link">ERD 크게 보기</ExternalLink>
                            </div>
                        )}
                    </div>
                </section>

                <section className="section" id="tech">
                    <div className="container">
                        <SectionHeader label="TECH STACK" title="사용 기술"/>
                        <dl className="card pd-stack">
                            {project.stack.map((group) => (
                                <div key={group.title}>
                                    <dt>{group.title}</dt>
                                    <dd><TagList items={group.items}/></dd>
                                </div>
                            ))}
                        </dl>
                        {project.learned && (
                            <div className="pd-block">
                                <h3 className="pd-block__title">만들고 나서</h3>
                                <p className="pd-learned">{project.learned}</p>
                            </div>
                        )}
                    </div>
                </section>

                {(prev || next) && (
                    <nav className="container pd-pager" aria-label="다른 프로젝트">
                        {prev && <a href={projectPath(prev.slug)} className="card"><span>이전 프로젝트</span><strong>{prev.name}</strong></a>}
                        {next && <a href={projectPath(next.slug)} className="card pd-pager__next"><span>다음 프로젝트</span><strong>{next.name}</strong></a>}
                    </nav>
                )}
            </main>
        </>
    );
};

export default ProjectDetailPage;
