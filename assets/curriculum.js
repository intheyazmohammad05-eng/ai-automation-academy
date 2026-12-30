/* Learning path: shared by the Learn page and the Tracker.
   Each module: weeks = suggested duration at about 2 hours a day.
   Lesson = [id, title, [key points], code example, practice task] */
const CURRICULUM = [
  {
    id: "basics", title: "Programming Basics (JavaScript)", weeks: 3, level: "Beginner",
    goal: "Write small programs with confidence before touching any test tool.",
    links: [["MDN JavaScript Guide", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide"], ["javascript.info", "https://javascript.info/"], ["Java tutorials (if your team uses Java)", "https://dev.java/learn/"]],
    lessons: [
      ["b1", "Variables, types and operators", ["Use const by default and let when the value changes", "Main types: string, number, boolean, null, undefined, object", "Compare with === so types are not silently converted"],
        "const tester = 'Asha';\nlet passed = 18;\nconst total = 20;\nconsole.log(`${tester}: ${(passed / total) * 100}% passed`);", "Print the pass percentage for 3 different test runs."],
      ["b2", "Conditions and loops", ["if / else and switch choose a path", "for...of walks over a list", "Most test data work is looping and checking"],
        "const statuses = ['pass', 'fail', 'pass'];\nfor (const s of statuses) {\n  if (s === 'fail') console.log('Investigate this one');\n}", "Count the pass and fail results in a list."],
      ["b3", "Functions, arrays and objects", ["A function does one job and returns a result", "map, filter, find and reduce replace most manual loops", "Objects model real things: user, order, test case"],
        "const tests = [{ name: 'login', ms: 900 }, { name: 'search', ms: 3200 }];\nconst slow = tests.filter(t => t.ms > 2000).map(t => t.name);\nconsole.log(slow); // ['search']", "Return the names of failed tests from a list of result objects."],
      ["b4", "Async, promises and await", ["Browser and API actions take time, so they return promises", "await pauses until the promise settles", "A missing await is the most common cause of flaky tests"],
        "async function getUser() {\n  const res = await fetch('https://jsonplaceholder.typicode.com/users/1');\n  const user = await res.json();\n  console.log(user.name);\n}\ngetUser();", "Fetch a list of posts and print the first 3 titles."],
      ["b5", "OOP and TypeScript starter", ["Classes group data and actions; page objects are classes", "TypeScript adds types that catch mistakes before the test runs", "Learn interface, class, private and async return types"],
        "class Calculator {\n  private total = 0;\n  add(n: number): this { this.total += n; return this; }\n  get value(): number { return this.total; }\n}\nconsole.log(new Calculator().add(2).add(3).value); // 5", "Create a TestCase class with run() and report() methods."]
    ]
  },
  {
    id: "manual", title: "Manual Testing Foundations", weeks: 2, level: "Beginner",
    goal: "Know what to test and why. Automation only repeats good test design.",
    links: [["ISTQB Glossary", "https://glossary.istqb.org/"], ["Ministry of Testing", "https://www.ministryoftesting.com/"]],
    lessons: [
      ["m1", "SDLC, STLC, Agile and Scrum", ["STLC: plan, analyse, design, set up, execute, close", "Scrum: sprint planning, daily scrum, review, retrospective", "Shift-left means testing starts at requirement time"], "", "Draw the STLC and name one output of each stage."],
      ["m2", "Test design techniques", ["Equivalence partitioning and boundary value analysis", "Decision tables and state transition testing", "Exploratory testing finds what scripts miss"],
        "Field: age, valid 18 to 60\nPartitions: <18 (invalid), 18-60 (valid), >60 (invalid)\nBoundaries: 17, 18, 60, 61", "Design test cases for a password of 8 to 16 characters."],
      ["m3", "Test cases, bug reports and priority", ["A bug report needs title, steps, expected, actual, environment, evidence", "Severity is impact; priority is urgency", "One test case checks one thing"],
        "Title: Checkout: total ignores coupon SAVE10\nSteps: 1. Add item  2. Apply SAVE10  3. Open checkout\nExpected: total reduced by 10%\nActual: total unchanged\nEnv: Chrome 140, QA", "Find a bug on any demo site and write a full report."]
    ]
  },
  {
    id: "tools", title: "Git, Command Line, SQL and Web Basics", weeks: 2, level: "Beginner",
    goal: "Use the everyday tools every automation engineer is expected to know.",
    links: [["Pro Git book", "https://git-scm.com/book"], ["SQLBolt", "https://sqlbolt.com/"], ["MDN HTTP", "https://developer.mozilla.org/en-US/docs/Web/HTTP"]],
    lessons: [
      ["t1", "Git and GitHub workflow", ["Branch, commit, push, open a pull request, review, merge", "Small commits with clear messages", "Never commit passwords or tokens"],
        "git switch -c test/login\ngit add .\ngit commit -m \"Add login tests\"\ngit push -u origin test/login", "Create a repository and open your first pull request."],
      ["t2", "HTML, CSS selectors and DevTools", ["Every locator comes from the DOM", "Inspect elements, watch the Network tab, read the Console", "Prefer role, label and test id over long XPath"],
        "CSS:   #email   .btn.primary   [data-testid=\"submit\"]\nXPath: //button[normalize-space()='Sign in']", "Write 5 stable locators for a login page."],
      ["t3", "SQL for testers", ["SELECT, WHERE, JOIN, GROUP BY, ORDER BY", "Use the database to verify what the screen claims", "Read-only access is enough for most checks"],
        "SELECT u.email, COUNT(o.id) AS orders\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nGROUP BY u.email;", "Finish the first 12 SQLBolt lessons."]
    ]
  },
  {
    id: "playwright", title: "UI Automation with Playwright", weeks: 4, level: "Intermediate",
    goal: "Build reliable end-to-end tests with today's most in-demand web tool.",
    links: [["Playwright docs", "https://playwright.dev/docs/intro"], ["Practice site: SauceDemo", "https://www.saucedemo.com/"]],
    lessons: [
      ["p1", "Setup and first test", ["npm init playwright@latest creates the project", "Run with npx playwright test", "Auto-waiting removes most manual sleeps"],
        "import { test, expect } from '@playwright/test';\n\ntest('login works', async ({ page }) => {\n  await page.goto('https://www.saucedemo.com/');\n  await page.getByPlaceholder('Username').fill('standard_user');\n  await page.getByPlaceholder('Password').fill('secret_sauce');\n  await page.getByRole('button', { name: 'Login' }).click();\n  await expect(page).toHaveURL(/inventory/);\n});", "Add a test for a wrong password."],
      ["p2", "Locators and assertions", ["getByRole, getByLabel, getByTestId come first", "expect() retries until it passes or times out", "Avoid waitForTimeout"],
        "const cart = page.getByTestId('shopping-cart-badge');\nawait expect(cart).toHaveText('1');", "Test adding and removing an item from the cart."],
      ["p3", "Page Object Model and fixtures", ["Keep locators in page classes, checks in tests", "Fixtures create the page objects for each test", "Each test must run on its own"],
        "export class LoginPage {\n  constructor(private page: Page) {}\n  async login(user: string, pass: string) {\n    await this.page.getByPlaceholder('Username').fill(user);\n    await this.page.getByPlaceholder('Password').fill(pass);\n    await this.page.getByRole('button', { name: 'Login' }).click();\n  }\n}", "Refactor your tests into page objects."],
      ["p4", "Debugging, traces and reports", ["--ui and --debug step through a test", "Trace viewer shows DOM, network and console", "Fix the cause of flakiness; retries only hide it"],
        "npx playwright test --ui\nnpx playwright test --trace on\nnpx playwright show-report", "Break a locator on purpose and debug it with the trace."]
    ]
  },
  {
    id: "selenium", title: "Selenium with Java, and Cypress", weeks: 3, level: "Intermediate",
    goal: "Cover the tools many existing company projects still run.",
    links: [["Selenium docs", "https://www.selenium.dev/documentation/"], ["JUnit 5", "https://junit.org/"], ["TestNG", "https://testng.org/"], ["Cypress docs", "https://docs.cypress.io/"]],
    lessons: [
      ["s1", "Selenium WebDriver basics", ["WebDriver controls a real browser", "Use explicit waits, not Thread.sleep", "Selenium Manager downloads drivers for you"],
        "WebDriver driver = new ChromeDriver();\ndriver.get(\"https://www.saucedemo.com/\");\ndriver.findElement(By.id(\"user-name\")).sendKeys(\"standard_user\");\ndriver.findElement(By.id(\"password\")).sendKeys(\"secret_sauce\");\ndriver.findElement(By.id(\"login-button\")).click();\nnew WebDriverWait(driver, Duration.ofSeconds(10))\n    .until(ExpectedConditions.urlContains(\"inventory\"));\ndriver.quit();", "Automate the same login flow in Java."],
      ["s2", "Framework: TestNG or JUnit, Maven, POM", ["Maven manages dependencies and runs tests", "Annotations control setup and teardown", "Data providers run one test with many inputs"], "", "Build a Maven project with 5 tests and a data provider."],
      ["s3", "Cypress essentials", ["Runs inside the browser with time-travel debugging", "Commands are queued; do not await them", "cy.intercept stubs or watches network calls"],
        "it('logs in', () => {\n  cy.visit('https://www.saucedemo.com/');\n  cy.get('[data-test=username]').type('standard_user');\n  cy.get('[data-test=password]').type('secret_sauce');\n  cy.get('[data-test=login-button]').click();\n  cy.url().should('include', 'inventory');\n});", "Compare Cypress and Playwright in 5 bullet points."]
    ]
  },
  {
    id: "api", title: "API Testing", weeks: 3, level: "Intermediate",
    goal: "Test the layer where most business logic lives.",
    links: [["Postman Learning Center", "https://learning.postman.com/"], ["REST Assured", "https://rest-assured.io/"], ["JSONPlaceholder", "https://jsonplaceholder.typicode.com/"], ["Pact contract testing", "https://docs.pact.io/"]],
    lessons: [
      ["a1", "REST, methods and status codes", ["GET reads, POST creates, PUT/PATCH updates, DELETE removes", "2xx success, 4xx client error, 5xx server error", "Know headers, auth tokens and JSON"], "", "Explain 200, 201, 204, 400, 401, 403, 404, 409, 500."],
      ["a2", "Postman and Newman", ["Collections, environments and variables", "Test scripts check status and body", "Newman runs collections in CI"],
        "pm.test('status is 200', () => pm.response.to.have.status(200));\npm.test('has an id', () => pm.expect(pm.response.json()).to.have.property('id'));", "Build a CRUD collection against JSONPlaceholder."],
      ["a3", "API automation in code", ["Playwright request fixture or REST Assured", "Check status, schema, data and error cases", "Create test data by API before UI tests"],
        "test('create post', async ({ request }) => {\n  const res = await request.post('https://jsonplaceholder.typicode.com/posts', {\n    data: { title: 'QA', body: 'hello', userId: 1 }\n  });\n  expect(res.status()).toBe(201);\n  expect(await res.json()).toMatchObject({ title: 'QA' });\n});", "Add 3 negative API tests."]
    ]
  },
  {
    id: "mobile", title: "Mobile Automation", weeks: 2, level: "Intermediate",
    goal: "Automate Android and iOS apps.",
    links: [["Appium docs", "https://appium.io/docs/en/latest/"], ["Maestro", "https://docs.maestro.dev/"]],
    lessons: [
      ["mo1", "Appium 2 basics", ["Drivers: UiAutomator2 (Android), XCUITest (iOS)", "Appium Inspector finds locators", "Accessibility id is the most portable locator"],
        "npm install -g appium\nappium driver install uiautomator2\nappium", "Start Appium and inspect a sample app on an emulator."],
      ["mo2", "Gestures, devices and strategy", ["Test real devices for release, emulators for speed", "Handle permissions, rotation, network changes", "Device clouds widen coverage"], "", "Write a device coverage matrix for a shopping app."]
    ]
  },
  {
    id: "bdd", title: "BDD and Test Reporting", weeks: 1, level: "Intermediate",
    goal: "Write tests that business people can read, and report results clearly.",
    links: [["Cucumber docs", "https://cucumber.io/docs/"], ["Allure Report", "https://allurereport.org/docs/"]],
    lessons: [
      ["bd1", "Gherkin and Cucumber", ["Given sets state, When acts, Then checks", "Describe behaviour, not clicks", "Keep step definitions small and reusable"],
        "Feature: Login\n  Scenario: Valid user signs in\n    Given I am on the login page\n    When I sign in as a standard user\n    Then I see the product list", "Write 3 scenarios for password reset."],
      ["bd2", "Reports people actually read", ["Show pass rate, failures, duration, trend", "Attach screenshots and traces to failures", "Summarise in two lines before the details"], "", "Add Allure or the HTML reporter to your framework."]
    ]
  },
  {
    id: "cicd", title: "CI/CD, Docker and Cloud", weeks: 2, level: "Advanced",
    goal: "Run tests automatically on every change.",
    links: [["GitHub Actions docs", "https://docs.github.com/actions"], ["Jenkins docs", "https://www.jenkins.io/doc/"], ["Docker get started", "https://docs.docker.com/get-started/"]],
    lessons: [
      ["c1", "GitHub Actions for tests", ["A workflow runs on push or pull request", "Upload the report as an artifact", "Keep secrets in repository settings"],
        "name: tests\non: [push, pull_request]\njobs:\n  e2e:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: lts/* }\n      - run: npm ci\n      - run: npx playwright install --with-deps\n      - run: npx playwright test", "Run your Playwright tests in Actions."],
      ["c2", "Jenkins, Docker and parallel runs", ["Jenkins pipelines are code in a Jenkinsfile", "Docker gives the same environment everywhere", "Sharding splits a suite across machines"],
        "npx playwright test --shard=1/4", "Run your suite inside the official Playwright Docker image."]
    ]
  },
  {
    id: "nonfunc", title: "Performance, Security and Accessibility", weeks: 2, level: "Advanced",
    goal: "Test how well the system works, not only whether it works.",
    links: [["Grafana k6 docs", "https://grafana.com/docs/k6/latest/"], ["Apache JMeter", "https://jmeter.apache.org/"], ["OWASP Top Ten", "https://owasp.org/www-project-top-ten/"], ["ZAP", "https://www.zaproxy.org/"], ["axe-core", "https://github.com/dequelabs/axe-core"]],
    lessons: [
      ["n1", "Performance testing with k6", ["Load, stress, spike and soak answer different questions", "Watch p95 response time and error rate", "Only load test systems you have permission to test"],
        "import http from 'k6/http';\nimport { check, sleep } from 'k6';\nexport const options = { vus: 10, duration: '30s' };\nexport default function () {\n  const res = http.get('https://test.k6.io/');\n  check(res, { 'status 200': r => r.status === 200 });\n  sleep(1);\n}", "Run the script and explain p95 to a friend."],
      ["n2", "Security and accessibility checks", ["Check access control, input validation, session handling", "Scan only with written permission", "Automated accessibility tools catch only part of the issues"], "", "Run axe on a demo page and report 2 issues."]
    ]
  },
  {
    id: "ai", title: "AI in Test Automation", weeks: 2, level: "Advanced",
    goal: "Use AI to work faster while you stay responsible for quality.",
    links: [["Playwright MCP", "https://github.com/microsoft/playwright-mcp"], ["GitHub Copilot docs", "https://docs.github.com/copilot"], ["Claude Code docs", "https://docs.claude.com/en/docs/claude-code/overview"]],
    lessons: [
      ["ai1", "AI assistants for test design and code", ["Give context: requirement, constraints, examples", "Review every generated test; check that it can fail", "Never paste client data or secrets into a public AI tool"],
        "Prompt: You are a QA engineer. Here is the requirement: <paste>.\nList boundary and negative test cases as a table:\nid, steps, data, expected. Ask me about anything unclear.", "Generate cases for a login page, then mark the wrong or missing ones."],
      ["ai2", "Agents, MCP and self-healing", ["AI agents can drive a browser and draft Playwright tests", "Self-healing locators need review or they hide real bugs", "Some of these tools have paid tiers; learn on free ones"], "", "Let an AI tool draft a test, then improve its locators and assertions."],
      ["ai3", "Testing AI features", ["Outputs vary, so test properties, not exact text", "Check accuracy, safety, bias, prompt injection", "Keep a fixed evaluation set and track the score"], "", "Write 10 evaluation cases for a support chatbot."]
    ]
  },
  {
    id: "career", title: "Projects, Communication and Placement", weeks: 3, level: "Career",
    goal: "Turn skills into a job: portfolio, communication and interviews.",
    links: [],
    lessons: [
      ["ca1", "Build a portfolio project", ["Use the Projects page", "A good README matters as much as code", "Show CI passing and a sample report"], "", "Publish one complete framework on GitHub."],
      ["ca2", "Workplace and communication skills", ["Use the Career Skills page", "Practise your standup out loud", "Record yourself once a week"], "", "Record a 2 minute self introduction."],
      ["ca3", "Resume and mock interviews", ["One or two pages with measurable results", "Solve the Challenges page without looking at solutions", "Do at least 3 mock interviews"], "", "Finish your resume and apply to 5 roles."]
    ]
  }
];
