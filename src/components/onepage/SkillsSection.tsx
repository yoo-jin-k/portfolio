import {skillGroups} from '../../data/skills';
import {TagList} from '../shared/ui';
import EducationSection from './EducationSection';
export default function SkillsSection() {
    return (
        <section id="skills">
            <div className="wrap">
                <div className="label">05 · SKILLS &amp; EDUCATION / 기술</div>
                <h2>
                    SKILLS<i>.</i>
                </h2>
                <div className="grid">
                    {skillGroups.map((g) => (
                        <div className="row" key={g.title}>
                            <h3>{g.title}</h3>
                            <TagList items={g.items} />
                        </div>
                    ))}
                </div>
                <h3 id="education">EDUCATION <small>교육</small></h3>
                <div className="school">
                    <EducationSection />
                </div>
            </div>
        </section>
    );
}
