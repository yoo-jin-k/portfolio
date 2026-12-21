// 모든 프로젝트 상세 페이지(/projects/<slug>/)가 함께 쓰는 템플릿입니다.
// 순서: 첫 화면 → 개요 → 문제와 해결 방향 → 주요 기능 → 기술적 고민 → 사용 기술 → 이전·다음
// 내용은 src/data/projectDetails/의 프로젝트별 파일에서 고치고, 값이 없는 항목은 화면에서 빠집니다.
import React, {useEffect} from 'react';
import {profile} from '../../data/profile';
import {findAdjacentProjects} from '../../data/projectDetails';
import pages from '../../data/projectDetails/pages.json';
import {ProjectDetail} from '../../data/projectDetails/types';
import SiteHeader from '../shared/SiteHeader';
import {ExternalLink, Section} from '../shared/ui';
import useScrollToHash from '../shared/useScrollToHash';
import {Block, Decision, Facts, Feature, featureLayout, FlowSteps, Pager, StackTable, WhyColumn} from './DetailBlocks';
import ProjectMedia from './ProjectMedia';
import '../../styles/project-detail.css';

const home = `${process.env.PUBLIC_URL}/`;

// 상단 바 메뉴: 페이지 안의 섹션으로 이동합니다.
const sectionLinks = [
    {href: '#overview', label: '개요'},
    {href: '#features', label: '기능'},
    {href: '#engineering', label: '구현'},
    {href: '#tech', label: '기술'},
];

// 첫 화면: 이름·소개·링크 버튼과 대표 이미지, 그 아래 요약표
const DetailHero = ({project}: {project: ProjectDetail}) => (
    <section className="pd-hero" id="top">
        <div className={`container pd-hero__grid${!project.hero ? ' pd-hero__grid--text' :
            project.hero.shape === 'phone' ? ' pd-hero__grid--phone' : ''}`}>
            <div>
                <p className="pd-hero__label">{project.label}</p>
                <h1 className="pd-hero__name">{project.name}</h1>
                <p className="pd-hero__tagline">{project.tagline}</p>
                <p className="pd-hero__lead">{project.lead}</p>
                <div className="btn-row">
                    {/* 첫 번째 링크만 강조 버튼으로 보여 줍니다 */}
                    {project.links.map((link, i) => (
                        <ExternalLink key={link.url} href={link.url} className={`btn${i === 0 ? ' btn--primary' : ''}`}>
                            {link.label}
                        </ExternalLink>
                    ))}
                </div>
            </div>
            {/* 첫 화면 이미지는 바로 보여야 하므로 지연 로딩하지 않습니다 */}
            {project.hero && <ProjectMedia media={project.hero} eager/>}
        </div>
        <div className="container"><Facts items={project.facts} className="pd-facts"/></div>
    </section>
);

const ProjectDetailPage = ({project}: {project: ProjectDetail}) => {
    const {prev, next} = findAdjacentProjects(project.slug);

    // 메인에서 '/projects/movrit/#tech'처럼 섹션 주소로 들어와도 해당 위치로 이동합니다.
    useScrollToHash();

    // 브라우저 탭 제목. 배포용 HTML(pages.json)과 같은 제목을 씁니다.
    useEffect(() => {
        const page = pages.find((p) => p.slug === project.slug);
        document.title = `${page?.title ?? project.name} | ${profile.name} 포트폴리오`;
    }, [project]);

    return (
        <>
            <SiteHeader
                homeHref={home}
                navLabel="프로젝트 상세 이동"
                links={sectionLinks}
                action={<a href={`${home}#projects`} className="btn btn--sm">프로젝트 목록</a>}
            />

            <main className="pd">
                <DetailHero project={project}/>

                <Section id="overview" label="OVERVIEW" title="프로젝트 개요">
                    <Facts items={project.status} className="card pd-status"/>
                </Section>

                <section className="pd-why" aria-label="문제와 해결 방향">
                    <div className="container pd-why__grid">
                        <WhyColumn title="풀고 싶었던 문제" items={project.problems}/>
                        <WhyColumn title="해결 방향" items={project.approaches}/>
                    </div>
                </section>

                <Section id="features" label="FEATURES" title="주요 기능">
                    <div className={`pd-features pd-features--${featureLayout(project.features)}`}>
                        {project.features.map((f) => <Feature key={f.title} feature={f}/>)}
                    </div>
                </Section>

                <Section id="engineering" label="ENGINEERING" title={project.decisionsTitle ?? '기술적으로 고민한 점'}>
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
                        <Block title={project.flow.title}>
                            <FlowSteps steps={project.flow.steps}/>
                        </Block>
                    )}
                    {project.diagram && (
                        <Block title="데이터 구조" className="pd-diagram">
                            <ProjectMedia media={project.diagram}/>
                            <ExternalLink href={project.diagram.src} className="text-link">ERD 크게 보기</ExternalLink>
                        </Block>
                    )}
                </Section>

                <Section id="tech" label="TECH STACK" title="사용 기술">
                    <StackTable stack={project.stack}/>
                    {project.learned && (
                        <Block title="만들고 나서">
                            <p className="pd-learned">{project.learned}</p>
                        </Block>
                    )}
                </Section>

                <Pager prev={prev} next={next}/>
            </main>
        </>
    );
};

export default ProjectDetailPage;
