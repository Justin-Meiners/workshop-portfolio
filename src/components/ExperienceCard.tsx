type ExperienceCardProps = {
    role: string;
    organization: string;
    dates: string;
    bulletPoints: string[];
};

export default function ExperienceCard({
    role,
    organization,
    dates,
    bulletPoints,
}: ExperienceCardProps) {
    return (
        <article className="card">
            <h3>{role}</h3>
            <p>{organization}</p>
            <p>{dates}</p>
            <ul>
                {bulletPoints.map((point, index) => (
                    <li key={index}>{point}</li>
                ))}
            </ul>
        </article>
    );
}
