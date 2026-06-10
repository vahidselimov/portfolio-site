const { useEffect, useState } = React;

const fallbackContent = {
  nav: { about: "Haqqimda", skills: "Bacariqlar", experience: "Tecrube", cv: "CV", projects: "Layiheler", contact: "Elaqe" },
  hero: {
    eyebrow: "3 il tecrube",
    title: "Veb, mobil ve admin sistemleri hazirlayan full-stack developer.",
    subtitle: "Vahid-dev React, Node.js, ASP.NET Core, verilenenler bazalari ve muasir UI aletleri ile responsive frontend, tehlukesiz backend ve praktik admin paneller hazirlayir.",
    primaryButton: "Layiheye basla",
    secondaryButton: "CV-ye bax",
    portraitLabel: "Pixel profil"
  },
  design: { projectLayout: "grid", projectTone: "arcade", avatarStyle: "pixel" },
  stats: [],
  about: { eyebrow: "Haqqimda", title: "Developer profili", text: "" },
  skillsSection: { eyebrow: "Bacariqlarim", title: "Proqramlasdirma dilleri", text: "", items: [] },
  experience: { eyebrow: "Tecrube ve tehsil", title: "Is tecrubem ve tehsilim", experiences: [], education: [] },
  projects: { eyebrow: "Layiheler", title: "Secilmis layihe istiqametleri", text: "", items: [] },
  cv: { eyebrow: "CV", title: "HR ucun CV", summary: "", viewButton: "CV-ye bax", downloadButton: "PDF yukle", addButton: "Add to CV", desktopButton: "Desktop app yukle", modalTitle: "Vahid-dev CV", experienceTitle: "Tecrube", educationTitle: "Tehsil", skillsTitle: "Bacariqlar", pdfFileName: "vahid-dev-cv.pdf" },
  faq: { eyebrow: "FAQ", title: "Tez-tez verilen suallar", items: [] },
  contact: { eyebrow: "Elaqe", title: "Layihe ucun mesaj gonder.", text: "", name: "Ad", email: "Email", subject: "Movzu", message: "Mesaj", button: "Mesaj gonder", sending: "Gonderilir...", success: "Mesaj admin panele gonderildi." },
  footer: { text: "Portfolio, backend, mobil tetbiq ve admin panel hazirlanmasi." },
  chat: { title: "Canli chat", intro: "Salam, men Vahid-dev botuyam.", placeholder: "Sualinizi yazin", fallback: "", answers: [] }
};

const icons = {
  sun: "M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm0 4v2m0-24v2m10 10h2M0 12h2m17.07 7.07 1.41 1.41M3.52 3.52l1.41 1.41m14.14-1.41-1.41 1.41M3.52 20.48l1.41-1.41",
  moon: "M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z",
  chat: "M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z",
  close: "M18 6 6 18M6 6l12 12",
  send: "m22 2-7 20-4-9-9-4 20-7Z",
  download: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
  file: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6",
  instagram: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm8 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm2-5h.01",
  linkedin: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  github: "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.1-.3-3.7 1.4a12.8 12.8 0 0 0-6.7 0C6.7.3 5.6.6 5.6.6a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.1 6.4 6.1 6.7a3 3 0 0 0-.9 2.1V22"
};

function mergeContent(content = {}) {
  return {
    ...fallbackContent,
    ...content,
    nav: { ...fallbackContent.nav, ...(content.nav || {}) },
    hero: { ...fallbackContent.hero, ...(content.hero || {}) },
    design: { ...fallbackContent.design, ...(content.design || {}) },
    about: { ...fallbackContent.about, ...(content.about || {}) },
    skillsSection: { ...fallbackContent.skillsSection, ...(content.skillsSection || {}) },
    experience: { ...fallbackContent.experience, ...(content.experience || {}) },
    projects: { ...fallbackContent.projects, ...(content.projects || {}) },
    cv: { ...fallbackContent.cv, ...(content.cv || {}) },
    faq: { ...fallbackContent.faq, ...(content.faq || {}) },
    contact: { ...fallbackContent.contact, ...(content.contact || {}) },
    footer: { ...fallbackContent.footer, ...(content.footer || {}) },
    chat: { ...fallbackContent.chat, ...(content.chat || {}) }
  };
}

function Icon({ name, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  );
}

async function api(path, options = {}) {
  const token = localStorage.getItem("vahid-admin-token");
  const response = await fetch(path, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {})
    }
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Sorgu tamamlanmadi");
  return data;
}

function Header({ content, dark, setDark }) {
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <a className="brand" href="#top" aria-label="Vahid-dev ana sehife">
          <span className="brand-mark">V</span>
          <span>Vahid-dev</span>
        </a>
        <nav className="nav-links" aria-label="Esas naviqasiya">
          <a href="#about">{content.nav.about}</a>
          <a href="#skills">{content.nav.skills}</a>
          <a href="#experience">{content.nav.experience}</a>
          <a href="#cv">{content.nav.cv}</a>
          <a href="#projects">{content.nav.projects}</a>
          <a href="#contact">{content.nav.contact}</a>
        </nav>
        <button className="icon-btn" type="button" title="Dark mode deyis" onClick={() => setDark(!dark)}>
          <Icon name={dark ? "sun" : "moon"} />
        </button>
      </div>
    </header>
  );
}

function PixelPortrait({ label }) {
  return (
    <div className="pixel-portrait" aria-label={label}>
      <div className="pixel-face">
        <span className="hair h1"></span><span className="hair h2"></span><span className="hair h3"></span>
        <span className="eye e1"></span><span className="eye e2"></span>
        <span className="nose"></span><span className="mouth"></span>
        <span className="shirt"></span>
      </div>
      <strong>{label}</strong>
    </div>
  );
}

function HomePage({ content, dark, setDark }) {
  const [cvOpen, setCvOpen] = useState(false);
  const projects = content.projects.items || [];
  const projectClass = content.design.projectLayout === "list" ? "project-list" : "project-grid";

  return (
    <div className="app-shell" id="top">
      <Header content={content} dark={dark} setDark={setDark} />
      <main>
        <section className="section hero">
          <div>
            <span className="eyebrow">{content.hero.eyebrow}</span>
            <h1>{content.hero.title}</h1>
            <p className="mt-4">{content.hero.subtitle}</p>
            <div className="hero-actions">
              <a className="primary-btn d-inline-flex align-items-center" href="#contact">{content.hero.primaryButton}</a>
              <button className="ghost-btn" type="button" onClick={() => setCvOpen(true)}>{content.hero.secondaryButton}</button>
            </div>
            <div className="stats-grid">
              {(content.stats || []).map(item => <div className="stat" key={`${item.value}-${item.label}`}><strong>{item.value}</strong><span>{item.label}</span></div>)}
            </div>
          </div>
          <PixelPortrait label={content.hero.portraitLabel} />
        </section>

        <section className="section" id="about">
          <span className="eyebrow">{content.about.eyebrow}</span>
          <h2 className="h1 fw-bold">{content.about.title}</h2>
          <p className="section-lead mt-3">{content.about.text}</p>
        </section>

        <SkillsSection content={content.skillsSection} />
        <ExperienceSection content={content.experience} />
        <CvSection content={content} openCv={() => setCvOpen(true)} />

        <section className="section" id="projects">
          <span className="eyebrow">{content.projects.eyebrow}</span>
          <h2 className="h1 fw-bold">{content.projects.title}</h2>
          <p className="section-lead mt-3">{content.projects.text}</p>
          <div className={`${projectClass} mt-4`}>
            {projects.map(project => (
              <article className={`project-card tone-${content.design.projectTone || "arcade"}`} key={project.title}>
                <div className="project-image"></div>
                <div className="project-body">
                  <h3>{project.title}</h3>
                  <p className="muted">{project.text}</p>
                  <div className="skill-tags">{(project.tags || []).map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
                  {project.link && project.link !== "#" && <a className="ghost-btn d-inline-flex align-items-center mt-3" href={project.link} target="_blank">Open</a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <FaqSection content={content.faq} />
        <ContactSection content={content.contact} />
      </main>
      <Footer content={content.footer} />
      <LiveChat content={content.chat} />
      {cvOpen && <CvModal content={content} onClose={() => setCvOpen(false)} />}
    </div>
  );
}

function SkillsSection({ content }) {
  return (
    <section className="section" id="skills">
      <span className="eyebrow">{content.eyebrow}</span>
      <h2 className="h1 fw-bold">{content.title}</h2>
      <p className="section-lead mt-3">{content.text}</p>
      <div className="symbol-grid mt-4">
        {(content.items || []).map(skill => (
          <div className="symbol-card" key={skill.name}>
            <span>{skill.symbol}</span>
            <strong>{skill.name}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

function ExperienceSection({ content }) {
  return (
    <section className="section" id="experience">
      <span className="eyebrow">{content.eyebrow}</span>
      <h2 className="h1 fw-bold">{content.title}</h2>
      <div className="timeline-grid mt-4">
        <div className="timeline-panel">
          <h3>Tecrube</h3>
          {(content.experiences || []).map(item => (
            <article className="timeline-item" key={`${item.role}-${item.period}`}>
              <strong>{item.role}</strong>
              <span>{item.company} / {item.period}</span>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <div className="timeline-panel">
          <h3>Tehsil</h3>
          {(content.education || []).map(item => (
            <article className="timeline-item" key={`${item.school}-${item.period}`}>
              <strong>{item.school}</strong>
              <span>{item.degree} / {item.period}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CvSection({ content, openCv }) {
  return (
    <section className="section cv-band" id="cv">
      <div>
        <span className="eyebrow">{content.cv.eyebrow}</span>
        <h2 className="h1 fw-bold">{content.cv.title}</h2>
        <p className="section-lead mt-3">{content.cv.summary}</p>
      </div>
      <div className="cv-actions">
        <button className="primary-btn" type="button" onClick={openCv}><Icon name="file" /> {content.cv.viewButton}</button>
        <a className="ghost-btn d-inline-flex align-items-center" href="/api/cv.pdf"><Icon name="download" /> {content.cv.downloadButton}</a>
        <a className="ghost-btn d-inline-flex align-items-center" href="/downloads/vahid-dev-desktop-app.zip"><Icon name="download" /> {content.cv.desktopButton}</a>
      </div>
    </section>
  );
}

function CvModal({ content, onClose }) {
  return (
    <div className="modal-backdrop-pixel" role="dialog" aria-modal="true">
      <div className="cv-modal">
        <div className="d-flex justify-content-between gap-3 align-items-start">
          <div>
            <span className="eyebrow">{content.cv.eyebrow}</span>
            <h2>{content.cv.modalTitle}</h2>
          </div>
          <button className="icon-btn" type="button" onClick={onClose}><Icon name="close" /></button>
        </div>
        <p className="section-lead">{content.cv.summary}</p>
        <h3>{content.cv.experienceTitle}</h3>
        {(content.experience.experiences || []).map(item => <p key={`${item.role}-${item.period}`}><strong>{item.role}</strong> - {item.company} ({item.period})<br />{item.text}</p>)}
        <h3>{content.cv.educationTitle}</h3>
        {(content.experience.education || []).map(item => <p key={`${item.school}-${item.period}`}><strong>{item.school}</strong> - {item.degree} ({item.period})</p>)}
        <h3>{content.cv.skillsTitle}</h3>
        <div className="skill-tags">{(content.skillsSection.items || []).map(skill => <span className="tag" key={skill.name}>{skill.symbol} {skill.name}</span>)}</div>
        <div className="d-flex gap-2 flex-wrap mt-4">
          <a className="primary-btn d-inline-flex align-items-center" href="/api/cv.pdf"><Icon name="download" /> {content.cv.downloadButton}</a>
          <button className="ghost-btn" type="button" onClick={onClose}>Bagla</button>
        </div>
      </div>
    </div>
  );
}

function FaqSection({ content }) {
  return (
    <section className="section" id="faq">
      <span className="eyebrow">{content.eyebrow}</span>
      <h2 className="h1 fw-bold">{content.title}</h2>
      <div className="faq-grid mt-4">
        {(content.items || []).map(([question, answer]) => (
          <article className="faq-item" key={question}>
            <h3>{question}</h3>
            <p className="muted mb-0">{answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function ContactSection({ content }) {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("");

  async function submit(event) {
    event.preventDefault();
    setStatus(content.sending);
    try {
      await api("/api/contact", { method: "POST", body: JSON.stringify(form) });
      setForm({ name: "", email: "", subject: "", message: "" });
      setStatus(content.success);
    } catch (error) {
      setStatus(error.message);
    }
  }

  return (
    <section className="section" id="contact">
      <span className="eyebrow">{content.eyebrow}</span>
      <div className="contact-layout mt-3">
        <div>
          <h2 className="h1 fw-bold">{content.title}</h2>
          <p className="section-lead">{content.text}</p>
        </div>
        <form className="contact-panel" onSubmit={submit}>
          <div className="row g-3">
            <div className="col-md-6"><label className="form-label">{content.name}</label><input className="form-control" value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} required /></div>
            <div className="col-md-6"><label className="form-label">{content.email}</label><input className="form-control" type="email" value={form.email} onChange={event => setForm({ ...form, email: event.target.value })} required /></div>
            <div className="col-12"><label className="form-label">{content.subject}</label><input className="form-control" value={form.subject} onChange={event => setForm({ ...form, subject: event.target.value })} /></div>
            <div className="col-12"><label className="form-label">{content.message}</label><textarea className="form-control" rows="5" value={form.message} onChange={event => setForm({ ...form, message: event.target.value })} required></textarea></div>
            <div className="col-12 d-flex align-items-center justify-content-between gap-3 flex-wrap"><button className="primary-btn" type="submit">{content.button}</button><span className="muted">{status}</span></div>
          </div>
        </form>
      </div>
    </section>
  );
}

function Footer({ content }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div><strong>Vahid-dev</strong><div className="muted">{content.text}</div></div>
        <div className="socials">
          <a className="icon-btn" title="Instagram" href="#contact"><Icon name="instagram" /></a>
          <a className="icon-btn" title="LinkedIn" href="#contact"><Icon name="linkedin" /></a>
          <a className="icon-btn" title="GitHub" href="#contact"><Icon name="github" /></a>
        </div>
      </div>
    </footer>
  );
}

function LiveChat({ content }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [chatId, setChatId] = useState(localStorage.getItem("vahid-chat-id") || "");
  const [messages, setMessages] = useState([{ from: "bot", text: content.intro }]);

  useEffect(() => {
    setMessages(items => items.length === 1 ? [{ from: "bot", text: content.intro }] : items);
  }, [content.intro]);

  async function submit(event) {
    event.preventDefault();
    const clean = message.trim();
    if (!clean) return;
    setMessages(items => [...items, { from: "visitor", text: clean }]);
    setMessage("");
    try {
      const data = await api("/api/chat", { method: "POST", body: JSON.stringify({ chatId, message: clean }) });
      if (!chatId) {
        setChatId(data.chatId);
        localStorage.setItem("vahid-chat-id", data.chatId);
      }
      setMessages(items => [...items, { from: "bot", text: data.reply }]);
    } catch (error) {
      setMessages(items => [...items, { from: "bot", text: error.message }]);
    }
  }

  return (
    <>
      {open && (
        <section className="chat-window" aria-label={content.title}>
          <div className="chat-head"><strong>{content.title}</strong><button className="icon-btn" type="button" title="Chat bagla" onClick={() => setOpen(false)}><Icon name="close" /></button></div>
          <div className="chat-messages">{messages.map((item, index) => <div className={`bubble ${item.from}`} key={`${item.from}-${index}`}>{item.text}</div>)}</div>
          <form className="chat-form" onSubmit={submit}>
            <input className="form-control" value={message} onChange={event => setMessage(event.target.value)} placeholder={content.placeholder} />
            <button className="primary-btn" type="submit" title="Gonder"><Icon name="send" /></button>
          </form>
        </section>
      )}
      <button className="chat-launcher" type="button" title="Canli chat ac" onClick={() => setOpen(!open)}><Icon name="chat" /></button>
    </>
  );
}

function Login({ onLogin, showSite }) {
  const [role, setRole] = useState("superadmin");
  const [password, setPassword] = useState("super123");
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setError("");
    try {
      const data = await api("/api/login", { method: "POST", body: JSON.stringify({ role, password }) });
      localStorage.setItem("vahid-admin-token", data.token);
      onLogin(data.user);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="admin-view">
      <div className="login-panel">
        <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
          <div><span className="eyebrow mb-1">Admin panel</span><h1 className="h3 fw-bold mb-0">Vahid-dev idare paneli</h1></div>
          <button className="ghost-btn" type="button" onClick={showSite}>Sayt</button>
        </div>
        <form onSubmit={submit}>
          <label className="form-label">Rol</label>
          <select className="form-select mb-3" value={role} onChange={event => { setRole(event.target.value); setPassword(event.target.value === "superadmin" ? "super123" : "admin123"); }}>
            <option value="superadmin">Superadmin</option>
            <option value="admin">Admin</option>
          </select>
          <label className="form-label">Sifre</label>
          <input className="form-control mb-3" type="password" value={password} onChange={event => setPassword(event.target.value)} />
          <button className="primary-btn w-100" type="submit">Daxil ol</button>
          {error && <p className="text-danger mt-3 mb-0">{error}</p>}
          <p className="muted mt-3 mb-0">Demo sifreler: Superadmin <strong>super123</strong>, Admin <strong>admin123</strong>.</p>
        </form>
      </div>
    </div>
  );
}

function AdminPanel({ user, setUser, showSite, updateSiteContent }) {
  const [dashboard, setDashboard] = useState(null);
  const [selectedTab, setSelectedTab] = useState("overview");
  const [replyText, setReplyText] = useState("");
  const [contentDraft, setContentDraft] = useState("");
  const [contentStatus, setContentStatus] = useState("");
  const isSuper = user?.role === "superadmin";

  async function load() {
    const data = await api("/api/admin/dashboard");
    setDashboard(data);
    setContentDraft(JSON.stringify(data.content, null, 2));
  }

  useEffect(() => { load().catch(() => setUser(null)); }, []);

  async function replyContact(id) {
    if (!replyText.trim()) return;
    await api(`/api/admin/contacts/${id}/reply`, { method: "POST", body: JSON.stringify({ text: replyText }) });
    setReplyText("");
    load();
  }

  async function replyChat(id) {
    if (!replyText.trim()) return;
    await api(`/api/admin/chats/${id}/reply`, { method: "POST", body: JSON.stringify({ text: replyText }) });
    setReplyText("");
    load();
  }

  async function saveContent() {
    setContentStatus("");
    try {
      const parsed = JSON.parse(contentDraft);
      const data = await api("/api/admin/content", { method: "PATCH", body: JSON.stringify({ content: parsed }) });
      updateSiteContent(data.content);
      setDashboard({ ...dashboard, content: data.content });
      setContentDraft(JSON.stringify(data.content, null, 2));
      setContentStatus("Sehife yenilendi.");
    } catch (error) {
      setContentStatus(error.message);
    }
  }

  function logout() {
    localStorage.removeItem("vahid-admin-token");
    setUser(null);
  }

  if (!dashboard) return <div className="admin-view"><div className="login-panel">Admin panel yuklenir...</div></div>;

  return (
    <div className="admin-view app-shell">
      <div className="section py-0">
        <div className="d-flex justify-content-between align-items-center gap-3 flex-wrap mb-4">
          <div><span className="eyebrow mb-1">{user.role}</span><h1 className="h2 fw-bold mb-0">Admin Panel</h1></div>
          <div className="d-flex gap-2"><button className="ghost-btn" type="button" onClick={showSite}>Sayta qayit</button><button className="ghost-btn" type="button" onClick={logout}>Cixis</button></div>
        </div>
        <div className="admin-grid">
          <aside className="admin-card">
            <button className={`ghost-btn w-100 mb-2 ${selectedTab === "overview" ? "border-info" : ""}`} onClick={() => setSelectedTab("overview")}>Statistika</button>
            <button className={`ghost-btn w-100 mb-2 ${selectedTab === "contacts" ? "border-info" : ""}`} onClick={() => setSelectedTab("contacts")}>Elaqe ({dashboard.contacts.length})</button>
            <button className={`ghost-btn w-100 mb-2 ${selectedTab === "chats" ? "border-info" : ""}`} onClick={() => setSelectedTab("chats")}>Live chat ({dashboard.chats.length})</button>
            {isSuper && <button className={`ghost-btn w-100 mb-2 ${selectedTab === "content" ? "border-info" : ""}`} onClick={() => setSelectedTab("content")}>Section/CV/Dizayn</button>}
            <p className="muted mt-3 mb-0">Superadmin layiheleri, CV-ni, tecrube/tehsil hisselerini, bacariqlari, bot cavablarini ve section dizaynini JSON ile deyisir.</p>
          </aside>
          <main className="admin-card">
            {selectedTab === "overview" && (
              <>
                <h2 className="h4 fw-bold">Sehife statistikasi</h2>
                <div className="stats-grid mt-3">
                  <div className="stat"><strong>{dashboard.analytics.totalVisits}</strong><span>Umumi giris</span></div>
                  <div className="stat"><strong>{dashboard.analytics.uniqueVisitors}</strong><span>Unikal ziyaretci</span></div>
                  <div className="stat"><strong>{dashboard.contacts.length}</strong><span>Elaqe mesaji</span></div>
                  <div className="stat"><strong>{dashboard.chats.length}</strong><span>Chat sohbeti</span></div>
                </div>
              </>
            )}
            {selectedTab === "contacts" && (
              <>
                <h2 className="h4 fw-bold">Elaqe mesajlari</h2>
                <div className="message-list mt-3">
                  {dashboard.contacts.map(contact => (
                    <article className="message-item" key={contact.id}>
                      <div className="d-flex justify-content-between gap-3 flex-wrap"><strong>{contact.name} - {contact.subject}</strong><span className="badge badge-soft">{contact.status}</span></div>
                      <p className="muted mb-2">{contact.email}</p><p>{contact.message}</p>
                      {contact.replies.map(reply => <p className="muted mb-1" key={reply.id}><strong>{reply.author}:</strong> {reply.text}</p>)}
                      <textarea className="form-control my-2" rows="2" placeholder="Cavab yaz" value={replyText} onChange={event => setReplyText(event.target.value)}></textarea>
                      <button className="primary-btn" onClick={() => replyContact(contact.id)}>Cavabla</button>
                    </article>
                  ))}
                  {!dashboard.contacts.length && <p className="muted">Hele elaqe mesaji yoxdur.</p>}
                </div>
              </>
            )}
            {selectedTab === "chats" && (
              <>
                <h2 className="h4 fw-bold">Live chat mesajlari</h2>
                <p className="muted">Bot cavablari content JSON daxilinde <strong>chat.answers</strong> bolmesinden idare olunur.</p>
                <div className="message-list mt-3">
                  {dashboard.chats.map(chat => (
                    <article className="message-item" key={chat.id}>
                      <div className="d-flex justify-content-between gap-3 flex-wrap"><strong>{chat.visitorName}</strong><span className="badge badge-soft">{chat.status}</span></div>
                      {chat.messages.map(item => <p className="mb-1" key={item.id}><strong>{item.from}:</strong> {item.text}</p>)}
                      <textarea className="form-control my-2" rows="2" placeholder="Chat cavabi yaz" value={replyText} onChange={event => setReplyText(event.target.value)}></textarea>
                      <button className="primary-btn" onClick={() => replyChat(chat.id)}>Cavabla</button>
                    </article>
                  ))}
                  {!dashboard.chats.length && <p className="muted">Hele live chat mesaji yoxdur.</p>}
                </div>
              </>
            )}
            {selectedTab === "content" && isSuper && (
              <>
                <h2 className="h4 fw-bold">Sehifenin istenilen section-unu deyis</h2>
                <p className="muted">Burada layiheni elave etmek ucun <strong>projects.items</strong>, tecrube/tehsil ucun <strong>experience</strong>, bacariqlar ucun <strong>skillsSection.items</strong>, CV ucun <strong>cv</strong>, bot ucun <strong>chat.answers</strong>, dizayn ucun <strong>design</strong> bolmesini redakte et.</p>
                <textarea className="form-control admin-json-editor" value={contentDraft} onChange={event => setContentDraft(event.target.value)} spellCheck="false"></textarea>
                <div className="d-flex align-items-center gap-3 flex-wrap mt-3"><button className="primary-btn" type="button" onClick={saveContent}>Yadda saxla</button><span className="muted">{contentStatus}</span></div>
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [dark, setDark] = useState(localStorage.getItem("vahid-theme") === "dark");
  const [route, setRoute] = useState(location.pathname === "/admin" || location.hash === "#admin" ? "admin" : "site");
  const [user, setUser] = useState(null);
  const [content, setContent] = useState(fallbackContent);

  useEffect(() => {
    document.body.classList.toggle("dark", dark);
    localStorage.setItem("vahid-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    api("/api/site").then(data => setContent(mergeContent(data.content))).catch(() => setContent(fallbackContent));
    if (location.pathname !== "/admin" && location.hash !== "#admin") {
      let visitorId = localStorage.getItem("vahid-visitor-id");
      if (!visitorId) {
        visitorId = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
        localStorage.setItem("vahid-visitor-id", visitorId);
      }
      api("/api/visit", { method: "POST", body: JSON.stringify({ visitorId }) }).catch(() => {});
    }
    const token = localStorage.getItem("vahid-admin-token");
    if (token) api("/api/admin/me").then(setUser).catch(() => localStorage.removeItem("vahid-admin-token"));
  }, []);

  const showSite = () => {
    history.replaceState(null, "", "/");
    setRoute("site");
  };

  if (route === "admin") {
    return user
      ? <AdminPanel user={user} setUser={setUser} showSite={showSite} updateSiteContent={next => setContent(mergeContent(next))} />
      : <Login onLogin={setUser} showSite={showSite} />;
  }

  return <HomePage content={mergeContent(content)} dark={dark} setDark={setDark} />;
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
