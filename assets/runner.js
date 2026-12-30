/* Runs solutions. JavaScript and TypeScript run in this browser.
   Java and C++ are compiled by Compiler Explorer (godbolt.org). */
const Runner = (() => {
  const LANGS = { js: "JavaScript", ts: "TypeScript", java: "Java", cpp: "C++" };
  const TYPES = {
    ts: { int: "number", bool: "boolean", string: "string", "int[]": "number[]", "string[]": "string[]" },
    java: { int: "int", bool: "boolean", string: "String", "int[]": "int[]", "string[]": "String[]" },
    cpp: { int: "int", bool: "bool", string: "string", "int[]": "vector<int>", "string[]": "vector<string>" }
  };
  const BLANK = {
    java: { int: "0", bool: "false", string: '""', "int[]": "new int[]{}", "string[]": "new String[]{}" },
    cpp: { int: "0", bool: "false", string: '""', "int[]": "{}", "string[]": "{}" }
  };
  const indent = (text, n) => text.split("\n").map(l => " ".repeat(n) + l).join("\n");

  function wrap(p, lang, body) {
    const t = TYPES[lang];
    if (lang === "js") return `function ${p.fn}(${p.params.map(a => a[0]).join(", ")}) {\n${indent(body, 2)}\n}`;
    if (lang === "ts") return `function ${p.fn}(${p.params.map(([n, y]) => `${n}: ${t[y]}`).join(", ")}): ${t[p.returns]} {\n${indent(body, 2)}\n}`;
    const sig = `${t[p.returns]} ${p.fn}(${p.params.map(([n, y]) => `${t[y]} ${n}`).join(", ")})`;
    if (lang === "java") return `class Solution {\n  static ${sig} {\n${indent(body, 4)}\n  }\n}`;
    return `${sig} {\n${indent(body, 2)}\n}`;
  }
  const starter = (p, lang) => wrap(p, lang,
    lang === "java" || lang === "cpp" ? `// write your code here\nreturn ${BLANK[lang][p.returns]};` : "// write your code here\n");
  const solution = (p, lang) => wrap(p, lang, p.body[lang === "ts" ? "js" : lang]);

  function literal(value, type, lang) {
    if (type === "int[]" || type === "string[]") {
      const items = value.map(v => JSON.stringify(v)).join(", ");
      return lang === "java" ? `new ${TYPES.java[type]}{${items}}` : `${TYPES.cpp[type]}{${items}}`;
    }
    return type === "string" && lang === "cpp" ? `string(${JSON.stringify(value)})` : JSON.stringify(value);
  }

  function program(p, lang, code) {
    const t = TYPES[lang];
    const tests = p.tests.map(([args, expected], i) => {
      const decl = args.map((a, k) => `${t[p.params[k][1]]} a${k} = ${literal(a, p.params[k][1], lang)};`).join(" ");
      const call = `${lang === "java" ? "Solution." : ""}${p.fn}(${args.map((_, k) => "a" + k).join(", ")})`;
      const want = literal(expected, p.returns, lang);
      if (lang === "java") {
        const eq = p.returns.endsWith("[]") ? "Arrays.equals(got, want)" : p.returns === "string" ? "want.equals(got)" : "got == want";
        const show = p.returns.endsWith("[]") ? "Arrays.toString(got)" : "String.valueOf(got)";
        return `    try { ${decl} ${t[p.returns]} got = ${call}; ${t[p.returns]} want = ${want};\n      System.out.println("\\n@@${i}|" + (${eq} ? 1 : 0) + "|" + ${show}); }\n    catch (Throwable e) { System.out.println("\\n@@${i}|0|" + e); }`;
      }
      return `  { ${decl} ${t[p.returns]} got = ${call}; ${t[p.returns]} want = ${want};\n    cout << "\\n@@${i}|" << (got == want ? 1 : 0) << "|"; show(got); cout << endl; }`;
    }).join("\n");
    if (lang === "java") return `import java.util.*;\nimport java.util.stream.*;\n${code}\nclass Main {\n  public static void main(String[] args) {\n${tests}\n  }\n}\n`;
    return `#include <algorithm>\n#include <cctype>\n#include <climits>\n#include <iostream>\n#include <map>\n#include <numeric>\n#include <set>\n#include <stack>\n#include <string>\n#include <unordered_map>\n#include <unordered_set>\n#include <vector>\nusing namespace std;\n${code}\ntemplate <class T> void show(const T& v) { cout << boolalpha << v; }\ntemplate <class T> void show(const vector<T>& v) { cout << "["; for (size_t i = 0; i < v.size(); i++) { if (i) cout << ", "; cout << v[i]; } cout << "]"; }\nint main() {\n${tests}\n}\n`;
  }

  async function remote(p, lang, code) {
    const compiler = lang === "java" ? "java2102" : "g142";
    let res;
    try {
      res = await fetch(`https://godbolt.org/api/compiler/${compiler}/compile`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ source: program(p, lang, code), options: { filters: { execute: true }, compilerOptions: { executorRequest: true } } }),
        signal: AbortSignal.timeout(45000)
      });
    } catch { return { error: "Could not reach the online compiler. Check your connection and try again." }; }
    if (!res.ok) return { error: res.status === 429 ? "The free compiler is busy. Wait a minute and try again." : `The online compiler returned an error (${res.status}).` };
    const data = await res.json();
    const text = list => (list || []).map(l => l.text).join("\n").replace(/\u001b\[[0-9;]*[A-Za-z]/g, "");
    if (data.didExecute === false) return { error: "Compile error:\n" + (text(data.buildResult?.stderr) || text(data.stderr) || "see your code") };
    const lines = text(data.stdout).split("\n");
    const results = p.tests.map(([args, expected], i) => {
      const line = lines.find(l => l.startsWith(`@@${i}|`));
      const [, ok, ...got] = line ? line.split("|") : [];
      return { ok: ok === "1", args: JSON.stringify(args), expected: JSON.stringify(expected), got: line ? got.join("|") : "no result (crash or time limit)" };
    });
    const log = lines.filter(l => l && !l.startsWith("@@")).join("\n");
    return { results, log: [log, text(data.stderr)].filter(Boolean).join("\n") };
  }

  let tsLoading;
  function loadTs() {
    if (window.ts) return Promise.resolve();
    return tsLoading ||= new Promise((ok, fail) => {
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/typescript@5.6.3/lib/typescript.js";
      s.onload = ok;
      s.onerror = () => { tsLoading = null; s.remove(); fail(); };
      document.head.append(s);
    });
  }

  // A worker keeps an endless loop from freezing the page.
  const WORKER = `onmessage = async ({ data }) => {
    const { code, call, tests } = data;
    const show = v => JSON.stringify(v, (k, x) =>
      x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).sort()) : x);
    const logs = [];
    console.log = (...a) => { if (logs.length < 50) logs.push(a.map(x => typeof x === 'string' ? x : show(x)).join(' ')); };
    try {
      const fn = new Function(code + '\\n;return ' + call + ';')();
      const results = [];
      for (const [args, expected] of tests) {
        try {
          const got = await fn(...structuredClone(args));
          results.push({ ok: show(got) === show(expected), args: show(args), expected: show(expected), got: String(show(got)) });
        } catch (e) {
          results.push({ ok: false, args: show(args), expected: show(expected), got: 'Error: ' + e.message });
        }
      }
      postMessage({ results, log: logs.join('\\n') });
    } catch (e) { postMessage({ error: e.message }); }
  };`;
  let workerUrl;

  function local(p, code) {
    workerUrl ||= URL.createObjectURL(new Blob([WORKER], { type: "text/javascript" }));
    return new Promise(resolve => {
      const worker = new Worker(workerUrl);
      const done = value => { clearTimeout(timer); worker.terminate(); resolve(value); };
      const timer = setTimeout(() => done({ error: "Stopped after 3 seconds. Check for an endless loop." }), 3000);
      worker.onmessage = e => done(e.data);
      worker.postMessage({ code, call: p.fn, tests: p.tests });
    });
  }

  async function run(p, lang, code) {
    if (lang === "java" || lang === "cpp") return remote(p, lang, code);
    if (lang === "ts") {
      try { await loadTs(); } catch { return { error: "Could not load the TypeScript compiler. Check your connection." }; }
      code = window.ts.transpileModule(code, { compilerOptions: { target: window.ts.ScriptTarget.ES2022 } }).outputText;
    }
    return local(p, code);
  }

  function report({ error, results, log }) {
    if (error) return `<span class="bad">${esc(error)}</span>`;
    const passed = results.filter(r => r.ok).length;
    return `<strong class="${passed === results.length ? "good" : "bad"}">${passed} of ${results.length} tests passed</strong>\n` +
      results.map(r => `<span class="${r.ok ? "good" : "bad"}">${r.ok ? "✔" : "✘"}</span> input ${esc(r.args)} → expected ${esc(r.expected)}${r.ok ? "" : ", got " + esc(r.got)}`).join("\n") +
      (log ? `\n\nConsole:\n${esc(log)}` : "");
  }
  const passed = out => !out.error && out.results.every(r => r.ok);

  // Tab inserts spaces in code editors; Escape then Tab moves focus away.
  let escaped = false;
  document.addEventListener("keydown", e => {
    const el = e.target;
    if (!el.matches?.("textarea.code")) return;
    if (e.key === "Escape") { escaped = true; return; }
    if (e.key === "Tab" && !e.shiftKey && !escaped) {
      e.preventDefault();
      el.setRangeText("  ", el.selectionStart, el.selectionEnd, "end");
      el.dispatchEvent(new Event("input", { bubbles: true }));
    }
    escaped = false;
  });

  return { LANGS, starter, solution, run, report, passed };
})();
