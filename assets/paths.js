/* Language paths. coursePath(lang) returns the courses, videos and challenges for one language.
   Lesson ids are shared between paths, so a finished lesson stays finished when you switch. */
const PATH_NAMES = { js: "JavaScript", java: "Java", cpp: "C++", cypress: "Cypress" };

const coursePath = (() => {
  const lesson = id => CURRICULUM.flatMap(m => m.lessons).find(l => l[0] === id);
  // Keeps the shared text unless a new value is given.
  const edit = (id, { title, points, code, task }) => {
    const l = lesson(id);
    return [id, title ?? l[1], points ?? l[2], code ?? l[3], task ?? l[4]];
  };
  const basicsGoal = name => `Write small ${name} programs with confidence before touching any test tool.`;

  const PATHS = {
    js: {},
    java: {
      modules: {
        basics: { title: "Programming Basics (Java)", goal: basicsGoal("Java"),
          links: [["Java tutorials", "https://dev.java/learn/"], ["JUnit 5", "https://junit.org/"]] },
        playwright: { title: "UI Automation with Playwright (Java)", links: [["Playwright for Java docs", "https://playwright.dev/java/docs/intro"], ["Practice site: SauceDemo", "https://www.saucedemo.com/"]] },
        selenium: { title: "Selenium with Java", goal: "Master the tool most Java projects run.", lessons: ["s1", "s2"],
          links: [["Selenium docs", "https://www.selenium.dev/documentation/"], ["JUnit 5", "https://junit.org/"], ["TestNG", "https://testng.org/"]] }
      },
      lessons: {
        b1: { points: ["Every variable has a type: int, double, boolean, String", "Use final for values that must not change", "Compare text with equals(), not =="], task: "Print the pass percentage for 3 different test runs in Java." },
        b2: { points: ["if / else and switch choose a path", "The enhanced for loop walks over a list", "Most test data work is looping and checking"] },
        b3: { title: "Methods, collections and records", points: ["A method does one job and returns a value", "Use List, Set and Map; streams filter and transform", "Records and classes model users, orders and test cases"] },
        b4: { title: "Exceptions and async with CompletableFuture", points: ["try / catch handles failures; never swallow them silently", "HttpClient can send requests synchronously or asynchronously", "Waiting for the right condition prevents flaky tests"] },
        b5: { title: "OOP in Java", points: ["Classes group data and actions; page objects are classes", "Use private fields and public methods", "Learn interfaces, inheritance and abstract classes"] },
        p1: { title: "Setup and first test", points: ["Add the com.microsoft.playwright dependency with Maven", "Run tests with mvn test", "Auto-waiting removes most manual sleeps"] },
        p2: { points: ["getByRole, getByLabel, getByTestId come first", "assertThat() retries until it passes or times out", "Avoid waitForTimeout"] },
        p3: { title: "Page Object Model and JUnit fixtures", points: ["Keep locators in page classes, checks in tests", "@BeforeEach creates a fresh page for each test", "Each test must run on its own"] },
        p4: { points: ["PWDEBUG=1 opens the inspector", "Trace viewer shows DOM, network and console", "Fix the cause of flakiness; retries only hide it"] },
        a3: { title: "API automation with REST Assured", points: ["given / when / then keeps tests readable", "Check status, schema, data and error cases", "Create test data by API before UI tests"],
          code: "given()\n  .contentType(\"application/json\")\n  .body(\"{\\\"title\\\":\\\"QA\\\",\\\"body\\\":\\\"hello\\\",\\\"userId\\\":1}\")\n.when()\n  .post(\"https://jsonplaceholder.typicode.com/posts\")\n.then()\n  .statusCode(201)\n  .body(\"title\", equalTo(\"QA\"));" },
        c1: { code: "name: tests\non: [push, pull_request]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-java@v4\n        with: { distribution: temurin, java-version: 21 }\n      - run: mvn -B test", task: "Run your Java tests in Actions." },
        c2: { code: "mvn test -Dsurefire.forkCount=4", task: "Run your Maven suite inside a Docker container." }
      },
      videos: {
        basics: [["A74TOX803D0", "Java Programming for Beginners", "freeCodeCamp.org"], ["xk4_1vDrzzo", "Java Full Course", "Bro Code"]],
        playwright: [["3vz8IuCSggw", "Playwright with Java from Scratch", "TestMu AI"], ["MOuzZJJ6cLI", "Playwright Java Tutorial", "TestMu AI"]],
        selenium: [["aIfP8rOx66E", "Selenium with Java Full Course", "Nikolay Builds"]]
      }
    },
    cpp: {
      modules: {
        basics: { title: "Programming Basics (C++)", goal: basicsGoal("C++"),
          links: [["C++ learning (learncpp.com)", "https://www.learncpp.com/"], ["cppreference", "https://en.cppreference.com/"]] }
      },
      lessons: {
        b1: { points: ["Every variable has a type: int, double, bool, std::string", "Use const for values that must not change", "Integer division drops the decimals"], task: "Print the pass percentage for 3 different test runs in C++." },
        b2: { points: ["if / else and switch choose a path", "The range-based for loop walks over a vector", "Most test data work is looping and checking"] },
        b3: { title: "Functions, vectors, maps and structs", points: ["A function does one job and returns a value", "Use vector, set and map from the standard library", "Structs and classes model users, orders and test cases"] },
        b4: { title: "Exceptions and async with std::future", points: ["try / catch handles failures; never swallow them silently", "std::async runs work in the background", "future.get() waits for the result"] },
        b5: { title: "OOP in C++", points: ["Classes group data and actions", "Keep data private and expose methods", "Learn constructors, inheritance, virtual functions and references"] }
      },
      videos: { basics: [["vLnPwxZdW4Y", "C++ Tutorial for Beginners", "freeCodeCamp.org"], ["8jLOx1hD3_o", "C++ Programming: Beginner to Advanced", "freeCodeCamp.org"]] }
    },
    cypress: {
      modules: {
        basics: { title: "Programming Basics (JavaScript for Cypress)", goal: "Cypress tests are JavaScript, so learn these first." },
        playwright: { title: "UI Automation with Cypress", goal: "Build reliable end-to-end tests with Cypress.", lessons: ["s3", "p1", "p2", "p3", "p4"],
          links: [["Cypress docs", "https://docs.cypress.io/"], ["Practice site: SauceDemo", "https://www.saucedemo.com/"]] },
        selenium: { title: "Selenium Awareness", goal: "Know the basics, because many company projects still run Selenium.", lessons: ["s1", "s2"],
          links: [["Selenium docs", "https://www.selenium.dev/documentation/"]] }
      },
      lessons: {
        p1: { points: ["npm install --save-dev cypress adds it to the project", "npx cypress open runs tests interactively", "Commands retry automatically, so avoid manual sleeps"] },
        p2: { title: "Selectors and assertions", points: ["Prefer data-test attributes", "should() retries until it passes or times out", "Avoid cy.wait with a fixed number"] },
        p3: { title: "Page objects and custom commands", points: ["Keep selectors in page classes or custom commands", "beforeEach prepares a clean state", "Each test must run on its own"] },
        p4: { title: "Debugging, screenshots and reports", points: ["Time travel shows each command's snapshot", "Screenshots are saved for failures in cypress run", "Fix the cause of flakiness; retries only hide it"], task: "Break a selector on purpose and debug it with time travel." },
        c1: { code: "name: tests\non: [push, pull_request]\njobs:\n  e2e:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: cypress-io/github-action@v6", task: "Run your Cypress tests in Actions." },
        c2: { code: "npx cypress run --spec \"cypress/e2e/checkout/**\"", task: "Run your suite inside an official Cypress Docker image." },
        a3: { title: "API automation with cy.request", points: ["cy.request calls an API without the UI", "Check status, data and error cases", "Create test data by API before UI tests"],
          code: "cy.request('POST', 'https://jsonplaceholder.typicode.com/posts', {\n  title: 'QA', body: 'hello', userId: 1\n}).then(res => {\n  expect(res.status).to.eq(201);\n  expect(res.body.title).to.eq('QA');\n});" }
      },
      videos: {
        playwright: [["u8vMu7viCm8", "Testing JavaScript with Cypress", "freeCodeCamp.org"]],
        selenium: [["aIfP8rOx66E", "Selenium with Java Full Course", "Nikolay Builds"]]
      },
      quizzes: {
        playwright: quiz(["How do Cypress commands behave?", ["They are queued and retried", "They need await", "They run in random order"], 0], ["Which command stubs a network call?", ["cy.stubNet", "cy.intercept", "cy.fetch"], 1], ["What should replace cy.wait(5000)?", ["A longer wait", "An assertion or a wait on an intercept alias", "A loop"], 1]),
        selenium: quiz(["Which wait targets one condition?", ["Thread.sleep", "Explicit wait", "Implicit wait"], 1], ["What manages Java dependencies?", ["Maven", "Postman", "Docker"], 0], ["WebDriver controls", ["A real browser", "Only an API", "A database"], 0])
      }
    }
  };
  PATHS.java.quizzes = {
    selenium: PATHS.cypress.quizzes.selenium,
    playwright: quiz(["What should replace waitForTimeout?", ["A longer timeout", "Web-first assertions such as assertThat()", "A loop"], 1], ["Where do locators belong in the Page Object Model?", ["In page classes", "In pom.xml", "In the report"], 0], ["Which tool replays a failed run step by step?", ["Trace viewer", "Git log", "Maven"], 0])
  };

  return lang => {
    const path = PATHS[lang] || {};
    const modules = CURRICULUM.map(m => {
      const over = path.modules?.[m.id] || {};
      const ids = over.lessons || m.lessons.map(l => l[0]);
      return { ...m, ...over, lessons: ids.map(id => edit(id, path.lessons?.[id] || {})) };
    });
    // Java and C++ write the code challenges in that language; the others use JavaScript.
    const codeLang = lang === "java" || lang === "cpp" ? lang : "js";
    return { modules, codeLang, videos: { ...VIDEOS, ...path.videos }, challenges: { ...MODULE_CHALLENGES, ...path.quizzes } };
  };
})();
