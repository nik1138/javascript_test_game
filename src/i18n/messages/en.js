// English texts for the coded questions in ../questions/en.js.
// Trial (experiment/question-message-codes): keys are codes ("q001" =
// question id 1), values are the question,
// options and explanation shown in the game. Question texts use a small
// markdown subset: blank-line paragraphs, fenced code blocks and backtick
// inline spans. Edit wording here; keep codes stable.
export const messages = {
  "q001": {
    "question": "Which keyword declares a constant value that cannot be reassigned?",
    "options": [
      "var",
      "let",
      "const",
      "static"
    ],
    "explanation": "`const` creates a read-only binding. Reassigning it throws a TypeError. Note: a `const` object can still have its properties changed — only the binding itself is fixed."
  },
  "q002": {
    "question": "What does this print?\n\n```\nconsole.log(typeof null);\n```",
    "options": [
      "\"null\"",
      "\"undefined\"",
      "\"object\"",
      "\"string\""
    ],
    "explanation": "This is a famous legacy bug from the first JavaScript engine: `typeof null` is `\"object\"`. It was never fixed because fixing it would break old code."
  },
  "q003": {
    "question": "What is the difference between `==` and `===`?",
    "options": [
      "`===` is faster",
      "`==` only works with numbers",
      "=== checks value and type, without conversion",
      "There is no difference"
    ],
    "explanation": "`==` converts types before comparing (the \"loose\" equality: `1 == \"1\"` is true). `===` (\"strict\" equality) requires the same type and value, so `1 === \"1\"` is false."
  },
  "q004": {
    "question": "What does this print?\n\n```\nconsole.log(2 + \"2\");\n```",
    "options": [
      "4",
      "\"22\"",
      "NaN",
      "Error"
    ],
    "explanation": "When `+` has a string operand, JavaScript converts the other operand to a string and concatenates: `2 + \"2\"` becomes `\"22\"`."
  },
  "q005": {
    "question": "Which value does JavaScript assign automatically when a variable is declared but not given a value?",
    "options": [
      "null",
      "undefined",
      "NaN",
      "false"
    ],
    "explanation": "`let x;` leaves `x` as `undefined`. `null` is different — it is a value a programmer sets deliberately to mean \"no object here\"."
  },
  "q006": {
    "question": "Which array method creates a NEW array by transforming each element?",
    "options": [
      "forEach",
      "map",
      "push",
      "sort"
    ],
    "explanation": "`map` calls your function for every element and collects the return values into a new array. `forEach` only loops — it returns `undefined`."
  },
  "q007": {
    "question": "In an arrow function, `this` is...",
    "options": [
      "Bound to the element that was clicked",
      "Always the global object",
      "Taken lexically from the surrounding scope",
      "Undefined"
    ],
    "explanation": "Arrow functions do not create their own `this` — they use the `this` from the scope where they were defined. That is why they are handy inside class methods and callbacks."
  },
  "q008": {
    "question": "What does an `async` function always return?",
    "options": [
      "The return value directly",
      "A Promise",
      "undefined",
      "A generator"
    ],
    "explanation": "An `async` function always returns a Promise. `return 5` inside one resolves that Promise with `5`, and a thrown error rejects it."
  },
  "q009": {
    "question": "What is a closure?",
    "options": [
      "A way to close a file",
      "A function that keeps access to variables from where it was created, even after that scope has finished",
      "A private class field",
      "An end tag in HTML"
    ],
    "explanation": "When a function is created inside another function, it \"closes over\" the outer variables and keeps them alive. This is how counters, factories and private state are built in JS."
  },
  "q010": {
    "question": "What happens here?\n\n```\nconsole.log(x);\nlet x = 10;\n```",
    "options": [
      "Prints 10",
      "Prints undefined",
      "Prints null",
      "Throws a ReferenceError"
    ],
    "explanation": "`let` and `const` declarations are hoisted but sit in the \"temporal dead zone\" until execution reaches them. Accessing them earlier throws a ReferenceError."
  },
  "q011": {
    "question": "What is the result of `NaN === NaN`?",
    "options": [
      "true",
      "false",
      "undefined",
      "Error"
    ],
    "explanation": "`NaN` is not equal to anything — not even itself. That is why `NaN === NaN` is `false`. Use `Number.isNaN(value)` to test for it."
  },
  "q012": {
    "question": "What does this print?\n\n```\nconst [a, b] = [1, 2, 3];\nconsole.log(b);\n```",
    "options": [
      "1",
      "2",
      "3",
      "undefined"
    ],
    "explanation": "Array destructuring picks elements by position: `a` gets `1`, `b` gets `2`. The third element (3) is simply not assigned here."
  },
  "q013": {
    "question": "What does the spread syntax do in `[1, ...[2, 3], 4]`?",
    "options": [
      "Adds the array [2, 3] as a single element",
      "Multiplies the elements",
      "Spreads [2, 3] into individual elements, giving [1, 2, 3, 4]",
      "Throws an error"
    ],
    "explanation": "`...` unpacks an iterable into individual items. `[1, ...[2, 3], 4]` produces `[1, 2, 3, 4]`. Spread is also used to copy arrays/objects without mutating the original."
  },
  "q014": {
    "question": "In what order do these log?\n\n```\nconsole.log(\"1\");\nsetTimeout(() => console.log(\"2\"), 0);\nconsole.log(\"3\");\n```",
    "options": [
      "1, 2, 3",
      "1, 3, 2",
      "2, 1, 3",
      "3, 1, 2"
    ],
    "explanation": "`setTimeout` callbacks wait until the current call stack is empty (the event loop). So the synchronous logs run first: 1, then 3, and the timer callback runs last: 2."
  },
  "q015": {
    "question": "After this code, can you still change the object?\n\n```\nconst user = { name: \"Sam\" };\nuser.name = \"Alex\";\n```",
    "options": [
      "No — const objects are frozen",
      "Yes — const only prevents reassigning the variable, not mutating properties",
      "No — it throws an error",
      "Yes, but only in strict mode"
    ],
    "explanation": "`const` prevents reassigning the binding (`user = {...}` would throw), but the object itself can be mutated. Use `Object.freeze(user)` to make it truly immutable."
  },
  "q016": {
    "question": "Which of these values is FALSY in JavaScript?",
    "options": [
      "\"0\"",
      "[]",
      "{}",
      "\"\" (empty string)"
    ],
    "explanation": "There are only a few falsy values: `false`, `0`, `\"\"`, `null`, `undefined` and `NaN`. Surprisingly, `[]` and `{}` are truthy — even when empty."
  },
  "q017": {
    "question": "What does `parseInt(\"42px\")` return?",
    "options": [
      "Error",
      "42",
      "NaN",
      "420"
    ],
    "explanation": "`parseInt` reads leading digits and stops at the first character that is not a digit, so `\"42px\"` becomes `42`. If there are no leading digits, it returns `NaN`."
  },
  "q018": {
    "question": "What does optional chaining (`?.`) do?\n\n```\nuser?.address?.city\n```",
    "options": [
      "Throws an error if any part is missing",
      "Safely returns undefined instead of throwing when a value is null or undefined",
      "Deletes missing properties",
      "Sorts the object keys"
    ],
    "explanation": "If the value before `?.` is `null` or `undefined`, the whole expression becomes `undefined` instead of throwing a TypeError. It makes nested access safe and readable."
  },
  "q019": {
    "question": "What is the output?\n\n```\n\"5\" - 1\n```",
    "options": [
      "\"51\"",
      "4",
      "\"4\"",
      "NaN"
    ],
    "explanation": "Unlike `+`, the `-` operator always converts operands to numbers. `\"5\" - 1` coerces `\"5\"` to `5`, giving `4`."
  },
  "q020": {
    "question": "Which method returns a new array containing only elements that pass a test?",
    "options": [
      "slice",
      "filter",
      "find",
      "splice"
    ],
    "explanation": "`filter` keeps elements for which your callback returns a truthy value. `find` returns only the first match, and `slice`/`splice` cut contiguous ranges."
  },
  "q021": {
    "question": "What does `\"use strict\"` at the top of a file do?",
    "options": [
      "Makes the code run faster",
      "Enables strict mode: silent mistakes (like undeclared variables) become errors",
      "Forces all strings to be uppercase",
      "Disables the console"
    ],
    "explanation": "Strict mode turns common sloppy mistakes into thrown errors — assigning to an undeclared variable, for example — and forbids some outdated syntax. Modern modules run in strict mode automatically."
  },
  "q022": {
    "question": "How do you check whether an object is an instance of a class/constructor?",
    "options": [
      "typeof obj === MyClass",
      "obj instanceof MyClass",
      "obj is MyClass",
      "MyClass.of(obj)"
    ],
    "explanation": "The `instanceof` operator walks the prototype chain and reports whether the constructor's prototype is in it. `[] instanceof Array` is `true`."
  },
  "q023": {
    "question": "What does `[1, 2, 3].reduce((sum, n) => sum + n, 0)` return?",
    "options": [
      "6",
      "3",
      "0",
      "[1, 2, 3]"
    ],
    "explanation": "`reduce` folds the array into a single value: it starts with the initial value `0` and feeds each element through the callback. 0 + 1 + 2 + 3 = 6."
  },
  "q024": {
    "question": "Template literals (with backticks) let you...",
    "options": [
      "Write multiline strings and embed ${expressions}",
      "Run SQL queries",
      "Define classes",
      "Only contain HTML"
    ],
    "explanation": "Backtick strings can span lines and interpolate values with `${...}`: `` `Hello, ${name}!` ``. They are the modern replacement for string concatenation with `+`."
  },
  "q025": {
    "question": "What is the output?\n\n```\nconsole.log(Boolean([]));\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "Error"
    ],
    "explanation": "Arrays are objects, and all objects are truthy in JavaScript — even empty ones. `Boolean([])` is `true`. Only the handful of falsy values listed earlier convert to `false`."
  },
  "q026": {
    "question": "A function defined like this runs immediately, once:\n\n```\n(function () { /* ... */ })();\n```\n\nWhat is it called?",
    "options": [
      "A callback",
      "An IIFE (Immediately Invoked Function Expression)",
      "A closure",
      "A factory"
    ],
    "explanation": "An IIFE is a function expression wrapped in parentheses and invoked right away. Before modules, they were the standard way to create a private scope."
  },
  "q027": {
    "question": "What does `await` do inside an `async` function?",
    "options": [
      "Pauses execution until the Promise settles, then continues with its value",
      "Blocks the whole browser",
      "Starts a new thread",
      "Repeats the function"
    ],
    "explanation": "`await` pauses only the current async function (not the page) until the Promise resolves, then resumes with the resolved value. If it rejects, you land in `catch`."
  },
  "q028": {
    "question": "How do you handle a rejected Promise with async/await?",
    "options": [
      "With a try/catch block around the await",
      "With `await.catch()`",
      "You cannot — it crashes",
      "With a switch statement"
    ],
    "explanation": "A rejected Promise awaited inside `try` jumps to `catch`, just like a thrown error. Without a catch, the rejection propagates to the caller of the async function."
  },
  "q029": {
    "question": "What is the output?\n\n```\nconsole.log(0.1 + 0.2 === 0.3);\n```",
    "options": [
      "true",
      "false",
      "Error",
      "undefined"
    ],
    "explanation": "JavaScript numbers are IEEE-754 doubles, and 0.1 + 0.2 is actually 0.30000000000000004. Floating-point equality checks are unreliable — compare with a small tolerance instead."
  },
  "q030": {
    "question": "Which statement about `===` with objects is correct?",
    "options": [
      "Two objects with identical property values are ===",
      "Objects are === only when they are the same reference",
      "=== compares objects by converting them to strings",
      "=== always returns false for objects"
    ],
    "explanation": "For objects, `===` compares references, not contents: `const a = {}; a === {}` is `false`, but `a === a` is `true`. Deep equality needs a helper or JSON comparison."
  }
};
