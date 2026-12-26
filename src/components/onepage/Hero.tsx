// 첫 화면: 소개 문구, 진행 중 배지, 주요 버튼, 요약표. 글은 src/data/profile.ts에서 고칩니다.
import React from 'react';
import {profile} from '../../data/profile';
import {ExternalLink, ResumeLink} from '../shared/ui';

const Hero = () => (
    <section className="hero" id="top">
        <div className="container">
            <p className="mono-label">{profile.label}</p>
            <h1 className="hero__subtitle">{profile.subtitle}</h1>
            <p className="hero__intro">{profile.intro}</p>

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
