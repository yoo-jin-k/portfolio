// 첫 화면: 소개 문구, 처리 흐름 그림, 진행 중 배지, 주요 버튼, 요약표. 글은 src/data/profile.ts에서 고칩니다.
import React from 'react';
import {profile} from '../../data/profile';
import {ExternalLink, ResumeLink} from '../shared/ui';

// View → Controller → … → DB 처럼 화살표로 잇는 흐름 그림. 마지막 단계만 포인트색입니다.
const Flow = ({steps}: {steps: string[]}) => (
    <ol className="flow" aria-label="서비스 처리 흐름">
        {steps.map((step, i) => (
            <React.Fragment key={step}>
                {i > 0 && <li className="flow__arrow" aria-hidden="true">→</li>}
                <li className={i === steps.length - 1 ? 'flow__step flow__step--accent' : 'flow__step'}>
                    {step}
                </li>
            </React.Fragment>
        ))}
    </ol>
);

const Hero = () => (
    <section className="hero" id="top">
        <div className="container">
            <p className="mono-label">{profile.label}</p>
            <h1 className="hero__subtitle">{profile.subtitle}</h1>
            <p className="hero__intro">{profile.intro}</p>

            <Flow steps={profile.flow}/>

            {/* 누르면 프로젝트 섹션의 '진행 중' 상자(id="ongoing")로 이동합니다 */}
            <a href="#ongoing" className="now-badge">
                <span className="dot" aria-hidden="true"/>
                {profile.nowBadge}
            </a>

            <div className="btn-row">
                <ResumeLink className="btn btn--primary">이력서 PDF 다운로드</ResumeLink>
                <ExternalLink href={profile.github} className="btn">GitHub</ExternalLink>
                <a href="#contact" className="btn">연락하기</a>
            </div>

            <dl className="summary">
                {profile.summary.map((item) => (
                    <div key={item.label} className="summary__cell">
                        <dt className="mono-label">{item.label}</dt>
                        <dd>{item.value}</dd>
                    </div>
                ))}
            </dl>
        </div>
    </section>
);

export default Hero;
