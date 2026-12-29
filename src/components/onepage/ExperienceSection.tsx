import {careerIntro, experiences, pastCareers} from '../../data/experience';
import {BulletList, TagList} from '../shared/ui';
const careers = [...experiences, ...pastCareers];
export default function ExperienceSection() {
    return (
        <section id="experience">
            <div className="wrap">
                <div className="label">03 · CAREER / 경력</div>
                <h2>
                    EXPERIENCE<i>.</i>
                </h2>
                <p>{careerIntro}</p>
                {careers.map((c, i) => (
                    <article key={c.company} className="glass job">
                        <small>
                            0{i + 1} / 0{careers.length}
                        </small>
                        <h3>
                            {c.company}
                            <small>
                                {c.period} ({c.duration})
                            </small>
                        </h3>
                        <p>{c.role}</p>
                        {'highlight' in c && c.highlight && <strong>{c.highlight}</strong>}
                        {('projects' in c ? c.projects : [{...c, name: ''}]).map((work) => (
                            <div
                                className="work"
                                id={work.name === '국내 SDS GCS 2.0' ? 'migration' : undefined}
                                key={work.name}
                            >
                                {work.name && <h4>{work.name}</h4>}
                                <BulletList items={work.tasks.slice(0, 1)} />
                                <div className="job-description">
                                    {work.summary && <p>{work.summary}</p>}
                                    {work.tasks.length > 1 && <BulletList items={work.tasks.slice(1)} />}
                                </div>
                                {work.tags && <TagList items={work.tags} />}
                            </div>
                        ))}
                    </article>
                ))}
            </div>
        </section>
    );
}
