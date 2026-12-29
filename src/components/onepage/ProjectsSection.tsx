import {
    featuredProjects,
    FeaturedProject,
    ongoingNote,
    ongoingProjects,
    OngoingProject,
    pastNote,
} from '../../data/projects';
import {projectDetails, projectPath} from '../../data/projectDetails';
import {BulletList, LinkList, TagList} from '../shared/ui';

const all = [...ongoingProjects, ...featuredProjects];
const pad = (n: number) => String(n).padStart(2, '0');

function ProjectCard({p}: {p: OngoingProject | FeaturedProject}) {
    const hero = projectDetails.find((d) => d.slug === p.slug)?.hero;
    const linkNote = 'github' in p ? undefined : p.linkNote;
    const links = 'github' in p ? [{label: 'GitHub에서 코드 보기', url: p.github}] : p.links ?? [];
    return (
        <article className="card glass">
            <div className="picture">
                {'image' in p ? (
                    <img src={p.image} alt={p.imageAlt} loading="lazy" />
                ) : hero ? (
                    <img src={hero.poster ?? hero.src} alt={hero.alt} loading="lazy" />
                ) : (
                    <span>{p.slug === 'banjang' ? 'BJ' : 'FC'}</span>
                )}
                <b className="arrow" aria-hidden="true">
                    ↗
                </b>
            </div>
            <div className="copy">
                <small>
                    PROJECT {pad(all.indexOf(p) + 1)} · {p.type}
                </small>
                <h3>
                    <a className="detail-link" href={projectPath(p.slug)}>
                        {p.name}
                        <span className="sr-only"> 자세히 보기</span>
                    </a>
                </h3>
                <small>{p.period}</small>
                <p>{p.summary}</p>
                {'points' in p ? (
                    <>
                        <BulletList items={p.points} />
                        {p.highlight && <strong>{p.highlight}</strong>}
                    </>
                ) : (
                    <dl>
                        {p.details.map((d) => (
                            <div key={d.label}>
                                <dt>{d.label}</dt>
                                <dd>{d.value}</dd>
                            </div>
                        ))}
                    </dl>
                )}
                <TagList items={p.tags} />
                {(linkNote || links.length > 0) && (
                    <div className="card-foot">
                        {linkNote && <p>{linkNote}</p>}
                        {links.length > 0 && <LinkList links={links} owner={p.name} />}
                    </div>
                )}
            </div>
        </article>
    );
}
export default function ProjectsSection({filter, onFilter}: {filter: string; onFilter: (v: string) => void}) {
    const matches = (p: (typeof all)[number]) => filter === 'ALL' || p.type.startsWith(filter);
    const ongoing = filter === '완료' ? [] : ongoingProjects.filter((p) => filter === '진행 중' || matches(p));
    const past = filter === '진행 중' ? [] : featuredProjects.filter((p) => filter === '완료' || matches(p));
    const count = ongoing.length + past.length;
    return (
        <section id="projects">
            <div className="wrap">
                <div className="label">04 · SELECTED PROJECTS / 프로젝트</div>
                <h2>
                    PROJECTS<i>.</i>
                </h2>
                <div className="filters" id="ongoing" role="group" aria-label="프로젝트 성격">
                    <div>
                        {['ALL', '개인', '팀', '완료', '진행 중'].map((v) => (
                            <button key={v} aria-pressed={v === filter} onClick={() => onFilter(v)}>
                                {v}
                            </button>
                        ))}
                    </div>
                    <output aria-live="polite">
                        {pad(count)} {count === 1 ? 'PROJECT' : 'PROJECTS'}
                    </output>
                </div>
                {ongoing.length > 0 && (
                    <>
                        <p>진행 중 — {ongoingNote}</p>
                        <div className="grid">
                            {ongoing.map((p) => (
                                <ProjectCard key={p.slug} p={p} />
                            ))}
                        </div>
                    </>
                )}
                {past.length > 0 && (
                    <>
                        <p>완료 — {pastNote}</p>
                        <div className="grid">
                            {past.map((p) => (
                                <ProjectCard key={p.slug} p={p} />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}
