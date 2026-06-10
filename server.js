const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const PORT = process.env.PORT || 4000;
const ROOT = __dirname;
const PUBLIC_DIR = path.join(ROOT, "public");
const DATA_DIR = path.join(ROOT, "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

const users = [
  { id: "u-superadmin", name: "Super Admin", role: "superadmin", password: "super123" },
  { id: "u-admin", name: "Admin", role: "admin", password: "admin123" }
];

const sessions = new Map();

const defaultContent = {
  nav: {
    about: "Haqqimda",
    skills: "Bacariqlar",
    experience: "Tecrube",
    cv: "CV",
    projects: "Layiheler",
    contact: "Elaqe"
  },
  hero: {
    eyebrow: "3 il tecrube",
    title: "Veb, mobil ve admin sistemleri hazirlayan full-stack developer.",
    subtitle: "Vahid-dev React, Node.js, ASP.NET Core, verilenenler bazalari ve muasir UI aletleri ile responsive frontend, tehlukesiz backend ve praktik admin paneller hazirlayir.",
    primaryButton: "Layiheye basla",
    secondaryButton: "CV-ye bax",
    portraitLabel: "Pixel profil"
  },
  design: {
    projectLayout: "grid",
    projectTone: "arcade",
    avatarStyle: "pixel"
  },
  stats: [
    { value: "3+", label: "Il tecrube" },
    { value: "21", label: "Texniki bacariq" },
    { value: "2", label: "Admin rolu" },
    { value: "24/7", label: "Chat bot" }
  ],
  about: {
    eyebrow: "Haqqimda",
    title: "Genis texniki biliklere sahib praktik developer profili.",
    text: "Bacariqlar real mehsul hazirlama mentiqi ile qruplasdirilib: evvel interfeys, sonra API ve data, daha sonra mobil tetbiq ve versiya idareetmesi."
  },
  skillsSection: {
    eyebrow: "Bacariqlarim",
    title: "Proqramlasdirma dilleri ve texnologiyalar",
    text: "Bacariqlar simvol formasinda gosterilir ki, HR ve musteriler stack-i tez oxuya bilsin.",
    items: [
      { symbol: "<>", name: "HTML" },
      { symbol: "#", name: "CSS / SCSS" },
      { symbol: "JS", name: "JavaScript" },
      { symbol: "JQ", name: "jQuery" },
      { symbol: "AJ", name: "AJAX & Fetch" },
      { symbol: "R", name: "React" },
      { symbol: "RN", name: "React Native" },
      { symbol: "TS", name: "TypeScript" },
      { symbol: "N", name: "Node.js" },
      { symbol: "C#", name: "C# / ASP.NET Core" },
      { symbol: "DB", name: "MongoDB / MSSQL / MySQL" },
      { symbol: "F", name: "Flutter / Dart" },
      { symbol: "G", name: "Git / GitHub" },
      { symbol: "TW", name: "Tailwind CSS" },
      { symbol: "B", name: "Bootstrap" }
    ]
  },
  experience: {
    eyebrow: "Tecrube ve tehsil",
    title: "Is tecrubem ve tehsilim",
    experiences: [
      { role: "Full-stack Developer", company: "Freelance / Musteri layiheleri", period: "2023 - 2026", text: "React, Node.js, ASP.NET Core ve database ile portfolio, dashboard, admin panel ve API layiheleri." },
      { role: "Frontend Developer", company: "Web layiheler", period: "2022 - 2023", text: "HTML, SCSS, JavaScript, jQuery, Bootstrap, Tailwind CSS ve React ile responsive interfeysler." }
    ],
    education: [
      { school: "Proqramlasdirma ve web development", degree: "Praktiki tehsil ve layihe esasli inkisaf", period: "Davam edir" }
    ]
  },
  projects: {
    eyebrow: "Layiheler",
    title: "Secilmis layihe istiqametleri",
    text: "Superadmin buradan oz real layihelerini elave ede biler. Deyisiklik esas sehifede derhal gorunur.",
    items: [
      { title: "SaaS Admin Panel", text: "Rol esasli dashboard, analitika, API inteqrasiyasi, profil idaresi ve reusable React komponentleri.", tags: ["React", "Node.js", "Tailwind"], link: "#" },
      { title: "E-ticaret API Platformasi", text: "Mehsul, sifaris, login ve admin axinlari ucun Node.js ve database esasli backend.", tags: ["Express", "MongoDB", "Fetch"], link: "#" },
      { title: "Mobil Musteri Tetbiqi", text: "React Native ve Flutter ile suretli, seliqeli ve API ile isleyen cross-platform mobil tetbiq.", tags: ["React Native", "Flutter", "TypeScript"], link: "#" }
    ]
  },
  cv: {
    eyebrow: "CV",
    title: "HR ucun CV ve professional profil",
    summary: "3 il tecrubeli full-stack developer. React, Node.js, ASP.NET Core, mobil tetbiqler ve admin paneller uzre real layiheler hazirlayir.",
    viewButton: "CV-ye bax",
    downloadButton: "PDF yukle",
    addButton: "Add to CV",
    desktopButton: "Desktop app yukle",
    modalTitle: "Vahid-dev CV",
    experienceTitle: "Tecrube",
    educationTitle: "Tehsil",
    skillsTitle: "Bacariqlar",
    pdfFileName: "vahid-dev-cv.pdf"
  },
  faq: {
    eyebrow: "FAQ",
    title: "Tez-tez verilen suallar",
    items: [
      ["Hansi layiheler uygundur?", "Portfolio sayt, landing page, admin panel, API backend, dashboard ve mobil tetbiqler uygundur."],
      ["Admin panelden dizayn deyismek olur?", "Beli. Superadmin content JSON daxilinde bolmeleri, layiheleri, CV-ni, bacariqlari ve dizayn secimlerini deyise bilir."],
      ["HR CV-ni gore biler?", "Beli. Sehifede CV penceresi acilir ve PDF kimi yuklemek olur."],
      ["Bot admin online olmayanda cavab verir?", "Beli. Bot adminin yazdigi acar soz ve cavab bazasina gore cavab verir."]
    ]
  },
  contact: {
    eyebrow: "Elaqe",
    title: "Layihe ucun mesaj gonder.",
    text: "Bu forma birbasa admin panele dusur. Admin ve Superadmin mesaji gorub cavablandira biler.",
    name: "Ad",
    email: "Email",
    subject: "Movzu",
    message: "Mesaj",
    button: "Mesaj gonder",
    sending: "Gonderilir...",
    success: "Mesaj admin panele gonderildi."
  },
  footer: {
    text: "Portfolio, backend, mobil tetbiq ve admin panel hazirlanmasi."
  },
  chat: {
    title: "Canli chat",
    intro: "Salam, men Vahid-dev botuyam. Layihe, qiymet, React, backend, CV ve mobil tetbiq haqqinda sual vere bilersiniz.",
    placeholder: "Sualinizi yazin",
    fallback: "Mesajiniz qeyd olundu. Admin online olmasa bele, men ilkin cavab verirem. Layihe novu, funksiyalar ve deadline yazsaniz, daha deqiq yonlendire bilerem.",
    answers: [
      { keywords: ["qiym", "budc", "price", "cost"], reply: "Qiymet layihenin hecmine gore deyisir. Sehife sayi, funksiyalar ve deadline yazilsa, Vahid-dev daha deqiq teklif hazirlaya biler." },
      { keywords: ["react", "frontend", "front"], reply: "Beli, React ile responsive interfeys, komponent strukturu, Tailwind CSS, Bootstrap ve API inteqrasiyasi hazirlana biler." },
      { keywords: ["backend", "api", "node", "server", "asp"], reply: "Backend ucun Node.js, Express, ASP.NET Core, login sistemi, rol icazeleri, REST API ve database inteqrasiyasi mumkundur." },
      { keywords: ["mobil", "mobile", "flutter", "react native"], reply: "Mobil tetbiqler React Native ve ya Flutter ile hazirlana biler. Secim dizayn, performans ve vaxt telebine gore edilir." },
      { keywords: ["cv", "hr", "tecrube", "tehsil"], reply: "CV bolmesinde tecrube, tehsil, bacariqlar ve PDF yukleme var. HR-lar CV-ye sehifede baxa ve yukleye biler." },
      { keywords: ["desktop", "app", "application"], reply: "Desktop app bolmesinden C# Windows Forms source paketini yuklemek olar. Bu paket portfolio CV viewer demo app kimidir." }
    ]
  }
};

const defaultDb = {
  contacts: [],
  chats: [],
  analytics: { totalVisits: 0, uniqueVisitors: [] },
  content: defaultContent,
  profile: {
    name: "Vahid-dev",
    title: "Full-stack Developer",
    experience: "3 years",
    location: "Remote-ready",
    email: "hello@vahid.dev",
    socials: {
      instagram: "https://instagram.com/vahid.dev",
      linkedin: "https://linkedin.com/in/vahid-dev",
      github: "https://github.com/vahid-dev"
    }
  }
};

function mergeContent(content = {}) {
  return {
    ...defaultContent,
    ...content,
    nav: { ...defaultContent.nav, ...(content.nav || {}) },
    hero: { ...defaultContent.hero, ...(content.hero || {}) },
    design: { ...defaultContent.design, ...(content.design || {}) },
    about: { ...defaultContent.about, ...(content.about || {}) },
    skillsSection: { ...defaultContent.skillsSection, ...(content.skillsSection || {}) },
    experience: { ...defaultContent.experience, ...(content.experience || {}) },
    projects: { ...defaultContent.projects, ...(content.projects || {}) },
    cv: { ...defaultContent.cv, ...(content.cv || {}) },
    faq: { ...defaultContent.faq, ...(content.faq || {}) },
    contact: { ...defaultContent.contact, ...(content.contact || {}) },
    footer: { ...defaultContent.footer, ...(content.footer || {}) },
    chat: { ...defaultContent.chat, ...(content.chat || {}) }
  };
}

function ensureDb() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_FILE)) fs.writeFileSync(DB_FILE, JSON.stringify(defaultDb, null, 2));
}

function readDb() {
  ensureDb();
  const db = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
  db.contacts = db.contacts || [];
  db.chats = db.chats || [];
  db.analytics = db.analytics || { totalVisits: 0, uniqueVisitors: [] };
  db.analytics.uniqueVisitors = db.analytics.uniqueVisitors || [];
  db.profile = { ...defaultDb.profile, ...(db.profile || {}), socials: { ...defaultDb.profile.socials, ...((db.profile || {}).socials || {}) } };
  db.content = mergeContent(db.content);
  return db;
}

function writeDb(db) {
  ensureDb();
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

function sendJson(res, status, data) {
  const payload = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(payload)
  });
  res.end(payload);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", chunk => {
      body += chunk;
      if (body.length > 1_000_000) {
        req.destroy();
        reject(new Error("Request body is too large"));
      }
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(error);
      }
    });
  });
}

function getCurrentUser(req) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  const session = sessions.get(token);
  if (!session) return null;
  return users.find(user => user.id === session.userId) || null;
}

function requireUser(req, res) {
  const user = getCurrentUser(req);
  if (!user) sendJson(res, 401, { error: "Giris teleb olunur." });
  return user;
}

function requireSuperadmin(req, res) {
  const user = requireUser(req, res);
  if (!user) return null;
  if (user.role !== "superadmin") {
    sendJson(res, 403, { error: "Bu bolmeni yalniz Superadmin deyise biler." });
    return null;
  }
  return user;
}

function botReply(message, content) {
  const text = String(message || "").toLowerCase();
  const answers = ((content.chat || {}).answers || []);
  const match = answers.find(item => (item.keywords || []).some(keyword => text.includes(String(keyword).toLowerCase())));
  return match ? match.reply : (content.chat.fallback || defaultContent.chat.fallback);
}

function pdfEscape(value) {
  return String(value || "").replace(/[^\x20-\x7E]/g, "").replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function makeCvPdf(content) {
  const cv = content.cv;
  const experience = content.experience;
  const skills = content.skillsSection;
  const lines = [
    "Vahid-dev CV",
    cv.summary,
    "",
    experience.title,
    ...(experience.experiences || []).flatMap(item => [`${item.role} - ${item.company}`, `${item.period}: ${item.text}`]),
    "",
    "Tehsil",
    ...(experience.education || []).map(item => `${item.school} - ${item.degree} (${item.period})`),
    "",
    skills.title,
    ...(skills.items || []).map(item => `${item.symbol} ${item.name}`)
  ].slice(0, 44);
  const streamLines = ["BT", "/F1 12 Tf", "50 790 Td"];
  lines.forEach((line, index) => {
    if (index > 0) streamLines.push("0 -18 Td");
    streamLines.push(`(${pdfEscape(line)}) Tj`);
  });
  streamLines.push("ET");
  const stream = streamLines.join("\n");
  const objects = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >> endobj",
    "4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj",
    `5 0 obj << /Length ${Buffer.byteLength(stream)} >> stream\n${stream}\nendstream endobj`
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach(object => {
    offsets.push(Buffer.byteLength(pdf));
    pdf += `${object}\n`;
  });
  const xref = Buffer.byteLength(pdf);
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach(offset => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return Buffer.from(pdf, "binary");
}

function mimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".jsx": "text/babel; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".zip": "application/zip",
    ".cs": "text/plain; charset=utf-8",
    ".csproj": "text/xml; charset=utf-8"
  }[ext] || "application/octet-stream";
}

function serveStatic(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const cleanPath = decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname);
  const filePath = path.normalize(path.join(PUBLIC_DIR, cleanPath));
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  fs.readFile(filePath, (error, content) => {
    if (error) {
      fs.readFile(path.join(PUBLIC_DIR, "index.html"), (indexError, indexContent) => {
        if (indexError) {
          res.writeHead(404);
          res.end("Not found");
          return;
        }
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(indexContent);
      });
      return;
    }
    res.writeHead(200, { "Content-Type": mimeType(filePath) });
    res.end(content);
  });
}

async function handleApi(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const db = readDb();

  try {
    if (req.method === "GET" && (url.pathname === "/api/profile" || url.pathname === "/api/site")) {
      sendJson(res, 200, { profile: db.profile, content: db.content });
      return;
    }

    if (req.method === "POST" && url.pathname === "/api/visit") {
      const body = await readBody(req);
      const visitorId = String(body.visitorId || crypto.randomUUID());
      db.analytics.totalVisits += 1;
      if (!db.analytics.uniqueVisitors.includes(visitorId)) db.analytics.uniqueVisitors.push(visitorId);
      writeDb(db);
      sendJson(res, 200, { ok: true, visitorId, analytics: { totalVisits: db.analytics.totalVisits, uniqueVisitors: db.analytics.uniqueVisitors.length } });
      return;
    }

    if (req.method === "GET" && url.pathname === "/api/cv.pdf") {
      const pdf = makeCvPdf(db.content);
      res.writeHead(200, {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${db.content.cv.pdfFileName || "vahid-dev-cv.pdf"}"`,
        "Content-Length": pdf.length
      });
      res.end(pdf);
      return;
    }

    if (req.method === "POST" && url.pathname === "/api/contact") {
      const body = await readBody(req);
      const contact = {
        id: crypto.randomUUID(),
        name: String(body.name || "").trim(),
        email: String(body.email || "").trim(),
        subject: String(body.subject || "Portfolio sorgusu").trim(),
        message: String(body.message || "").trim(),
        status: "new",
        replies: [],
        createdAt: new Date().toISOString()
      };
      if (!contact.name || !contact.email || !contact.message) {
        sendJson(res, 400, { error: "Ad, email ve mesaj teleb olunur." });
        return;
      }
      db.contacts.unshift(contact);
      writeDb(db);
      sendJson(res, 201, { ok: true, contact });
      return;
    }

    if (req.method === "POST" && url.pathname === "/api/chat") {
      const body = await readBody(req);
      const visitorMessage = String(body.message || "").trim();
      if (!visitorMessage) {
        sendJson(res, 400, { error: "Mesaj teleb olunur." });
        return;
      }
      const chatId = body.chatId || crypto.randomUUID();
      let chat = db.chats.find(item => item.id === chatId);
      if (!chat) {
        chat = { id: chatId, visitorName: String(body.visitorName || "Sayt ziyaretcisi").trim(), status: "open", messages: [], createdAt: new Date().toISOString() };
        db.chats.unshift(chat);
      }
      chat.messages.push({ id: crypto.randomUUID(), from: "visitor", text: visitorMessage, createdAt: new Date().toISOString() });
      const reply = botReply(visitorMessage, db.content);
      chat.messages.push({ id: crypto.randomUUID(), from: "bot", text: reply, createdAt: new Date().toISOString() });
      chat.updatedAt = new Date().toISOString();
      writeDb(db);
      sendJson(res, 201, { ok: true, chatId, reply, chat });
      return;
    }

    if (req.method === "POST" && url.pathname === "/api/login") {
      const body = await readBody(req);
      const user = users.find(item => item.role === body.role && item.password === body.password);
      if (!user) {
        sendJson(res, 401, { error: "Rol ve ya sifre yanlisdir." });
        return;
      }
      const token = crypto.randomBytes(32).toString("hex");
      sessions.set(token, { userId: user.id, createdAt: Date.now() });
      sendJson(res, 200, { token, user: { id: user.id, name: user.name, role: user.role } });
      return;
    }

    if (req.method === "GET" && url.pathname === "/api/admin/me") {
      const user = requireUser(req, res);
      if (!user) return;
      sendJson(res, 200, { id: user.id, name: user.name, role: user.role });
      return;
    }

    if (req.method === "GET" && url.pathname === "/api/admin/dashboard") {
      const user = requireUser(req, res);
      if (!user) return;
      sendJson(res, 200, {
        user: { id: user.id, name: user.name, role: user.role },
        contacts: db.contacts,
        chats: db.chats,
        profile: db.profile,
        content: db.content,
        analytics: { totalVisits: db.analytics.totalVisits, uniqueVisitors: db.analytics.uniqueVisitors.length }
      });
      return;
    }

    if (req.method === "POST" && url.pathname.match(/^\/api\/admin\/contacts\/[^/]+\/reply$/)) {
      const user = requireUser(req, res);
      if (!user) return;
      const body = await readBody(req);
      const id = url.pathname.split("/")[4];
      const contact = db.contacts.find(item => item.id === id);
      if (!contact) {
        sendJson(res, 404, { error: "Elaqe mesaji tapilmadi." });
        return;
      }
      contact.replies.push({ id: crypto.randomUUID(), text: String(body.text || "").trim(), author: user.name, role: user.role, createdAt: new Date().toISOString() });
      contact.status = "answered";
      writeDb(db);
      sendJson(res, 200, { ok: true, contact });
      return;
    }

    if (req.method === "PATCH" && url.pathname.match(/^\/api\/admin\/contacts\/[^/]+$/)) {
      const user = requireSuperadmin(req, res);
      if (!user) return;
      const body = await readBody(req);
      const id = url.pathname.split("/")[4];
      const contact = db.contacts.find(item => item.id === id);
      if (!contact) {
        sendJson(res, 404, { error: "Elaqe mesaji tapilmadi." });
        return;
      }
      contact.status = body.status || contact.status;
      writeDb(db);
      sendJson(res, 200, { ok: true, contact });
      return;
    }

    if (req.method === "POST" && url.pathname.match(/^\/api\/admin\/chats\/[^/]+\/reply$/)) {
      const user = requireUser(req, res);
      if (!user) return;
      const body = await readBody(req);
      const id = url.pathname.split("/")[4];
      const chat = db.chats.find(item => item.id === id);
      if (!chat) {
        sendJson(res, 404, { error: "Chat tapilmadi." });
        return;
      }
      chat.messages.push({ id: crypto.randomUUID(), from: user.role, text: String(body.text || "").trim(), createdAt: new Date().toISOString() });
      chat.updatedAt = new Date().toISOString();
      writeDb(db);
      sendJson(res, 200, { ok: true, chat });
      return;
    }

    if (req.method === "PATCH" && url.pathname.match(/^\/api\/admin\/chats\/[^/]+$/)) {
      const user = requireSuperadmin(req, res);
      if (!user) return;
      const body = await readBody(req);
      const id = url.pathname.split("/")[4];
      const chat = db.chats.find(item => item.id === id);
      if (!chat) {
        sendJson(res, 404, { error: "Chat tapilmadi." });
        return;
      }
      chat.status = body.status || chat.status;
      writeDb(db);
      sendJson(res, 200, { ok: true, chat });
      return;
    }

    if (req.method === "PATCH" && url.pathname === "/api/admin/content") {
      const user = requireSuperadmin(req, res);
      if (!user) return;
      const body = await readBody(req);
      db.content = mergeContent(body.content || body);
      writeDb(db);
      sendJson(res, 200, { ok: true, content: db.content });
      return;
    }

    sendJson(res, 404, { error: "API marsrutu tapilmadi." });
  } catch (error) {
    sendJson(res, 500, { error: error.message || "Server error" });
  }
}

ensureDb();

http.createServer((req, res) => {
  if (req.url.startsWith("/api/")) {
    handleApi(req, res);
    return;
  }
  serveStatic(req, res);
}).listen(PORT, () => {
  console.log(`Vahid-dev portfolio is running at http://localhost:${PORT}`);
});
