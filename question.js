// Question bank for the Quiz Arcade app
const QUESTION_BANK = {
  html: {
    name: "HTML", icon: "fa-html5", difficulty: "Easy",
    questions: [
      { q: "What does HTML stand for?", o: ["Hyper Trainer Marking Language", "Hyper Text Markup Language", "Hyper Text Marketing Language", "Hyper Text Markup Leveling"], a: 1 },
      { q: "Which tag is used to define an unordered list?", o: ["<ol>", "<list>", "<ul>", "<li>"], a: 2 },
      { q: "Which attribute specifies an alternate text for an image?", o: ["title", "alt", "src", "longdesc"], a: 1 },
      { q: "Which element is used to embed JavaScript code?", o: ["<js>", "<javascript>", "<script>", "<code>"], a: 2 },
      { q: "What is the correct HTML for the largest heading?", o: ["<h6>", "<heading>", "<h1>", "<head>"], a: 2 },
      { q: "Which tag creates a hyperlink?", o: ["<link>", "<a>", "<href>", "<url>"], a: 1 },
      { q: "Which doctype is correct for HTML5?", o: ["<!DOCTYPE HTML5>", "<!DOCTYPE html>", "<DOCTYPE html5>", "<!HTML5>"], a: 1 },
      { q: "Which tag defines a table row?", o: ["<td>", "<tr>", "<th>", "<row>"], a: 1 },
      { q: "Which input type is used for email validation?", o: ["text", "mail", "email", "validate"], a: 2 },
      { q: "Which element is semantic for navigation links?", o: ["<div>", "<nav>", "<section>", "<menu>"], a: 1 }
    ]
  },
  css: {
    name: "CSS", icon: "fa-css3-alt", difficulty: "Easy",
    questions: [
      { q: "What does CSS stand for?", o: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"], a: 1 },
      { q: "Which property changes text color?", o: ["font-color", "text-color", "color", "fg-color"], a: 2 },
      { q: "Which CSS property controls spacing between elements?", o: ["margin", "padding", "border", "spacing"], a: 0 },
      { q: "How do you select an element with id 'demo'?", o: [".demo", "#demo", "*demo", "demo"], a: 1 },
      { q: "Which value of display hides an element completely?", o: ["hidden", "invisible", "none", "collapse"], a: 2 },
      { q: "Which property is used for rounding corners?", o: ["corner-radius", "border-radius", "round", "edge-radius"], a: 1 },
      { q: "Flexbox main axis is controlled by?", o: ["flex-wrap", "flex-direction", "align-items", "justify-self"], a: 1 },
      { q: "Which unit is relative to the root element font size?", o: ["em", "rem", "vh", "%"], a: 1 },
      { q: "Which property creates a grid layout?", o: ["display: grid", "display: flex", "display: table", "display: block"], a: 0 },
      { q: "Which pseudo-class targets hovered elements?", o: [":focus", ":active", ":hover", ":visited"], a: 2 }
    ]
  },
  javascript: {
    name: "JavaScript", icon: "fa-js", difficulty: "Medium",
    questions: [
      { q: "Which keyword declares a block-scoped variable?", o: ["var", "let", "global", "static"], a: 1 },
      { q: "What does '===' check?", o: ["Value only", "Type only", "Value and type", "Reference only"], a: 2 },
      { q: "Which method converts a JSON string to an object?", o: ["JSON.stringify()", "JSON.parse()", "JSON.toObject()", "Object.parse()"], a: 1 },
      { q: "Which array method adds an item to the end?", o: ["push()", "pop()", "shift()", "unshift()"], a: 0 },
      { q: "What is the result of typeof null?", o: ["'null'", "'undefined'", "'object'", "'number'"], a: 2 },
      { q: "Which function delays execution once?", o: ["setInterval()", "setTimeout()", "delay()", "wait()"], a: 1 },
      { q: "Which keyword creates a constant reference?", o: ["let", "const", "var", "fixed"], a: 1 },
      { q: "What does DOM stand for?", o: ["Document Object Model", "Data Object Model", "Document Order Model", "Display Object Model"], a: 0 },
      { q: "Which method listens for an event?", o: ["addEventListener()", "addListener()", "onEvent()", "listenTo()"], a: 0 },
      { q: "Which symbol is used for arrow functions?", o: ["->", "=>", "::", "==>"], a: 1 }
    ]
  },
  react: {
    name: "React", icon: "fa-react", difficulty: "Medium",
    questions: [
      { q: "What is JSX?", o: ["A database", "A JavaScript syntax extension", "A CSS framework", "A testing tool"], a: 1 },
      { q: "Which hook manages state in functional components?", o: ["useEffect", "useState", "useRef", "useMemo"], a: 1 },
      { q: "Which hook runs side effects?", o: ["useState", "useEffect", "useContext", "useReducer"], a: 1 },
      { q: "How do you pass data to a component?", o: ["state", "props", "refs", "context only"], a: 1 },
      { q: "What is the virtual DOM?", o: ["A real browser DOM", "An in-memory representation of the DOM", "A CSS engine", "A server"], a: 1 },
      { q: "Which method renders a React app to the page?", o: ["ReactDOM.render()", "React.mount()", "App.start()", "React.init()"], a: 0 },
      { q: "What does useState return?", o: ["A single value", "An array with value and setter", "An object only", "A function only"], a: 1 },
      { q: "Keys in lists help React to?", o: ["Style elements", "Identify changed items efficiently", "Add events", "Sort arrays"], a: 1 },
      { q: "What is a controlled component?", o: ["A component without state", "An input whose value is controlled by React state", "A class component", "A static component"], a: 1 },
      { q: "Which company created React?", o: ["Google", "Facebook (Meta)", "Microsoft", "Amazon"], a: 1 }
    ]
  },
  python: {
    name: "Python", icon: "fa-python", difficulty: "Easy",
    questions: [
      { q: "Which symbol is used for comments in Python?", o: ["//", "#", "/* */", "--"], a: 1 },
      { q: "Which keyword defines a function?", o: ["func", "def", "function", "lambda"], a: 1 },
      { q: "What data type is the result of 7/2 in Python 3?", o: ["int", "float", "str", "complex"], a: 1 },
      { q: "Which method adds an item to a list?", o: ["add()", "append()", "push()", "insert_end()"], a: 1 },
      { q: "Which keyword is used for exception handling?", o: ["catch", "except", "rescue", "error"], a: 1 },
      { q: "What does len() do?", o: ["Returns the largest item", "Returns the length of an object", "Removes an item", "Returns data type"], a: 1 },
      { q: "Which collection type is immutable?", o: ["list", "dict", "tuple", "set"], a: 2 },
      { q: "Which operator is used for exponentiation?", o: ["^", "**", "exp()", "pow"], a: 1 },
      { q: "Which module is used for regular expressions?", o: ["regex", "re", "regexp", "pyre"], a: 1 },
      { q: "What is the output of bool(0)?", o: ["True", "False", "0", "Error"], a: 1 }
    ]
  },
  java: {
    name: "Java", icon: "fa-java", difficulty: "Medium",
    questions: [
      { q: "Java code is compiled into?", o: ["Machine code", "Bytecode", "Assembly", "Binary script"], a: 1 },
      { q: "Which keyword is used to inherit a class?", o: ["implements", "extends", "inherits", "super"], a: 1 },
      { q: "Which method is the entry point of a Java program?", o: ["start()", "main()", "run()", "init()"], a: 1 },
      { q: "Which keyword prevents a class from being inherited?", o: ["static", "final", "private", "const"], a: 1 },
      { q: "What is JVM?", o: ["Java Virtual Machine", "Java Variable Method", "Java Verified Module", "Java Visual Manager"], a: 0 },
      { q: "Which collection does not allow duplicates?", o: ["List", "Set", "Map", "Array"], a: 1 },
      { q: "Which keyword creates an object?", o: ["new", "create", "make", "object"], a: 0 },
      { q: "Default value of a boolean in Java is?", o: ["true", "false", "0", "null"], a: 1 },
      { q: "Which is used for exception handling?", o: ["try-catch", "if-else", "switch-case", "for-each"], a: 0 },
      { q: "Which is not a Java primitive type?", o: ["int", "boolean", "String", "char"], a: 2 }
    ]
  },
  cpp: {
    name: "C++", icon: "fa-code", difficulty: "Hard",
    questions: [
      { q: "Which header is needed for cout?", o: ["<stdio.h>", "<iostream>", "<conio.h>", "<stream>"], a: 1 },
      { q: "Which operator is used to allocate memory dynamically?", o: ["malloc", "new", "alloc", "create"], a: 1 },
      { q: "What is a class constructor used for?", o: ["Destroying objects", "Initializing objects", "Copying files", "Looping"], a: 1 },
      { q: "Which symbol denotes a pointer?", o: ["&", "*", "#", "%"], a: 1 },
      { q: "Which keyword is used for inheritance access control?", o: ["public/private/protected", "static", "const", "virtual only"], a: 0 },
      { q: "What does STL stand for?", o: ["Standard Template Library", "Static Type Library", "System Tool Library", "Structured Type List"], a: 0 },
      { q: "Which keyword prevents modification of a variable?", o: ["final", "const", "static", "fixed"], a: 1 },
      { q: "Which operator overload enables object printing?", o: ["operator<<", "operator+", "operator==", "operator[]"], a: 0 },
      { q: "What is function overloading?", o: ["Same name, different parameters", "Same name, same parameters", "Different name, same body", "Inheriting functions"], a: 0 },
      { q: "Which keyword deletes a dynamically allocated object?", o: ["remove", "delete", "free", "destroy"], a: 1 }
    ]
  },
  sql: {
    name: "SQL", icon: "fa-database", difficulty: "Medium",
    questions: [
      { q: "Which statement retrieves data?", o: ["GET", "SELECT", "FETCH", "SHOW"], a: 1 },
      { q: "Which clause filters rows?", o: ["WHERE", "FILTER", "HAVING only", "GROUP"], a: 0 },
      { q: "Which keyword removes duplicate rows?", o: ["UNIQUE", "DISTINCT", "ONLY", "FILTER"], a: 1 },
      { q: "Which join returns matching rows from both tables?", o: ["LEFT JOIN", "RIGHT JOIN", "INNER JOIN", "FULL OUTER JOIN"], a: 2 },
      { q: "Which command adds new data?", o: ["INSERT", "ADD", "CREATE", "UPDATE"], a: 0 },
      { q: "Which command modifies existing rows?", o: ["MODIFY", "UPDATE", "ALTER", "CHANGE"], a: 1 },
      { q: "Which clause groups rows sharing values?", o: ["ORDER BY", "GROUP BY", "JOIN BY", "SET BY"], a: 1 },
      { q: "Which key uniquely identifies a row?", o: ["Foreign key", "Primary key", "Index key", "Super key"], a: 1 },
      { q: "Which command deletes a table structure?", o: ["DELETE", "REMOVE", "DROP", "TRUNCATE ONLY"], a: 2 },
      { q: "Which function counts rows?", o: ["SUM()", "COUNT()", "TOTAL()", "ADD()"], a: 1 }
    ]
  },
  gk: {
    name: "General Knowledge", icon: "fa-globe", difficulty: "Easy",
    questions: [
      { q: "What is the capital of Japan?", o: ["Seoul", "Beijing", "Tokyo", "Bangkok"], a: 2 },
      { q: "Which planet is known as the Red Planet?", o: ["Venus", "Mars", "Jupiter", "Saturn"], a: 1 },
      { q: "Who wrote the play 'Romeo and Juliet'?", o: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Leo Tolstoy"], a: 1 },
      { q: "Which is the largest ocean on Earth?", o: ["Atlantic", "Indian", "Arctic", "Pacific"], a: 3 },
      { q: "How many continents are there?", o: ["5", "6", "7", "8"], a: 2 },
      { q: "Which gas do plants absorb from the atmosphere?", o: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], a: 1 },
      { q: "Which country gifted the Statue of Liberty to the USA?", o: ["UK", "France", "Spain", "Italy"], a: 1 },
      { q: "What is the smallest prime number?", o: ["0", "1", "2", "3"], a: 2 },
      { q: "Which organ pumps blood in the human body?", o: ["Liver", "Heart", "Lungs", "Kidney"], a: 1 },
      { q: "Which is the longest river in the world?", o: ["Amazon", "Nile", "Yangtze", "Mississippi"], a: 1 }
    ]
  },
  aptitude: {
    name: "Aptitude", icon: "fa-calculator", difficulty: "Hard",
    questions: [
      { q: "If a train travels 60 km in 1.5 hours, its speed is?", o: ["30 km/h", "40 km/h", "45 km/h", "50 km/h"], a: 1 },
      { q: "What is 15% of 200?", o: ["20", "25", "30", "35"], a: 2 },
      { q: "Find the next number: 2, 4, 8, 16, ?", o: ["18", "24", "32", "30"], a: 2 },
      { q: "If x + 5 = 12, what is x?", o: ["5", "6", "7", "8"], a: 2 },
      { q: "A shop gives a 20% discount on ₹500. Final price?", o: ["₹400", "₹420", "₹450", "₹380"], a: 0 },
      { q: "What is the average of 10, 20, 30?", o: ["15", "20", "25", "30"], a: 1 },
      { q: "If 5 workers finish a job in 10 days, 10 workers finish it in?", o: ["20 days", "10 days", "5 days", "2 days"], a: 2 },
      { q: "What is the square root of 144?", o: ["10", "11", "12", "13"], a: 2 },
      { q: "Ratio of 4:8 simplified is?", o: ["1:2", "2:1", "1:4", "4:1"], a: 0 },
      { q: "A clock shows 3:15. The angle between hands is approx?", o: ["0°", "7.5°", "15°", "30°"], a: 1 }
    ]
  }
};