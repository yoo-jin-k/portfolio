import React from 'react';
import {focusCards, focusIntro, profile} from '../../data/profile';
import {experiences, pastCareers} from '../../data/experience';
import {ExternalLink, ResumeLink} from '../shared/ui';
import EducationSection from './EducationSection';

const [career, stack, domain, now] = profile.summary.map((item) => item.value);
const tech = stack.split(' · ').map((item) => (item === 'JPA' ? 'Spring Data JPA' : item));
const items = (values: string[]) =>
    values.map((v, i) => (
        <React.Fragment key={v}>
            {i ? ', ' : ''}
            <span className="item">{JSON.stringify(v)}</span>
        </React.Fragment>
    ));
const rows = [
    '{',
    <>
        {'  '}
        <b>"role"</b>: <span className="value">{JSON.stringify(profile.role)}</span>,
    </>,
    <>
        {'  '}
        <b>"experience"</b>: <span className="value">{JSON.stringify(career.replace(/^총 /, ''))}</span>,
    </>,
    <>
        {'  '}
        <b>"stack"</b>: [{items(tech.slice(0, 2))},
    </>,
    <>
        {'            '}
        {items(tech.slice(2))}],
    </>,
    <>
        {'  '}
        <b>"domain"</b>: [{items(domain.split(' · '))}],
    </>,
    <>
        {'  '}
        <b>"now"</b>: <span className="value">{JSON.stringify(now)}</span>
    </>,
    '}',
];
function replay(e: React.MouseEvent<HTMLButtonElement>) {
    const panel = e.currentTarget.closest<HTMLElement>('.api-panel')!;
    panel.classList.remove('playing');
    panel.style.setProperty('--start', '0s');
    panel.querySelector('pre')!.scrollLeft = 0;
    void panel.offsetWidth;
    panel.classList.add('playing');
}
export default function Hero({onFilter}: {onFilter: (value: string) => void}) {
    return (
        <>
            <section id="home">
                <h1 className="sr-only">
                    {profile.name} {profile.aboutLead} 포트폴리오
                </h1>
                <div className="kicker">{profile.kicker}</div>
                <div className="package">
                    <div className="tilt api-panel playing" role="region" aria-label="개발자 정보 API 응답 예시">
                        <div className="api-response">
                            <div className="api-bar">
                                <span className="api-method">GET</span>
                                <span className="api-path">/api/developers/yoojin</span>
                                <span className="api-status">
                                    200 OK <small>42ms</small>
                                </span>
                            </div>
                            <div className="api-wait" aria-hidden="true">
                                Sending request<span>…</span>
                            </div>
                            <pre tabIndex={0}>
                                <code>
                                    {rows.map((row, i) => (
                                        <React.Fragment key={i}>
                                            {i ? '\n' : ''}
                                            <span className="api-row" style={{'--n': i} as React.CSSProperties}>
                                                {row}
                                            </span>
                                        </React.Fragment>
                                    ))}
                                </code>
                            </pre>
                            <button className="api-send" onClick={replay} aria-label="개발자 정보 API 요청 다시 보내기">
                                ↻ Send again
                            </button>
                        </div>
                        <b className="stamp" aria-hidden="true">
                            Backend
                            <br />
                            Portfolio
                            <br />
                            2026
                        </b>
                        <i className="holo" />
                    </div>
                </div>
                <p className="hero-sub">{profile.label}</p>
                <div className="actions">
                    <a className="btn primary" href="#projects" onClick={() => onFilter('ALL')}>
                        VIEW PROJECTS →
                    </a>
                    <ResumeLink className="btn">이력서 PDF 다운로드</ResumeLink>
                </div>
                <a className="down" href="#about" aria-label="자기소개로 이동">
                    SCROLL<span>↓</span>
                </a>
            </section>
            <section id="about">
                <div className="wrap">
                    <div className="about">
                        {/* 캐릭터 이미지가 준비되면 다시 표시합니다. */}
                        {/*
                        <div className="mono tilt" aria-hidden="true">
                            <i className="holo" />
                            <span>{profile.artPlaceholder}</span>
                            <b>Java</b>
                            <b>Spring</b>
                        </div>
                        */}
                        <div>
                            <div className="label">01 · ABOUT ME</div>
                            <h2>
                                {profile.greeting.map((line, index) => (
                                    <React.Fragment key={line}>
                                        {index > 0 && <br />}
                                        {line.endsWith('.') ? (
                                            <>
                                                {line.slice(0, -1)}
                                                <i>.</i>
                                            </>
                                        ) : line}
                                    </React.Fragment>
                                ))}
                            </h2>
                            <p>{profile.intro}</p>
                            <dl className="stats">
                                {profile.summary.map((s) => (
                                    <div key={s.label}>
                                        <dt>{s.label}</dt>
                                        <dd>{s.value}</dd>
                                    </div>
                                ))}
                            </dl>
                            <a className="now" href="#ongoing" onClick={() => onFilter('진행 중')}>
                                {profile.nowBadge}
                            </a>
                            <div className="actions">
                                <ResumeLink className="btn primary">이력서 PDF 다운로드</ResumeLink>
                                <ExternalLink className="btn" href={profile.github}>
                                    GitHub
                                </ExternalLink>
                                <a className="btn" href="#contact">
                                    연락하기
                                </a>
                            </div>
                            <dl className="info">
                                <div>
                                    <dt>출생</dt>
                                    <dd>{profile.birthYear}</dd>
                                </div>
                                <div>
                                    <dt>거주</dt>
                                    <dd>{profile.residence}</dd>
                                </div>
                            </dl>
                            <div className="summary">
                                <div>
                                    <h3 className="mini-heading">EXPERIENCE</h3>
                                    <ul>
                                        {[...experiences, ...pastCareers].map((c) => (
                                            <li key={c.company}>
                                                {c.company}
                                                <small>{c.period}</small>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <h3 className="mini-heading">EDUCATION</h3>
                                    <EducationSection />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section id="collection">
                <div className="wrap">
                    <div className="label">02 · WHAT I DO</div>
                    <h2>
                        THE FOCUS<i>.</i>
                    </h2>
                    <p>{focusIntro}</p>
                    <div className="focus">
                        {focusCards.map((c, i) => (
                            <a
                                key={c.title}
                                href={'#' + c.target}
                                onClick={() => c.filter && onFilter(c.filter)}
                                style={
                                    {
                                        '--angle': [-2, 1.8, -1.4, 2.1][i] + 'deg',
                                        '--time': [4.8, 5.3, 5.9, 5.1][i] + 's',
                                    } as React.CSSProperties
                                }
                            >
                                <small>0{i + 1} / 04</small>
                                <b aria-hidden="true">{c.icon}</b>
                                <h3>{c.title}</h3>
                                <p>{c.text}</p>
                                <em aria-hidden="true">↗</em>
                            </a>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
