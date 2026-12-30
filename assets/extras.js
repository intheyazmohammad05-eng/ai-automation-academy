/* Videos, extra language examples and the end-of-course challenge for each module. */
const ICONS = { basics: "💻", manual: "🔍", tools: "🧰", playwright: "🎭", selenium: "🌐", api: "🔌", mobile: "📱", bdd: "📊", cicd: "⚙️", nonfunc: "🚀", ai: "🤖", career: "🎯" };

// [YouTube id, title, channel]
const VIDEOS = {
  basics: [["PkZNo7MFNFg", "Learn JavaScript: Full Course for Beginners", "freeCodeCamp.org"]],
  manual: [["bSpFNf6P4Ew", "Manual Testing Full Course", "Test Bytes"], ["P6D1we-lVo4", "Manual Testing Full Course for Beginners", "Vardhaman SDET Labs"]],
  tools: [["mAFoROnOfHs", "Git and GitHub Crash Course", "freeCodeCamp.org"], ["HXV3zeQKqGY", "SQL Full Database Course", "freeCodeCamp.org"]],
  playwright: [["wawbt1cATsk", "Playwright with TypeScript from Scratch", "TestMu AI"], ["-PtTgliBgvE", "Playwright: Zero to CI", "testingbot"]],
  selenium: [["aIfP8rOx66E", "Selenium with Java Full Course", "Nikolay Builds"], ["u8vMu7viCm8", "Testing JavaScript with Cypress", "freeCodeCamp.org"]],
  api: [["VywxIQ2ZXw4", "Postman Beginner's Course", "freeCodeCamp.org"]],
  mobile: [["bu_7YCDa4YA", "Appium 2.0 Full Course", "Vinoth Rathinam"]],
  bdd: [["s2Yhj-uyJ2M", "Learn Cucumber BDD for Beginners", "CodeX"], ["LR3jWPk58x0", "Learn Cucumber in 20 Minutes", "Medha XL"]],
  cicd: [["R8_veQiYBjI", "GitHub Actions Tutorial", "TechWorld with Nana"]],
  nonfunc: [["0snxFF6atvU", "Smoke, load, stress and soak testing with k6", "Dev tips by MoHo"], ["SmsLGONjYZI", "Performance testing your API with k6", "Remigiusz Zalewski"]],
  ai: [["IixdI2bTR1g", "Let AI explore your site with Playwright MCP", "Playwright"]],
  career: [["ZY0dM6cxXN0", "The STAR method for interview answers", "Employment Hero"]]
};

// Lesson id -> examples in other languages (JavaScript / TypeScript is the default).
const ALT_CODE = {
  b1: { java: "String tester = \"Asha\";\nint passed = 18;\nfinal int total = 20;\nSystem.out.println(tester + \": \" + (passed * 100.0 / total) + \"% passed\");", cpp: "std::string tester = \"Asha\";\nint passed = 18;\nconst int total = 20;\nstd::cout << tester << \": \" << passed * 100.0 / total << \"% passed\\n\";" },
  b2: { java: "List<String> statuses = List.of(\"pass\", \"fail\", \"pass\");\nfor (String s : statuses) {\n  if (s.equals(\"fail\")) System.out.println(\"Investigate this one\");\n}", cpp: "std::vector<std::string> statuses{\"pass\", \"fail\", \"pass\"};\nfor (const auto& s : statuses) {\n  if (s == \"fail\") std::cout << \"Investigate this one\\n\";\n}" },
  b3: { java: "record Run(String name, int ms) {}\nvar tests = List.of(new Run(\"login\", 900), new Run(\"search\", 3200));\nvar slow = tests.stream().filter(t -> t.ms() > 2000).map(Run::name).toList();\nSystem.out.println(slow); // [search]", cpp: "struct Run { std::string name; int ms; };\nstd::vector<Run> tests{{\"login\", 900}, {\"search\", 3200}};\nfor (const auto& t : tests)\n  if (t.ms > 2000) std::cout << t.name << '\\n';" },
  b4: { java: "var client = HttpClient.newHttpClient();\nvar request = HttpRequest.newBuilder(URI.create(\"https://jsonplaceholder.typicode.com/users/1\")).build();\nclient.sendAsync(request, HttpResponse.BodyHandlers.ofString())\n      .thenAccept(res -> System.out.println(res.body()))\n      .join();", cpp: "#include <future>\n\nint slowAdd() { return 2 + 3; }\n\nauto result = std::async(std::launch::async, slowAdd);\nstd::cout << result.get() << '\\n';" },
  b5: { java: "class Calculator {\n  private int total = 0;\n  Calculator add(int n) { total += n; return this; }\n  int value() { return total; }\n}\nSystem.out.println(new Calculator().add(2).add(3).value()); // 5", cpp: "class Calculator {\n  int total = 0;\npublic:\n  Calculator& add(int n) { total += n; return *this; }\n  int value() const { return total; }\n};\nstd::cout << Calculator().add(2).add(3).value(); // 5" },
  p1: { java: "try (Playwright pw = Playwright.create()) {\n  Page page = pw.chromium().launch().newPage();\n  page.navigate(\"https://www.saucedemo.com/\");\n  page.getByPlaceholder(\"Username\").fill(\"standard_user\");\n  page.getByPlaceholder(\"Password\").fill(\"secret_sauce\");\n  page.locator(\"#login-button\").click();\n  assertThat(page).hasURL(Pattern.compile(\"inventory\"));\n}", cypress: "it('login works', () => {\n  cy.visit('https://www.saucedemo.com/');\n  cy.get('[data-test=username]').type('standard_user');\n  cy.get('[data-test=password]').type('secret_sauce');\n  cy.get('[data-test=login-button]').click();\n  cy.url().should('include', 'inventory');\n});" },
  p2: { java: "Locator cart = page.locator(\".shopping_cart_badge\");\nassertThat(cart).hasText(\"1\");", cypress: "cy.get('.shopping_cart_badge').should('have.text', '1');" },
  p3: { java: "public class LoginPage {\n  private final Page page;\n  public LoginPage(Page page) { this.page = page; }\n  public void login(String user, String pass) {\n    page.getByPlaceholder(\"Username\").fill(user);\n    page.getByPlaceholder(\"Password\").fill(pass);\n    page.locator(\"#login-button\").click();\n  }\n}", cypress: "export class LoginPage {\n  login(user, pass) {\n    cy.get('[data-test=username]').type(user);\n    cy.get('[data-test=password]').type(pass);\n    cy.get('[data-test=login-button]').click();\n  }\n}" },
  p4: { java: "context.tracing().start(new Tracing.StartOptions().setScreenshots(true).setSnapshots(true));\n// run the test steps\ncontext.tracing().stop(new Tracing.StopOptions().setPath(Paths.get(\"trace.zip\")));", cypress: "npx cypress open   # step through with time travel\nnpx cypress run    # headless run with screenshots" }
};

const code = (fn, params, returns, task, tests, js, java, cpp) => ({ type: "code", fn, params, returns, task, tests, body: { js, java, cpp } });
const quiz = (...questions) => ({ type: "quiz", questions }); // [question, options, correct index]

const MODULE_CHALLENGES = {
  basics: code("countResults", [["results", "string[]"]], "int[]", "Write countResults(results): given a list like pass, fail, pass, return [number of passes, number of fails].",
    [[[["pass", "fail", "pass"]], [2, 1]], [[[]], [0, 0]], [[["fail", "fail"]], [0, 2]]],
    "return [results.filter(r => r === 'pass').length, results.filter(r => r === 'fail').length];",
    "int pass = 0, fail = 0;\nfor (String r : results) {\n  if (r.equals(\"pass\")) pass++;\n  else fail++;\n}\nreturn new int[]{pass, fail};",
    "int pass = 0, fail = 0;\nfor (const auto& r : results) {\n  if (r == \"pass\") pass++;\n  else fail++;\n}\nreturn {pass, fail};"),
  manual: code("boundaries", [["min", "int"], ["max", "int"]], "int[]", "Write boundaries(min, max): return the 2-value boundary test inputs [min-1, min, max, max+1].",
    [[[18, 60], [17, 18, 60, 61]], [[1, 100], [0, 1, 100, 101]]],
    "return [min - 1, min, max, max + 1];", "return new int[]{min - 1, min, max, max + 1};", "return {min - 1, min, max, max + 1};"),
  tools: quiz(["Which command creates a branch and switches to it?", ["git switch -c name", "git push name", "git clone name"], 0], ["Which SQL clause filters grouped results?", ["WHERE", "HAVING", "ORDER BY"], 1], ["Which locator is usually most stable?", ["A long absolute XPath", "A test id", "The third div"], 1]),
  playwright: quiz(["What should replace waitForTimeout?", ["A longer timeout", "Web-first assertions such as await expect()", "A loop"], 1], ["Where do locators belong in the Page Object Model?", ["In page classes", "In the CI file", "In the report"], 0], ["Which tool replays a failed run step by step?", ["Trace viewer", "Git log", "npm audit"], 0]),
  selenium: quiz(["Which wait targets one condition?", ["Thread.sleep", "Explicit wait", "Implicit wait"], 1], ["What manages Java dependencies here?", ["Maven", "Postman", "Docker"], 0], ["Which Cypress command stubs network calls?", ["cy.stubNet", "cy.intercept", "cy.fetch"], 1]),
  api: code("classify", [["status", "int"]], "string", "Write classify(status): return 'success' for 2xx, 'client error' for 4xx, 'server error' for 5xx, otherwise 'other'.",
    [[[201], "success"], [[404], "client error"], [[503], "server error"], [[302], "other"]],
    "if (status >= 200 && status < 300) return 'success';\nif (status >= 400 && status < 500) return 'client error';\nif (status >= 500 && status < 600) return 'server error';\nreturn 'other';",
    "if (status >= 200 && status < 300) return \"success\";\nif (status >= 400 && status < 500) return \"client error\";\nif (status >= 500 && status < 600) return \"server error\";\nreturn \"other\";",
    "if (status >= 200 && status < 300) return \"success\";\nif (status >= 400 && status < 500) return \"client error\";\nif (status >= 500 && status < 600) return \"server error\";\nreturn \"other\";"),
  mobile: quiz(["Which Appium driver automates Android?", ["XCUITest", "UiAutomator2", "Gecko"], 1], ["The most portable locator is usually", ["Accessibility id", "Screen coordinates", "Full XPath"], 0], ["Before a release you should test on", ["Emulators only", "Real devices as well", "A desktop browser only"], 1]),
  bdd: quiz(["In Gherkin, which keyword describes the expected outcome?", ["Given", "When", "Then"], 2], ["A good scenario describes", ["Behaviour", "Every mouse click", "CSS selectors"], 0], ["A failure in a report should include", ["Only the test name", "Evidence such as a screenshot or trace", "Nothing"], 1]),
  cicd: quiz(["Where do GitHub Actions workflows live?", [".github/workflows", "src/ci", "actions.json"], 0], ["Where should passwords be kept?", ["In the YAML file", "In secret storage", "In the README"], 1], ["What does sharding do?", ["Splits tests across machines", "Deletes old tests", "Compresses reports"], 0]),
  nonfunc: code("p95", [["times", "int[]"]], "int", "Write p95(times): sort the numbers and return the value at position ceil(0.95 × count) - 1 (the nearest-rank 95th percentile).",
    [[[[5, 1, 3, 2, 4]], 5], [[[100]], 100], [[Array.from({ length: 100 }, (_, i) => 100 - i)], 95]],
    "const s = [...times].sort((a, b) => a - b);\nreturn s[Math.ceil(0.95 * s.length) - 1];",
    "int[] s = times.clone();\nArrays.sort(s);\nreturn s[(int) Math.ceil(0.95 * s.length) - 1];",
    "sort(times.begin(), times.end());\nreturn times[(95 * times.size() + 99) / 100 - 1];"),
  ai: quiz(["What should you do with AI generated tests?", ["Merge at once", "Review them and check they can fail", "Delete assertions"], 1], ["Which should never go into a public AI tool?", ["Client secrets", "A general question", "A public demo URL"], 0], ["Testing a chatbot usually checks", ["Exact wording only", "Properties such as accuracy and safety", "Button colours"], 1]),
  career: quiz(["A good standup says", ["Every detail of the day", "Done, next and blockers", "Only 'all good'"], 1], ["A task will be late. You should", ["Tell early with a new date and options", "Wait until asked", "Skip testing silently"], 0], ["STAR stands for", ["Situation, Task, Action, Result", "Start, Test, Assert, Report", "Skill, Team, Aim, Role"], 0])
};
