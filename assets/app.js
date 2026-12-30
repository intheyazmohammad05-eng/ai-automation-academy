/* Shared header, footer, theme, saved progress (localStorage only) and helpers. */
const Store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem("aaa." + key)) ?? fallback; }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem("aaa." + key, JSON.stringify(value)); }
    catch { alert("Your browser blocked saving. Progress will be lost when you close the page."); }
  },
  // One entry per activity per day, so repeating a click does not inflate the calendar.
  log(what) {
    const all = Store.get("activity", {});
    (all[localDate()] ||= {})[what] = 1;
    Store.set("activity", all);
  }
};

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function localDate(d = new Date()) {
  return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function download(name, text, type) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// Prefix formula characters so cell text is not executed by spreadsheet apps.
function csv(rows) {
  const cell = v => `"${String(v).replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
  return "\uFEFF" + rows.map(r => r.map(cell).join(",")).join("\r\n");
}

(function () {
  const pages = [
    ["index.html", "Home"], ["learn.html", "Learn"], ["tracker.html", "Tracker"],
    ["challenges.html", "Code"], ["interview.html", "Interview"], ["projects.html", "Projects"],
    ["career.html", "Career"], ["istqb.html", "ISTQB"]
  ];
  const here = location.pathname.split("/").pop() || "index.html";
  const theme = Store.get("theme", matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  document.documentElement.dataset.theme = theme;

  const header = document.createElement("header");
  header.innerHTML = `<div class="bar">
    <a class="brand" href="index.html"><span class="logo">&lt;/&gt;</span> AI Automation Academy</a>
    <button id="menu" aria-label="Open menu" aria-expanded="false">☰</button>
    <nav>${pages.map(([h, t]) => `<a href="${h}"${h === here ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
    <button id="theme" aria-label="Switch light or dark theme">◐</button></div>`;
  document.body.prepend(header);

  const footer = document.createElement("footer");
  footer.textContent = "Free for everyone. Your progress is saved only in this browser. Videos, external tools and certification exams have their own terms and fees.";
  document.body.append(footer);

  header.querySelector("#theme").onclick = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    Store.set("theme", next);
  };
  header.querySelector("#menu").onclick = e => {
    const open = header.querySelector("nav").classList.toggle("open");
    e.target.setAttribute("aria-expanded", open);
  };
})();
