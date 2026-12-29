import React, {useEffect, useState} from 'react';
import {profile} from '../../data/profile';
import {findAdjacentProjects, projectDetails} from '../../data/projectDetails';
import pages from '../../data/projectDetails/pages.json';
import {DetailMedia, ProjectDetail} from '../../data/projectDetails/types';
import SiteHeader from '../shared/SiteHeader';
import {ExternalLink} from '../shared/ui';
import useScrollToHash from '../shared/useScrollToHash';
import {Block, Carousel, Decisions, Facts, Issues, Lightbox, pad, Pager, Tokens} from './DetailBlocks';
import ProjectMedia from './ProjectMedia';
import '../../styles/project-detail.css';

const home = process.env.PUBLIC_URL + '/';
const back = home + '#projects';
export default function ProjectDetailPage({project: p}: {project: ProjectDetail}) {
    const [zoom, setZoom] = useState<DetailMedia>();
    const count = pad(projectDetails.findIndex((d) => d.slug === p.slug) + 1) + ' / ' + pad(projectDetails.length);
    const links = [
        {href: '#overview', label: '개요'},
        {href: '#features', label: '기능'},
        {href: '#engineering', label: '구현'},
        {href: '#tech', label: '기술'},
    ];
    useScrollToHash();
    useEffect(() => {
        const page = pages.find((item) => item.slug === p.slug);
        document.title = (page?.title ?? p.name) + ' | ' + profile.name + ' 포트폴리오';
    }, [p]);
    const {metrics, flow, diagram} = p;
    return (
        <>
            <SiteHeader
                homeHref={home}
                navLabel="프로젝트 상세 이동"
                links={links.filter((l) => l.href !== '#features' || p.features.length)}
                action={
                    <a className="pill" href={back}>
                        프로젝트 목록
                    </a>
                }
            />
            <main id="detail-view">
                <Block id="top" className="project-head">
                    <a className="back-link" href={back}>
                        ← BACK TO PROJECTS
                    </a>
                    <div className="spread">
                        <div className={p.hero ? 'pd-hero__grid' : 'pd-hero__grid pd-hero__grid--text'}>
                            <div className="project-number">
                                PROJECT {count} · {p.label}
                            </div>
                            <h1>{p.name}</h1>
                            <div className="tagline">{p.tagline}</div>
                            <div className="fact-line">{p.facts.map((item) => item.value).join(' / ')}</div>
                        </div>
                        <span className="number-pill">{count}</span>
                    </div>
                    <div className="project-hero">
                        {p.hero ? (
                            <ProjectMedia media={p.hero} eager />
                        ) : (
                            <span className="initials">
                                {p.slug === 'banjang' ? 'BJ' : p.slug === 'formcheck' ? 'FC' : p.name}
                            </span>
                        )}
                    </div>
                </Block>
                <Block id="overview">
                    <div className="pair">
                        <div>
                            <div className="label">프로젝트 개요</div>
                            <h2>{p.name}</h2>
                            <p>{p.lead}</p>
                            {!!p.facts.length && <Facts items={p.facts} />}
                        </div>
                        <div>
                            <div className="label">프로젝트 목표</div>
                            <h2>“{p.tagline}”</h2>
                            {p.problems[0] && <p>{p.problems[0].text}</p>}
                            {p.stack[0] && (
                                <>
                                    <div className="mini">키워드</div>
                                    <Tokens items={p.stack[0].items} />
                                </>
                            )}
                            {!!p.links.length && (
                                <div className="tokens">
                                    {p.links.map((l) => (
                                        <ExternalLink key={l.url} href={l.url}>
                                            {l.label}
                                        </ExternalLink>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                    {!!p.status.length && (
                        <div className="project-status">
                            <h3 className="mini">진행 상황</h3>
                            <Facts items={p.status} status />
                        </div>
                    )}
                </Block>
                <Issues project={p} />
                <Carousel features={p.features} expand={setZoom} />
                <div id="engineering">
                    {metrics && (
                        <Block label="규모와 검증">
                            <div className="stat-grid">
                                {metrics.items.map((item) => (
                                    <div className="stat" key={item.label}>
                                        <strong>{item.value}</strong>
                                        <span>{item.label}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="metric-note">{metrics.note}</div>
                        </Block>
                    )}
                    <Decisions items={p.decisions} title={p.decisionsTitle} />
                    <Decisions items={p.decisions} trouble />
                </div>
                {flow && (
                    <Block label="처리 흐름">
                        <h2>{flow.title}</h2>
                        <div className="steps">
                            {flow.steps.map((step, i) => (
                                <div className="panel step" key={step.title}>
                                    <span className="serial">{pad(i + 1)}</span>
                                    <b>{step.title}</b>
                                    <p>{step.text}</p>
                                </div>
                            ))}
                        </div>
                    </Block>
                )}
                {diagram && (
                    <Block label="구조도">
                        <div className="diagram">
                            <button aria-label="구조도 확대" onClick={() => setZoom(diagram)} />
                            <ProjectMedia media={diagram} />
                        </div>
                        <div className="tokens">
                            <ExternalLink href={diagram.src}>ERD 크게 보기</ExternalLink>
                        </div>
                    </Block>
                )}
                <Block id="tech" label="기술 스택">
                    <div className="stack-grid">
                        {p.stack.map((g) => (
                            <div className="panel" key={g.title}>
                                <h3>{g.title}</h3>
                                <Tokens items={g.items} />
                            </div>
                        ))}
                    </div>
                    {p.learned && (
                        <div className="learned">
                            <div className="label">배운 점</div>
                            <p>{p.learned}</p>
                        </div>
                    )}
                </Block>
                <Pager {...findAdjacentProjects(p.slug)} />
            </main>
            {zoom && <Lightbox media={zoom} close={() => setZoom(undefined)} />}
        </>
    );
}
