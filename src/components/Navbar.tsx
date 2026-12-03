type NavbarProps = {
    name: string;
};

export default function Navbar({ name }: NavbarProps) {
    return (
        <nav className="navbar" aria-label="Main navigation">
            <a className="brand" href="#about">{name}</a>
            <div className="nav-links">
                <a href="#projects">Projects</a>
                <a href="#experience">Experience</a>
                <a href="#skills">Skills</a>
                <a href="#contact">Contact</a>
            </div>
        </nav>
    );
}
