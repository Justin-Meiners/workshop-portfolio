type SkillCardProps = {
    skills: string[];
};

export default function SkillCard({ skills }: SkillCardProps) {
    return (
        <div className="card">
            <ul className="skill-list">
                {skills.map((skill, index) => (
                    <li key={index}>{skill}</li>
                ))}
            </ul>
        </div>
    );
}
