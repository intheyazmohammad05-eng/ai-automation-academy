# AI Automation Academy

A free website to learn automation testing, from coding basics to interview placement.
Plain HTML, CSS and JavaScript. No build step, no server, no sign-up.

## Pages

| Page | What it has |
|---|---|
| `index.html` | Roadmap and overall progress |
| `learn.html` | Videos, lessons, language examples and a challenge per course |
| `tracker.html` | Activity calendar, progress per skill, goal dates, CSV export, backup |
| `challenges.html` | Coding problems in JavaScript, TypeScript, Java and C++, plus scripting tasks |
| `interview.html` | Question sheet by category and difficulty |
| `projects.html` | Real world practice projects |
| `career.html` | Standup, client communication, ownership, meetings, confidence, placement |
| `istqb.html` | ISTQB Foundation Level preparation and quiz |

## Publish with GitHub Pages

1. Create a **public** repository on GitHub, for example `ai-automation-academy`.
2. In this folder run:

```powershell
git init -b main
git add .
git commit -m "Add AI Automation Academy website"
git remote add origin https://github.com/intheyazmohammad05-eng/ai-automation-academy.git
git push -u origin main
```

3. On GitHub open **Settings > Pages**. Under **Build and deployment** choose
   **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
4. After a minute or two the site is live at
   `https://intheyazmohammad05-eng.github.io/ai-automation-academy/`.

## Edit content

- Lessons: `assets/curriculum.js`
- Coding problems: `assets/challenges.js`
- Interview questions: `assets/interview.js`
- Videos, language examples and course challenges: `assets/extras.js`
- What changes for Java, C++ and Cypress: `assets/paths.js`

## Outside services

- Java and C++ solutions are compiled by the public API of [Compiler Explorer](https://godbolt.org), which is rate limited.
- TypeScript is compiled in the browser using a script from jsDelivr.
- Videos and thumbnails come from YouTube.

Progress is saved in each visitor's own browser. There is no shared database.
