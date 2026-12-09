import { useEffect, useState } from "react";
import {
  Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Check, ChevronUp,
  Cloud, Copy, Menu, Moon, Server, Sun, Terminal, X,
} from "lucide-react";

const projects = [
  {
    number: "01", title: "Enterprise Application Migration to AWS",
    type: "AWS CLOUD MIGRATION / HIGH AVAILABILITY", year: "2026",
    description: "Migrated a Dockerized multi-tier application to AWS, designing secure network architecture and configuring load balancing, Auto Scaling, monitoring, backups and disaster recovery.",
    tags: ["AWS", "VPC", "EC2", "ALB", "Auto Scaling", "RDS", "S3", "CloudWatch", "SNS", "Docker"], visual: "migration",
    details: [
      "Designed a VPC with public and private subnets, route tables and security groups.",
      "Configured an Application Load Balancer and Auto Scaling Group for high availability and automatic failover.",
      "Configured CloudWatch alarms for CPU utilization, RDS metrics and healthy host count.",
      "Set up SNS notifications for proactive infrastructure alerting.",
      "Automated MySQL backups to S3 and validated disaster recovery through restore testing.",
    ],
    githubUrl: "https://github.com/sujal8668/enterprise-migration",
  },
  {
    number: "02", title: "Containerized Infrastructure Monitoring Platform",
    type: "LINUX / DOCKER / CLOUDWATCH", year: "2026",
    description: "Deployed a multi-tier Dockerized application on Ubuntu Linux EC2 and built centralized monitoring for system metrics, threshold-based alarms and operational visibility.",
    tags: ["Linux", "Ubuntu", "Docker", "EC2", "CloudWatch Agent", "SNS", "Nginx", "MySQL"], visual: "containers",
    details: [
      "Deployed a multi-tier Dockerized application on an Ubuntu Linux EC2 instance.",
      "Configured CloudWatch Agent to publish custom CPU, memory and disk metrics.",
      "Created threshold-based CloudWatch alarms linked to SNS topics.",
      "Conducted Linux stress testing to validate monitoring thresholds end-to-end.",
      "Built a centralized CloudWatch dashboard with metric widgets and alarm status panels.",
    ],
    githubUrl: "https://github.com/sujal8668/Contanarized-multi-tier-project",
  },
  {
    number: "03", title: "Website Monitoring & Incident Alerting Platform",
    type: "NOC OPERATIONS / INCIDENT MANAGEMENT", year: "2026",
    description: "Built a serverless monitoring workflow to perform scheduled uptime checks, detect outages, create structured incident tickets and send support notifications.",
    tags: ["AWS Lambda", "EventBridge", "SNS", "DynamoDB", "CloudWatch", "ITSM", "RCA"], visual: "monitor",
    details: [
      "Used Amazon EventBridge to schedule website availability checks every five minutes.",
      "Used AWS Lambda to run endpoint checks and detect service outages.",
      "Created structured incident records in DynamoDB with severity classification.",
      "Configured Amazon SNS email alerts for immediate support notification.",
      "Created CloudWatch dashboards and log groups for monitoring, MTTR tracking and historical trend analysis.",
    ],
    githubUrl: "https://github.com/sujal8668/Website-Monitoring",
  },
];

const skills = [
  ["CLOUD COMPUTING", "AWS", "EC2", "VPC", "S3", "IAM", "RDS", "ALB", "Auto Scaling", "CloudWatch", "Lambda", "EventBridge", "SNS", "DynamoDB"],
  ["NETWORKING & NOC", "TCP/IP", "Cisco Routers & Switches", "Network Troubleshooting", "DNS", "DHCP", "Routing & Switching", "Firewall Concepts", "Security Groups", "Network Diagnostics", "Zabbix"],
  ["SYSTEMS & OPERATIONS", "Linux", "Ubuntu", "Docker", "Shell Scripting", "Automation", "Monitoring", "Incident Management", "RCA", "ITIL / ITSM", "Ticketing", "Git & GitHub"],
  ["DEVELOPMENT & DATABASES", "JavaScript", "React.js", "Tailwind CSS", "Node.js", "Express.js", "REST APIs", "JWT", "Bcrypt", "Redux", "MongoDB", "MySQL", "Postman"],
];

const experiences = [
  { date: "JAN 2025 — PRESENT", role: "Cloud Support & AWS Infrastructure Engineer", org: "SELF-DIRECTED AWS & LINUX PROJECTS", text: "Monitor AWS infrastructure with CloudWatch, troubleshoot Linux and cloud environments, build serverless support and incident workflows, and practice backup, restore, failover and disaster recovery procedures." },
  { date: "DEC 2024 — 2025", role: "MERN Stack Developer", org: "GEEKSFORGEEKS · REMOTE / NOIDA", text: "Developed responsive React applications, implemented JWT and bcrypt authentication with role-based access control, tested API health with Postman, and worked with Redux, MongoDB, Git and GitHub." },
];

const credentials = [
  { label: "EDUCATION", title: "Bachelor of Computer Applications (BCA)", detail: "Graphic Era Hill University · Dehradun, Uttarakhand · Aug 2021 – Aug 2024" },
  { label: "CERTIFICATION", title: "AWS Cloud Practitioner Essentials", detail: "AWS Training & Certification · 2026" },
  { label: "CERTIFICATION", title: "MERN Stack Developer Certification", detail: "GeeksforGeeks · 2025" },
  { label: "TRAINING", title: "Networking Fundamentals Course", detail: "Udemy · 2026" },
];

const email = "sujalparmar0496@gmail.com";
const phone = "+91 95285 99245";
const linkedinUrl = "https://www.linkedin.com/in/sujal-parmar-8356b4447/";
const githubUrl = "https://github.com/sujal8668";
const instagramUrl = "https://www.instagram.com/29.sujal/";
const cx = (...classes) => classes.filter(Boolean).join(" ");

function SectionLabel({ n, children }) {
  return <div className="flex items-center gap-3 font-mono text-[11px] tracking-[.12em] text-[var(--muted)] sm:text-[11px]"><span className="text-[var(--accent)]">{n}</span><span>// {children}</span><i className="h-px min-w-5 flex-1 bg-[var(--line)]" /></div>;
}
function SectionHeading({ title, accent, children }) {
  return <div className="my-11 grid items-end gap-5 md:my-[54px] md:grid-cols-[1.25fr_.75fr] md:gap-[8%]"><h2 className="display-font text-[clamp(3rem,7.5vw,6.25rem)] font-semibold leading-[.92] tracking-[-.075em]">{title}<br /><em className="not-italic text-[var(--accent)]">{accent}</em></h2><p className="max-w-[370px] text-xs leading-[1.9] text-[var(--muted)]">{children}</p></div>;
}
function ProjectVisual({ type }) {
  if (type === "migration") return <div className="visual-bg flex aspect-[1.52] flex-col justify-between rounded-xl border border-[var(--visual-line)] p-4 sm:p-[22px]"><div className="visual-muted relative z-10 font-mono text-[11px] tracking-[.12em]">CLOUD ARCHITECTURE / 01</div><div className="relative z-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3"><div className="arch-node">ON-PREM<small>Docker · Nginx</small></div><ArrowRight className="h-4 w-4 text-[var(--accent)]" /><div className="arch-node arch-node-accent"><Cloud className="mx-auto mb-1 h-5 w-5" /><b>AWS</b><small>VPC · EC2</small></div><ArrowRight className="h-4 w-4 text-[var(--accent)]" /><div className="arch-node">RDS<small>MySQL</small></div></div><div className="visual-muted relative z-10 font-mono text-[11px] tracking-[.12em]">MIGRATION / HIGH AVAILABILITY</div></div>;
  if (type === "monitor") {
    const bars = ["42%", "58%", "51%", "76%", "64%", "90%", "72%", "96%", "78%", "87%", "100%"];
    return <div className="visual-bg visual-monitor flex aspect-[1.52] flex-col justify-between rounded-xl border border-[var(--visual-line)] p-4 sm:p-[22px]"><div className="visual-muted font-mono text-[11px] tracking-[.12em]">OPERATIONS / 03</div><div className="flex items-center justify-between gap-2 font-mono text-[11px] sm:text-[11px]"><span>UPTIME MONITOR</span><b className="flex items-center gap-1.5 text-[var(--accent)]"><i className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" /> SYSTEM OPERATIONAL</b></div><div className="flex h-[76px] items-end gap-1.5 border-b border-[var(--visual-line)] px-2 sm:gap-2">{bars.map((height, index) => <span key={index} className="flex-1 bg-gradient-to-t from-[#87b94d] to-[var(--accent)] opacity-80" style={{ height }} />)}</div><div className="grid grid-cols-3 gap-2">{[["CHECK INTERVAL", "05 MIN"], ["EVENT SOURCE", "EVENTBRIDGE"], ["ALERTING", "SNS"]].map(([label, value]) => <div key={label} className="flex min-w-0 flex-col gap-1.5"><small className="visual-muted font-mono text-[11px] sm:text-[11px]">{label}</small><b className="truncate font-mono text-[11px] sm:text-[11px]">{value}</b></div>)}</div></div>;
  }
  return <div className="visual-bg flex aspect-[1.52] flex-col justify-between rounded-xl border border-[var(--visual-line)] p-4 sm:p-[22px]"><div className="visual-muted font-mono text-[11px] tracking-[.12em]">CONTAINER PLATFORM / 02</div><div className="flex items-center justify-center gap-2 sm:gap-3">{[[Terminal, "NGINX", "WEB"], [Server, "FLASK", "APP"], [Activity, "MYSQL", "DATABASE"]].map(([Icon, name, label]) => <div key={name} className="flex h-[76px] w-[29%] flex-col items-center justify-center gap-1.5 rounded-lg border border-[var(--visual-line)] bg-[var(--node-bg)] text-[var(--accent)] sm:h-[92px]"><Icon className="h-4 w-4 sm:h-5 sm:w-5" /><b className="font-mono text-[11px] text-[var(--visual-text)] sm:text-[11px]">{name}</b><small className="font-mono text-[11px] text-[var(--muted)] sm:text-[11px]">{label}</small></div>)}</div><div className="visual-muted font-mono text-[11px] tracking-[.12em]">DOCKER COMPOSE / PERSISTENT VOLUME</div></div>;
}
function GithubIcon({ size = 18, ...props }) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.68-3.76-1.32-3.76-1.32-.51-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.76 2.15 3.45 1.64.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.23-5.1 5.51.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" /></svg>; }
function LinkedinIcon({ size = 18, ...props }) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}><path d="M20.45 2H3.55C2.69 2 2 2.69 2 3.55v16.9c0 .86.69 1.55 1.55 1.55h16.9c.86 0 1.55-.69 1.55-1.55V3.55C22 2.69 21.31 2 20.45 2ZM8 19H5V9h3v10ZM6.5 7.73a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-4.87c0-2.92-3.5-2.7-3.5 0V19h-3V9h3v1.56c1.4-2.6 6.5-2.8 6.5 2.49V19Z" /></svg>; }
function InstagramIcon({ size = 18, ...props }) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" /></svg>; }

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => typeof window === "undefined" ? "dark" : window.localStorage.getItem("sujal-portfolio-theme") === "light" ? "light" : "dark");
  const [activeProject, setActiveProject] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => { window.localStorage.setItem("sujal-portfolio-theme", theme); }, [theme]);
  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener("keydown", onKeyDown); };
  }, [menuOpen]);
  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (event) => { if (event.key === "Escape") setActiveProject(null); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject]);

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = `mailto:${email}`; }
  };
  const navLinks = [["WORK", "01", "#work"], ["ABOUT", "02", "#about"], ["SKILLS", "06", "#skills"], ["EDUCATION", "04", "#education"], ["CONTACT", null, "#contact"]];

  return (
    <div className="site-shell min-h-screen overflow-x-clip" data-theme={theme}>
      <style>{`
  @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap');

  :root {
    font-family: Manrope, Arial, sans-serif;
    font-synthesis: none;
    text-rendering: optimizeLegibility;
    scroll-behavior: smooth;
  }

  * {
    box-sizing: border-box;
  }

  html {
    scroll-padding-top: 90px;
  }

  body {
    margin: 0;
    min-width: 320px;
  }

  button,
  a {
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }

  .display-font {
    font-family: 'Space Grotesk', sans-serif;
  }

  .visual-bg {
    background: var(--visual-bg);
    position: relative;
    overflow: hidden;
  }

  .visual-bg:after {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: linear-gradient(
      135deg,
      transparent 45%,
      color-mix(in srgb, var(--accent) 5%, transparent)
    );
  }

  .visual-muted {
    color: var(--muted);
  }

  .arch-node {
    min-width: 66px;
    padding: 10px 7px;
    border: 1px solid #55594d;
    border-radius: 9px;
    background: var(--node-bg);
    color: var(--visual-text);
    text-align: center;
    font: 600 9px 'DM Mono', monospace;
    line-height: 1.7;
  }

  .arch-node small {
    display: block;
    color: var(--muted);
    font: 8px 'DM Mono', monospace;
  }

  .arch-node-accent {
    border-color: var(--accent);
    color: var(--accent);
  }

  .arch-node-accent b {
    font: 700 12px 'Space Grotesk', sans-serif;
  }

  .noise {
    position: fixed;
    inset: 0;
    z-index: 40;
    pointer-events: none;
    opacity: .025;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E");
  }

  .topbar {
    height: 82px;
  }

  /* Tablet/mobile menu */

  .nav-panel {
    position: fixed;
    inset: 72px 0 0;
    z-index: 30;
    display: none;
    height: calc(100dvh - 72px);
    overflow-y: auto;
    overscroll-behavior: contain;
    background: var(--page-bg);
  }

  .nav-panel.nav-open {
    display: flex;
  }

  .theme-toggle,
  .menu-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 1px solid var(--line);
    background: transparent;
    color: var(--main);
    transition: color .2s, border-color .2s, background .2s;
  }

  .theme-toggle:hover,
  .menu-toggle:hover {
    border-color: var(--accent);
    color: var(--accent);
  }

  .theme-toggle {
    height: 38px;
    min-width: 92px;
    padding: 0 12px;
    gap: 8px;
    border-radius: 999px;
    font: 9px 'DM Mono', monospace;
    letter-spacing: .08em;
  }

  .theme-toggle svg {
    width: 16px;
    height: 16px;
    flex: none;
  }

  .menu-toggle {
    height: 40px;
    width: 40px;
    flex: none;
    border-radius: 999px;
  }

  .tag {
    border: 1px solid var(--line);
    border-radius: 999px;
    padding: 7px 10px;
    color: var(--main);
    font: 9px 'DM Mono', monospace;
    transition: border-color .2s, color .2s, background .2s;
  }

  .tag:hover {
    border-color: var(--accent);
    color: var(--accent);
    background: color-mix(in srgb, var(--accent) 7%, transparent);
  }

  .project-row {
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: 18px;
    transition: border-color .3s, transform .3s;
  }

  .project-row:hover {
    border-color: var(--accent);
  }

  .project-row a,
  .project-row button,
  .site-shell nav a,
  .site-shell footer a,
  .site-shell section a {
    transition: color .2s, border-color .2s, background .2s;
  }

  .project-row a:hover,
  .site-shell nav a:hover,
  .site-shell footer a:hover,
  .site-shell section a:hover {
    color: var(--accent);
  }

  /* Profile photo */

  .portrait-frame {
    background: radial-gradient(
      ellipse at center,
      #30362a 0%,
      #1b1e18 48%,
      #151612 75%
    );
  }

  [data-theme="light"] .portrait-frame {
    background: radial-gradient(
      ellipse at center,
      #dce9ec 0%,
      #e8eff2 52%,
      #f4f7f8 78%
    );
  }

  /* Remove diagonal lines and circular decorations */

  .portrait-frame:before,
  .portrait-frame:after {
    content: none !important;
    display: none !important;
  }

  .portrait-orbit {
    display: none !important;
  }

  .portrait-caption {
    position: absolute;
    z-index: 3;
    bottom: 20px;
    left: 20px;
    padding: 10px 14px;
    border-radius: 8px;
    background: #111210b8;
    color: #fff;
    backdrop-filter: blur(8px);
    font: 8px/1.7 'DM Mono', monospace;
    letter-spacing: .1em;
  }

  /* Resume button */

  .resume-button {
    transition: all .25s ease;
  }

  .site-shell[data-theme="dark"] .resume-button:hover {
    background: #c6f36a;
    color: #111210;
    border-color: #c6f36a;
  }

  .site-shell[data-theme="light"] .resume-button:hover {
    background: #f3d9d9;
    color: #102f2d;
    border-color: #167c78;
  }

  /* Social links */

  .social-circle {
    border: 1px solid color-mix(in srgb, currentColor 25%, transparent);
    transition: all .25s;
  }

  .social-circle:hover {
    color: var(--accent);
    border-color: var(--accent);
    transform: translateY(-3px);
  }

  /* Project modal */

  .modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 60;
    display: grid;
    place-items: center;
    padding: 16px;
    background: #000b;
    backdrop-filter: blur(8px);
    animation: fade-in .18s ease both;
  }

  .project-modal {
    position: relative;
    width: min(680px, 100%);
    max-height: 85dvh;
    overflow: auto;
    border: 1px solid var(--line);
    background: var(--panel);
    padding: clamp(24px, 5vw, 45px);
    animation: modal-in .22s ease both;
  }

  @keyframes fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes modal-in {
    from {
      opacity: 0;
      transform: translateY(18px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media (min-width: 1025px) {
    .menu-toggle {
      display: none !important;
    }

    .nav-panel {
      display: none !important;
    }
  }

  @media (max-width: 1024px) {
    .topbar {
      height: 72px;
    }

    .nav-panel {
      inset: 72px 0 0;
      height: calc(100dvh - 72px);
    }

    .theme-toggle {
      height: 40px;
      width: 40px;
      min-width: 40px;
      padding: 0;
    }

    .theme-toggle span {
      display: none;
    }
  }

  @media (max-width: 640px) {
    html {
      scroll-padding-top: 76px;
    }

    .topbar {
      height: 66px;
    }

    .nav-panel {
      inset: 66px 0 0;
      height: calc(100dvh - 66px);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      scroll-behavior: auto !important;
      animation-duration: .01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: .01ms !important;
    }
  }
`}</style>
      <div className="noise" />
      <header className="topbar fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--page-bg)_88%,transparent)] px-[5.5%] backdrop-blur-xl max-[1024px]:px-[5%] max-[640px]:px-5">
        <a className="flex min-w-0 items-center gap-3 font-mono text-[11px] font-semibold tracking-wide" href="#home" onClick={() => setMenuOpen(false)}><span className="grid h-[38px] w-[38px] shrink-0 place-items-center border border-[var(--accent)] font-display text-[15px] font-bold text-[var(--accent)]">SP.</span><span className="truncate">SUJAL PARMAR<small className="mt-1 block text-[11px] font-normal text-[var(--muted)]">CLOUD & NOC PORTFOLIO</small></span></a>
        <div className="hidden items-center gap-2 font-mono text-[11px] tracking-wider text-[var(--muted)] xl:flex"><span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] shadow-[0_0_12px_var(--accent)]" />OPEN TO CLOUD / NOC OPPORTUNITIES <span className="mx-2 h-3 w-px bg-[var(--line)]" /> INDIA</div>
        <nav className="hidden items-center gap-7 font-mono text-[11px] tracking-wider min-[1025px]:flex" aria-label="Primary navigation">{navLinks.map(([label, number, href]) => <a key={href} href={href} className="flex items-center gap-2 text-[var(--main)] hover:text-[var(--accent)]">{label}{number && <span className="text-[11px] text-[var(--muted)]">{number}</span>}{!number && <ArrowUpRight size={13} />}</a>)}</nav>
        <div className="ml-auto flex shrink-0 items-center gap-2 min-[1025px]:ml-5">
          <button className="theme-toggle" type="button" onClick={() => setTheme((current) => current === "dark" ? "light" : "dark")} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} aria-pressed={theme === "light"}>{theme === "dark" ? <Sun /> : <Moon />}<span>{theme === "dark" ? "LIGHT" : "DARK"}</span></button>
          <button className="menu-toggle hidden max-[1024px]:inline-flex" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="primary-navigation">{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </header>

      <nav id="primary-navigation" className={cx("nav-panel flex-col items-center justify-center gap-7 px-5 py-8 min-[1025px]:hidden", menuOpen && "nav-open")} aria-label="Mobile navigation" aria-hidden={!menuOpen}>
        {navLinks.map(([label, number, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className="flex w-full max-w-[420px] items-center justify-center gap-3 py-2 font-mono text-[clamp(22px,6vw,34px)] text-[var(--main)] hover:text-[var(--accent)]">{label}{number && <span className="text-[.45em] text-[var(--muted)]">{number}</span>}{!number && <ArrowUpRight size={18} />}</a>)}
      </nav>

      <main className="pt-[82px] max-[1024px]:pt-[72px] max-[640px]:pt-[66px]">
        <section id="home" className="flex min-h-[calc(100svh-82px)] flex-col justify-between px-[5.5%] py-8 max-[1024px]:px-[6%] max-[640px]:min-h-[calc(90svh-66px)] max-[640px]:py-6">
          <div className="flex justify-between gap-4 font-mono text-[11px] tracking-[.12em] text-[var(--muted)] max-[640px]:text-[11px]"><span>CLOUD SUPPORT & INFRASTRUCTURE</span><span className="text-right">AWS / LINUX / NETWORK OPERATIONS</span></div>
          <div className="my-[5vh] flex items-center justify-between gap-5 max-[640px]:my-[10vh] max-[640px]:items-end"><div className="hero-title"><h1 className="display-font m-0 text-[clamp(6rem,18.4vw,17rem)] font-bold leading-[.77] tracking-[-.105em] max-[640px]:text-[clamp(3.2rem,16vw,6.5rem)]">SUJAL<br /><em className="not-italic text-[var(--accent)]">PARMAR</em><sup className="ml-3 align-top font-mono text-[20px] font-normal tracking-normal text-[var(--muted)] max-[640px]:ml-2 max-[640px]:text-[11px]">®</sup></h1></div><div className="hero-stamp mr-[7%] flex h-36 w-36 shrink-0 rotate-[8deg] flex-col items-center justify-center gap-1.5 rounded-full border border-[var(--muted)] font-mono text-[11px] tracking-[.12em] text-[var(--accent)] max-[1024px]:mr-0 max-[1024px]:h-[115px] max-[1024px]:w-[115px] max-[640px]:h-[82px] max-[640px]:w-[82px] max-[640px]:gap-0.5 max-[640px]:text-[6px]"><span>BUILDING</span><b className="display-font text-lg tracking-tight max-[640px]:text-xs">RELIABLE</b><span>DIGITAL SYSTEMS</span><ArrowDownRight className="mt-2 h-5 w-5 max-[640px]:mt-1 max-[640px]:h-3 max-[640px]:w-3" /></div></div>
          <div className="mb-8 grid grid-cols-[1fr_1.3fr_60px] items-end gap-7 max-[640px]:grid-cols-[1fr_42px] max-[640px]:gap-4"><p className="display-font m-0 text-base font-semibold leading-snug max-[640px]:col-span-2 max-[640px]:text-sm">CLOUD SUPPORT &amp; OPERATIONS<br /><span className="text-[var(--accent)]">AWS / NOC ANALYST</span></p><p className="m-0 max-w-[480px] text-sm leading-[1.8] text-[var(--muted)] max-[640px]:text-[11px]">I work across <b className="font-semibold text-[var(--main)]">AWS infrastructure</b>, Linux systems and network operations — monitoring services, troubleshooting incidents and improving reliability.</p><a className="grid h-12 w-12 place-items-center rounded-full border border-[var(--muted)] transition-all hover:rotate-45 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#111] max-[640px]:h-10 max-[640px]:w-10" href="#work" aria-label="Explore projects"><ArrowDownRight /></a></div>
          <div className="flex items-center gap-4 font-mono text-[11px] tracking-[.12em] text-[var(--muted)] max-[640px]:text-[11px]"><span>01 / 05</span><i className="h-px flex-1 bg-[var(--line)]" /><span>SCROLL TO EXPLORE</span></div>
        </section>

        <section id="work" className="bg-[var(--panel)] px-[9%] py-[115px] max-[900px]:px-[6%] max-[650px]:py-[72px]">
          <SectionLabel n="02">SELECTED PROJECTS / 2025 — 2026</SectionLabel><SectionHeading title="BUILT TO" accent="WORK BETTER.">A selection of hands-on cloud, infrastructure and application projects focused on availability, automation and operational visibility.</SectionHeading>
          <div className="space-y-6">{projects.map((project) => <article className="project-row grid grid-cols-2 items-center gap-[6%] overflow-hidden p-7 max-[900px]:gap-5 max-[650px]:grid-cols-1 max-[650px]:rounded-[15px] max-[650px]:p-4" key={project.number}>
            <button className="group relative min-w-0 overflow-hidden rounded-xl border-0 bg-transparent p-0 text-left" onClick={() => setActiveProject(project)} aria-label={`View ${project.title} details`}><div className="transition-transform duration-500 group-hover:scale-[.985]"><ProjectVisual type={project.visual} /></div><span className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-[var(--accent)] text-[#111]"><ArrowUpRight /></span></button>
            <div className="min-w-0 py-2"><div className="flex flex-wrap justify-between gap-2 font-mono text-[11px] tracking-wider text-[var(--muted)]"><span>{project.number} / {project.type}</span><span>{project.year}</span></div><button className="group flex w-full items-start justify-between gap-3 py-5 text-left" onClick={() => setActiveProject(project)}><h3 className="display-font m-0 max-w-[470px] text-[clamp(24px,3vw,38px)] font-semibold leading-[1.1] tracking-[-.045em] group-hover:text-[var(--accent)]">{project.title}</h3><ArrowUpRight className="mt-1 shrink-0 text-[var(--accent)] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></button><p className="mb-5 mt-2 max-w-[480px] text-xs leading-[1.9] text-[var(--muted)]">{project.description}</p><div className="flex flex-wrap gap-2">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div><a className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] tracking-[.1em] text-[var(--accent)]" href={project.githubUrl} target="_blank" rel="noopener noreferrer">VIEW ON GITHUB <ArrowUpRight size={14} /></a></div>
          </article>)}</div>
        </section>

        <section id="about" className="px-[9%] py-[115px] max-[900px]:px-[6%] max-[650px]:py-[72px]">
          <SectionLabel n="03">WHO I AM / THE PERSON BEHIND THE SYSTEMS</SectionLabel>
          <div className="mt-16 grid grid-cols-[.9fr_1.1fr] items-center gap-[10%] max-[900px]:gap-[6%] max-[650px]:mt-10 max-[650px]:grid-cols-1 max-[650px]:gap-9"><div className="mx-auto w-full max-w-[410px]"><div className="portrait-frame relative grid aspect-[.88] place-items-center overflow-hidden rounded-2xl border border-[var(--line)] max-[650px]:aspect-square"><div className="portrait-orbit" /><div className="portrait-orbit orbit-two" /><img src="/profile.jpg" alt="Sujal Parmar - Cloud Support and Infrastructure Professional" className="absolute inset-0 z-[1] h-full w-full rounded-[inherit] object-cover object-top" /><div className="portrait-caption">CURIOUS BY NATURE<br />PRACTICAL BY DESIGN</div></div><p className="mt-3 font-mono text-[11px] leading-[1.8] text-[var(--muted)]">UTTARAKHAND, INDIA<br />AVAILABLE WORLDWIDE</p></div>
            <div className="min-w-0"><span className="font-mono text-[11px] tracking-[.12em] text-[var(--accent)]">A LITTLE INTRODUCTION</span><h2 className="display-font my-6 text-[clamp(2.8rem,6vw,4.75rem)] font-semibold leading-[.92] tracking-[-.075em]">TECHNOLOGY<br />WITH <em className="not-italic text-[var(--accent)]">PURPOSE.</em></h2><p className="max-w-[520px] text-[15px] leading-[1.8] text-[var(--main)]">I'm Sujal Parmar, a cloud support and infrastructure professional focused on AWS, Linux administration, infrastructure monitoring, incident detection and troubleshooting.</p><p className="mt-4 max-w-[520px] text-xs leading-[2] text-[var(--muted)]">My hands-on work includes AWS services, Linux environments, network troubleshooting, CloudWatch monitoring, incident management, root cause analysis and disaster recovery. I focus on identifying issues, documenting findings and improving service reliability.</p><p className="mt-4 max-w-[520px] text-xs leading-[2] text-[var(--muted)]">I also bring a foundation in MERN stack development, including React.js, Node.js, REST APIs, JWT authentication and MongoDB, helping me understand application behaviour alongside infrastructure.</p><a className="resume-button mt-6 inline-flex items-center gap-7 rounded-lg border border-[var(--muted)] px-5 py-4 font-mono text-[11px] tracking-[.1em] transition-all" href="/resume.pdf" target="_blank" rel="noopener noreferrer">VIEW MY RESUME <ArrowUpRight size={17} /></a></div>
          </div>
        </section>

        <section id="experience" className="bg-[var(--panel)] px-[9%] py-[115px] max-[900px]:px-[6%] max-[650px]:py-[72px]"><SectionLabel n="05">EXPERIENCE / PROFESSIONAL WORK</SectionLabel><SectionHeading title="ALWAYS IN" accent="PROGRESS.">Experience across cloud support, AWS infrastructure, Linux operations and full-stack application development.</SectionHeading><div className="border-t border-[var(--line)]">{experiences.map((experience, index) => <article className="grid grid-cols-[.6fr_1.6fr_50px] gap-7 border-b border-[var(--line)] py-7 max-[650px]:grid-cols-[1fr_28px] max-[650px]:gap-3" key={experience.role}><span className="font-mono text-[11px] tracking-wider text-[var(--accent)] max-[650px]:col-span-2">{experience.date}</span><div className="min-w-0"><span className="font-mono text-[11px] tracking-[.12em] text-[var(--accent)]">{experience.org}</span><h3 className="display-font my-2 text-[23px] font-semibold max-[650px]:text-xl">{experience.role}</h3><p className="max-w-[650px] text-xs leading-[1.8] text-[var(--muted)]">{experience.text}</p></div><span className="text-right font-mono text-[11px] text-[var(--muted)] max-[650px]:col-start-2 max-[650px]:row-start-2">0{index + 1}</span></article>)}</div></section>

        <section id="education" className="px-[9%] py-[115px] max-[900px]:px-[6%] max-[650px]:py-[72px]"><SectionLabel n="04">EDUCATION / CERTIFICATIONS</SectionLabel><div className="mt-14 border-t border-[var(--line)]">{credentials.map((item, index) => <article className="grid grid-cols-[.6fr_1.6fr_50px] gap-7 border-b border-[var(--line)] py-7 max-[650px]:grid-cols-[1fr_28px] max-[650px]:gap-3" key={item.title}><span className="font-mono text-[11px] tracking-wider text-[var(--accent)] max-[650px]:col-span-2">{item.label}</span><div><h3 className="display-font my-2 text-[23px] font-semibold max-[650px]:text-xl">{item.title}</h3><p className="text-xs leading-[1.8] text-[var(--muted)]">{item.detail}</p></div><span className="text-right font-mono text-[11px] text-[var(--muted)] max-[650px]:col-start-2 max-[650px]:row-start-2">0{index + 1}</span></article>)}</div></section>

        <section id="skills" className="px-[9%] py-[115px] max-[900px]:px-[6%] max-[650px]:py-[72px]"><SectionLabel n="06">TOOLKIT / TECHNOLOGIES</SectionLabel><SectionHeading title="TOOLS OF" accent="THE TRADE.">A growing toolkit built around cloud infrastructure, network fundamentals, Linux administration and modern application development.</SectionHeading><div className="grid grid-cols-2 border-l border-t border-[var(--line)] max-[650px]:grid-cols-1">{skills.map(([title, ...items]) => <div className="min-h-[150px] border-b border-r border-[var(--line)] p-6 max-[650px]:p-5" key={title}><div className="mb-5 flex items-center justify-between font-mono text-[11px] tracking-[.1em] text-[var(--accent)]"><span>{title}</span><ArrowUpRight size={15} className="text-[var(--muted)]" /></div><div className="flex flex-wrap gap-2">{items.map((item) => <span className="tag rounded-none" key={item}>{item}</span>)}</div></div>)}</div><div className="mt-6 flex items-center gap-2.5 font-mono text-[11px] tracking-[.1em] text-[var(--muted)]"><span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" /> ALWAYS LEARNING / ALWAYS IMPROVING</div></section>

        <section id="contact" className="px-[9%] pb-[75px] pt-[115px] max-[900px]:px-[6%] max-[650px]:py-[72px]"><SectionLabel n="07">HAVE A PROJECT / OPPORTUNITY?</SectionLabel><div className="border-b border-[var(--line)] py-16 max-[650px]:py-12"><span className="font-mono text-[11px] tracking-[.12em] text-[var(--accent)]">LET'S BUILD SOMETHING RELIABLE</span><h2 className="display-font my-8 text-[clamp(4.5rem,13vw,10.6rem)] font-semibold leading-[.82] tracking-[-.075em] max-[650px]:text-[clamp(4.2rem,17vw,7rem)]">LET'S WORK<br /><em className="not-italic text-[var(--accent)]">TOGETHER.</em></h2><a className="flex max-w-[420px] items-center justify-between border-b border-[var(--muted)] py-5 font-mono text-[11px] tracking-[.1em] transition-all hover:pl-2 hover:text-[var(--accent)]" href={`mailto:${email}`}><span>START A CONVERSATION</span><ArrowUpRight className="h-6 w-6 text-[var(--accent)]" /></a></div>
          <div className="grid grid-cols-3 items-center justify-items-center gap-8 pt-8 text-center max-[768px]:grid-cols-1 max-[768px]:gap-9"><div className="flex w-full flex-col items-center"><span className="font-mono text-[11px] tracking-[.12em] text-[var(--accent)]">LOCATION</span><p className="mt-3 text-center font-mono text-[11px] leading-[1.8] text-[var(--main)]">UTTARAKHAND, INDIA<br />OPEN TO REMOTE OPPORTUNITIES</p></div><div className="flex w-full flex-col items-center"><button className="flex items-center justify-center gap-3 break-all py-3 font-mono text-[11px] text-[var(--main)] hover:text-[var(--accent)]" onClick={copyEmail}>{email}{copied ? <Check size={14} className="shrink-0 text-[var(--accent)]" /> : <Copy size={14} className="shrink-0 text-[var(--accent)]" />}</button><span className="font-mono text-[11px] text-[var(--muted)]">{copied ? "COPIED TO CLIPBOARD" : "CLICK TO COPY EMAIL"}</span><p className="mt-3 font-mono text-[11px] text-[var(--main)]"><a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a></p></div><div className="flex w-full flex-col items-center gap-4"><span className="font-mono text-[11px] tracking-[.12em] text-[var(--accent)]">SOCIAL LINKS</span><div className="flex items-center justify-center gap-3"><a className="social-circle grid h-[42px] w-[42px] place-items-center rounded-full" href={githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon size={18} /></a><a className="social-circle grid h-[42px] w-[42px] place-items-center rounded-full" href={linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon size={18} /></a><a className="social-circle grid h-[42px] w-[42px] place-items-center rounded-full" href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon size={18} /></a></div></div></div>
        </section>
      </main>
      <footer className="flex items-center justify-between gap-4 border-t border-[var(--line)] px-[5.5%] py-6 font-mono text-[11px] tracking-[.1em] text-[var(--muted)] max-[650px]:grid max-[650px]:justify-items-start max-[650px]:gap-4 max-[650px]:px-5"><a className="display-font text-[22px] font-bold tracking-[-.1em] text-[var(--main)]" href="#home">SP<span className="text-[var(--accent)]">.</span></a><span className="text-center max-[650px]:text-left">© 2026 SUJAL PARMAR / CLOUD · INFRASTRUCTURE · OPERATIONS</span><a className="flex items-center gap-1.5 text-[var(--main)]" href="#home">BACK TO TOP <ChevronUp size={14} /></a></footer>

      {activeProject && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveProject(null); }}><section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title"><button className="absolute right-5 top-5 grid h-9 w-9 place-items-center border border-[var(--line)] bg-transparent hover:text-[var(--accent)]" onClick={() => setActiveProject(null)} aria-label="Close details"><X size={19} /></button><span className="font-mono text-[11px] tracking-[.12em] text-[var(--accent)]">{activeProject.number} / {activeProject.type}</span><h2 id="project-modal-title" className="display-font mb-4 mt-5 mr-8 text-[clamp(2rem,5vw,3rem)] font-semibold leading-[1.05] tracking-[-.05em]">{activeProject.title}</h2><p className="text-xs leading-[1.9] text-[var(--muted)]">{activeProject.description}</p><h4 className="mb-3 mt-7 font-mono text-[11px] tracking-[.1em] text-[var(--accent)]">PROJECT HIGHLIGHTS</h4><ul className="mb-7 list-disc space-y-2 pl-5 text-xs leading-[1.9] text-[var(--muted)]">{activeProject.details.map((detail) => <li key={detail}>{detail}</li>)}</ul><div className="flex flex-wrap gap-2">{activeProject.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div><a className="mt-7 inline-flex items-center gap-2 font-mono text-[11px] tracking-[.1em] text-[var(--accent)]" href={activeProject.githubUrl} target="_blank" rel="noopener noreferrer">OPEN PROJECT ON GITHUB <ArrowUpRight size={14} /></a></section></div>}
    </div>
  );
}
export default App;
