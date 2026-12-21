// 프로젝트 상세 페이지를 이루는 화면 조각들입니다. 클래스 이름은 src/styles/project-detail.css에 있습니다.
// 각 조각은 데이터(src/data/projectDetails/types.ts)의 한 항목을 그대로 받아 그립니다.
import React from 'react';
import {projectPath} from '../../data/projectDetails';
import {DetailDecision, DetailFeature, ProjectDetail, TitledText} from '../../data/projectDetails/types';
import {BulletList, ExternalLink, TagList} from '../shared/ui';
import ProjectMedia from './ProjectMedia';

type LabeledValue = {label: string; value: string};

// 이름표와 값이 짝을 이루는 표(기간·역할, 문제·해결 등). 모양은 className으로 정합니다.
export const Facts = ({items, className}: {items: LabeledValue[]; className: string}) => (
    <dl className={className}>
        {items.map((item) => (
            <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
            </div>
        ))}
    </dl>
);

// '풀고 싶었던 문제' / '해결 방향' 한 열
export const WhyColumn = ({title, items}: {title: string; items: TitledText[]}) => (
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

// 주요 기능 하나. 이미지가 없으면 글만 있는 모양(pd-feature--text)으로 보여 줍니다.
export const Feature = ({feature}: {feature: DetailFeature}) => (
    <article className={`pd-feature${feature.media ? '' : ' pd-feature--text'}`}>
        {feature.media && <ProjectMedia media={feature.media}/>}
        <div>
            <h3 className="pd-feature__title">{feature.title}</h3>
            <BulletList items={feature.points}/>
        </div>
    </article>
);

// 기능 목록의 배치 방식.
// 휴대폰 화면은 세로로 길어 여러 장을 나란히, 넓은 화면은 크게 번갈아, 이미지가 없으면 글만 놓습니다.
export const featureLayout = (features: DetailFeature[]) => {
    if (features.some((f) => f.media?.shape === 'phone')) return 'phone';
    if (features.some((f) => f.media)) return 'wide';
    return 'text';
};

// 기술적으로 고민한 점 하나: 문제 → 해결 → 결과, 있으면 핵심 코드
export const Decision = ({decision}: {decision: DetailDecision}) => {
    const rows: LabeledValue[] = [
        {label: '문제', value: decision.problem},
        {label: '해결', value: decision.solution},
        ...(decision.result ? [{label: '결과', value: decision.result}] : []),
    ];
    return (
        <article className="pd-decision">
            <h3 className="pd-decision__title">{decision.title}</h3>
            <div className="pd-decision__body">
                <Facts className="pd-decision__rows" items={rows}/>
                {decision.code && (
                    <div className="pd-code">
                        <p>
                            <span>설명용으로 줄인 코드</span>
                            <ExternalLink href={decision.code.url}>{decision.code.label} 전체 보기</ExternalLink>
                        </p>
                        {/* 가로로 긴 코드를 키보드로도 스크롤할 수 있도록 tabIndex를 줍니다 */}
                        <pre tabIndex={0} aria-label={`${decision.title} 코드`}><code>{decision.code.body}</code></pre>
                    </div>
                )}
            </div>
        </article>
    );
};

// 소제목이 붙은 보조 묶음 (처리 흐름, 데이터 구조, 만들고 나서)
export const Block = ({title, className, children}: {title: string; className?: string; children: React.ReactNode}) => (
    <div className={`pd-block${className ? ` ${className}` : ''}`}>
        <h3 className="pd-block__title">{title}</h3>
        {children}
    </div>
);

// 요청이나 업무가 흘러가는 순서
export const FlowSteps = ({steps}: {steps: TitledText[]}) => (
    <ol className="pd-flow">
        {steps.map((step) => (
            <li key={step.title}>
                <strong>{step.title}</strong>
                <span>{step.text}</span>
            </li>
        ))}
    </ol>
);

// 분야별 사용 기술 표
export const StackTable = ({stack}: {stack: ProjectDetail['stack']}) => (
    <dl className="card pd-stack">
        {stack.map((group) => (
            <div key={group.title}>
                <dt>{group.title}</dt>
                <dd><TagList items={group.items}/></dd>
            </div>
        ))}
    </dl>
);

// 페이지 맨 아래 '이전 프로젝트 / 다음 프로젝트' 버튼. 둘 다 없으면 아무것도 그리지 않습니다.
// 이전·다음 프로젝트 링크. 글 아래 긴 화살표는 CSS(.pd-pager__link::before/::after)가 그립니다.
export const Pager = ({prev, next}: {prev?: ProjectDetail; next?: ProjectDetail}) => {
    if (!prev && !next) return null;
    return (
        <nav className="container pd-pager" aria-label="다른 프로젝트">
            {prev && (
                <a href={projectPath(prev.slug)} className="pd-pager__link pd-pager__prev">
                    <span>이전 프로젝트</span><strong>{prev.name}</strong>
                </a>
            )}
            {next && (
                <a href={projectPath(next.slug)} className="pd-pager__link pd-pager__next">
                    <span>다음 프로젝트</span><strong>{next.name}</strong>
                </a>
            )}
        </nav>
    );
};
