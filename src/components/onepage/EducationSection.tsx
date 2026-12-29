import {education} from '../../data/education';
export default function EducationSection() {
    return (
        <>
            {education.map((e) => (
                <div className="row" key={e.text}>
                    <small>{e.period}</small>
                    {e.text}
                </div>
            ))}
        </>
    );
}
