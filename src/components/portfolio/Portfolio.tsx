import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Check,
  Code2,
  Database,
  Download,
  Github,
  Globe2,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Sun,
  Workflow,
  Wrench,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  certification,
  education,
  navigationLinks,
  profile,
  projects,
  skillGroups,
  socialProfiles,
  softSkills,
} from "./portfolio-data";

type Project = (typeof projects)[number];
type SkillIcon = (typeof skillGroups)[number]["icon"];

const skillIcons: Record<SkillIcon, typeof Code2> = {
  code: Code2,
  web: Globe2,
  database: Database,
  concepts: Workflow,
  tools: Wrench,
};

function SocialLink({
  href,
  label,
  icon: Icon,
}: {
  href: string;
  label: string;
  icon: typeof Github;
}) {
  if (!href) {
    return (
      <Button
        type="button"
        variant="outline"
        size="icon"
        className="social-control social-control-pending"
        disabled
        aria-label={`${label} profile link not provided yet`}
        title={`${label} profile link not provided yet`}
      >
        <Icon aria-hidden="true" />
      </Button>
    );
  }

  return (
    <Button asChild variant="outline" size="icon" className="social-control">
      <a href={href} target="_blank" rel="noreferrer" aria-label={`Open ${label} profile`}>
        <Icon aria-hidden="true" />
      </a>
    </Button>
  );
}

export function Portfolio() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [contactStatus, setContactStatus] = useState("");

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("navasri-portfolio-theme");
    const nextTheme = storedTheme === "dark" ? "dark" : "light";
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    setTheme(nextTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    window.localStorage.setItem("navasri-portfolio-theme", nextTheme);
    setTheme(nextTheme);
  };

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const subject = String(formData.get("subject") ?? "");
    const message = String(formData.get("message") ?? "");
    const body = `From: ${name} (${email})\n\n${message}`;
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setContactStatus("Your email app is ready with your message addressed to Navasri.");
    window.location.href = mailto;
  };

  return (
    <div className="portfolio-page">
      <header className="site-header">
        <div className="site-header-inner">
          <a href="#home" className="brand-mark" aria-label="Navasri P, home">
            NP<span>.</span>
          </a>

          <nav className={`main-navigation${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
            {navigationLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="icon-control theme-toggle"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="icon-control mobile-menu-toggle"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section id="home" className="hero-section page-section">
          <div className="content-width hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-mark" />Hello, I’m</p>
              <h1 className="hero-title">Navasri <span>P.</span></h1>
              <p className="hero-role">Information Technology Student <span aria-hidden="true">|</span> Aspiring Software Developer</p>
              <p className="hero-introduction">{profile.introduction}</p>
              <div className="hero-actions">
                <Button asChild size="lg" className="button-forward">
                  <a href="#projects">View My Projects <ArrowRight aria-hidden="true" /></a>
                </Button>
                <Button asChild size="lg" variant="outline" className="button-quiet">
                  <a href="/navasri-p-resume.pdf" download>
                    Download Resume <Download aria-hidden="true" />
                  </a>
                </Button>
                <a className="text-link hero-contact-link" href="#contact">Contact Me</a>
              </div>
              <a href="#about" className="scroll-hint">
                <span>Scroll to explore</span><ArrowDown aria-hidden="true" />
              </a>
            </div>

            <div className="hero-visual" aria-label="Profile photo placeholder for Navasri P" role="img">
              <div className="portrait-frame">
                <div className="portrait-grid" aria-hidden="true" />
                <span className="portrait-index">IT · 02</span>
                <span className="portrait-initials">NP</span>
                <span className="portrait-caption">PROFILE PHOTO</span>
              </div>
              <div className="hero-note">
                <span className="hero-note-icon"><Code2 aria-hidden="true" /></span>
                <span><strong>Curious by nature.</strong><small>Learning through building.</small></span>
              </div>
              <span className="hero-orbit-label">KPR · IT</span>
            </div>
          </div>
        </section>

        <section id="about" className="about-section page-section">
          <div className="content-width about-grid">
            <div className="section-intro">
              <p className="eyebrow"><span className="eyebrow-mark" />A little about me</p>
              <h2 className="section-title">Turning curiosity into <em>practical skills.</em></h2>
            </div>
            <div className="about-copy">
              <p>{profile.about}</p>
              <div className="about-signature"><span className="signature-line" />Building with intention, learning every day.</div>
            </div>
          </div>
        </section>

        <section id="education" className="education-section page-section">
          <div className="content-width">
            <div className="section-heading-row">
              <div>
                <p className="eyebrow"><span className="eyebrow-mark" />Academic path</p>
                <h2 className="section-title">Education</h2>
              </div>
              <span className="section-count">01 / 01</span>
            </div>
            <article className="education-entry">
              <div className="education-icon"><GraduationCap aria-hidden="true" /></div>
              <div className="education-main">
                <h3>{education.degree}</h3>
                <p>{education.institution}</p>
              </div>
              <div className="education-status"><span className="status-dot" />{education.status}</div>
            </article>
          </div>
        </section>

        <section id="skills" className="skills-section page-section">
          <div className="content-width">
            <div className="section-heading-row skills-heading-row">
              <div>
                <p className="eyebrow"><span className="eyebrow-mark" />Things I work with</p>
                <h2 className="section-title">Skills & <em>strengths.</em></h2>
              </div>
              <p className="section-side-note">A growing toolkit, built one project at a time.</p>
            </div>
            <div className="skills-grid">
              {skillGroups.map((group) => {
                const Icon = skillIcons[group.icon];
                return (
                  <article className="skill-group" key={group.title}>
                    <div className="skill-group-head">
                      <span className="skill-icon"><Icon aria-hidden="true" /></span>
                      <h3>{group.title}</h3>
                    </div>
                    <div className="skill-list">
                      {group.items.map((skill) => <Badge variant="secondary" className="skill-badge" key={skill}>{skill}</Badge>)}
                    </div>
                  </article>
                );
              })}
            </div>
            <div className="soft-skills-row">
              <h3>How I work</h3>
              <div className="soft-skill-list">
                {softSkills.map((skill) => <span className="soft-skill" key={skill}>{skill}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="projects-section page-section">
          <div className="content-width">
            <div className="section-heading-row projects-heading-row">
              <div>
                <p className="eyebrow"><span className="eyebrow-mark" />Selected work</p>
                <h2 className="section-title">Ideas in <em>progress.</em></h2>
              </div>
              <span className="section-side-note">Three concepts, each starting with a question.</span>
            </div>
            <div className="project-grid">
              {projects.map((project, index) => (
                <article className="project-card" key={project.title}>
                  <div className="project-image-wrap">
                    <img src={project.image} alt={project.imageAlt} loading="lazy" />
                    <span className="project-number">0{index + 1}</span>
                    <span className="project-category">{project.category}</span>
                  </div>
                  <div className="project-content">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-tags">
                      {project.technologies.map((technology) => <Badge variant="outline" className="project-tag" key={technology}>{technology}</Badge>)}
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      className="project-view-button"
                      onClick={() => setSelectedProject(project)}
                      aria-haspopup="dialog"
                    >
                      View Project <ArrowRight aria-hidden="true" />
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="certifications" className="certification-section page-section">
          <div className="content-width certification-grid">
            <div>
              <p className="eyebrow"><span className="eyebrow-mark" />Learning milestones</p>
              <h2 className="section-title">Certification</h2>
            </div>
            <article className="certification-entry">
              <span className="certification-icon"><Award aria-hidden="true" /></span>
              <div className="certification-copy">
                <p className="certification-issuer">{certification.issuer}</p>
                <h3>{certification.title}</h3>
              </div>
              <Badge variant="secondary" className="completed-badge"><Check aria-hidden="true" />{certification.status}</Badge>
            </article>
          </div>
        </section>

        <section id="contact" className="contact-section page-section">
          <div className="content-width contact-grid">
            <div className="contact-copy">
              <p className="eyebrow"><span className="eyebrow-mark" />Let’s connect</p>
              <h2 className="contact-title">Have an idea?<br /><em>Let’s talk.</em></h2>
              <p className="contact-intro">I’m always open to learning, collaborating, and exploring new ideas.</p>
              <div className="contact-details">
                <a href={`mailto:${profile.email}`} className="contact-detail">
                  <span className="contact-detail-icon"><Mail aria-hidden="true" /></span>
                  <span><small>Email</small><strong>{profile.email}</strong></span>
                </a>
                <a href={`tel:${profile.phone}`} className="contact-detail">
                  <span className="contact-detail-icon"><Phone aria-hidden="true" /></span>
                  <span><small>Phone</small><strong>{profile.phone}</strong></span>
                </a>
                <div className="contact-detail">
                  <span className="contact-detail-icon"><MapPin aria-hidden="true" /></span>
                  <span><small>Location</small><strong>{profile.location}</strong></span>
                </div>
              </div>
              <div className="social-links">
                <span className="social-label">Find me online</span>
                <SocialLink href={socialProfiles.github} label="GitHub" icon={Github} />
                <SocialLink href={socialProfiles.linkedin} label="LinkedIn" icon={Linkedin} />
              </div>
            </div>

            <form className="contact-form" onSubmit={handleContactSubmit}>
              <div className="form-heading">
                <span className="form-kicker"><BriefcaseBusiness aria-hidden="true" />A quick note</span>
                <h3>Send a message</h3>
              </div>
              <div className="form-row">
                <label className="form-field">
                  <span>Name</span>
                  <Input name="name" autoComplete="name" placeholder="Your name" required />
                </label>
                <label className="form-field">
                  <span>Email</span>
                  <Input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
                </label>
              </div>
              <label className="form-field">
                <span>Subject</span>
                <Input name="subject" placeholder="What would you like to discuss?" required />
              </label>
              <label className="form-field">
                <span>Message</span>
                <Textarea name="message" placeholder="Write your message here..." rows={4} required />
              </label>
              <div className="form-submit-row">
                <Button type="submit" size="lg" className="button-forward">
                  Send Message <ArrowRight aria-hidden="true" />
                </Button>
                {contactStatus && <p className="form-status" role="status">{contactStatus}</p>}
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="content-width footer-inner">
          <a href="#home" className="footer-signature">Designed & Developed by <strong>Navasri P</strong></a>
          <p>© {new Date().getFullYear()} Navasri P</p>
          <div className="footer-socials" aria-label="Social profiles">
            <SocialLink href={socialProfiles.github} label="GitHub" icon={Github} />
            <SocialLink href={socialProfiles.linkedin} label="LinkedIn" icon={Linkedin} />
          </div>
        </div>
      </footer>

      <Dialog open={selectedProject !== null} onOpenChange={(open) => { if (!open) setSelectedProject(null); }}>
        <DialogContent className="project-dialog-content">
          {selectedProject && (
            <>
              <DialogHeader>
                <p className="eyebrow"><span className="eyebrow-mark" />{selectedProject.category}</p>
                <DialogTitle>{selectedProject.title}</DialogTitle>
                <DialogDescription>{selectedProject.detail}</DialogDescription>
              </DialogHeader>
              <div className="dialog-tags">
                {selectedProject.technologies.map((technology) => <Badge variant="secondary" key={technology}>{technology}</Badge>)}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}