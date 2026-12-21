// 교육 섹션: 기간과 과정 이름을 한 줄씩 나열합니다. 글은 src/data/education.ts에서 고칩니다.
import React from 'react';
import {education} from '../../data/education';
import {Section} from '../shared/ui';

const EducationSection = () => (
    <Section id="education" label="EDUCATION" title="교육">
        <ul className="edu-list">
            {education.map((item) => (
                <li key={item.text} className="edu-list__row">
                    <span className="mono-date">{item.period}</span>
                    <span>{item.text}</span>
                </li>
            ))}
        </ul>
    </Section>
);

export default EducationSection;
