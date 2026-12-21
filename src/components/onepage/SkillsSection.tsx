// 기술 섹션: 분야별 카드에 기술 태그를 나열합니다. 글은 src/data/skills.ts에서 고칩니다.
import React from 'react';
import {skillGroups} from '../../data/skills';
import {Section, TagList} from '../shared/ui';

const SkillsSection = () => (
    <Section id="skills" label="SKILLS" title="기술">
        <div className="grid grid--skills">
            {skillGroups.map((group) => (
                <article key={group.title} className="card card--pad">
                    <h3 className="card__title card__title--sm">{group.title}</h3>
                    <TagList items={group.items}/>
                </article>
            ))}
        </div>
    </Section>
);

export default SkillsSection;
