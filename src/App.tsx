import "./App.css";
import Navbar from "./components/Navbar";
import ProjectCard from "./components/ProjectCard";
import ExperienceCard from "./components/ExperienceCard";
import SkillCard from "./components/SkillCard";

const experiences = [
    {
        id: 1,
        role: "[Role 1]",
        organization: "[Organization 1]",
        dates: "[Start date] – [End date]",
        bulletPoints: [
            "[Bullet point 1]",
            "[Bullet point 2]",
            "[Bullet point 3]",
        ],
    },
    {
        id: 2,
        role: "[Role 2]",
        organization: "[Organization 2]",
        dates: "[Start date] – [End date]",
        bulletPoints: [
            "[Bullet point 1]",
            "[Bullet point 2]",
        ],
    },
];

export default function App() {
    return (
        <div className="portfolio">
            <Navbar name="[Name]" />

            <main>
                <header id="about" className="introduction">
                    <h1>Justin Meiners</h1>
                    <h2>[Role or area of interest]</h2>
                    <p>[Short introduction]</p>
                    <a href="#projects">View my projects</a>
                </header>

                <section id="projects">
                    <h2>Projects</h2>
                    <div className="project-list">
                        <ProjectCard
                            title="[Project title 1]"
                            description="[Project description]"
                            link="[Project URL]"
                        />
                        <ProjectCard
                            title="[Project title 2]"
                            description="[Project description]"
                            link="[Project URL]"
                        />
                    </div>
                </section>

                <section id="experience">
                    <h2>Experience</h2>
                    <div className="experience-list">
                        {experiences.map((experience) => (
                            <ExperienceCard
                                key={experience.id}
                                role={experience.role}
                                organization={experience.organization}
                                dates={experience.dates}
                                bulletPoints={experience.bulletPoints}
                            />
                        ))}
                    </div>
                </section>

                <section id="skills">
                    <h2>Skills</h2>
                    <SkillCard
                        skills={["[Skill 1]", "[Skill 2]", "[Skill 3]"]}
                    />
                </section>

                <section id="contact" className="contact">
                    <h2>Contact</h2>
                    <p>[Contact message]</p>
                    <a href="mailto:[Email address]">[Email address]</a>
                </section>
            </main>

            <footer>
                <p>[Name]</p>
                <a href="#about">Back to top</a>
            </footer>
        </div>
    );
}
