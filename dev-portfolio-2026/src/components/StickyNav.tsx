type StickyNavProps = {
  brand: string;
};

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#summary", label: "Summary" },
  { href: "#skills-matrix", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#timeline", label: "Timeline" },
  { href: "#projects", label: "Projects" },
  { href: "#showcase", label: "Showcase" },
  { href: "#video", label: "Video" },
  { href: "#education", label: "Education" },
  { href: "#specs", label: "Specs" },
  { href: "#contact", label: "Contact" },
];

export default function StickyNav({ brand }: StickyNavProps) {
  return (
    <header className="sticky-nav">
      <div className="brand">{brand}</div>
      <nav className="nav-links" aria-label="Primary">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
