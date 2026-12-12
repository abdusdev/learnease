// Original LearnEase questions aligned to the six curated course outlines.
// correctIndex is zero-based. Answer checks and references: docs/quiz-content-review.md.
export const quizzes = {
  "java-basics": [
    { id: "java-variable", question: "Which declaration stores the whole number 20 in an int named age?", options: ["int = age 20;", "age int = 20;", "int age = 20;", "int age = \"20\";"], correctIndex: 2, explanation: "An int declaration places the type before the name and assigns an integer value." },
    { id: "java-input", question: "Given a Scanner named scanner, which call reads the next token as an int?", options: ["scanner.nextInt()", "scanner.print()", "scanner.nextLine()", "scanner.toString()"], correctIndex: 0, explanation: "Scanner.nextInt() parses the next input token as an integer." },
    { id: "java-condition", question: "Which condition is true when score is 75?", options: ["score < 60", "score == 60", "score > 100", "score >= 60"], correctIndex: 3, explanation: "75 is greater than or equal to 60, so score >= 60 is true." },
    { id: "java-loop", question: "Starting with int n = 0, how many times does while (n < 3) { n++; } run its body?", options: ["0", "3", "2", "4"], correctIndex: 1, explanation: "The body runs with n equal to 0, 1 and 2, then stops when n becomes 3." },
    { id: "java-method", question: "What does twice(4) return if the method is int twice(int n) { return n * 2; }?", options: ["4", "2", "8", "6"], correctIndex: 2, explanation: "The argument 4 becomes n, and the return expression evaluates 4 * 2 to 8." },
  ],
  "python-basics": [
    { id: "python-input", question: "What type does input() return before you explicitly convert its result?", options: ["int", "str", "float", "bool"], correctIndex: 1, explanation: "input() returns the entered text as a string, even when the text contains digits." },
    { id: "python-value", question: "What value is stored by total = 2 + 3 * 4?", options: ["20", "24", "9", "14"], correctIndex: 3, explanation: "Multiplication runs before addition, giving 2 + 12 = 14." },
    { id: "python-condition", question: "If x = 7, which branch runs in if x > 10: ... else: ...?", options: ["The else branch", "Both branches", "The if branch", "Neither branch"], correctIndex: 0, explanation: "7 > 10 is false, so Python executes the else branch." },
    { id: "python-range", question: "Which values does for i in range(3) visit?", options: ["1, 2, 3", "0, 1, 2, 3", "0, 1, 2", "3 only"], correctIndex: 2, explanation: "range(3) starts at 0 and excludes its stop value 3." },
    { id: "python-function", question: "Which keyword starts a Python function definition?", options: ["def", "function", "method", "func"], correctIndex: 0, explanation: "A Python function definition starts with def, followed by its name and parameters." },
  ],
  "javascript-basics": [
    { id: "js-variable", question: "Which keyword declares a block-scoped variable that you intend to reassign?", options: ["const", "static", "def", "let"], correctIndex: 3, explanation: "let declares a block-scoped binding that can be assigned a new value." },
    { id: "js-arithmetic", question: "What is the value of 10 - 2 * 3 in JavaScript?", options: ["24", "4", "8", "6"], correctIndex: 1, explanation: "Multiplication has higher precedence, so the expression is 10 - 6 = 4." },
    { id: "js-condition", question: "What does 5 === \"5\" evaluate to?", options: ["true", "5", "false", "An array"], correctIndex: 2, explanation: "Strict equality does not convert types; a number and a string are not strictly equal." },
    { id: "js-function", question: "What does add(2, 3) return for function add(a, b) { return a + b; }?", options: ["5", "23", "undefined", "6"], correctIndex: 0, explanation: "Both arguments are numbers, so a + b returns the numeric sum 5." },
    { id: "js-array", question: "Given const colours = [\"red\", \"blue\", \"green\"], what is colours[1]?", options: ["red", "blue", "green", "undefined"], correctIndex: 1, explanation: "JavaScript arrays use zero-based indexing, so index 1 selects the second item, blue." },
  ],
  "cpp-basics": [
    { id: "cpp-output", question: "With <iostream> included, which statement writes Hi to standard output?", options: ["std::cout << \"Hi\";", "std::cin >> \"Hi\";", "std::cout >> \"Hi\";", "std::print << \"Hi\";"], correctIndex: 0, explanation: "std::cout is the standard output stream, and << inserts text into it." },
    { id: "cpp-input", question: "With <iostream> included and int age declared, which statement reads an integer into age?", options: ["std::cout << age;", "std::cin << age;", "std::cin >> age;", "std::cout >> age;"], correctIndex: 2, explanation: "The extraction operator >> reads a value from std::cin into age." },
    { id: "cpp-integer", question: "What value is assigned by int result = 10 / 3; in C++?", options: ["3.333", "3", "4", "30"], correctIndex: 1, explanation: "Dividing two integer operands discards the fractional part, so 10 / 3 is 3." },
    { id: "cpp-loop", question: "How many times does for (int i = 0; i < 3; i++) { /* body */ } execute its body?", options: ["2", "4", "0", "3"], correctIndex: 3, explanation: "The body runs for i equal to 0, 1 and 2, then the condition becomes false." },
    { id: "cpp-function", question: "What does square(3) return for int square(int n) { return n * n; }?", options: ["3", "9", "6", "1"], correctIndex: 1, explanation: "The parameter n receives 3, so n * n returns 9." },
  ],
  "web-development": [
    { id: "web-link", question: "Which HTML snippet creates a link to about.html?", options: ["<img href=\"about.html\">", "<a href=\"about.html\">About</a>", "<p src=\"about.html\">About</p>", "<a>about.html</a>"], correctIndex: 1, explanation: "An anchor element uses href to specify its navigation destination." },
    { id: "web-image", question: "What is the purpose of meaningful alt text on an informative image?", options: ["To provide a text alternative for its information", "To set the image width", "To add a CSS class", "To change the file format"], correctIndex: 0, explanation: "Alt text conveys the image's information when the image cannot be seen." },
    { id: "web-selector", question: "Which CSS selector matches elements with class=\"note\"?", options: ["#note", "note", ".note", "@note"], correctIndex: 2, explanation: "A dot followed by a class name selects elements with that class." },
    { id: "web-colour", question: "Which CSS property changes the foreground text colour?", options: ["background-color", "font-size", "display", "color"], correctIndex: 3, explanation: "The color property sets the foreground colour used for text." },
    { id: "web-stylesheet", question: "Which element loads an external CSS stylesheet in the document head?", options: ["<script src=\"styles.css\"></script>", "<img src=\"styles.css\">", "<link rel=\"stylesheet\" href=\"styles.css\">", "<a href=\"styles.css\">Styles</a>"], correctIndex: 2, explanation: "A link element with rel=stylesheet loads the CSS file named by href." },
  ],
  "data-structures": [
    { id: "ds-stack-order", question: "An empty stack receives push(A), push(B), then push(C). Which item does the next pop remove?", options: ["A", "B", "C", "All three"], correctIndex: 2, explanation: "A stack removes the most recently pushed item first, so C is removed." },
    { id: "ds-stack-peek", question: "Which usual stack operation reads the top item without removing it?", options: ["push", "pop", "peek", "clear"], correctIndex: 2, explanation: "Peek observes the top item while leaving the stack unchanged." },
    { id: "ds-linked-node", question: "Besides its stored value, what does a node in a basic singly linked list contain?", options: ["A link to the next node", "A full copy of the list", "Every node's array index", "Only the total list length"], correctIndex: 0, explanation: "Each node links to its successor; the final node has no next node." },
    { id: "ds-array-access", question: "For a conventional array, what is the time cost of reading an element at a known valid index?", options: ["O(n)", "O(n squared)", "O(1)", "O(n log n)"], correctIndex: 2, explanation: "An array computes the address from its base and index, giving constant-time indexed access." },
    { id: "ds-list-adt", question: "A list abstract data type describes which of these?", options: ["One required memory layout", "An ordered sequence and its supported operations", "Only a sorting algorithm", "A rule that every item must be a number"], correctIndex: 1, explanation: "The list ADT specifies ordered elements and operations, independently of an array or linked implementation." },
  ],
};
