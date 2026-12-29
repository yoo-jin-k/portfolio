import React, {useEffect, useRef, useState} from 'react';
import {DetailDecision, DetailFeature, DetailMedia, ProjectDetail} from '../../data/projectDetails/types';
import {projectPath} from '../../data/projectDetails';
import {BulletList, ExternalLink} from '../shared/ui';
import ProjectMedia from './ProjectMedia';

export const pad = (n: number) => String(n).padStart(2, '0');
export function Block({
    id,
    label,
    children,
    className,
}: {
    id?: string;
    label?: string;
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <section id={id} className={className}>
            <div className="wrap">
                {label && <div className="label">{label}</div>}
                {children}
            </div>
        </section>
    );
}
export function Facts({items, status = false}: {items: ProjectDetail['facts']; status?: boolean}) {
    return (
        <dl
            className={status ? 'status-list' : 'metadata'}
            style={{'--columns': items.length === 3 ? 3 : 4} as React.CSSProperties}
        >
            {items.map((f) => (
                <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                </div>
            ))}
        </dl>
    );
}
export function Tokens({items}: {items: string[]}) {
    return (
        <div className="tokens">
            {items.map((item) => (
                <span key={item}>{item}</span>
            ))}
        </div>
    );
}
export function Issues({project: {problems, approaches}}: {project: ProjectDetail}) {
    const length = Math.max(problems.length, approaches.length);
    if (!length) return null;
    return (
        <Block label="해결하려는 문제">
            <h2>Why it was needed.</h2>
            <div className={length === 2 ? 'issue-grid is-pair' : 'issue-grid'}>
                {Array.from({length}, (_, i) => {
                    const p = problems[i],
                        s = approaches[i];
                    return (
                        <div className="issue-card" key={i} style={{'--index': i} as React.CSSProperties}>
                            {p && (
                                <>
                                    <div className="issue-top">
                                        <span className="issue-number">{pad(i + 1)}</span>
                                        <span className="issue-label">문제</span>
                                    </div>
                                    <h3>{p.title}</h3>
                                    <p>{p.text}</p>
                                </>
                            )}
                            {p && s && (
                                <div className="issue-link" aria-hidden="true">
                                    <span>↓</span>
                                </div>
                            )}
                            {s && (
                                <div className="issue-solution">
                                    <span>해결 방식</span>
                                    <h3>{s.title}</h3>
                                    <p>{s.text}</p>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </Block>
    );
}

export function Decisions({
    items,
    trouble = false,
    title,
}: {
    items: DetailDecision[];
    trouble?: boolean;
    title?: string;
}) {
    const entries = items.filter((d) => (d.kind === 'trouble') === trouble);
    if (!entries.length) return null;
    return (
        <Block id={trouble ? 'trouble' : 'design'} label={trouble ? '트러블슈팅' : '설계 결정'}>
            <h2>{trouble ? 'Troubleshooting.' : 'Key decisions.'}</h2>
            {title && <p>{title}</p>}
            <div>
                {entries.map((d, i) => (
                    <div key={d.title} className={d.code ? 'decision has-code' : 'decision'}>
                        <div>
                            <span className="serial">{pad(i + 1)}</span>
                            {trouble && <span className="incident-badge">실제 발생</span>}
                            <h3>{d.title}</h3>
                            <div className="mini">문제</div>
                            <p>{d.problem}</p>
                            <div className="mini">해결</div>
                            <p>{d.solution}</p>
                            {d.result && (
                                <>
                                    <div className="mini">결과</div>
                                    <p>{d.result}</p>
                                </>
                            )}
                        </div>
                        {d.code && (
                            <div className="code-box">
                                <div className="code-top">
                                    {d.code.label}
                                    <ExternalLink href={d.code.url}>VIEW ON GITHUB ↗</ExternalLink>
                                </div>
                                <pre tabIndex={0}>
                                    <code>{d.code.body}</code>
                                </pre>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </Block>
    );
}

export function Lightbox({media, close}: {media: DetailMedia; close: () => void}) {
    const dialog = useRef<HTMLDialogElement>(null);
    useEffect(() => {
        const node = dialog.current!;
        const trigger = document.activeElement;
        node.showModal?.();
        return () => {
            node.close?.();
            if (trigger instanceof HTMLElement) trigger.focus();
        };
    }, []);
    return (
        <dialog
            ref={dialog}
            id="lightbox"
            aria-label={media.alt}
            onCancel={close}
            onClick={(e) => {
                if (e.target === e.currentTarget) close();
            }}
        >
            <button aria-label="이미지 닫기" onClick={close}>
                ×
            </button>
            <ProjectMedia media={media} eager />
        </dialog>
    );
}

export function Carousel({features, expand}: {features: DetailFeature[]; expand: (media: DetailMedia) => void}) {
    const [current, setCurrent] = useState(0);
    const start = useRef<number>();
    const count = features.length;
    if (!count) return null;
    const {title, media} = features[current];
    const move = (delta: number) => setCurrent((i) => Math.max(0, Math.min(count - 1, i + delta)));
    return (
        <Block id="features" label="주요 기능">
            <div className="spread">
                <h2>Made to be used.</h2>
                <span className="feature-total">{pad(count)} FEATURES</span>
            </div>
            <div
                className="carousel"
                tabIndex={0}
                role="region"
                aria-label="주요 기능"
                onKeyDown={(e) => {
                    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                        e.preventDefault();
                        move(e.key === 'ArrowRight' ? 1 : -1);
                    }
                }}
            >
                <div className="chapter-top">
                    <h3>{title}</h3>
                    <div className="controls">
                        <span aria-live="polite" aria-atomic="true">
                            <strong>{pad(current + 1)}</strong> / {pad(count)}
                        </span>
                        <button
                            className="round"
                            aria-label="이전 기능"
                            aria-disabled={!current}
                            onClick={() => move(-1)}
                        >
                            ←
                        </button>
                        <button
                            className="round"
                            aria-label="다음 기능"
                            aria-disabled={current === count - 1}
                            onClick={() => move(1)}
                        >
                            →
                        </button>
                    </div>
                </div>
                <div
                    className="slide-viewport"
                    onPointerDown={(e) => {
                        start.current = e.clientX;
                    }}
                    onPointerCancel={() => {
                        start.current = undefined;
                    }}
                    onPointerUp={(e) => {
                        const dx = e.clientX - (start.current ?? e.clientX);
                        start.current = undefined;
                        if (Math.abs(dx) > 45) move(dx < 0 ? 1 : -1);
                    }}
                >
                    <div className="track" style={{transform: 'translateX(-' + current * 100 + '%)'}}>
                        {features.map((f, i) => (
                            <div
                                key={f.title}
                                className={f.media ? 'slide with-media' : 'slide'}
                                aria-hidden={i !== current}
                            >
                                {f.media && <ProjectMedia media={f.media} inactive={i !== current} hideCaption />}
                                <BulletList items={f.points} />
                            </div>
                        ))}
                    </div>
                </div>
                {media && (
                    <div className="slide-caption">
                        <span>{media.caption}</span>
                        <button aria-label="기능 이미지 확대" onClick={() => expand(media)}>
                            ↗ EXPAND
                        </button>
                    </div>
                )}
                <div className="progress">
                    <div style={{width: (100 * (current + 1)) / count + '%'}} />
                </div>
                <div className="thumbs">
                    {features.map((f, i) => (
                        <button
                            key={f.title}
                            aria-label={f.title}
                            aria-pressed={i === current}
                            onClick={() => setCurrent(i)}
                        >
                            {f.media ? (
                                <picture>
                                    <img src={f.media.poster ?? f.media.src} alt="" loading="lazy" />
                                </picture>
                            ) : (
                                pad(i + 1)
                            )}
                        </button>
                    ))}
                </div>
            </div>
        </Block>
    );
}

export function Pager({prev, next}: {prev?: ProjectDetail; next?: ProjectDetail}) {
    if (!prev && !next) return null;
    return (
        <Block className="bottom-links">
            <nav className="neighbors" aria-label="다른 프로젝트">
                {prev && (
                    <a href={projectPath(prev.slug)}>
                        <small>← PREVIOUS PROJECT</small>
                        {prev.name}
                    </a>
                )}
                {next && (
                    <a href={projectPath(next.slug)}>
                        <small>NEXT PROJECT →</small>
                        {next.name}
                    </a>
                )}
            </nav>
        </Block>
    );
}
