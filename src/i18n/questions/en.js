// English questions. Keep the same ids, options order and correctIndex
// in every other language file - only the texts are translated.
export const questions = [
  {
    "id": 1,
    "question": "Which keyword declares a constant value that cannot be reassigned?",
    "options": [
      "var",
      "let",
      "const",
      "static"
    ],
    "correctIndex": 2,
    "explanation": "`const` creates a read-only binding. Reassigning it throws a TypeError. Note: a `const` object can still have its properties changed — only the binding itself is fixed."
  },
  {
    "id": 2,
    "question": "What does this print?\n\nconsole.log(typeof null);",
    "options": [
      "\"null\"",
      "\"undefined\"",
      "\"object\"",
      "\"string\""
    ],
    "correctIndex": 2,
    "explanation": "This is a famous legacy bug from the first JavaScript engine: `typeof null` is `\"object\"`. It was never fixed because fixing it would break old code."
  },
  {
    "id": 3,
    "question": "What is the difference between `==` and `===`?",
    "options": [
      "`===` is faster",
      "`==` only works with numbers",
      "=== checks value and type, without conversion",
      "There is no difference"
    ],
    "correctIndex": 2,
    "explanation": "`==` converts types before comparing (the \"loose\" equality: `1 == \"1\"` is true). `===` (\"strict\" equality) requires the same type and value, so `1 === \"1\"` is false."
  },
  {
    "id": 4,
    "question": "What does this print?\n\nconsole.log(2 + \"2\");",
    "options": [
      "4",
      "\"22\"",
      "NaN",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "When `+` has a string operand, JavaScript converts the other operand to a string and concatenates: `2 + \"2\"` becomes `\"22\"`."
  },
  {
    "id": 5,
    "question": "Which value does JavaScript assign automatically when a variable is declared but not given a value?",
    "options": [
      "null",
      "undefined",
      "NaN",
      "false"
    ],
    "correctIndex": 1,
    "explanation": "`let x;` leaves `x` as `undefined`. `null` is different — it is a value a programmer sets deliberately to mean \"no object here\"."
  },
  {
    "id": 6,
    "question": "Which array method creates a NEW array by transforming each element?",
    "options": [
      "forEach",
      "map",
      "push",
      "sort"
    ],
    "correctIndex": 1,
    "explanation": "`map` calls your function for every element and collects the return values into a new array. `forEach` only loops — it returns `undefined`."
  },
  {
    "id": 7,
    "question": "In an arrow function, `this` is...",
    "options": [
      "Bound to the element that was clicked",
      "Always the global object",
      "Taken lexically from the surrounding scope",
      "Undefined"
    ],
    "correctIndex": 2,
    "explanation": "Arrow functions do not create their own `this` — they use the `this` from the scope where they were defined. That is why they are handy inside class methods and callbacks."
  },
  {
    "id": 8,
    "question": "What does an `async` function always return?",
    "options": [
      "The return value directly",
      "A Promise",
      "undefined",
      "A generator"
    ],
    "correctIndex": 1,
    "explanation": "An `async` function always returns a Promise. `return 5` inside one resolves that Promise with `5`, and a thrown error rejects it."
  },
  {
    "id": 9,
    "question": "What is a closure?",
    "options": [
      "A way to close a file",
      "A function that keeps access to variables from where it was created, even after that scope has finished",
      "A private class field",
      "An end tag in HTML"
    ],
    "correctIndex": 1,
    "explanation": "When a function is created inside another function, it \"closes over\" the outer variables and keeps them alive. This is how counters, factories and private state are built in JS."
  },
  {
    "id": 10,
    "question": "What happens here?\n\nconsole.log(x);\nlet x = 10;",
    "options": [
      "Prints 10",
      "Prints undefined",
      "Prints null",
      "Throws a ReferenceError"
    ],
    "correctIndex": 3,
    "explanation": "`let` and `const` declarations are hoisted but sit in the \"temporal dead zone\" until execution reaches them. Accessing them earlier throws a ReferenceError."
  },
  {
    "id": 11,
    "question": "What is the result of `NaN === NaN`?",
    "options": [
      "true",
      "false",
      "undefined",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "`NaN` is not equal to anything — not even itself. That is why `NaN === NaN` is `false`. Use `Number.isNaN(value)` to test for it."
  },
  {
    "id": 12,
    "question": "What does this print?\n\nconst [a, b] = [1, 2, 3];\nconsole.log(b);",
    "options": [
      "1",
      "2",
      "3",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Array destructuring picks elements by position: `a` gets `1`, `b` gets `2`. The third element (3) is simply not assigned here."
  },
  {
    "id": 13,
    "question": "What does the spread syntax do in `[1, ...[2, 3], 4]`?",
    "options": [
      "Adds the array [2, 3] as a single element",
      "Multiplies the elements",
      "Spreads [2, 3] into individual elements, giving [1, 2, 3, 4]",
      "Throws an error"
    ],
    "correctIndex": 2,
    "explanation": "`...` unpacks an iterable into individual items. `[1, ...[2, 3], 4]` produces `[1, 2, 3, 4]`. Spread is also used to copy arrays/objects without mutating the original."
  },
  {
    "id": 14,
    "question": "In what order do these log?\n\nconsole.log(\"1\");\nsetTimeout(() => console.log(\"2\"), 0);\nconsole.log(\"3\");",
    "options": [
      "1, 2, 3",
      "1, 3, 2",
      "2, 1, 3",
      "3, 1, 2"
    ],
    "correctIndex": 1,
    "explanation": "`setTimeout` callbacks wait until the current call stack is empty (the event loop). So the synchronous logs run first: 1, then 3, and the timer callback runs last: 2."
  },
  {
    "id": 15,
    "question": "After this code, can you still change the object?\n\nconst user = { name: \"Sam\" };\nuser.name = \"Alex\";",
    "options": [
      "No — const objects are frozen",
      "Yes — const only prevents reassigning the variable, not mutating properties",
      "No — it throws an error",
      "Yes, but only in strict mode"
    ],
    "correctIndex": 1,
    "explanation": "`const` prevents reassigning the binding (`user = {...}` would throw), but the object itself can be mutated. Use `Object.freeze(user)` to make it truly immutable."
  },
  {
    "id": 16,
    "question": "Which of these values is FALSY in JavaScript?",
    "options": [
      "\"0\"",
      "[]",
      "{}",
      "\"\" (empty string)"
    ],
    "correctIndex": 3,
    "explanation": "There are only a few falsy values: `false`, `0`, `\"\"`, `null`, `undefined` and `NaN`. Surprisingly, `[]` and `{}` are truthy — even when empty."
  },
  {
    "id": 17,
    "question": "What does `parseInt(\"42px\")` return?",
    "options": [
      "Error",
      "42",
      "NaN",
      "420"
    ],
    "correctIndex": 1,
    "explanation": "`parseInt` reads leading digits and stops at the first character that is not a digit, so `\"42px\"` becomes `42`. If there are no leading digits, it returns `NaN`."
  },
  {
    "id": 18,
    "question": "What does optional chaining (`?.`) do?\n\nuser?.address?.city",
    "options": [
      "Throws an error if any part is missing",
      "Safely returns undefined instead of throwing when a value is null or undefined",
      "Deletes missing properties",
      "Sorts the object keys"
    ],
    "correctIndex": 1,
    "explanation": "If the value before `?.` is `null` or `undefined`, the whole expression becomes `undefined` instead of throwing a TypeError. It makes nested access safe and readable."
  },
  {
    "id": 19,
    "question": "What is the output?\n\n\"5\" - 1",
    "options": [
      "\"51\"",
      "4",
      "\"4\"",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "Unlike `+`, the `-` operator always converts operands to numbers. `\"5\" - 1` coerces `\"5\"` to `5`, giving `4`."
  },
  {
    "id": 20,
    "question": "Which method returns a new array containing only elements that pass a test?",
    "options": [
      "slice",
      "filter",
      "find",
      "splice"
    ],
    "correctIndex": 1,
    "explanation": "`filter` keeps elements for which your callback returns a truthy value. `find` returns only the first match, and `slice`/`splice` cut contiguous ranges."
  },
  {
    "id": 21,
    "question": "What does `\"use strict\"` at the top of a file do?",
    "options": [
      "Makes the code run faster",
      "Enables strict mode: silent mistakes (like undeclared variables) become errors",
      "Forces all strings to be uppercase",
      "Disables the console"
    ],
    "correctIndex": 1,
    "explanation": "Strict mode turns common sloppy mistakes into thrown errors — assigning to an undeclared variable, for example — and forbids some outdated syntax. Modern modules run in strict mode automatically."
  },
  {
    "id": 22,
    "question": "How do you check whether an object is an instance of a class/constructor?",
    "options": [
      "typeof obj === MyClass",
      "obj instanceof MyClass",
      "obj is MyClass",
      "MyClass.of(obj)"
    ],
    "correctIndex": 1,
    "explanation": "The `instanceof` operator walks the prototype chain and reports whether the constructor's prototype is in it. `[] instanceof Array` is `true`."
  },
  {
    "id": 23,
    "question": "What does `[1, 2, 3].reduce((sum, n) => sum + n, 0)` return?",
    "options": [
      "6",
      "3",
      "0",
      "[1, 2, 3]"
    ],
    "correctIndex": 0,
    "explanation": "`reduce` folds the array into a single value: it starts with the initial value `0` and feeds each element through the callback. 0 + 1 + 2 + 3 = 6."
  },
  {
    "id": 24,
    "question": "Template literals (with backticks) let you...",
    "options": [
      "Write multiline strings and embed ${expressions}",
      "Run SQL queries",
      "Define classes",
      "Only contain HTML"
    ],
    "correctIndex": 0,
    "explanation": "Backtick strings can span lines and interpolate values with `${...}`: `` `Hello, ${name}!` ``. They are the modern replacement for string concatenation with `+`."
  },
  {
    "id": 25,
    "question": "What is the output?\n\nconsole.log(Boolean([]));",
    "options": [
      "false",
      "true",
      "undefined",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "Arrays are objects, and all objects are truthy in JavaScript — even empty ones. `Boolean([])` is `true`. Only the handful of falsy values listed earlier convert to `false`."
  },
  {
    "id": 26,
    "question": "A function defined like this runs immediately, once:\n\n(function () { /* ... */ })();\n\nWhat is it called?",
    "options": [
      "A callback",
      "An IIFE (Immediately Invoked Function Expression)",
      "A closure",
      "A factory"
    ],
    "correctIndex": 1,
    "explanation": "An IIFE is a function expression wrapped in parentheses and invoked right away. Before modules, they were the standard way to create a private scope."
  },
  {
    "id": 27,
    "question": "What does `await` do inside an `async` function?",
    "options": [
      "Pauses execution until the Promise settles, then continues with its value",
      "Blocks the whole browser",
      "Starts a new thread",
      "Repeats the function"
    ],
    "correctIndex": 0,
    "explanation": "`await` pauses only the current async function (not the page) until the Promise resolves, then resumes with the resolved value. If it rejects, you land in `catch`."
  },
  {
    "id": 28,
    "question": "How do you handle a rejected Promise with async/await?",
    "options": [
      "With a try/catch block around the await",
      "With `await.catch()`",
      "You cannot — it crashes",
      "With a switch statement"
    ],
    "correctIndex": 0,
    "explanation": "A rejected Promise awaited inside `try` jumps to `catch`, just like a thrown error. Without a catch, the rejection propagates to the caller of the async function."
  },
  {
    "id": 29,
    "question": "What is the output?\n\nconsole.log(0.1 + 0.2 === 0.3);",
    "options": [
      "true",
      "false",
      "Error",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "JavaScript numbers are IEEE-754 doubles, and 0.1 + 0.2 is actually 0.30000000000000004. Floating-point equality checks are unreliable — compare with a small tolerance instead."
  },
  {
    "id": 30,
    "question": "Which statement about `===` with objects is correct?",
    "options": [
      "Two objects with identical property values are ===",
      "Objects are === only when they are the same reference",
      "=== compares objects by converting them to strings",
      "=== always returns false for objects"
    ],
    "correctIndex": 1,
    "explanation": "For objects, `===` compares references, not contents: `const a = {}; a === {}` is `false`, but `a === a` is `true`. Deep equality needs a helper or JSON comparison."
  },
  {
    "id": 31,
    "question": "In the code \"let a = 10; let b = a; b = 20;\", what is the value of a?",
    "options": [
      "10",
      "20",
      "undefined",
      "ReferenceError"
    ],
    "correctIndex": 0,
    "explanation": "Primitive values are copied by value. Assigning b does not change a, so reassigning b leaves a equal to 10."
  },
  {
    "id": 32,
    "question": "In the code \"const a = { n: 1 }; const b = a; b.n = 2;\", what is a.n?",
    "options": [
      "1",
      "undefined",
      "2",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "Object bindings hold references to the same object. Mutating through b changes the object that a also references."
  },
  {
    "id": 33,
    "question": "Which statement about a const object binding is true?",
    "options": [
      "The object cannot be mutated",
      "All properties become read-only",
      "It can be reassigned only once",
      "The binding cannot be reassigned, but object properties can be mutated"
    ],
    "correctIndex": 3,
    "explanation": "const prevents rebinding the identifier, not mutating the object it holds. Property assignment is still allowed unless the property is made non-writable."
  },
  {
    "id": 34,
    "question": "Why can \"abc\".toUpperCase() work even though strings are primitives?",
    "options": [
      "String primitives are secretly mutable objects",
      "JavaScript creates a temporary String wrapper for property access",
      "String methods mutate the original primitive value",
      "toUpperCase is only available after calling Object.assign"
    ],
    "correctIndex": 1,
    "explanation": "Property access on a primitive temporarily boxes it in a matching wrapper object. The method returns a new string and does not mutate the primitive."
  },
  {
    "id": 35,
    "question": "What does assigning obj.x = null most directly signal?",
    "options": [
      "x intentionally has no object value",
      "x creates a new object",
      "x becomes undeclared",
      "x is converted to the number zero"
    ],
    "correctIndex": 0,
    "explanation": "null is a primitive value commonly used to represent an intentional absence of an object value. The property still exists on the object."
  },
  {
    "id": 36,
    "question": "Which statement about Symbol values is correct?",
    "options": [
      "Two Symbols with the same description are equal",
      "Symbols are object wrappers around strings",
      "Symbols are automatically converted to strings in string concatenation",
      "Each call to Symbol() creates a unique primitive value that can be an object key"
    ],
    "correctIndex": 3,
    "explanation": "Every Symbol() call produces a unique primitive value. Symbols are useful as non-string object property keys, and identical descriptions do not make two symbols equal."
  },
  {
    "id": 37,
    "question": "What happens in arithmetic that mixes BigInt and Number, such as \"1n + 2\"?",
    "options": [
      "3",
      "3n",
      "A TypeError",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "BigInt and Number values cannot be mixed directly in arithmetic. The operands must be converted explicitly, but doing so can lose precision."
  },
  {
    "id": 38,
    "question": "What is the result of Number(\"   \")?",
    "options": [
      "NaN",
      "0",
      "Infinity",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Numeric conversion of a whitespace-only string produces zero. A nonempty string with non-numeric characters would produce NaN instead."
  },
  {
    "id": 39,
    "question": "Which expression explicitly converts a value to a number?",
    "options": [
      "+value",
      "!!value",
      "typeof value",
      "value.toString()"
    ],
    "correctIndex": 0,
    "explanation": "Unary plus applies numeric conversion to its operand. Double negation converts to boolean, typeof returns a string, and toString converts to string."
  },
  {
    "id": 40,
    "question": "Which value is falsy in a boolean context?",
    "options": [
      "[]",
      "{}",
      "NaN",
      "function () {}"
    ],
    "correctIndex": 2,
    "explanation": "NaN is one of the JavaScript falsy values. Empty arrays, empty objects, and functions are truthy because they are objects or callable objects."
  },
  {
    "id": 41,
    "question": "Why does an if statement whose condition is an empty array run its body?",
    "options": [
      "Empty arrays are falsy",
      "JavaScript compares the array length to zero",
      "Arrays are converted to null in conditions",
      "An empty array is an object, and objects are truthy"
    ],
    "correctIndex": 3,
    "explanation": "Arrays are objects, and ordinary objects are always truthy. The condition checks the array value itself, not whether the array has elements."
  },
  {
    "id": 42,
    "question": "What does the code const x = 0 || \"fallback\"; assign to x?",
    "options": [
      "true",
      "false",
      "0",
      "\"fallback\""
    ],
    "correctIndex": 3,
    "explanation": "Logical OR returns an operand, not necessarily a boolean. Because 0 is falsy, the expression returns the right operand, \"fallback\"."
  },
  {
    "id": 43,
    "question": "What is returned by user && user.name when user is null?",
    "options": [
      "TypeError",
      "undefined",
      "null",
      "false"
    ],
    "correctIndex": 2,
    "explanation": "Logical AND short-circuits when the left operand is falsy. Since null is falsy, the right operand is never evaluated and null is returned."
  },
  {
    "id": 44,
    "question": "What is the result of 0 ?? 10?",
    "options": [
      "0",
      "10",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "Nullish coalescing returns the right operand only when the left operand is null or undefined. Zero is neither, so 0 is returned."
  },
  {
    "id": 45,
    "question": "For an ordinary object with no custom conversion method, which method is tried first for string coercion?",
    "options": [
      "valueOf()",
      "toString()",
      "toJSON()",
      "constructor()"
    ],
    "correctIndex": 1,
    "explanation": "With a string hint, ordinary object-to-primitive conversion tries toString before valueOf. A custom Symbol.toPrimitive method would take precedence if present."
  },
  {
    "id": 46,
    "question": "Inside a function, what scope does a var declaration belong to?",
    "options": [
      "Only the nearest block",
      "Only the current statement",
      "The enclosing function, or global scope if outside a function",
      "Only the file that declares it"
    ],
    "correctIndex": 2,
    "explanation": "var declarations are function-scoped rather than block-scoped. Blocks such as if and for do not create a separate var scope."
  },
  {
    "id": 47,
    "question": "Inside a function, what does console.log(x); var x = 3; log?",
    "options": [
      "undefined",
      "3",
      "ReferenceError",
      "null"
    ],
    "correctIndex": 0,
    "explanation": "The var binding is hoisted to the top of its function scope with an initial value of undefined. The assignment to 3 happens after the log."
  },
  {
    "id": 48,
    "question": "Why can a function declaration be called before its textual position in the same scope?",
    "options": [
      "A function declaration is wrapped in a Promise",
      "JavaScript treats it as a class method",
      "Function declarations run only after an await boundary",
      "The declaration is hoisted with its function value during instantiation"
    ],
    "correctIndex": 3,
    "explanation": "Function declarations are hoisted together with their initialized function value. That makes the function callable before the declaration appears in source order."
  },
  {
    "id": 49,
    "question": "What usually happens when a const-assigned function expression is called before its definition line?",
    "options": [
      "It always works because function expressions hoist their values",
      "The const binding is uninitialized until the expression is evaluated, so access throws",
      "It returns undefined and the call is ignored",
      "It always causes a SyntaxError"
    ],
    "correctIndex": 1,
    "explanation": "A function expression is not hoisted like a function declaration. With const, the binding is uninitialized until the initializer runs, so early access throws."
  },
  {
    "id": 50,
    "question": "In the code const f = function g() { return g === f; }; f(); what is returned?",
    "options": [
      "SyntaxError",
      "false",
      "true",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "A named function expression creates an internal binding for its own name. Here g and f both refer to the same function object."
  },
  {
    "id": 51,
    "question": "What is the value of sum.length for function sum(a, b = 0, ...rest) {}?",
    "options": [
      "0",
      "2",
      "3",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "Function length counts parameters before the first one with a default. Only a qualifies, so sum.length is 1."
  },
  {
    "id": 52,
    "question": "Which feature lets an inner function keep access to an outer variable after the outer function returns?",
    "options": [
      "A closure",
      "A prototype chain",
      "The event loop",
      "A callback queue"
    ],
    "correctIndex": 0,
    "explanation": "A closure is a function combined with its lexical environment. The inner function can continue reading variables from that environment after the outer call ends."
  },
  {
    "id": 53,
    "question": "What does a closure retain access to?",
    "options": [
      "A copy of every value at creation time",
      "The variable bindings from its lexical environment",
      "A snapshot of the call stack",
      "Only global variables"
    ],
    "correctIndex": 1,
    "explanation": "Closures capture bindings, not independent copies of values. If a captured binding changes later, the closure observes the updated value."
  },
  {
    "id": 54,
    "question": "After the loop for (var i = 0; i < 3; i++) { setTimeout(() => console.log(i)); }, what is logged?",
    "options": [
      "0, 1, 2",
      "0, 0, 0",
      "3, 3, 3",
      "ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "var creates one function-scoped binding shared by all callbacks. The timers run after the loop finishes, when i is 3."
  },
  {
    "id": 55,
    "question": "After the loop for (let i = 0; i < 3; i++) { setTimeout(() => console.log(i)); }, what is logged?",
    "options": [
      "3, 3, 3",
      "ReferenceError after the loop",
      "0, 0, 0",
      "0, 1, 2"
    ],
    "correctIndex": 3,
    "explanation": "A let declaration in a for loop creates a fresh binding for each iteration. Each callback closes over its own i value."
  },
  {
    "id": 56,
    "question": "What is a common purpose of an IIFE in script code?",
    "options": [
      "Run code immediately in its own scope and avoid global pollution",
      "Convert any function into an async function",
      "Force strict mode for the whole program",
      "Create a new prototype chain"
    ],
    "correctIndex": 0,
    "explanation": "An Immediately Invoked Function Expression runs as soon as it is defined. Its local variables stay outside the global namespace."
  },
  {
    "id": 57,
    "question": "Which arrow function returns an object literal with a property x equal to 1?",
    "options": [
      "const f = () => { x: 1 };",
      "const f = () => ({ x: 1 });",
      "const f = () => new { x: 1 };",
      "const f = () => x: 1;"
    ],
    "correctIndex": 1,
    "explanation": "Parentheses around the object literal make it an expression rather than a function body. Without them, braces are parsed as a block and the function returns undefined."
  },
  {
    "id": 58,
    "question": "Which kind of function has no prototype property of its own and cannot be used with new?",
    "options": [
      "Function declaration",
      "Function expression",
      "Arrow function",
      "Object method"
    ],
    "correctIndex": 2,
    "explanation": "Arrow functions are not constructors and do not have their own prototype property. Using new with an arrow function throws a TypeError."
  },
  {
    "id": 59,
    "question": "Inside an arrow function, what does the name arguments refer to?",
    "options": [
      "A fresh array containing only arrow parameters",
      "An empty object",
      "A Map of parameter names",
      "The arguments object of the nearest enclosing non-arrow function"
    ],
    "correctIndex": 3,
    "explanation": "Arrow functions do not create their own arguments binding. A reference inside an arrow function resolves to the nearest enclosing function that has one."
  },
  {
    "id": 60,
    "question": "How is a rest parameter such as ...nums represented inside the function body?",
    "options": [
      "A real Array",
      "An array-like object without length",
      "A string",
      "Only an iterator, with no indexing"
    ],
    "correctIndex": 0,
    "explanation": "A rest parameter collects the remaining arguments into an actual Array. Array methods and indexing can be used directly on it."
  },
  {
    "id": 61,
    "question": "Given function f(x = 5) { return x; }, what does f(null) return?",
    "options": [
      "5",
      "null",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Default parameter values apply when the argument is undefined, not when it is null. Passing null makes x equal to null."
  },
  {
    "id": 62,
    "question": "Given let n = 1; function f(x = n) { return x; } n = 2; f(); what is returned?",
    "options": [
      "1",
      "undefined",
      "2",
      "ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "A default parameter expression is evaluated when the function is called. Since n is 2 at call time, x becomes 2."
  },
  {
    "id": 63,
    "question": "Which parameter order is generally most predictable when defaults are used?",
    "options": [
      "Place defaulted parameters before required parameters",
      "Place rest parameters before default parameters",
      "Use defaults only after the rest parameter",
      "Place required parameters before parameters with defaults"
    ],
    "correctIndex": 3,
    "explanation": "Arguments are assigned left to right, so placing required parameters first avoids surprising gaps. A caller can still pass undefined to request a default explicitly."
  },
  {
    "id": 64,
    "question": "Given function f({ x = 1 } = {}) { return x; }, what does f() return?",
    "options": [
      "1",
      "undefined",
      "null",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "The empty default object prevents destructuring undefined. The property default then supplies 1 when x is missing."
  },
  {
    "id": 65,
    "question": "Which operation works directly on the arguments object of a normal function?",
    "options": [
      "arguments.map(callback)",
      "arguments.slice(1)",
      "arguments.length",
      "arguments.includes(value)"
    ],
    "correctIndex": 2,
    "explanation": "arguments is array-like: it has indexed entries and a length property. It does not inherit Array methods such as map, slice, or includes."
  },
  {
    "id": 66,
    "question": "In non-strict code with simple parameters, changing arguments[0] can also change the first parameter. Which feature prevents that mapped behavior?",
    "options": [
      "Using two parameters",
      "Adding a default or rest parameter",
      "Calling with fewer arguments",
      "Returning early"
    ],
    "correctIndex": 1,
    "explanation": "Simple parameter lists can create a mapped arguments object. Default, rest, or destructured parameters make the arguments object unmapped."
  },
  {
    "id": 67,
    "question": "Where can a use strict directive enable strict mode for an entire script or function?",
    "options": [
      "After any executable statement",
      "Only inside class constructors",
      "Only in modules",
      "At the top of a script or at the top of a function body"
    ],
    "correctIndex": 3,
    "explanation": "A strict mode directive must appear before other statements in its script or function body. Modules are already strict by default."
  },
  {
    "id": 68,
    "question": "What happens in strict mode when code assigns to an undeclared identifier?",
    "options": [
      "A ReferenceError",
      "A new global variable",
      "A local variable",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Strict mode turns mistaken global creation into an error. Assigning to an undeclared identifier throws a ReferenceError."
  },
  {
    "id": 69,
    "question": "In a strict-mode plain function called as f(), what is the value of this?",
    "options": [
      "The global object",
      "undefined",
      "The function itself",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "In strict mode, this is not boxed or replaced by the global object for an unbound call. It remains undefined."
  },
  {
    "id": 70,
    "question": "For the call obj.method(), what is this inside an ordinary function used as method?",
    "options": [
      "The method function object",
      "The global object",
      "The object before the dot",
      "Always undefined"
    ],
    "correctIndex": 2,
    "explanation": "A method call uses the receiver object as this. In obj.method(), the receiver is obj."
  },
  {
    "id": 71,
    "question": "Why can a detached method lose its original receiver?",
    "options": [
      "Methods permanently store their original receiver",
      "Object properties are copied when accessed",
      "this is ignored in ordinary functions",
      "this is determined by the call site, not by where the function was defined"
    ],
    "correctIndex": 3,
    "explanation": "For ordinary functions, this comes from how the function is called. Removing the obj.method() call shape removes obj as the receiver."
  },
  {
    "id": 72,
    "question": "Which call sets this to user and passes 1 and 2 as separate arguments to fn?",
    "options": [
      "fn.call(user, [1, 2])",
      "fn.apply(user, 1, 2)",
      "fn.call(user, 1, 2)",
      "fn.bind([1, 2], user)"
    ],
    "correctIndex": 2,
    "explanation": "Function.prototype.call takes the thisArg first and then individual arguments. The array form is used by apply instead."
  },
  {
    "id": 73,
    "question": "Which method invokes a function with a chosen thisArg and an array-like list of arguments?",
    "options": [
      "call",
      "apply",
      "bind",
      "valueOf"
    ],
    "correctIndex": 1,
    "explanation": "apply calls the function immediately using an array or array-like object for arguments. call receives separate argument values, and bind returns a new function."
  },
  {
    "id": 74,
    "question": "What does fn.bind(obj) return?",
    "options": [
      "The immediate return value of fn",
      "A new bound function with this fixed to obj",
      "A plain object wrapping fn",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "bind does not call the function immediately. It returns a new function that, when invoked, has its this value fixed to the supplied object."
  },
  {
    "id": 75,
    "question": "When a normal function is used with new, what does this refer to during construction?",
    "options": [
      "The newly created instance",
      "The global object",
      "The caller function",
      "The prototype object itself"
    ],
    "correctIndex": 0,
    "explanation": "The new operator creates a fresh object and calls the constructor with this bound to that object. Instance fields are commonly added through this."
  },
  {
    "id": 76,
    "question": "If a constructor called with new explicitly returns a primitive value, what happens?",
    "options": [
      "The primitive is returned",
      "The newly created object is returned",
      "A TypeError is thrown",
      "undefined is returned"
    ],
    "correctIndex": 1,
    "explanation": "A constructor can override the result only by returning an object. A returned primitive is ignored, so the newly created instance is returned."
  },
  {
    "id": 77,
    "question": "Why does a recursive function need a base case?",
    "options": [
      "To make the function asynchronous",
      "To bind this to the caller",
      "To stop recursive calls and prevent unbounded stack growth",
      "To enable rest parameters"
    ],
    "correctIndex": 2,
    "explanation": "A base case gives recursion a terminating condition. Without one, calls keep accumulating until the engine exhausts the call stack."
  },
  {
    "id": 78,
    "question": "Which error commonly results from recursion that never reaches a base case?",
    "options": [
      "RangeError or InternalError for too much recursion",
      "SyntaxError for invalid recursion",
      "TypeError for calling a function",
      "ReferenceError for missing this"
    ],
    "correctIndex": 0,
    "explanation": "Excessive recursive calls exhaust the call stack. Depending on the engine, the reported error is RangeError or InternalError."
  },
  {
    "id": 79,
    "question": "Which statement best describes a pure function?",
    "options": [
      "It always returns a Promise",
      "It always mutates its input",
      "It must use recursion",
      "It returns the same result for the same inputs and has no observable side effects"
    ],
    "correctIndex": 3,
    "explanation": "Purity means deterministic output for the same inputs and no observable side effects such as mutating external state."
  },
  {
    "id": 80,
    "question": "Which statement about function declarations and function expressions is correct?",
    "options": [
      "A function declaration can be passed directly as an argument in all cases",
      "A function expression produces a function value and can be used where an expression is expected",
      "Only async function declarations are expressions",
      "Declarations and expressions have identical grammar"
    ],
    "correctIndex": 1,
    "explanation": "A function expression evaluates to a Function object, so it can be assigned, passed as an argument, or invoked immediately. A declaration is a statement form."
  },
  {
    "id": 81,
    "question": "In an object literal, what does a computed property key such as { [key]: 1 } do when key is 'score'?",
    "options": [
      "It creates a property literally named key",
      "It creates a property literally named [key]",
      "It creates a property named score",
      "It produces a syntax error"
    ],
    "correctIndex": 2,
    "explanation": "Brackets around a key make JavaScript evaluate the expression and use its result as the property key. Since key contains 'score', the property name is score."
  },
  {
    "id": 82,
    "question": "In an object literal, what does the shorthand { name } mean?",
    "options": [
      "It creates a property whose value is the string name",
      "It is the same as { name: name } using the variable named name",
      "It creates a method that always returns the name string",
      "It creates a symbol-keyed property"
    ],
    "correctIndex": 1,
    "explanation": "Shorthand properties pull a value from a variable with the same name. The object gets an own property named name whose value is the value of that variable."
  },
  {
    "id": 83,
    "question": "What does Object.create(proto) use as the prototype of the new object?",
    "options": [
      "A shallow copy of proto as own properties",
      "Always Object.prototype",
      "null, because no parent can be supplied",
      "An object whose internal prototype is proto"
    ],
    "correctIndex": 3,
    "explanation": "Object.create sets the new object internal [[Prototype]] slot to its first argument. It does not copy proto properties onto the new object."
  },
  {
    "id": 84,
    "question": "Which check returns false for inherited properties?",
    "options": [
      "key in obj",
      "Object.hasOwn(obj, key)",
      "obj[key] !== undefined",
      "Reflect.has(obj, key)"
    ],
    "correctIndex": 1,
    "explanation": "Object.hasOwn only inspects own properties. The in operator and Reflect.has also search the prototype chain, and a value check cannot distinguish inherited from missing when the value is undefined."
  },
  {
    "id": 85,
    "question": "When reading obj.missing and that key is not an own property, what happens by default?",
    "options": [
      "The read always throws a ReferenceError",
      "The engine creates a new own property automatically",
      "The engine follows the prototype chain until the key is found or the chain ends",
      "The read returns Object.prototype regardless of the chain"
    ],
    "correctIndex": 2,
    "explanation": "Property lookup first checks the object itself and then each object in the prototype chain. If no match is found before null, the result is undefined."
  },
  {
    "id": 86,
    "question": "Which call returns the internal prototype of obj?",
    "options": [
      "Object.getPrototypeOf(obj)",
      "obj.constructor.prototype",
      "Object.prototype",
      "Object.getOwnPropertyDescriptor(obj)"
    ],
    "correctIndex": 0,
    "explanation": "Object.getPrototypeOf reads the internal [[Prototype]] of an object. The constructor property can be shadowed, so obj.constructor.prototype is not a reliable substitute."
  },
  {
    "id": 87,
    "question": "Why is Object.setPrototypeOf often avoided on objects that are already in use?",
    "options": [
      "It permanently freezes the object",
      "It converts all data properties into accessors",
      "Changing the internal prototype after creation can deoptimize engines that rely on stable shapes",
      "It deletes every own property first"
    ],
    "correctIndex": 2,
    "explanation": "Changing the internal prototype after creation can invalidate engine assumptions about object layout. Creating the right prototype up front with Object.create or a class is usually preferable."
  },
  {
    "id": 88,
    "question": "Which statement best describes what new C() does for a normal constructor function?",
    "options": [
      "It calls C with this set to the global object and returns undefined",
      "It creates a new object with C.prototype as its prototype, calls C with that object as this, and returns the object",
      "It copies all static properties of C onto a plain object",
      "It only works when C is an arrow function"
    ],
    "correctIndex": 1,
    "explanation": "A new object with its prototype set to C.prototype is created, the constructor runs with that object as this, and primitive returns are ignored. If the constructor returns an object, that object becomes the result."
  },
  {
    "id": 89,
    "question": "By default, what does obj instanceof C check?",
    "options": [
      "Whether obj was created by the exact source text of C",
      "Whether obj has an own property named prototype",
      "Whether C has an own property named constructor",
      "Whether C.prototype appears anywhere in the prototype chain of obj"
    ],
    "correctIndex": 3,
    "explanation": "The ordinary instanceof check walks the prototype chain of obj and looks for C.prototype. Prototype relationships can be changed, so the check is about the chain rather than the creation history."
  },
  {
    "id": 90,
    "question": "How can a class customize the result of value instanceof MyClass?",
    "options": [
      "Define a static [Symbol.hasInstance](value) method",
      "Define an instance method named instanceof",
      "Override Object.prototype.toString",
      "Make the class non-extensible"
    ],
    "correctIndex": 0,
    "explanation": "instanceof calls the static Symbol.hasInstance method when it exists. The method receives the left-hand value and returns a boolean."
  },
  {
    "id": 91,
    "question": "Which property descriptor object is valid for Object.defineProperty?",
    "options": [
      "{ value: 1, get() { return 1; } }",
      "{ writable: true, set(v) { this.value = v; } }",
      "{ value: 1, writable: true, enumerable: true, configurable: true }",
      "{ get() { return 1; }, configurable: true, enumerable: true, writable: false }"
    ],
    "correctIndex": 2,
    "explanation": "A conventional data descriptor can define value, writable, enumerable, and configurable. A descriptor cannot mix data attributes with get or set."
  },
  {
    "id": 92,
    "question": "An existing data property has writable set to false. What happens when strict mode code assigns to it?",
    "options": [
      "The property becomes configurable",
      "A TypeError is thrown",
      "The assignment silently succeeds in strict mode",
      "The property is converted into a setter"
    ],
    "correctIndex": 1,
    "explanation": "A non-writable data property cannot be assigned a new value. Sloppy mode silently ignores the assignment, but strict mode throws a TypeError."
  },
  {
    "id": 93,
    "question": "What does Object.keys(obj) return?",
    "options": [
      "All own properties, including symbol keys",
      "All inherited string keys",
      "Only non-enumerable own string keys",
      "An array of own enumerable string keys"
    ],
    "correctIndex": 3,
    "explanation": "Object.keys lists own enumerable properties whose keys are strings. It excludes symbols, inherited properties, and non-enumerable properties."
  },
  {
    "id": 94,
    "question": "If a property descriptor has configurable set to false and writable set to true, which change is still allowed?",
    "options": [
      "Assign a new value to the data property",
      "Change configurable to true",
      "Change enumerable to false",
      "Convert it into an accessor"
    ],
    "correctIndex": 0,
    "explanation": "With configurable false and writable true, the stored value may still be changed. Descriptor changes that require configurability, such as changing enumerability or converting to an accessor, are blocked."
  },
  {
    "id": 95,
    "question": "An accessor property has a getter but no setter. What happens in strict mode when code assigns to it?",
    "options": [
      "The value is stored as a new data property",
      "The getter is called with the assigned value",
      "A TypeError is thrown",
      "The assignment is always ignored without an error"
    ],
    "correctIndex": 2,
    "explanation": "An accessor with no setter has no way to accept an assignment. In strict mode the assignment throws a TypeError; in sloppy mode it is ignored."
  },
  {
    "id": 96,
    "question": "An accessor property has a setter but no getter. What is the result of reading it?",
    "options": [
      "The last value passed to the setter",
      "undefined",
      "The setter function itself",
      "A ReferenceError is thrown"
    ],
    "correctIndex": 1,
    "explanation": "Reading an accessor invokes its getter. When no getter exists, the read produces undefined even if a setter has been called before."
  },
  {
    "id": 97,
    "question": "Given const proto = { get label() { return this.name; } }; const a = Object.create(proto); a.name = 'Ada'; what is a.label?",
    "options": [
      "undefined",
      "An empty string",
      "Ada",
      "A TypeError is thrown"
    ],
    "correctIndex": 2,
    "explanation": "The getter runs with a as the receiver, so this.name finds the own property on a. Getters are not bound to the object where they were defined."
  },
  {
    "id": 98,
    "question": "Which statement about Object.assign(target, source) is accurate?",
    "options": [
      "It copies inherited properties as well as own properties",
      "It creates a deeply cloned copy of every nested object",
      "It ignores symbol-keyed properties",
      "It copies own enumerable string and symbol properties and is shallow"
    ],
    "correctIndex": 3,
    "explanation": "Object.assign reads own enumerable string and symbol properties from source and writes them to target. It is shallow and uses Get and Set operations, so getters and setters can run."
  },
  {
    "id": 99,
    "question": "What does const copy = { ...obj } do?",
    "options": [
      "Creates a deep clone of obj",
      "Creates a shallow copy of the own enumerable properties of obj",
      "Creates an object with the same prototype but no properties",
      "Throws unless obj is a class instance"
    ],
    "correctIndex": 1,
    "explanation": "Object spread enumerates own enumerable properties and defines them on a fresh ordinary object. Nested objects are shared, so the copy is shallow."
  },
  {
    "id": 100,
    "question": "After Object.freeze(obj), which statement is true?",
    "options": [
      "The object cannot gain or lose properties, and its data properties cannot be rewritten",
      "Every nested object is frozen too",
      "All data properties become getters",
      "The object prototype is removed"
    ],
    "correctIndex": 0,
    "explanation": "Object.freeze makes the object non-extensible and marks properties non-configurable and non-writable. It is shallow, so objects referenced by properties can still change."
  },
  {
    "id": 101,
    "question": "What does Object.seal(obj) prevent?",
    "options": [
      "All assignment to existing properties",
      "Only access to inherited properties",
      "Adding or deleting properties and making existing properties non-configurable",
      "All changes, including nested object mutation"
    ],
    "correctIndex": 2,
    "explanation": "Sealing makes an object non-extensible and makes existing properties non-configurable. Existing writable data properties can still be assigned."
  },
  {
    "id": 102,
    "question": "What is the main effect of Object.preventExtensions(obj)?",
    "options": [
      "It prevents reading missing properties",
      "It makes every property non-writable",
      "It removes the prototype of obj",
      "It prevents new own properties from being added"
    ],
    "correctIndex": 3,
    "explanation": "A non-extensible object cannot gain new own properties. Existing properties can still be changed or deleted when their descriptors allow it."
  },
  {
    "id": 103,
    "question": "Which expression tests whether a property exists on the object or anywhere in its prototype chain?",
    "options": [
      "'x' in obj",
      "Object.hasOwn(obj, 'x')",
      "Object.keys(obj).includes('x')",
      "obj.hasOwnProperty('x')"
    ],
    "correctIndex": 0,
    "explanation": "The in operator checks the full prototype chain for the property key. Object.hasOwn and a hasOwnProperty call check only own properties."
  },
  {
    "id": 104,
    "question": "What is the effect of delete obj.x when x is a configurable own property?",
    "options": [
      "It sets x to null but keeps the property",
      "It removes all inherited properties with the same name",
      "It removes the own property and returns true",
      "It makes x non-enumerable"
    ],
    "correctIndex": 2,
    "explanation": "Deleting a configurable own property removes that property from the object. For a non-configurable property, delete fails instead of removing it."
  },
  {
    "id": 105,
    "question": "What does for (const key in obj) enumerate?",
    "options": [
      "Only own symbol keys",
      "Enumerable string keys, including inherited ones",
      "Only non-enumerable own keys",
      "Only methods defined on the prototype"
    ],
    "correctIndex": 1,
    "explanation": "A for...in loop visits enumerable string keys on the object and its prototype chain. It does not visit symbol keys, and inherited keys can be filtered with Object.hasOwn."
  },
  {
    "id": 106,
    "question": "What does Object.entries(obj) return?",
    "options": [
      "An array of all own symbol keys",
      "An object containing inherited properties",
      "A list of non-enumerable descriptors",
      "An array of own enumerable string-keyed [key, value] pairs"
    ],
    "correctIndex": 3,
    "explanation": "Object.entries returns two-element arrays for own enumerable properties with string keys. Symbol keys and inherited properties are not included."
  },
  {
    "id": 107,
    "question": "Which expression creates an object from [['a', 1], ['b', 2]]?",
    "options": [
      "Object.fromEntries([['a', 1], ['b', 2]])",
      "Object.entries([['a', 1], ['b', 2]])",
      "Object.assign([['a', 1], ['b', 2]])",
      "Object.create([['a', 1], ['b', 2]])"
    ],
    "correctIndex": 0,
    "explanation": "Object.fromEntries turns an iterable of key-value pairs into a new object. It is the inverse operation of Object.entries for string-keyed data."
  },
  {
    "id": 108,
    "question": "How can you create an object that has no inherited properties or methods?",
    "options": [
      "Call Object.freeze({})",
      "Use the empty object literal and delete Object.prototype",
      "Use Object.create(null)",
      "Use Object.seal(null)"
    ],
    "correctIndex": 2,
    "explanation": "Object.create(null) sets the internal prototype to null, so the new object has no Object.prototype methods such as toString. It is often used for safe lookup tables."
  },
  {
    "id": 109,
    "question": "When bracket notation uses obj[1], what property key is used?",
    "options": [
      "The number 1 with no conversion",
      "The string '1'",
      "A symbol named 1",
      "Two keys, one number and one string"
    ],
    "correctIndex": 1,
    "explanation": "Property keys must be strings or symbols. Numeric expressions are converted to strings before lookup, so obj[1] accesses the same key as obj['1']."
  },
  {
    "id": 110,
    "question": "What does obj?.profile?.name produce when obj.profile is null?",
    "options": [
      "A TypeError",
      "null",
      "An empty object",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "Optional chaining short circuits to undefined when a value before a dot is null or undefined. It prevents the later property access from throwing."
  },
  {
    "id": 111,
    "question": "In non-strict code, what is this inside a plain function called as f() rather than as an object method?",
    "options": [
      "globalThis",
      "undefined",
      "The function object f",
      "A fresh empty object"
    ],
    "correctIndex": 0,
    "explanation": "A plain call does not provide a receiver. In sloppy mode this defaults to the global object, while in strict mode it is undefined."
  },
  {
    "id": 112,
    "question": "What is this inside obj.method() when method is an ordinary function?",
    "options": [
      "The global object",
      "Always undefined",
      "The object obj used as the call receiver",
      "The function itself"
    ],
    "correctIndex": 2,
    "explanation": "Member call syntax passes the value before the dot as the receiver. Where the function was defined does not change that receiver."
  },
  {
    "id": 113,
    "question": "After const m = obj.method, what does m() do in strict mode?",
    "options": [
      "It calls with obj as this automatically",
      "It calls with this undefined because the receiver is lost",
      "It throws because methods cannot be detached",
      "It binds this to the global object"
    ],
    "correctIndex": 1,
    "explanation": "A function is not permanently tied to the object where it was stored. Calling it as a plain function supplies no receiver, so strict mode gives this the value undefined."
  },
  {
    "id": 114,
    "question": "Which call invokes fn with this set to ctx and passes 1 and 2 as separate arguments?",
    "options": [
      "fn(ctx, 1, 2)",
      "fn.apply(ctx, 1, 2)",
      "fn.bind(1, 2, ctx)",
      "fn.call(ctx, 1, 2)"
    ],
    "correctIndex": 3,
    "explanation": "Function.prototype.call takes the this value first and then the arguments individually. Function.prototype.apply takes the arguments as an array-like object."
  },
  {
    "id": 115,
    "question": "Which expression passes the array [1, 2] as separate arguments with this set to ctx?",
    "options": [
      "fn.apply(ctx, [1, 2])",
      "fn.call(ctx, [1, 2])",
      "fn.bind([1, 2])",
      "fn(ctx, [1, 2])"
    ],
    "correctIndex": 0,
    "explanation": "Function.prototype.apply uses the second argument as an array-like list of call arguments. With ctx first, the effect is like calling fn with this set to ctx and arguments 1 and 2."
  },
  {
    "id": 116,
    "question": "What does const g = fn.bind(ctx, 1) create?",
    "options": [
      "An alias that behaves exactly like fn",
      "A bound copy of ctx",
      "A new function with this fixed to ctx and 1 preset as the first argument",
      "A Promise that resolves to the result of fn"
    ],
    "correctIndex": 2,
    "explanation": "bind returns a new function with a fixed this value and optional preset arguments. Later arguments passed to g are appended after the bound arguments."
  },
  {
    "id": 117,
    "question": "When a bound function is invoked with new, which statement is accurate?",
    "options": [
      "The bound this value is still used as the instance",
      "A newly created object is used as this, but preset arguments still apply",
      "The call always throws a TypeError",
      "All bound arguments are discarded"
    ],
    "correctIndex": 1,
    "explanation": "Constructing a bound function ignores the bound this value and uses the new instance. The bound argument list is still prepended to the constructor arguments."
  },
  {
    "id": 118,
    "question": "Which statement about class declarations is accurate?",
    "options": [
      "They are function declarations in disguise",
      "They are initialized at scope entry before any code runs",
      "They can be called without new just like ordinary functions",
      "They are block scoped and uninitialized until their declaration is evaluated"
    ],
    "correctIndex": 3,
    "explanation": "Class declarations create block-scoped bindings that are not initialized until evaluation reaches the declaration. Accessing the binding earlier throws a ReferenceError, and calling a class without new throws a TypeError."
  },
  {
    "id": 119,
    "question": "Where are ordinary instance methods defined by class syntax stored?",
    "options": [
      "As enumerable own properties of each instance",
      "On the prototype object of the class and non-enumerable",
      "Only in the constructor closure",
      "As static properties of the class constructor"
    ],
    "correctIndex": 1,
    "explanation": "Class body methods are installed on ClassName.prototype and are non-enumerable. Instances find them through the prototype chain instead of carrying a copy of each method."
  },
  {
    "id": 120,
    "question": "A base class constructor returns 42. What does new C() evaluate to?",
    "options": [
      "42",
      "A TypeError is thrown",
      "The normally created C instance, because primitive constructor returns are ignored",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "For a base constructor, returning an object overrides the newly created instance. Primitive return values are ignored, so the normal instance is produced."
  },
  {
    "id": 121,
    "question": "Why must a derived class constructor call super() before using this?",
    "options": [
      "It is only a style rule with no runtime effect",
      "The base constructor must initialize this, and reading it earlier throws a ReferenceError",
      "It copies static fields into the instance",
      "It creates the prototype object of the class"
    ],
    "correctIndex": 1,
    "explanation": "A derived constructor this value is initialized by the parent construction process. Accessing it before super() throws a ReferenceError."
  },
  {
    "id": 122,
    "question": "When are public instance fields added for a class?",
    "options": [
      "At class definition time as properties of the constructor",
      "Only when a getter first reads them",
      "After the prototype chain is deleted",
      "Before the base constructor body runs, or just after super() returns in a derived class"
    ],
    "correctIndex": 3,
    "explanation": "Each instance receives its own field properties at the appropriate construction point. Field initializers are evaluated per instance."
  },
  {
    "id": 123,
    "question": "Which statement about private fields declared with #name is accurate?",
    "options": [
      "They are ordinary string properties with hidden names",
      "They appear in Object.getOwnPropertyNames",
      "They are private names enforced by syntax and accessible only inside the declaring class",
      "They are inherited as enumerable properties"
    ],
    "correctIndex": 2,
    "explanation": "Private fields are not ordinary properties and cannot be accessed by string keys. JavaScript enforces access with a brand check, so code outside the declaring class cannot read or write them."
  },
  {
    "id": 124,
    "question": "Which statement about static class members is accurate?",
    "options": [
      "They are properties of the class constructor and can be reached through subclasses by static inheritance",
      "They are copied onto every instance at construction time",
      "They are available only inside other static methods",
      "They must be declared with #name"
    ],
    "correctIndex": 0,
    "explanation": "A static method or field is a member of the class constructor, not of instances. Because extends links the subclass constructor to the base constructor through the prototype chain, static members are inherited."
  },
  {
    "id": 125,
    "question": "How are top-level bindings in an ES module scoped?",
    "options": [
      "They always become properties of globalThis",
      "They live in module scope and are not global unless explicitly exposed",
      "They are local to the import statement only",
      "They share one scope with every classic script on the page"
    ],
    "correctIndex": 1,
    "explanation": "Each ES module has its own top-level scope. Bindings must be exported to be imported elsewhere, and importing a module does not place them in the global scope."
  },
  {
    "id": 126,
    "question": "A module contains export const limit = 10. Which import statement reads it correctly?",
    "options": [
      "import limit from './config.js';",
      "import { limit: 10 } from './config.js';",
      "import limit = require('./config.js');",
      "import { limit } from './config.js';"
    ],
    "correctIndex": 3,
    "explanation": "Named exports are imported with braces and the exported name. A default import uses different syntax and does not match a named export called limit."
  },
  {
    "id": 127,
    "question": "A module has export default class User. Which statement is accurate?",
    "options": [
      "The importing module can choose any local name for the default binding",
      "The import must be written as import { User } from the module",
      "Default exports cannot be classes",
      "A default class can only be imported by modules in the same folder"
    ],
    "correctIndex": 0,
    "explanation": "A default export is imported without braces, and the local name is chosen by the importer. Named exports, by contrast, are matched by their exported names."
  },
  {
    "id": 128,
    "question": "What does import * as api from './api.js' create?",
    "options": [
      "A deep clone of every exported value",
      "A module namespace object whose properties expose the named exports",
      "A function that can be called to run the module",
      "A global variable named api"
    ],
    "correctIndex": 1,
    "explanation": "A namespace import creates an object with properties for the exported bindings. Those properties are read-only views of the live exports rather than copied values."
  },
  {
    "id": 129,
    "question": "What does import('./report.js') return?",
    "options": [
      "The source text of the module",
      "A function that exports the module synchronously",
      "undefined, because imports are declarations only",
      "A Promise that resolves to a module namespace object"
    ],
    "correctIndex": 3,
    "explanation": "Dynamic import is an expression that loads a module asynchronously. It returns a Promise whose resolved value is the module namespace object."
  },
  {
    "id": 130,
    "question": "Inside an ES module, what does import.meta.url provide?",
    "options": [
      "The URL of the current module, as supplied by the host",
      "The URL of the first imported module only",
      "The value of the default export",
      "A Promise for the module namespace object"
    ],
    "correctIndex": 0,
    "explanation": "import.meta is available only in modules and exposes host provided metadata. Browsers set url to the URL from which the module was loaded."
  },
  {
    "id": 131,
    "question": "Which set names the three states a Promise can be in during its lifetime?",
    "options": [
      "fulfilled, rejected, canceled",
      "pending, resolved, completed",
      "pending, fulfilled, rejected",
      "idle, running, done"
    ],
    "correctIndex": 2,
    "explanation": "A Promise starts pending and ends fulfilled or rejected. Once it is no longer pending, it is settled, but settled is an umbrella term rather than a third state."
  },
  {
    "id": 132,
    "question": "In promise.then(onFulfilled, onRejected), which callback runs when the promise is rejected?",
    "options": [
      "onRejected",
      "onFulfilled",
      "finally",
      "catch"
    ],
    "correctIndex": 0,
    "explanation": "The second argument to then is the rejection handler. The first argument is only called when the promise fulfills."
  },
  {
    "id": 133,
    "question": "What happens to the value returned from a .then fulfillment handler?",
    "options": [
      "It changes the original promise value",
      "It is ignored",
      "It is always converted to undefined",
      "It becomes the fulfillment value of the promise returned by .then"
    ],
    "correctIndex": 3,
    "explanation": "The promise returned by .then adopts the handler result. If the handler returns another promise, the chained promise waits for and takes on that promise outcome."
  },
  {
    "id": 134,
    "question": "When does Promise.all reject?",
    "options": [
      "Only after every input promise rejects",
      "As soon as any input promise rejects, using that rejection reason",
      "After all inputs settle, with an AggregateError",
      "Never, because it always waits for fulfillment"
    ],
    "correctIndex": 1,
    "explanation": "Promise.all rejects as soon as any input promise rejects, using that rejection reason. Other operations may continue, but the combined promise is already rejected."
  },
  {
    "id": 135,
    "question": "What determines the result of Promise.race?",
    "options": [
      "The first input promise that fulfills",
      "The input promise with the smallest index",
      "The first input promise to settle, whether fulfilled or rejected",
      "The last input promise to settle"
    ],
    "correctIndex": 2,
    "explanation": "Promise.race settles with the outcome of the first input promise that settles. If that first settlement is a rejection, the race promise rejects."
  },
  {
    "id": 136,
    "question": "What does Promise.allSettled provide after all inputs finish?",
    "options": [
      "An array of result objects with status fulfilled or rejected",
      "The first rejection reason only",
      "An AggregateError containing every reason",
      "A single boolean indicating whether all promises fulfilled"
    ],
    "correctIndex": 0,
    "explanation": "Promise.allSettled fulfills after every input settles and includes both successes and failures. Input rejections are reported as result objects instead of rejecting the combined promise."
  },
  {
    "id": 137,
    "question": "What happens when Promise.any receives promises where every input rejects?",
    "options": [
      "It fulfills with undefined",
      "It rejects immediately with the first rejection reason",
      "It behaves exactly like Promise.race",
      "It rejects with an AggregateError containing the rejection reasons"
    ],
    "correctIndex": 3,
    "explanation": "Promise.any fulfills with the first fulfilled input promise. It only rejects when every input rejects, and then it reports an AggregateError."
  },
  {
    "id": 138,
    "question": "Which statement best describes promise.catch(onRejected)?",
    "options": [
      "It only works on already rejected promises",
      "It registers a rejection handler and returns a new promise, so recovery can continue the chain",
      "It removes all earlier handlers from the chain",
      "It converts every rejection into a synchronous throw"
    ],
    "correctIndex": 1,
    "explanation": "catch is a shorthand for then with only a rejection handler. It returns a new promise, so returning a value from the handler can recover the chain."
  },
  {
    "id": 139,
    "question": "What is true about Promise.prototype.finally?",
    "options": [
      "It receives the fulfillment value as its argument",
      "It runs only when the promise fulfills",
      "It runs when the promise settles and normally preserves the original outcome",
      "It always converts a rejection into fulfillment"
    ],
    "correctIndex": 2,
    "explanation": "finally runs after settlement whether the promise fulfilled or rejected. It passes through the original result unless the callback throws or returns a promise that rejects or stays pending."
  },
  {
    "id": 140,
    "question": "What does await do when its operand is a non-Promise value?",
    "options": [
      "It resumes with that value after an asynchronous resumption, without waiting for a promise to settle",
      "It throws a TypeError",
      "It waits forever",
      "It converts the value into a rejected promise"
    ],
    "correctIndex": 0,
    "explanation": "await treats the operand as a fulfilled promise and then suspends the async function. The function resumes in a microtask with the value as the awaited result."
  },
  {
    "id": 141,
    "question": "What happens when an async function throws an error?",
    "options": [
      "The error is ignored",
      "The error is printed immediately and execution continues",
      "The function returns undefined",
      "The promise returned by the function rejects, and a caller awaiting it sees a thrown error"
    ],
    "correctIndex": 3,
    "explanation": "Inside an async function, a thrown error follows the promise rejection path. An await expression converts that rejection back into a throw at the call site."
  },
  {
    "id": 142,
    "question": "What does a try/catch block around an await expression catch?",
    "options": [
      "Only syntax errors in the source file",
      "Rejections from the awaited promise and synchronous throws inside the try block",
      "Only errors thrown by setTimeout callbacks",
      "Nothing, because await cannot be used in try blocks"
    ],
    "correctIndex": 1,
    "explanation": "When await receives a rejected promise, it throws the rejection reason at that line. A surrounding catch can also catch synchronous errors thrown before or after the await."
  },
  {
    "id": 143,
    "question": "In a classic script, what happens if await is used outside an async function?",
    "options": [
      "It returns undefined",
      "It pauses the whole script until a promise settles",
      "It is a SyntaxError; top-level await is only available in modules",
      "It creates a global promise automatically"
    ],
    "correctIndex": 2,
    "explanation": "The await keyword is only valid inside async functions unless the code is a module with top-level await support. A classic script cannot use await at the top level."
  },
  {
    "id": 144,
    "question": "How can two independent async operations be run concurrently?",
    "options": [
      "Start both promises and await Promise.all on them",
      "Await the first promise, then start the second",
      "Wrap both calls in a finally block",
      "Call JSON.stringify on both promises"
    ],
    "correctIndex": 0,
    "explanation": "Awaiting each operation before starting the next makes total time roughly the sum of delays. Promise.all starts them together and waits for the slowest one."
  },
  {
    "id": 145,
    "question": "If one promise in Promise.all rejects, are the other operations canceled?",
    "options": [
      "Yes, JavaScript automatically cancels every promise in the list",
      "Yes, but only promises created with fetch",
      "No, but they stop running immediately because the event loop halts",
      "No, Promise.all stops waiting but the other operations can continue"
    ],
    "correctIndex": 3,
    "explanation": "Promise.all stops waiting once an input rejects, but it does not cancel the other promises. Side effects in those operations can still occur."
  },
  {
    "id": 146,
    "question": "What is the log order for setTimeout(() => console.log('timeout'), 0); Promise.resolve().then(() => console.log('promise')); console.log('sync');?",
    "options": [
      "timeout, promise, sync",
      "sync, promise, timeout",
      "promise, sync, timeout",
      "sync, timeout, promise"
    ],
    "correctIndex": 1,
    "explanation": "The current script logs sync first. Promise callbacks are microtasks and run before the setTimeout task, so promise logs next and timeout logs last."
  },
  {
    "id": 147,
    "question": "What does queueMicrotask(callback) do?",
    "options": [
      "Runs the callback in the next macrotask after all rendering",
      "Runs the callback immediately before the current function continues",
      "Adds the callback to the microtask queue",
      "Creates a new Web Worker for the callback"
    ],
    "correctIndex": 2,
    "explanation": "queueMicrotask schedules a microtask on the microtask queue. It runs when the current stack is empty, before the next task from the task queue."
  },
  {
    "id": 148,
    "question": "How does the event loop treat microtasks after a task completes?",
    "options": [
      "It drains the microtask queue before taking the next task",
      "It ignores microtasks until the page closes",
      "It runs all timers before any microtask",
      "It runs exactly one microtask and then immediately renders"
    ],
    "correctIndex": 0,
    "explanation": "When the call stack is empty, the event loop runs a task and then drains the microtask queue. Microtasks queued by other microtasks are also run before the next task."
  },
  {
    "id": 149,
    "question": "What does a delay of 0 mean in setTimeout(callback, 0)?",
    "options": [
      "The callback runs before the current script finishes",
      "The callback runs synchronously",
      "The callback will never run",
      "The callback is scheduled for a future task with a minimum delay of about zero milliseconds"
    ],
    "correctIndex": 3,
    "explanation": "A zero delay does not mean immediate execution. The callback is queued as a future task and cannot run until the current stack and pending microtasks are done."
  },
  {
    "id": 150,
    "question": "Which statement about setInterval is accurate?",
    "options": [
      "It runs the callback exactly on time even when the main thread is busy",
      "It repeatedly queues the callback with the requested delay and returns an interval id",
      "It runs the callback only once after the delay",
      "It can only be used inside async functions"
    ],
    "correctIndex": 1,
    "explanation": "setInterval repeatedly queues the callback with the requested delay, but the callback cannot run until the call stack is available. It returns an interval id that can be passed to clearInterval."
  },
  {
    "id": 151,
    "question": "If a microtask queues another microtask, when does the second microtask run?",
    "options": [
      "After the next timer task",
      "After the next browser render only",
      "Before the next task, during the same microtask drain",
      "Never, because microtasks cannot queue microtasks"
    ],
    "correctIndex": 2,
    "explanation": "The event loop keeps draining the microtask queue until it is empty. A microtask queued by another microtask therefore runs before the next task begins."
  },
  {
    "id": 152,
    "question": "Why is requestAnimationFrame preferred for animation work in browsers?",
    "options": [
      "It runs before the next repaint and aligns with the display refresh",
      "It always completes before all synchronous code",
      "It bypasses the event loop entirely",
      "It guarantees network requests finish first"
    ],
    "correctIndex": 0,
    "explanation": "requestAnimationFrame schedules a callback before the next browser repaint and aligns it with the display refresh rate. A setTimeout delay is not tied to rendering."
  },
  {
    "id": 153,
    "question": "What happens when a generator function is called?",
    "options": [
      "Its whole body runs immediately",
      "It returns the first yielded value",
      "It throws unless a value is passed",
      "It returns a generator object without running the body until next is called"
    ],
    "correctIndex": 3,
    "explanation": "Calling a generator function creates a generator object. The function body starts executing only when next is called and pauses at each yield."
  },
  {
    "id": 154,
    "question": "Which statement best describes yield in a generator?",
    "options": [
      "It permanently deletes the generator function",
      "It pauses execution and returns a value, and a later next call can supply a value back",
      "It creates a new Promise automatically",
      "It exits the generator without producing a value"
    ],
    "correctIndex": 1,
    "explanation": "A yield expression pauses the generator and supplies a value to the caller. A value passed to a later next call becomes the result of that paused yield expression."
  },
  {
    "id": 155,
    "question": "What does yield* do inside a generator?",
    "options": [
      "Yields only the final value of an iterable",
      "Converts the generator into an async function",
      "Delegates to another iterable, forwarding yielded values and its final return value",
      "Creates a shallow copy of the generator object"
    ],
    "correctIndex": 2,
    "explanation": "yield* iterates another iterable from inside a generator. Values produced by that iterable are yielded through the outer generator, and its return value becomes the result of yield*."
  },
  {
    "id": 156,
    "question": "How does a for...of loop consume a generator?",
    "options": [
      "It calls next repeatedly until the iterator result has done true",
      "It indexes the generator like an array",
      "It runs the generator body to completion before the loop starts",
      "It only reads the generator return value"
    ],
    "correctIndex": 0,
    "explanation": "Generators follow the iterator protocol, so for...of calls next each iteration. The loop stops when the iterator result has done true."
  },
  {
    "id": 157,
    "question": "What happens when return is called on a suspended generator?",
    "options": [
      "The generator restarts from the beginning",
      "The generator ignores the call unless done is true",
      "It throws a SyntaxError",
      "It closes the generator after running any active finally blocks"
    ],
    "correctIndex": 3,
    "explanation": "Calling return finishes the generator and executes cleanup code such as active finally blocks. Later next calls report that the generator is done."
  },
  {
    "id": 158,
    "question": "Why is a generator often described as single-use?",
    "options": [
      "It can only be called with one argument ever",
      "After it is exhausted, next returns done true instead of replaying values",
      "It only works inside one function scope",
      "It cannot store local variables"
    ],
    "correctIndex": 1,
    "explanation": "A generator instance advances through its body and keeps its internal position. Once it is exhausted, it does not restart automatically."
  },
  {
    "id": 159,
    "question": "What does calling an async generator function return?",
    "options": [
      "A plain array of promises",
      "A fulfilled promise containing all values",
      "An async iterator whose next method returns a promise of an iterator result",
      "A synchronous generator that rejects on every yield"
    ],
    "correctIndex": 2,
    "explanation": "Calling an async generator function returns an async iterator. Its next method returns a promise that resolves to an iterator result object."
  },
  {
    "id": 160,
    "question": "What does for await...of do?",
    "options": [
      "Iterates an async iterable and awaits each next result",
      "Waits until all browser tasks finish before starting a loop",
      "Converts a synchronous array into a generator",
      "Runs a loop body only if every promise rejects"
    ],
    "correctIndex": 0,
    "explanation": "for await...of consumes async iterables. It awaits each promise returned by the iterator and binds the resulting value to the loop variable."
  },
  {
    "id": 161,
    "question": "Which well-known symbol marks an object as async iterable?",
    "options": [
      "Symbol.iterator",
      "Symbol.toPrimitive",
      "Symbol.hasInstance",
      "Symbol.asyncIterator"
    ],
    "correctIndex": 3,
    "explanation": "An async iterable provides a method keyed by Symbol.asyncIterator. That method returns an async iterator used by for await...of."
  },
  {
    "id": 162,
    "question": "What is allowed inside an async generator function?",
    "options": [
      "Only synchronous yield statements",
      "await expressions and yields that can produce values over time",
      "No await because generators are synchronous",
      "Only return statements with promise values"
    ],
    "correctIndex": 1,
    "explanation": "An async generator can await promises in its body and yield values over time. Each next call waits for the generator to produce the next iterator result."
  },
  {
    "id": 163,
    "question": "How does an async iterator next method differ from a synchronous iterator next method?",
    "options": [
      "It cannot report done",
      "It can only be called once",
      "It returns a promise for the iterator result instead of returning the result directly",
      "It always throws when the iterator is exhausted"
    ],
    "correctIndex": 2,
    "explanation": "A synchronous next call returns an iterator result object immediately. An async next call returns a promise that resolves to that kind of object."
  },
  {
    "id": 164,
    "question": "How can an in-flight fetch request be canceled?",
    "options": [
      "Pass an AbortController signal to fetch and call abort on the controller",
      "Call Promise.cancel on the fetch promise",
      "Set fetch.timeout to zero",
      "Throw inside a then handler attached to the response"
    ],
    "correctIndex": 0,
    "explanation": "Passing controller.signal to fetch links the request to the controller. Calling abort rejects the fetch promise with an AbortError DOMException in browsers."
  },
  {
    "id": 165,
    "question": "What is true of an AbortSignal after abort has been called on its controller?",
    "options": [
      "Its aborted property becomes false",
      "It can be reused by calling reset",
      "It automatically fulfills every promise in the page",
      "Its aborted property is true and the signal cannot be reset"
    ],
    "correctIndex": 3,
    "explanation": "An aborted signal stays aborted for its lifetime. Listeners can react to the abort event, but the signal cannot return to a non-aborted state."
  },
  {
    "id": 166,
    "question": "What does Response.ok indicate?",
    "options": [
      "That the response body has already been read",
      "That the HTTP status is in the range 200 through 299",
      "That fetch never uses HTTPS",
      "That the response came from the browser cache"
    ],
    "correctIndex": 1,
    "explanation": "Response.ok is true for status codes 200 through 299. fetch only rejects its promise for network or request failures, so 404 and 500 responses still resolve."
  },
  {
    "id": 167,
    "question": "What does response.json() return?",
    "options": [
      "The raw response body as a string",
      "A Headers object",
      "A promise resolving to the parsed JSON value",
      "An AbortSignal for the request"
    ],
    "correctIndex": 2,
    "explanation": "The json method reads the response body as JSON and returns a promise. Awaiting it gives the parsed JavaScript value."
  },
  {
    "id": 168,
    "question": "Which statement about the fetch Headers object is accurate?",
    "options": [
      "Header field names are normalized to lowercase",
      "Header names are case sensitive in all cases",
      "Headers can only be read, never set",
      "Headers store only the response status code"
    ],
    "correctIndex": 0,
    "explanation": "Headers normalizes header field names to lowercase and provides methods such as get, set, and has. Some headers are restricted by the browser for security reasons."
  },
  {
    "id": 169,
    "question": "When is a promise rejection considered unhandled?",
    "options": [
      "As soon as the promise is created",
      "Only if it is rejected with an Error object",
      "Only when the promise is created inside setTimeout",
      "When no rejection handler is attached by the time the microtask checkpoint finishes"
    ],
    "correctIndex": 3,
    "explanation": "A rejection without a handler when the microtask checkpoint finishes is considered unhandled. Browsers can fire the unhandledrejection event, while runtimes may warn or terminate."
  },
  {
    "id": 170,
    "question": "Which fields are commonly available on a PromiseRejectionEvent?",
    "options": [
      "status and body",
      "promise and reason",
      "target and intervalId",
      "signal and aborted"
    ],
    "correctIndex": 1,
    "explanation": "The unhandledrejection event object exposes the rejected promise as promise and the rejection value as reason. Those fields help logging or centralized recovery."
  },
  {
    "id": 171,
    "question": "What does calling preventDefault on an unhandledrejection event do in a browser?",
    "options": [
      "Cancels the original promise",
      "Converts the rejection into a fulfilled promise",
      "Marks the rejection as handled and can suppress default error reporting",
      "Restarts the rejected operation"
    ],
    "correctIndex": 2,
    "explanation": "Calling preventDefault on an unhandledrejection event tells the browser that the rejection is handled. That can suppress the default error reporting for that rejection."
  },
  {
    "id": 172,
    "question": "Why does attaching catch to Promise.reject(reason) prevent an unhandled rejection warning?",
    "options": [
      "A rejection handler now exists for the rejected promise",
      "The rejection reason is deleted",
      "catch changes the promise state to pending",
      "The event loop ignores all promises after catch"
    ],
    "correctIndex": 0,
    "explanation": "Attaching a rejection handler marks the rejection as handled. The catch callback receives the reason and can return a value to recover the chain."
  },
  {
    "id": 173,
    "question": "What does Promise.resolve do when given a thenable?",
    "options": [
      "Wraps the thenable as the fulfillment value without calling it",
      "Rejects with a TypeError",
      "Ignores the thenable and fulfills with undefined",
      "Adopts the thenable eventual state by calling its then method"
    ],
    "correctIndex": 3,
    "explanation": "Promise adoption calls the then method of a thenable and follows its eventual settlement. This lets native promises interoperate with other promise implementations."
  },
  {
    "id": 174,
    "question": "Why can a promise not fulfill with another promise as its final value?",
    "options": [
      "Promises cannot store object values",
      "Resolution adopts a promise or thenable, so the outer promise mirrors its final state",
      "A fulfilled promise must always contain undefined",
      "JavaScript converts promises into numbers"
    ],
    "correctIndex": 1,
    "explanation": "A promise can only fulfill with a non-promise value after adoption. If the resolution value is a promise or thenable, the outer promise waits and mirrors its final state."
  },
  {
    "id": 175,
    "question": "When are .then callbacks invoked?",
    "options": [
      "Synchronously at the moment the promise settles",
      "Only after the next timer fires",
      "As microtasks after the current synchronous code finishes",
      "Only when the page is reloaded"
    ],
    "correctIndex": 2,
    "explanation": "Settling a promise queues its reaction callbacks as microtasks. Even if the promise is already settled, .then does not call the handler synchronously."
  },
  {
    "id": 176,
    "question": "What is a thenable?",
    "options": [
      "An object with a callable then method",
      "A promise that can only reject",
      "A function scheduled by setTimeout",
      "A special kind of generator iterator"
    ],
    "correctIndex": 0,
    "explanation": "A thenable is any object with a callable then method. Promise resolution and await both assimilate thenables by following that method."
  },
  {
    "id": 177,
    "question": "What happens if an onFulfilled handler throws an error?",
    "options": [
      "The error is ignored",
      "The original promise stays pending forever",
      "The error is delivered to setTimeout",
      "The promise returned by .then rejects and downstream catch handlers can receive it"
    ],
    "correctIndex": 3,
    "explanation": "A throw inside a promise reaction is captured as a rejection of the promise returned by .then. It does not throw synchronously into the surrounding code."
  },
  {
    "id": 178,
    "question": "What happens if a catch handler throws an error?",
    "options": [
      "The error disappears",
      "The promise returned by catch rejects, so another downstream handler is needed",
      "The original promise becomes fulfilled",
      "The handler is retried forever"
    ],
    "correctIndex": 1,
    "explanation": "A catch handler behaves like any other promise reaction. Throwing from it rejects the promise returned by catch."
  },
  {
    "id": 179,
    "question": "How does Promise.allSettled differ from Promise.all when one input rejects?",
    "options": [
      "Both reject immediately with the same reason",
      "Promise.allSettled rejects but Promise.all fulfills",
      "Promise.allSettled still fulfills with every status, while Promise.all rejects early",
      "There is no difference"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all rejects at the first rejection, while Promise.allSettled waits for all inputs. The allSettled result describes each outcome without short-circuiting."
  },
  {
    "id": 180,
    "question": "What is a common way to limit concurrency when running many async tasks?",
    "options": [
      "Use a small worker pool that starts at most N tasks and launches another as each finishes",
      "Await every task inside a for loop before starting the next task and call that parallel",
      "Create one Promise for all tasks and rely on Promise.race to run them slowly",
      "Wrap every task in setTimeout with the same delay"
    ],
    "correctIndex": 0,
    "explanation": "A worker pool limits in-flight promises by starting at most N tasks and launching the next task as each one finishes. Running every task at once can overwhelm resources, while strict serial execution may be slower."
  },
  {
    "id": 181,
    "question": "What is the value of x after const data = { config: { retries: 0 } }; const { config: { retries: x = 3 }, timeout = 500 } = data;",
    "options": [
      "3",
      "500",
      "0",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "The nested pattern reads config.retries, and destructuring defaults apply only when the value is undefined; renaming binds that value to x."
  },
  {
    "id": 182,
    "question": "For const [first, ...rest] = [1, 2, 3];, what does rest contain?",
    "options": [
      "[2, 3]",
      "[1, 2, 3]",
      "3",
      "[1]"
    ],
    "correctIndex": 0,
    "explanation": "The rest element in an array pattern collects all remaining elements into a new array."
  },
  {
    "id": 183,
    "question": "Which properties remain in rest from const { a, b: renamed, ...rest } = { a: 1, b: 2, c: 3, d: 4 };",
    "options": [
      "{ a: 1, b: 2 }",
      "{ c: 3 }",
      "{ b: 2, c: 3, d: 4 }",
      "{ c: 3, d: 4 }"
    ],
    "correctIndex": 3,
    "explanation": "The a property is consumed directly and b is consumed under the rename, so rest receives the remaining own enumerable properties."
  },
  {
    "id": 184,
    "question": "What does function f({ a = 1, b = 2 } = {}) { return a + b; } return when called as f()?",
    "options": [
      "SyntaxError",
      "3",
      "NaN",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "The parameter default empty object prevents destructuring undefined, and the property defaults supply 1 and 2."
  },
  {
    "id": 185,
    "question": "What does Math.max(...[3, 1, 4]) do?",
    "options": [
      "Spreads array elements as individual arguments",
      "Creates an array of arguments",
      "Returns the array unchanged",
      "Throws because Math.max needs numbers separated by commas"
    ],
    "correctIndex": 0,
    "explanation": "Spread syntax expands the array into separate arguments, so Math.max compares 3, 1, and 4."
  },
  {
    "id": 186,
    "question": "Which function signature collects all arguments after the first two into an array?",
    "options": [
      "function f(first, second, args)",
      "function f(...first, second)",
      "function f(first, second, ...args)",
      "function f(first, second, [args])"
    ],
    "correctIndex": 2,
    "explanation": "A rest parameter must be last and is always an array of the remaining arguments."
  },
  {
    "id": 187,
    "question": "What is merged after const merged = { a: 1, b: 2, ...{ b: 3, c: 4 } };",
    "options": [
      "{ a: 1, b: 2 }",
      "{ b: 3, c: 4 }",
      "{ a: 1, b: 2, c: 3 }",
      "{ a: 1, b: 3, c: 4 }"
    ],
    "correctIndex": 3,
    "explanation": "Object spread copies properties in order; later properties with the same key overwrite earlier ones."
  },
  {
    "id": 188,
    "question": "Which rest parameter declaration is valid?",
    "options": [
      "function f(...args, last) {}",
      "function f(a, ...args) {}",
      "function f(...args,) {}",
      "function f(...args = []) {}"
    ],
    "correctIndex": 1,
    "explanation": "A rest parameter must be last, cannot have a default, and cannot have a trailing comma."
  },
  {
    "id": 189,
    "question": "What does obj.method?.() do when method is missing?",
    "options": [
      "Throws TypeError always",
      "Calls obj.method with this set to undefined",
      "Returns undefined without calling anything",
      "Returns null"
    ],
    "correctIndex": 2,
    "explanation": "An optional call checks whether the callee is nullish and safely returns undefined when it is missing."
  },
  {
    "id": 190,
    "question": "What is the result of const key = \"id\"; obj?.[key]?.value when obj is null?",
    "options": [
      "Throws at obj?.",
      "Returns an empty object",
      "Returns null",
      "Returns undefined"
    ],
    "correctIndex": 3,
    "explanation": "Optional chaining with brackets handles dynamic keys, and the second optional access short-circuits when obj is nullish."
  },
  {
    "id": 191,
    "question": "In const result = maybe?.prop?.(sideEffect());, is sideEffect called when maybe is null?",
    "options": [
      "No, the chain short-circuits before evaluating the call arguments",
      "Yes, once",
      "Yes, twice",
      "Only if prop is null"
    ],
    "correctIndex": 0,
    "explanation": "If the base of an optional chain is nullish, the whole chain short-circuits and call arguments are not evaluated."
  },
  {
    "id": 192,
    "question": "For const count = 0;, what are the results of count || 10 and count ?? 10?",
    "options": [
      "Both 10",
      "10 and 0",
      "0 and 10",
      "Both 0"
    ],
    "correctIndex": 1,
    "explanation": "Logical OR falls back for any falsy value, while nullish coalescing falls back only for null or undefined."
  },
  {
    "id": 193,
    "question": "Which expression is valid without adding parentheses around the mixed operators?",
    "options": [
      "const x = a || b ?? c;",
      "const x = a && b ?? c;",
      "const x = a ?? b || c;",
      "const x = (a || b) ?? c;"
    ],
    "correctIndex": 3,
    "explanation": "JavaScript requires parentheses when ?? is mixed directly with || or && to make precedence explicit."
  },
  {
    "id": 194,
    "question": "How are interpolation expressions in template literals evaluated?",
    "options": [
      "Once at parse time and cached forever",
      "Only when the literal is assigned to a variable",
      "Left to right each time the literal is evaluated, with results converted to strings",
      "As bitwise operations"
    ],
    "correctIndex": 2,
    "explanation": "Interpolation expressions are evaluated from left to right each time the literal is evaluated, then converted to strings."
  },
  {
    "id": 195,
    "question": "In a tagged template, what does the tag function receive as its first argument?",
    "options": [
      "An array of cooked strings with a raw property holding the source strings",
      "Only the final string",
      "The tag function itself",
      "An object keyed by expression values"
    ],
    "correctIndex": 0,
    "explanation": "The tag function receives cooked string segments as an array, and that array has a raw property containing the source text."
  },
  {
    "id": 196,
    "question": "What does String.raw primarily do?",
    "options": [
      "Removes all escape sequences",
      "Returns a string using raw template strings, so escape sequences are not interpreted",
      "Converts strings to raw bytes",
      "Always returns a Promise"
    ],
    "correctIndex": 1,
    "explanation": "String.raw uses tag data so escape sequences remain as written instead of being interpreted."
  },
  {
    "id": 197,
    "question": "What is the value of Symbol(\"id\") === Symbol(\"id\")?",
    "options": [
      "true, descriptions define identity",
      "true, all symbols are interned",
      "false, each call creates a unique symbol value",
      "SyntaxError"
    ],
    "correctIndex": 2,
    "explanation": "Every call to Symbol creates a new unique value even when descriptions are identical."
  },
  {
    "id": 198,
    "question": "Which operation retrieves symbol-keyed own properties from an object?",
    "options": [
      "Object.keys",
      "Object.values",
      "JSON.stringify output",
      "Object.getOwnPropertySymbols"
    ],
    "correctIndex": 3,
    "explanation": "Object.keys and JSON.stringify ignore symbol keys, while Object.getOwnPropertySymbols returns symbol-keyed own properties."
  },
  {
    "id": 199,
    "question": "What must an object provide to be recognized by for...of as iterable?",
    "options": [
      "A Symbol.iterator method that returns an iterator object",
      "A length property only",
      "A valueOf method",
      "A toJSON method"
    ],
    "correctIndex": 0,
    "explanation": "The iterable protocol requires a Symbol.iterator method that returns an object implementing the iterator protocol."
  },
  {
    "id": 200,
    "question": "What is the value of Symbol.for(\"token\") === Symbol.for(\"token\")?",
    "options": [
      "false",
      "true",
      "Depends on descriptions being different",
      "Throws TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Symbol.for uses the global symbol registry, so the same key returns the same shared symbol value."
  },
  {
    "id": 201,
    "question": "Which expression creates a BigInt safely?",
    "options": [
      "Math.floor(9007199254740993)",
      "new BigInt(9007199254740993)",
      "BigInt(1.5)",
      "9007199254740993n"
    ],
    "correctIndex": 3,
    "explanation": "The n suffix creates a BigInt literal; BigInt() also works for integers and integer strings but not fractional numbers."
  },
  {
    "id": 202,
    "question": "What happens when BigInt and Number are mixed in 1n + 1?",
    "options": [
      "Returns 2n",
      "Returns 2",
      "Throws TypeError",
      "Returns NaN"
    ],
    "correctIndex": 2,
    "explanation": "Arithmetic between BigInt and Number is not implicit; both operands must be explicitly converted to the same type."
  },
  {
    "id": 203,
    "question": "Which numeric literal is valid?",
    "options": [
      "1_000_000",
      "100__000",
      "100_",
      "0_1"
    ],
    "correctIndex": 0,
    "explanation": "Separators must sit between digits; repeated, trailing, or leading-zero placements are syntax errors."
  },
  {
    "id": 204,
    "question": "What is the value of 2 ** 3 ** 2?",
    "options": [
      "64",
      "512",
      "36",
      "24"
    ],
    "correctIndex": 1,
    "explanation": "Exponentiation is right-associative, so this is 2 ** (3 ** 2), which equals 512."
  },
  {
    "id": 205,
    "question": "Why is -2 ** 2 invalid JavaScript?",
    "options": [
      "Unary minus has higher precedence than exponentiation",
      "Exponentiation cannot use negative numbers at all",
      "A unary expression cannot appear as the left operand of ** without parentheses",
      "It returns -4 in strict mode only"
    ],
    "correctIndex": 2,
    "explanation": "Use (-2) ** 2 for 4 or -(2 ** 2) for -4; the grammar disallows a unary expression directly on the left of **."
  },
  {
    "id": 206,
    "question": "What is m.size after const m = new Map(); m.set({}, \"a\"); m.set({}, \"b\");",
    "options": [
      "0",
      "1 with value \"b\"",
      "2 but the first key is overwritten",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "Map compares object keys by identity, so two separately created empty objects are different keys."
  },
  {
    "id": 207,
    "question": "What order does Map iteration use?",
    "options": [
      "Sorted by key value",
      "Insertion order of entries",
      "Hash order that can change",
      "Alphabetical by stringified key"
    ],
    "correctIndex": 1,
    "explanation": "A Map iterates its key-value pairs in the order entries were first inserted."
  },
  {
    "id": 208,
    "question": "Which pair does Map treat as the same key?",
    "options": [
      "NaN and NaN",
      "0 and \"0\" (string)",
      "true and 1",
      "[] and []"
    ],
    "correctIndex": 0,
    "explanation": "Map keys use SameValueZero equality, so NaN matches NaN and 0 matches -0, but there is no type coercion."
  },
  {
    "id": 209,
    "question": "What is the value of [...new Set([1, 1, \"2\", 2, NaN, NaN])]?",
    "options": [
      "[1, \"2\", 2]",
      "[1, 1, \"2\", 2, NaN, NaN]",
      "[1, \"2\", 2, NaN]",
      "[1, \"2\", NaN]"
    ],
    "correctIndex": 2,
    "explanation": "Set removes duplicates using SameValueZero equality, so NaN is deduplicated and the string \"2\" stays distinct from number 2."
  },
  {
    "id": 210,
    "question": "Which value can be used as a WeakMap key?",
    "options": [
      "42",
      "\"key\"",
      "null",
      "An object"
    ],
    "correctIndex": 3,
    "explanation": "WeakMap keys must be objects, and those object keys are held weakly so they can be garbage collected."
  },
  {
    "id": 211,
    "question": "Why can a WeakMap not be iterated or queried for size?",
    "options": [
      "Because values must be primitives",
      "Because keys are weakly held and may be collected, so enumeration would expose nondeterministic state",
      "Because WeakMap stores only strings",
      "Because WeakMap is deprecated"
    ],
    "correctIndex": 1,
    "explanation": "WeakMap deliberately omits size and iteration because live weak keys could disappear during garbage collection."
  },
  {
    "id": 212,
    "question": "What distinguishes WeakSet from Set?",
    "options": [
      "It only stores objects and holds them weakly",
      "It allows duplicate primitives",
      "It is ordered and iterable",
      "It converts values to strings"
    ],
    "correctIndex": 0,
    "explanation": "WeakSet accepts only object values and holds them weakly, so entries do not prevent garbage collection."
  },
  {
    "id": 213,
    "question": "What does an iterator next() method return?",
    "options": [
      "A promise resolving to a value",
      "The next iterable itself",
      "An object with value and done properties",
      "undefined when finished and the raw value otherwise"
    ],
    "correctIndex": 2,
    "explanation": "The iterator protocol defines next() as returning an IteratorResult object with value and done fields."
  },
  {
    "id": 214,
    "question": "Which statement about iterables and iterators is true?",
    "options": [
      "Every iterable is its own iterator",
      "An iterator must have Symbol.iterator",
      "Implementing next is enough for for...of",
      "An iterable has Symbol.iterator that returns an iterator"
    ],
    "correctIndex": 3,
    "explanation": "for...of asks the source for Symbol.iterator, then consumes the iterator that method returns."
  },
  {
    "id": 215,
    "question": "For const a = [\"x\"]; a.extra = 1;, which loop visits the extra property?",
    "options": [
      "for...of",
      "for...in",
      "Neither",
      "Both"
    ],
    "correctIndex": 1,
    "explanation": "for...in enumerates enumerable string keys, including custom keys, while for...of consumes iterable values."
  },
  {
    "id": 216,
    "question": "What happens with for (const x of { a: 1 })?",
    "options": [
      "Throws TypeError because the object is not iterable",
      "Logs \"a\"",
      "Logs 1",
      "Does nothing"
    ],
    "correctIndex": 0,
    "explanation": "A plain object has no Symbol.iterator method, so for...of cannot obtain an iterator and throws."
  },
  {
    "id": 217,
    "question": "What values does for await...of produce from a sync iterable that yields promises?",
    "options": [
      "The promise objects",
      "Nothing because iterables must be async",
      "Resolved values",
      "An array of settled results"
    ],
    "correctIndex": 2,
    "explanation": "The loop awaits each yielded value, so promise values appear to the loop body as resolved values."
  },
  {
    "id": 218,
    "question": "Which source can Array.from convert into an array?",
    "options": [
      "Only plain objects",
      "Only strings",
      "Only iterators, not array-like objects",
      "Both array-like objects and iterables"
    ],
    "correctIndex": 3,
    "explanation": "Array.from accepts iterable objects and array-like objects with a length property."
  },
  {
    "id": 219,
    "question": "Which statement correctly contrasts array spread with object spread?",
    "options": [
      "Array spread copies enumerable string keys; object spread requires an iterator",
      "Array spread requires an iterable; object spread copies own enumerable properties",
      "Both always create deep copies of iterable values",
      "Both use the same ToObject conversion"
    ],
    "correctIndex": 1,
    "explanation": "Array spread consumes an iterable, while object spread copies own enumerable string and symbol properties into a new object."
  },
  {
    "id": 220,
    "question": "What does [1, [2, [3]]].flat() return?",
    "options": [
      "[1, 2, [3]]",
      "[1, 2, 3]",
      "[1, [2], [3]]",
      "[3, 2, 1]"
    ],
    "correctIndex": 0,
    "explanation": "flat uses a depth of 1 by default, so it flattens the outer nested array but leaves [3] intact."
  },
  {
    "id": 221,
    "question": "How is flatMap different from calling map and then flat(1)?",
    "options": [
      "It skips empty slots",
      "It always flattens to infinite depth",
      "Conceptually it applies a callback and flattens one level, but is more efficient",
      "It reverses the array"
    ],
    "correctIndex": 2,
    "explanation": "flatMap is equivalent to map with a callback followed by a one-level flatten, but combines them in one pass."
  },
  {
    "id": 222,
    "question": "What does [\"a\", \"b\", \"c\"].at(-1) return?",
    "options": [
      "undefined",
      "\"a\"",
      "-1",
      "\"c\""
    ],
    "correctIndex": 3,
    "explanation": "at accepts negative indexes, where -1 refers to the final element of the array."
  },
  {
    "id": 223,
    "question": "What does [1, 3, 5, 4].findLast((n) => n % 2 === 0) return?",
    "options": [
      "3",
      "4",
      "undefined",
      "1"
    ],
    "correctIndex": 1,
    "explanation": "findLast scans from the end and returns the last element that passes the predicate, which is 4."
  },
  {
    "id": 224,
    "question": "Which value does includes find in [NaN]?",
    "options": [
      "NaN",
      "Nothing",
      "undefined",
      "-0 only"
    ],
    "correctIndex": 0,
    "explanation": "includes uses SameValueZero equality, which treats NaN as equal to itself."
  },
  {
    "id": 225,
    "question": "What is the default ordering of [10, 2, 1].sort()?",
    "options": [
      "Numeric ascending: [1, 2, 10]",
      "Numeric descending: [10, 2, 1]",
      "Lexicographic by string form: [1, 10, 2]",
      "Unchanged: [10, 2, 1]"
    ],
    "correctIndex": 2,
    "explanation": "Without a comparator, sort converts elements to strings and compares them lexicographically."
  },
  {
    "id": 226,
    "question": "What happens when reduce is called on an empty array with no initial value?",
    "options": [
      "Returns 0",
      "Returns undefined",
      "Returns NaN",
      "Throws TypeError"
    ],
    "correctIndex": 3,
    "explanation": "With no initial value, reduce uses the first element as the accumulator; an empty array has no such element and throws."
  },
  {
    "id": 227,
    "question": "In s.replace(pattern, callback), what does callback receive?",
    "options": [
      "Only the matched substring",
      "The match, capture groups, offset, and full string",
      "Only the replacement string",
      "A Map of replacements"
    ],
    "correctIndex": 1,
    "explanation": "The callback receives the matched substring, each capture, the offset, and the full input string; named capture groups are supplied as a final argument when present."
  },
  {
    "id": 228,
    "question": "What requirement applies to String.prototype.matchAll?",
    "options": [
      "The regular expression must have the global flag and an iterator is returned",
      "The pattern must be a string without flags",
      "It mutates the original string",
      "It returns only the first match"
    ],
    "correctIndex": 0,
    "explanation": "matchAll requires a global regular expression and returns an iterator over all matches, including capture groups."
  },
  {
    "id": 229,
    "question": "Which statement about a private class field named #secret is true?",
    "options": [
      "It is an ordinary string property named \"#secret\"",
      "It can be accessed through bracket notation with \"#secret\"",
      "It is a syntax-level private element accessible only inside the class body",
      "It is a configurable property listed by Object.keys"
    ],
    "correctIndex": 2,
    "explanation": "Hash-named private elements are not string properties; JavaScript enforces access from inside the class body only."
  },
  {
    "id": 230,
    "question": "Where can top-level await be used directly?",
    "options": [
      "In any classic script",
      "In an ES module, where it delays evaluation of that module and its importers",
      "Only inside a class field initializer",
      "Inside a plain function in a non-module script"
    ],
    "correctIndex": 1,
    "explanation": "Await at module top level is allowed only in modules, and dependent modules wait for that asynchronous evaluation to finish."
  },
  {
    "id": 231,
    "question": "A button is nested inside a div and both elements have click listeners registered with addEventListener(type, handler) and no options. When the button is clicked, in which order do the handlers run?",
    "options": [
      "The div handler runs first, then the button handler",
      "Only the button handler runs, because bubbling is disabled by default",
      "The button handler runs first, then the div handler",
      "Both handlers run in an order the browser may choose arbitrarily"
    ],
    "correctIndex": 2,
    "explanation": "Click events bubble by default, so the handler on the target button runs during the target phase before the handler on the ancestor div runs during the bubbling phase."
  },
  {
    "id": 232,
    "question": "In a single click listener attached to a ul element, what does event.target refer to when the user clicks a nested li?",
    "options": [
      "The innermost element that was actually clicked, such as the li or its child",
      "Always the ul because that is where the listener is registered",
      "The document object for every event",
      "The element that currently has keyboard focus"
    ],
    "correctIndex": 0,
    "explanation": "event.target is the object that dispatched the event, which is the deepest element hit by the click. This is what makes event delegation possible."
  },
  {
    "id": 233,
    "question": "Which property of an Event always refers to the element whose addEventListener callback is currently executing?",
    "options": [
      "event.target",
      "event.source",
      "event.relatedTarget",
      "event.currentTarget"
    ],
    "correctIndex": 3,
    "explanation": "event.currentTarget is set to the object whose listener is being invoked, while event.target stays fixed as the original event target."
  },
  {
    "id": 234,
    "question": "A developer wants to stop a click from reaching ancestor listeners but still allow the browser default action, such as following a link. Which call achieves that?",
    "options": [
      "event.preventDefault()",
      "event.stopPropagation()",
      "event.stopImmediatePropagation() together with event.preventDefault()",
      "return false from the listener"
    ],
    "correctIndex": 1,
    "explanation": "stopPropagation stops the event from travelling to other listeners on ancestors without cancelling the default action. preventDefault does the opposite job, and return false has no special meaning in addEventListener handlers."
  },
  {
    "id": 235,
    "question": "What does passing { capture: true } as the third argument to addEventListener do?",
    "options": [
      "It prevents the handler from ever being called during bubbling",
      "It registers the handler on the window instead of the element",
      "It registers the handler to run during the capture phase before the target phase",
      "It makes the handler run asynchronously in a microtask"
    ],
    "correctIndex": 2,
    "explanation": "With capture set to true, the listener is invoked on the way down from the window to the target, before target-phase and bubbling-phase listeners. The handler is still synchronous."
  },
  {
    "id": 236,
    "question": "Why might a call to removeEventListener fail to remove a listener that was previously added?",
    "options": [
      "Because removeEventListener needs the same function reference and the same capture setting used when adding",
      "Because listeners can never be removed after the event has fired once",
      "Because removeEventListener only works for listeners added with { once: true }",
      "Because the browser removes listeners only when the page unloads"
    ],
    "correctIndex": 0,
    "explanation": "The browser matches listeners by event type, callback reference, and capture flag. Passing a new arrow function or a different capture value creates a different registration that cannot be removed by the old call."
  },
  {
    "id": 237,
    "question": "What is the effect of registering a listener with addEventListener(type, handler, { once: true })?",
    "options": [
      "The handler runs only if the event is trusted",
      "The handler is removed before it runs the first time",
      "The handler runs on every event except the first one",
      "The handler runs at most once and is then removed automatically"
    ],
    "correctIndex": 3,
    "explanation": "The once option tells the browser to remove the listener after its first invocation, which is useful for one-time setup and cleanup without a manual removeEventListener call."
  },
  {
    "id": 238,
    "question": "What is the main reason to use event delegation on a parent element instead of attaching a listener to every child?",
    "options": [
      "Delegated listeners are always executed in the capture phase",
      "A single listener keeps working for children added later and reduces the number of registered handlers",
      "Delegation disables default browser actions automatically",
      "Delegation is the only way to listen to keyboard events"
    ],
    "correctIndex": 1,
    "explanation": "Because events bubble, one parent listener can handle events from current and future descendants. This lowers memory use and avoids rebinding handlers after dynamic DOM updates."
  },
  {
    "id": 239,
    "question": "For focus or mouseover events, which property identifies the element the pointer or focus is moving from or to?",
    "options": [
      "event.currentTarget",
      "event.srcElement",
      "event.relatedTarget",
      "event.origin"
    ],
    "correctIndex": 2,
    "explanation": "relatedTarget holds the secondary element involved in transition events such as focusin, focusout, mouseover, and mouseout. It is null when there is no related element."
  },
  {
    "id": 240,
    "question": "Which property of a CustomEvent carries application-specific data passed in its constructor init object?",
    "options": [
      "event.detail",
      "event.data",
      "event.payload",
      "event.body"
    ],
    "correctIndex": 0,
    "explanation": "The CustomEvent constructor accepts a detail field in its init dictionary, and listeners read that value from event.detail. It is the conventional channel for custom event payloads."
  },
  {
    "id": 241,
    "question": "What does calling element.dispatchEvent(new Event('click')) do?",
    "options": [
      "It registers a click listener on the element",
      "It cancels all click listeners on the element",
      "It synchronously invokes the element click listeners as if the event had occurred, without triggering browser default actions",
      "It navigates the browser to the element"
    ],
    "correctIndex": 2,
    "explanation": "dispatchEvent runs the event through the DOM event phases and calls the registered listeners synchronously. Programmatically dispatched events do not perform default actions such as activating a link."
  },
  {
    "id": 242,
    "question": "How does sessionStorage differ from localStorage?",
    "options": [
      "sessionStorage is shared across all tabs, while localStorage is per tab",
      "sessionStorage data is cleared when the page session ends, while localStorage data persists until explicitly removed",
      "sessionStorage can store objects directly, while localStorage stores only strings",
      "sessionStorage is sent with every HTTP request, while localStorage is not"
    ],
    "correctIndex": 1,
    "explanation": "Both stores hold string key-value pairs scoped to an origin, but sessionStorage is limited to a single page session and is cleared when that tab or session ends. localStorage survives restarts until cleared."
  },
  {
    "id": 243,
    "question": "What happens when you store a plain JavaScript object in localStorage with setItem?",
    "options": [
      "The object is stored by reference and stays live",
      "The browser throws a SyntaxError and stores nothing",
      "The object is automatically compressed into binary",
      "The object is converted to a string, typically \"[object Object]\", unless you serialize it first"
    ],
    "correctIndex": 3,
    "explanation": "Web Storage values are strings, so setItem coerces non-strings via string conversion. To keep structure and types, serialize with JSON.stringify before storing and JSON.parse after reading."
  },
  {
    "id": 244,
    "question": "When one tab changes localStorage, where does the StorageEvent fire?",
    "options": [
      "In other same-origin documents, but not in the document that made the change",
      "Only in the tab that made the change",
      "In every tab of every origin",
      "It never fires because storage changes are silent"
    ],
    "correctIndex": 0,
    "explanation": "The storage event is a cross-document notification sent to other browsing contexts for the same origin. The document that performed the write does not receive it, so it often updates its own UI directly."
  },
  {
    "id": 245,
    "question": "A fetch promise resolves successfully. Which check tells you whether the HTTP response status was in the 2xx range?",
    "options": [
      "Checking that response.body is not null",
      "Checking that response.text() returns a non-empty string",
      "Checking response.ok",
      "Checking that the promise did not reject"
    ],
    "correctIndex": 2,
    "explanation": "Response.ok is true when the status is in the range 200 to 299. Promise resolution alone only means the browser received a response, not that the request succeeded at the HTTP level."
  },
  {
    "id": 246,
    "question": "By default, what happens when fetch receives a 404 response?",
    "options": [
      "The promise rejects with a TypeError immediately",
      "The promise resolves with a Response whose ok is false and status is 404",
      "The browser throws a SyntaxError",
      "The request is automatically retried with a GET"
    ],
    "correctIndex": 1,
    "explanation": "fetch only rejects on network-level problems, such as a failed connection or a blocked request. HTTP error statuses are valid responses, so callers must inspect response.ok or response.status themselves."
  },
  {
    "id": 247,
    "question": "Why can calling response.json() twice on the same Response fail with the error \"body stream already read\"?",
    "options": [
      "JSON can only be parsed once per page load",
      "The second call always returns undefined without an error",
      "response.json() requires a POST request",
      "A Response body is a stream that can be consumed only once"
    ],
    "correctIndex": 3,
    "explanation": "Response body readers consume a single stream, so after the first read the body is marked as used. Use response.clone() before reading if two consumers need the same data."
  },
  {
    "id": 248,
    "question": "Which API lets you cancel an in-flight fetch request?",
    "options": [
      "Passing an AbortSignal from an AbortController in the fetch options",
      "Calling window.cancelFetch() with the request URL",
      "Setting fetch.timeout in the request headers",
      "Calling response.abort() after the promise resolves"
    ],
    "correctIndex": 0,
    "explanation": "Creating an AbortController and passing its signal in the fetch init dictionary lets you call abort() to reject the pending promise with an AbortError. There is no cancelFetch function or fetch timeout header."
  },
  {
    "id": 249,
    "question": "How are header names treated by the Headers interface?",
    "options": [
      "They are case-sensitive and must match the server spelling exactly",
      "They are automatically renamed to lowercase in the HTTP request",
      "They are case-insensitive, so Content-Type and content-type refer to the same header",
      "Only custom headers beginning with X- are allowed"
    ],
    "correctIndex": 2,
    "explanation": "HTTP header field names are case-insensitive, and the Headers interface normalizes comparisons accordingly. This means lookups work regardless of how the name was capitalized."
  },
  {
    "id": 250,
    "question": "Two URLs have the same hostname and protocol, but one uses port 443 and the other uses port 8443. Are they same-origin?",
    "options": [
      "Yes, because the hostname is identical",
      "No, because scheme, host, and port must all match",
      "Yes, as long as both use HTTPS",
      "No, because ports are ignored only for HTTP, not for HTTPS"
    ],
    "correctIndex": 1,
    "explanation": "An origin is the combination of scheme, host, and port. A different port makes a different origin even though the protocol and hostname are the same, which affects CORS and script access."
  },
  {
    "id": 251,
    "question": "Why does a cross-origin request with the custom header X-Auth-Token trigger a preflight OPTIONS request?",
    "options": [
      "Because all GET requests require preflight",
      "Because custom headers make the response uncacheable",
      "Because browsers block all custom headers unless a user gesture is present",
      "Because a non-simple header makes the request non-simple, so the browser asks permission before sending it"
    ],
    "correctIndex": 3,
    "explanation": "CORS preflight protects servers from requests using headers or methods that simple cross-origin requests cannot produce. A custom header is not a CORS-safelisted header, so the browser first sends OPTIONS to check the server policy."
  },
  {
    "id": 252,
    "question": "Which response header does a server need to send to allow a cross-origin fetch from https://app.example.com when credentials are not used?",
    "options": [
      "Access-Control-Allow-Origin: https://app.example.com",
      "Allow-Origin: https://app.example.com",
      "Access-Control-Request-Method: GET",
      "Cross-Origin-Resource-Policy: cross-site"
    ],
    "correctIndex": 0,
    "explanation": "Access-Control-Allow-Origin states which origin may read the response, either an explicit origin or the wildcard. Access-Control-Request-Method is sent by the browser in a preflight request, not by the server."
  },
  {
    "id": 253,
    "question": "Why is Access-Control-Allow-Origin: * not accepted for a cross-origin request that includes credentials such as cookies?",
    "options": [
      "Because wildcard values expire after 24 hours",
      "Because browsers never send cookies on cross-origin requests",
      "Because credentialed requests require an explicit origin instead of the wildcard",
      "Because the wildcard is valid only for POST requests"
    ],
    "correctIndex": 2,
    "explanation": "When credentials mode is include, the CORS protocol requires the server to name the exact requesting origin and to send Access-Control-Allow-Credentials: true. The wildcard is intentionally rejected to avoid exposing credentialed data."
  },
  {
    "id": 254,
    "question": "What is the primary purpose of the same-origin policy?",
    "options": [
      "To make websites load faster by caching scripts across sites",
      "To prevent a document from one origin from reading sensitive data from another origin",
      "To guarantee that all JavaScript runs in strict mode",
      "To block all network requests between different servers"
    ],
    "correctIndex": 1,
    "explanation": "The same-origin policy isolates documents so that a malicious page cannot read the DOM, storage, or network data of another site. Cross-origin reads are allowed only when the other site opts in, for example through CORS."
  },
  {
    "id": 255,
    "question": "In a classic browser script, which declaration creates a property on the global window object?",
    "options": [
      "let",
      "const",
      "class",
      "var"
    ],
    "correctIndex": 3,
    "explanation": "Top-level var in a classic script becomes a property of the global object. Top-level let, const, and class declarations live in the global lexical environment but are not properties of window."
  },
  {
    "id": 256,
    "question": "In a JavaScript module loaded with type=\"module\", how does top-level this behave?",
    "options": [
      "It is undefined rather than the global object",
      "It always equals window",
      "It equals the module namespace object",
      "It equals the script element that loaded the module"
    ],
    "correctIndex": 0,
    "explanation": "Modules are always in strict mode and have their own scope, so top-level this is undefined. Code that explicitly needs the global object can use globalThis."
  },
  {
    "id": 257,
    "question": "What does a setTimeout(callback, 0) guarantee?",
    "options": [
      "The callback runs immediately, before the current script finishes",
      "The callback runs before any resolved promise callback",
      "The callback is queued to run after the current task completes, with at least the specified delay",
      "The callback runs in a separate thread in parallel"
    ],
    "correctIndex": 2,
    "explanation": "A zero delay does not mean immediate execution. The callback is placed in the task queue after the current task finishes, and browsers may enforce a minimum delay for nested timers."
  },
  {
    "id": 258,
    "question": "Which function cancels a repeating timer created by setInterval?",
    "options": [
      "clearTimeout only",
      "clearInterval",
      "cancelAnimationFrame",
      "stopInterval"
    ],
    "correctIndex": 1,
    "explanation": "clearInterval accepts the id returned by setInterval and stops further invocations. In practice clearTimeout and clearInterval share the same timer id pool, but clearInterval documents the intent."
  },
  {
    "id": 259,
    "question": "Why is requestAnimationFrame usually preferred over setInterval for smooth visual animations?",
    "options": [
      "It runs the callback more times per second than any timer",
      "It guarantees the callback runs in a Web Worker",
      "It automatically cancels itself after one frame",
      "It schedules the callback before the next repaint and pauses in background tabs"
    ],
    "correctIndex": 3,
    "explanation": "requestAnimationFrame synchronizes callbacks with the display refresh and lets the browser throttle or pause work in hidden tabs. That avoids wasted work and reduces visible jitter compared with a fixed timer."
  },
  {
    "id": 260,
    "question": "After the current synchronous script finishes, which runs first: a resolved promise callback or a setTimeout(callback, 0) callback?",
    "options": [
      "The promise callback, because microtasks drain before the next task",
      "The setTimeout callback, because timers have higher priority",
      "They always run in the order the code called them",
      "The browser chooses randomly"
    ],
    "correctIndex": 0,
    "explanation": "Promise callbacks are microtasks, and the microtask queue is drained completely after the current task and before the next task such as a timer callback. This can starve timers if microtasks keep scheduling more microtasks."
  },
  {
    "id": 261,
    "question": "Which error type is thrown when code reads a variable that has not been declared?",
    "options": [
      "TypeError",
      "SyntaxError",
      "ReferenceError",
      "RangeError"
    ],
    "correctIndex": 2,
    "explanation": "A ReferenceError signals that a binding could not be resolved. TypeError is about a value having the wrong type, and SyntaxError is about invalid source code."
  },
  {
    "id": 262,
    "question": "Which error type is thrown by the expression null.f()?",
    "options": [
      "ReferenceError",
      "TypeError",
      "URIError",
      "EvalError"
    ],
    "correctIndex": 1,
    "explanation": "TypeError is thrown when an operation is performed on a value of an inappropriate type, such as reading a property from null or calling a non-function."
  },
  {
    "id": 263,
    "question": "A try block executes return 1, and its finally block executes return 2. What value does the function return?",
    "options": [
      "1, because the try block returns first",
      "undefined, because a return in finally is ignored",
      "The function throws a SyntaxError",
      "2, because a return in finally overrides the pending return value"
    ],
    "correctIndex": 3,
    "explanation": "The finally block always runs before control leaves the try statement, and a return or throw there replaces any pending completion value from try or catch."
  },
  {
    "id": 264,
    "question": "What is the purpose of the optional catch binding syntax try { work(); } catch { cleanup(); }?",
    "options": [
      "It lets you handle an error without naming the exception object",
      "It catches only synchronous errors, not promise rejections",
      "It prevents the finally block from running",
      "It converts the error into a warning"
    ],
    "correctIndex": 0,
    "explanation": "When the catch parameter is omitted, the thrown value is simply discarded and the block still runs. This is useful when recovery does not depend on inspecting the error."
  },
  {
    "id": 265,
    "question": "Which Error option lets you keep the original error when wrapping it in a new one?",
    "options": [
      "new Error(message, { parent })",
      "new Error(message, { original })",
      "new Error(message, { cause })",
      "new Error(message, { from })"
    ],
    "correctIndex": 2,
    "explanation": "The cause option stores the original error on the new Error instance, available as error.cause. This preserves a diagnostic chain when a lower-level failure is translated into a domain-specific error."
  },
  {
    "id": 266,
    "question": "What is the most important detail when defining a custom error class that extends Error?",
    "options": [
      "It must be named Error exactly",
      "It should call super(message) and usually set this.name for readable diagnostics",
      "It must override toString or it cannot be thrown",
      "It must be declared with const rather than class"
    ],
    "correctIndex": 1,
    "explanation": "Calling super(message) initializes the message and stack properties, and setting this.name makes logs and instanceof checks easy to interpret. Any object can be thrown, so overriding toString is not required."
  },
  {
    "id": 267,
    "question": "In JavaScript, what values can be thrown with the throw statement?",
    "options": [
      "Only Error objects",
      "Only strings",
      "Only objects with a message property",
      "Any value, although throwing Error objects is recommended"
    ],
    "correctIndex": 3,
    "explanation": "The throw expression accepts any JavaScript value, including primitives. Error instances are recommended because they automatically carry a message and usually a stack trace."
  },
  {
    "id": 268,
    "question": "What happens to a promise rejection that has no catch handler attached?",
    "options": [
      "The browser reports an unhandled promise rejection, but the script continues",
      "The whole page immediately stops rendering",
      "The promise silently resolves to undefined",
      "The rejection is retried automatically three times"
    ],
    "correctIndex": 0,
    "explanation": "Rejections are not thrown synchronously, so a missing handler is reported through the unhandledrejection mechanism or the console. Unlike an uncaught exception, it does not by itself halt the rest of the script."
  },
  {
    "id": 269,
    "question": "What is the effect of a debugger; statement when developer tools are open?",
    "options": [
      "It logs a warning to the console and continues",
      "It throws a DebuggerError",
      "It pauses execution at that line so you can inspect state",
      "It disables further breakpoints on the page"
    ],
    "correctIndex": 2,
    "explanation": "The debugger statement acts as a programmatic breakpoint when a debugger is attached. If no debugging tools are present it has no visible effect."
  },
  {
    "id": 270,
    "question": "What is the difference between transpiling and bundling in a typical front-end build?",
    "options": [
      "They are synonyms for minifying CSS",
      "Transpiling rewrites syntax for older runtimes, while bundling combines modules and assets into fewer files",
      "Transpiling combines files, while bundling converts type annotations into runtime checks",
      "Bundling only runs in the browser, while transpiling only runs on a server"
    ],
    "correctIndex": 1,
    "explanation": "A transpiler such as Babel converts newer syntax into an older target dialect, while a bundler such as webpack or Vite resolves imports and packages modules for delivery. Both usually run at build time, not in the browser."
  },
  {
    "id": 271,
    "question": "When is an object eligible for garbage collection in a typical JavaScript engine?",
    "options": [
      "Immediately after the variable that referenced it goes out of scope, even if other references exist",
      "After exactly 30 seconds of inactivity",
      "When it is no longer reachable from any root such as global variables or active call stacks",
      "Only when the page is closed"
    ],
    "correctIndex": 2,
    "explanation": "Engines use reachability rather than reference counting. An object can be collected once no chain of references from a root such as the global object or an active stack frame reaches it."
  },
  {
    "id": 272,
    "question": "Which pattern can create a memory leak in a long-lived single-page app?",
    "options": [
      "Using let inside a loop",
      "Calling JSON.parse on a small object",
      "Using const for event handler functions",
      "Keeping references to detached DOM nodes in a global array after removing them from the document"
    ],
    "correctIndex": 3,
    "explanation": "Removing a node from the document does not free it while application code still references it. Global caches and forgotten listeners are common roots that keep detached subtrees alive."
  },
  {
    "id": 273,
    "question": "Why can a WeakMap help avoid memory leaks when associating metadata with DOM elements?",
    "options": [
      "Its keys are held weakly, so an entry can be collected when the key object is otherwise unreachable",
      "It automatically removes all entries after a fixed timeout",
      "It stores values as strings only",
      "It prevents garbage collection entirely for safety"
    ],
    "correctIndex": 0,
    "explanation": "WeakMap keys do not keep their objects alive. When an element is removed and no other references remain, both the element and its metadata entry can be reclaimed automatically."
  },
  {
    "id": 274,
    "question": "What causes layout thrashing in a browser animation loop?",
    "options": [
      "Reading the same element style twice in a row",
      "Using CSS transforms for movement",
      "Alternating writes to styles with reads of layout properties such as offsetHeight in a loop",
      "Using requestAnimationFrame instead of setInterval"
    ],
    "correctIndex": 2,
    "explanation": "Writing styles invalidates layout, and reading a geometry property forces the browser to recompute it immediately. Repeated write-then-read cycles in one frame defeat batching and can dominate frame time."
  },
  {
    "id": 275,
    "question": "What is debouncing used for in event handling?",
    "options": [
      "Running a handler at most once per animation frame",
      "Delaying a handler until a burst of events stops for a set interval, so it runs once",
      "Converting a callback into a promise",
      "Removing default browser behavior from an event"
    ],
    "correctIndex": 1,
    "explanation": "A debounced function restarts a timer on every event and only executes when the events pause, which is ideal for search inputs and resize handling. Throttling, by contrast, runs at a steady maximum rate."
  },
  {
    "id": 276,
    "question": "Why is assigning untrusted text directly to element.innerHTML dangerous?",
    "options": [
      "It always throws a TypeError for strings",
      "It is slower than using textContent but otherwise safe",
      "It automatically downloads the page resources twice",
      "Markup such as script elements or event-handler attributes in the text can be parsed and executed"
    ],
    "correctIndex": 3,
    "explanation": "innerHTML parses its string as HTML, so attacker-controlled content can introduce executable markup and attributes. Using textContent or a strict sanitizer prevents that interpretation."
  },
  {
    "id": 277,
    "question": "What is the main purpose of an anti-CSRF token in a state-changing form?",
    "options": [
      "To prove the request came from the application page, because a third-party site cannot read the token",
      "To encrypt the form data in transit",
      "To make the form submit faster",
      "To allow cross-origin requests without CORS"
    ],
    "correctIndex": 0,
    "explanation": "A per-session secret included in the form and checked by the server prevents a foreign site from forging authenticated requests. Encryption in transit is the job of TLS, not a CSRF token."
  },
  {
    "id": 278,
    "question": "Which DOM property safely inserts user-supplied text without parsing it as HTML?",
    "options": [
      "innerHTML",
      "outerHTML",
      "textContent",
      "insertAdjacentHTML"
    ],
    "correctIndex": 2,
    "explanation": "textContent sets the textual content of a node and treats any angle brackets as ordinary characters. The HTML-based alternatives parse markup and can introduce unwanted elements or scripts."
  },
  {
    "id": 279,
    "question": "How does a script element with type=\"module\" behave by default compared with a classic script?",
    "options": [
      "It runs synchronously and blocks parsing like a classic script without defer",
      "It is deferred, executes after the document is parsed, and has its own module scope",
      "It runs in a Web Worker instead of the main thread",
      "It cannot import other files"
    ],
    "correctIndex": 1,
    "explanation": "Module scripts are deferred automatically and execute once the document has been parsed. They also use strict mode and isolated scope, and they can import other modules with static or dynamic import."
  },
  {
    "id": 280,
    "question": "In unit testing, what is the main purpose of a mock or stub?",
    "options": [
      "To permanently remove the need for integration tests",
      "To automatically fix bugs found by the test",
      "To make the test suite run in production instead of development",
      "To replace dependencies with controlled substitutes so the unit can be tested in isolation"
    ],
    "correctIndex": 3,
    "explanation": "Mocks and stubs remove network, timing, and database variability from a test so it exercises only the unit under test. Integration testing is still needed to verify that real collaborators work together."
  },
  {
    "id": 281,
    "question": "What does this print?\n\nconsole.log(1 + 2 + \"3\" + 4 + 5);",
    "options": [
      "12",
      "15",
      "3345",
      "33345"
    ],
    "correctIndex": 2,
    "explanation": "Addition groups left to right. 1 + 2 is 3, adding \"3\" makes \"33\", and the remaining numbers append to give \"3345\"."
  },
  {
    "id": 282,
    "question": "What does this print?\n\nconsole.log(\"5\" - 2 + \"3\");",
    "options": [
      "33",
      "5",
      "3",
      "233"
    ],
    "correctIndex": 0,
    "explanation": "Subtraction converts \"5\" to 5, so \"5\" - 2 is 3. Adding the string \"3\" converts the result back to text, giving \"33\"."
  },
  {
    "id": 283,
    "question": "What does this print?\n\nconsole.log([] + {});",
    "options": [
      "[object Object]0",
      "[object Object]",
      "0",
      "{}"
    ],
    "correctIndex": 1,
    "explanation": "The array converts to an empty string and the object converts to \"[object Object]\". Adding them yields \"[object Object]\"."
  },
  {
    "id": 284,
    "question": "What does this print?\n\nconsole.log(typeof [], typeof NaN, typeof /x/);",
    "options": [
      "object function object",
      "object number function",
      "function number object",
      "object number object"
    ],
    "correctIndex": 3,
    "explanation": "typeof [] is \"object\", typeof NaN is \"number\" despite being not a number, and typeof /x/ is \"object\"."
  },
  {
    "id": 285,
    "question": "What does this print?\n\nconsole.log(NaN === NaN, Object.is(NaN, NaN));",
    "options": [
      "true true",
      "false false",
      "false true",
      "true false"
    ],
    "correctIndex": 2,
    "explanation": "NaN is never strictly equal to itself. Object.is treats NaN as equal to NaN."
  },
  {
    "id": 286,
    "question": "What does this print?\n\nconsole.log(\"0\" == false, \"\" == 0, \"0\" == 0);",
    "options": [
      "true true true",
      "true false true",
      "false true true",
      "false false false"
    ],
    "correctIndex": 0,
    "explanation": "Loose equality converts strings and booleans to numbers for these comparisons. All three comparisons end up comparing 0 with 0."
  },
  {
    "id": 287,
    "question": "What does this print?\n\nconsole.log(null == 0, null >= 0, null > 0);",
    "options": [
      "true true false",
      "false true false",
      "false false true",
      "true false true"
    ],
    "correctIndex": 1,
    "explanation": "null == 0 is false because null only loosely equals undefined. Relational comparison converts null to 0, so null >= 0 is true while null > 0 is false."
  },
  {
    "id": 288,
    "question": "What does this print?\n\nconsole.log(undefined == null, undefined == 0, null == 0);",
    "options": [
      "false false true",
      "true true false",
      "false true false",
      "true false false"
    ],
    "correctIndex": 3,
    "explanation": "undefined and null loosely equal each other but no other primitive value. Neither equals 0 here, so the results are true, false, false."
  },
  {
    "id": 289,
    "question": "What does this print?\n\nconsole.log(\"\" == false, [] == false, [0] == false);",
    "options": [
      "true false true",
      "false true true",
      "true true true",
      "false false false"
    ],
    "correctIndex": 2,
    "explanation": "Loose equality converts the empty string to 0. Both [] and [0] become strings first, then numbers, so each comparison is 0 == false."
  },
  {
    "id": 290,
    "question": "What does this print?\n\nconsole.log([0] == false, [1] == true, [\"1\"] == 2);",
    "options": [
      "true true false",
      "false true false",
      "true false true",
      "false false true"
    ],
    "correctIndex": 0,
    "explanation": "Arrays become strings before loose equality. \"0\" converts to 0 and \"1\" converts to 1, while true converts to 1 and 2 does not match 1."
  },
  {
    "id": 291,
    "question": "What does this print?\n\nconsole.log(JSON.stringify(\" \" + null + undefined + NaN));",
    "options": [
      "\"nullundefinedNaN\"",
      "\" nullundefinedNaN\"",
      "\" nullundefinedNaN3\"",
      "\"undefinedNaN\""
    ],
    "correctIndex": 1,
    "explanation": "Once the first string operand appears, later operands are concatenated as text. null, undefined, and NaN become their string forms, and JSON.stringify makes the leading space visible."
  },
  {
    "id": 292,
    "question": "What does this print?\n\nconsole.log(3 * \"2\" - 1, \"3\" / \"1\", \"2\" ** 3);",
    "options": [
      "5 3 6",
      "3 3 8",
      "5 1 8",
      "5 3 8"
    ],
    "correctIndex": 3,
    "explanation": "Multiplication, division, and exponentiation convert numeric strings to numbers. The results are 6 - 1, 3 / 1, and 2 cubed."
  },
  {
    "id": 293,
    "question": "What does this print?\n\nconsole.log(5 % \"2\", -5 % 2, 5 % -2);",
    "options": [
      "1 1 -1",
      "1 -1 -1",
      "1 -1 1",
      "-1 -1 1"
    ],
    "correctIndex": 2,
    "explanation": "The string is converted to a number. JavaScript keeps the sign of the dividend in the remainder, so -5 % 2 is -1 and 5 % -2 is 1."
  },
  {
    "id": 294,
    "question": "What does this print?\n\nconsole.log(+\"3\", +\"\", +\"abc\", -\"3\");",
    "options": [
      "3 0 NaN -3",
      "3 NaN NaN -3",
      "3 0 0 -3",
      "NaN 0 NaN 3"
    ],
    "correctIndex": 0,
    "explanation": "Unary plus converts to number, so \"3\" becomes 3 and \"\" becomes 0. \"abc\" becomes NaN and unary minus on \"3\" gives -3."
  },
  {
    "id": 295,
    "question": "What does this print?\n\nconsole.log([] && {} ? \"truthy\" : \"falsy\");",
    "options": [
      "falsy",
      "truthy",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Arrays and plain objects are truthy even when empty. The && expression yields the object, which the ternary treats as true."
  },
  {
    "id": 296,
    "question": "What does this print?\n\nconsole.log(Boolean(\"false\"), Boolean(0), Boolean([]));",
    "options": [
      "false false true",
      "true true false",
      "false true true",
      "true false true"
    ],
    "correctIndex": 3,
    "explanation": "Nonempty strings are truthy and objects are truthy, while numeric zero is falsy. Boolean returns true, false, true."
  },
  {
    "id": 297,
    "question": "What does this print?\n\nlet x = 0;\nconsole.log(x && 5, x || 7, x ?? 7);",
    "options": [
      "5 7 7",
      "0 7 7",
      "0 7 0",
      "0 5 0"
    ],
    "correctIndex": 2,
    "explanation": "0 is falsy, so && returns 0 and || returns 7. Nullish coalescing only checks for null or undefined, so it returns 0."
  },
  {
    "id": 298,
    "question": "What does this print?\n\nconsole.log(JSON.stringify([null ?? \"d\", undefined ?? \"d\", 0 ?? \"d\", \"\" ?? \"d\"]));",
    "options": [
      "[\"d\",\"d\",0,\"\"]",
      "[\"d\",\"d\",\"d\",\"d\"]",
      "[0,0,0,\"\"]",
      "[\"d\",\"d\",0,\"d\"]"
    ],
    "correctIndex": 0,
    "explanation": "Nullish coalescing replaces only null and undefined. Zero and the empty string are kept, and JSON.stringify shows them clearly."
  },
  {
    "id": 299,
    "question": "What does this print?\n\nconsole.log(1 || 2, 0 || 2, null || 3, \"\" || 4);",
    "options": [
      "2 2 3 4",
      "1 2 3 4",
      "1 2 3 3",
      "1 0 null 4"
    ],
    "correctIndex": 1,
    "explanation": "Logical OR returns the first truthy operand. Only 0, null, and the empty string need fallbacks here."
  },
  {
    "id": 300,
    "question": "What does this print?\n\nlet x = 0;\nconsole.log(x || 10, x ?? 10);",
    "options": [
      "0 0",
      "10 10",
      "0 10",
      "10 0"
    ],
    "correctIndex": 3,
    "explanation": "The falsy value 0 makes logical OR choose 10. Nullish coalescing does not treat 0 as missing, so it keeps 0."
  },
  {
    "id": 301,
    "question": "What does this print?\n\nconsole.log(a);\nvar a = 2;\nconsole.log(a);",
    "options": [
      "undefined 2",
      "ReferenceError",
      "2 2",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "The var declaration is hoisted and initialized to undefined before execution. The assignment to 2 happens before the second log."
  },
  {
    "id": 302,
    "question": "What does this print?\n\nconsole.log(f());\nfunction f() { return 3; }",
    "options": [
      "undefined",
      "ReferenceError",
      "3",
      "9"
    ],
    "correctIndex": 2,
    "explanation": "Function declarations are hoisted with their function body. Calling f before its textual definition still returns 3."
  },
  {
    "id": 303,
    "question": "What does this print?\n\nconsole.log(typeof g);\nvar g = function () {};\nconsole.log(typeof g);",
    "options": [
      "function function",
      "undefined function",
      "undefined undefined",
      "ReferenceError function"
    ],
    "correctIndex": 1,
    "explanation": "The var declaration is hoisted as undefined, while the assigned function value is not. After assignment, typeof g is \"function\"."
  },
  {
    "id": 304,
    "question": "What does this print?\n\nfunction demo() {\n  console.log(typeof f);\n  var f = 1;\n  function f() {}\n  console.log(f);\n}\ndemo();",
    "options": [
      "undefined 1",
      "function function",
      "1 1",
      "function 1"
    ],
    "correctIndex": 3,
    "explanation": "Inside demo the function declaration is hoisted and initialized, so the first log sees a function. The later assignment changes the same binding to 1."
  },
  {
    "id": 305,
    "question": "What error is reported?\n\ntry {\n  console.log(x);\n  let x = 1;\n} catch (e) {\n  console.log(e.name);\n}",
    "options": [
      "TypeError",
      "SyntaxError",
      "ReferenceError",
      "RangeError"
    ],
    "correctIndex": 2,
    "explanation": "A let binding is created when the block is entered but stays uninitialized until its declaration runs. Reading it first throws ReferenceError, which the catch reports by name."
  },
  {
    "id": 306,
    "question": "What does this print?\n\nlet x = 1;\ntry {\n  { console.log(x); let x = 2; }\n} catch (e) {\n  console.log(e.name, x);\n}",
    "options": [
      "ReferenceError 1",
      "1 2",
      "ReferenceError 2",
      "SyntaxError 1"
    ],
    "correctIndex": 0,
    "explanation": "The inner let x shadows the outer x for the whole block and is in its temporal dead zone at the first log. The catch prints ReferenceError and then the unchanged outer value 1."
  },
  {
    "id": 307,
    "question": "What does this print?\n\nvar x = 1;\n{ let x = 2; console.log(x); }\nconsole.log(x);",
    "options": [
      "1 2",
      "2 1",
      "2 2",
      "SyntaxError"
    ],
    "correctIndex": 1,
    "explanation": "The block-scoped let x is separate from the function-scoped var x. The inner log prints 2 and the outer log still prints 1."
  },
  {
    "id": 308,
    "question": "What does this print?\n\nconst fs = [];\nfor (var i = 0; i < 3; i++) fs.push(() => i);\nconsole.log(fs[0](), fs[1](), fs[2]());",
    "options": [
      "0 1 2",
      "1 2 3",
      "0 0 0",
      "3 3 3"
    ],
    "correctIndex": 3,
    "explanation": "All arrow functions close over the same var binding. After the loop that binding holds 3, so every call prints 3."
  },
  {
    "id": 309,
    "question": "What does this print?\n\nconst fs = [];\nfor (let i = 0; i < 3; i++) fs.push(() => i);\nconsole.log(JSON.stringify(fs.map(f => f())));",
    "options": [
      "[3,3,3]",
      "[0,0,0]",
      "[0,1,2]",
      "[1,2,3]"
    ],
    "correctIndex": 2,
    "explanation": "Each loop iteration with let creates a fresh binding captured by its arrow. Mapping the functions produces values 0, 1, and 2, and JSON.stringify removes spacing."
  },
  {
    "id": 310,
    "question": "What does this print?\n\nconst obj = {\n  x: 1,\n  f: function () { \"use strict\"; return this && this.x; }\n};\nconst g = obj.f;\nconsole.log(obj.f(), g());",
    "options": [
      "1 undefined",
      "1 1",
      "undefined 1",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "The strict function is called as a method first, so this is obj and this && this.x is 1. When extracted and called plainly, this is undefined and the guard returns undefined."
  },
  {
    "id": 311,
    "question": "What does this print?\n\nfunction f() { \"use strict\"; return this === undefined; }\nconsole.log(f());",
    "options": [
      "false",
      "true",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "The strict mode directive makes this undefined in a plain function call. The comparison with undefined therefore returns true."
  },
  {
    "id": 312,
    "question": "What does this print?\n\nconst obj = { x: 2, f() { return this.x; } };\nconst nested = { x: 5, f: obj.f };\nconsole.log(nested.f(), obj.f.call({ x: 9 }));",
    "options": [
      "2 9",
      "5 2",
      "2 5",
      "5 9"
    ],
    "correctIndex": 3,
    "explanation": "nested.f is called as a method of nested, so this.x is 5. call explicitly sets this to the object with x 9 for the second result."
  },
  {
    "id": 313,
    "question": "What does this print?\n\nlet x = 1;\nswitch (x) {\n  case 1: console.log(\"a\");\n  case 2: console.log(\"b\"); break;\n  default: console.log(\"c\");\n}",
    "options": [
      "a",
      "a b c",
      "a b",
      "b"
    ],
    "correctIndex": 2,
    "explanation": "Case 1 matches and logs a. There is no break before case 2, so execution falls through and logs b before the break."
  },
  {
    "id": 314,
    "question": "What does this print?\n\nlet x = 3;\nswitch (x) {\n  case 1: console.log(\"a\"); break;\n  case 3: console.log(\"c\");\n  case 4: console.log(\"d\"); break;\n  default: console.log(\"z\");\n}",
    "options": [
      "c d",
      "c",
      "c d z",
      "z"
    ],
    "correctIndex": 0,
    "explanation": "Case 3 matches and logs c. Without a break it continues into case 4, logs d, and stops at the break."
  },
  {
    "id": 315,
    "question": "What does this print?\n\nswitch (\"1\") {\n  case 1: console.log(\"number\"); break;\n  default: console.log(\"other\");\n}",
    "options": [
      "number",
      "other",
      "number other",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Switch comparisons use strict equality. The string \"1\" does not match the number 1, so the default branch runs."
  },
  {
    "id": 316,
    "question": "What does this print?\n\nconsole.log((1, 2, 3));",
    "options": [
      "1",
      "2",
      "123",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "The comma operator evaluates every operand and returns the last one. The parenthesized expression therefore evaluates to 3."
  },
  {
    "id": 317,
    "question": "What does this print?\n\nlet x = 0;\nconsole.log((x++, x + 1, x));",
    "options": [
      "0",
      "2",
      "1",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "x++ increments x to 1 while returning the old value, which is discarded here. The middle x + 1 is also discarded, and the final x is 1."
  },
  {
    "id": 318,
    "question": "What does this print?\n\nfor (let i = 0, j = 5; i < j; i++, j--) console.log(i + j);",
    "options": [
      "5 5 5",
      "5 5",
      "0 5 1 4",
      "4 4 4"
    ],
    "correctIndex": 0,
    "explanation": "The for update clause uses the comma operator to increment i and decrement j together. Starting from 0 and 5, their sum stays 5 on each of the three iterations."
  },
  {
    "id": 319,
    "question": "What does this print?\n\nconsole.log(2 + true, 2 + false, true + true);",
    "options": [
      "2 2 2",
      "3 2 2",
      "3 2 1",
      "true false 2"
    ],
    "correctIndex": 1,
    "explanation": "When one operand of + is a boolean, the boolean converts to a number. The sums are 3, 2, and 2."
  },
  {
    "id": 320,
    "question": "What does this print?\n\nconsole.log(\"3\" * \"2\" + \"1\");",
    "options": [
      "6",
      "7",
      "61",
      "321"
    ],
    "correctIndex": 2,
    "explanation": "Multiplication converts both strings to numbers, giving 6. Adding the string \"1\" then concatenates rather than adding numerically."
  },
  {
    "id": 321,
    "question": "What does this print?\n\nconsole.log(1 < 2 < 3, 3 < 2 < 1);",
    "options": [
      "true false",
      "false true",
      "false false",
      "true true"
    ],
    "correctIndex": 3,
    "explanation": "The first comparison becomes true < 3, which is 1 < 3. The second becomes false < 1, which is 0 < 1, so both results are true."
  },
  {
    "id": 322,
    "question": "What does this print?\n\nconsole.log(\"b\" > \"a\", \"10\" > \"9\", \"10\" > 9);",
    "options": [
      "true false true",
      "true true true",
      "false false true",
      "true false false"
    ],
    "correctIndex": 0,
    "explanation": "When both operands are strings, comparison is lexicographic, so \"10\" is less than \"9\". When one operand is a number, numeric comparison makes \"10\" greater than 9."
  },
  {
    "id": 323,
    "question": "What does this print?\n\nconsole.log({} + 1, 1 + {});",
    "options": [
      "1[object Object] [object Object]1",
      "[object Object]1 1[object Object]",
      "[object Object] [object Object]",
      "11"
    ],
    "correctIndex": 1,
    "explanation": "In argument position {} is an object literal whose primitive string is \"[object Object]\". Adding 1 before or after it only changes where that text appears."
  },
  {
    "id": 324,
    "question": "What does this print?\n\nconsole.log(typeof (function () {}), typeof (class C {}), typeof Symbol(\"x\"), typeof 1n);",
    "options": [
      "function object symbol bigint",
      "function function symbol number",
      "function function symbol bigint",
      "object function symbol bigint"
    ],
    "correctIndex": 2,
    "explanation": "Function expressions, classes, symbols, and BigInt values have typeof results function, function, symbol, and bigint."
  },
  {
    "id": 325,
    "question": "What does this print?\n\nconsole.log(typeof NaN, typeof Infinity, typeof -Infinity);",
    "options": [
      "string number number",
      "number string number",
      "number number string",
      "number number number"
    ],
    "correctIndex": 3,
    "explanation": "NaN, Infinity, and -Infinity are all values of the Number type. Their typeof result is \"number\" even though NaN means not a number."
  },
  {
    "id": 326,
    "question": "What does this print?\n\nconsole.log(void 0, void \"x\", typeof void 0);",
    "options": [
      "undefined undefined undefined",
      "undefined x undefined",
      "undefined undefined string",
      "0 x undefined"
    ],
    "correctIndex": 0,
    "explanation": "void evaluates its operand and always produces undefined. typeof void 0 is also undefined, so all three arguments print undefined."
  },
  {
    "id": 327,
    "question": "What does this print?\n\nconsole.log(+[], +[1], +[1, 2], +\"\");",
    "options": [
      "0 1 0 NaN",
      "0 1 NaN 0",
      "NaN 1 NaN 0",
      "0 NaN NaN 0"
    ],
    "correctIndex": 1,
    "explanation": "Unary plus uses numeric conversion. An empty array becomes \"\" then 0, [1] becomes 1, [1, 2] becomes \"1,2\" which is NaN, and an empty string becomes 0."
  },
  {
    "id": 328,
    "question": "What does this print?\n\nconsole.log(!\"\", !0, !1, ![], !!{});",
    "options": [
      "false false true true false",
      "true true false true false",
      "true true false false true",
      "true true false false false"
    ],
    "correctIndex": 2,
    "explanation": "Logical NOT returns a boolean and uses truthiness. Empty string and 0 are falsy, while 1, arrays, and objects are truthy, so double NOT on an object is true."
  },
  {
    "id": 329,
    "question": "What does this print?\n\nconsole.log((null ?? 0) || 5, (0 ?? 1) || 2);",
    "options": [
      "0 2",
      "5 1",
      "0 1",
      "5 2"
    ],
    "correctIndex": 3,
    "explanation": "The first nullish coalescing turns null into 0, then OR replaces that 0 with 5. In the second pair 0 is not nullish, so nullish coalescing keeps 0 and OR then chooses 2."
  },
  {
    "id": 330,
    "question": "What does this print?\n\nconsole.log(typeof (0, function () {}), (0, 1, 2));",
    "options": [
      "function 2",
      "function 0",
      "object 2",
      "function 1"
    ],
    "correctIndex": 0,
    "explanation": "typeof (0, function () {}) applies typeof to the last comma operand, a function. The second parenthesized comma expression also returns its last operand, 2."
  },
  {
    "id": 331,
    "question": "What is printed?\n\nconst a = [1, , 3];\nconst r = a.map(x => x * 2);\nconsole.log(JSON.stringify(r));",
    "options": [
      "[2,NaN,6]",
      "[2,null,6]",
      "[2,undefined,6]",
      "[2,0,6]"
    ],
    "correctIndex": 1,
    "explanation": "map skips the hole and preserves it in the result, so the callback runs only for 1 and 3. JSON.stringify renders sparse holes as null, giving [2,null,6]."
  },
  {
    "id": 332,
    "question": "What is printed?\n\nconsole.log(JSON.stringify([NaN, 0, -1, 2].filter(Boolean)));",
    "options": [
      "[NaN,-1,2]",
      "[0,-1,2]",
      "[-1,2]",
      "[NaN,0,-1,2]"
    ],
    "correctIndex": 2,
    "explanation": "filter keeps values whose callback result is truthy. Boolean converts NaN and 0 to false, while -1 and 2 are truthy."
  },
  {
    "id": 333,
    "question": "What is printed or thrown?\n\nconst r = [].reduce((a, b) => a + b);\nconsole.log(r);",
    "options": [
      "TypeError",
      "undefined",
      "0",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "reduce needs an initial value when the array is empty and no callback can be called. Without one, it throws a TypeError before console.log runs."
  },
  {
    "id": 334,
    "question": "What is printed?\n\nconsole.log([].reduce((a, b) => a + b, 5));",
    "options": [
      "undefined",
      "5",
      "0",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "With an initial value, reduce can process an empty array. The callback never runs, so the initial value 5 is returned unchanged."
  },
  {
    "id": 335,
    "question": "What is printed?\n\nconsole.log(JSON.stringify({ every: [].every(Boolean), some: [].some(Boolean) }));",
    "options": [
      "{\"every\":false,\"some\":false}",
      "{\"every\":false,\"some\":true}",
      "{\"every\":true,\"some\":false}",
      "{\"every\":true,\"some\":true}"
    ],
    "correctIndex": 2,
    "explanation": "every returns true for an empty array because no element fails the test. some returns false because no element passes it."
  },
  {
    "id": 336,
    "question": "What is printed?\n\nconsole.log([NaN].find(x => x === NaN));",
    "options": [
      "NaN",
      "0",
      "null",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "find returns the first element for which the callback is truthy. NaN is never strictly equal to itself, so no element matches and find returns undefined."
  },
  {
    "id": 337,
    "question": "What is printed?\n\nconsole.log([1, NaN, 3].findIndex(Number.isNaN));",
    "options": [
      "1",
      "-1",
      "0",
      "2"
    ],
    "correctIndex": 0,
    "explanation": "findIndex passes value, index, and array to the callback. Number.isNaN only uses the first argument, finds NaN at index 1, and returns that index."
  },
  {
    "id": 338,
    "question": "What is printed?\n\nconsole.log(JSON.stringify([1, [2, [3]]].flat()));",
    "options": [
      "[1,2,3]",
      "[1,2,[3]]",
      "[1,[2,[3]]]",
      "[1,[2,3]]"
    ],
    "correctIndex": 1,
    "explanation": "flat with no depth argument flattens one level only. The inner array [3] remains because it is two levels deep."
  },
  {
    "id": 339,
    "question": "What is printed?\n\nconsole.log(JSON.stringify([1, [2, [3, [4]]]].flat(Infinity)));",
    "options": [
      "[1,2,[3,[4]]]",
      "[1,2,3,[4]]",
      "[1,2,3,4]",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "flat accepts Infinity as a depth and recursively removes all nested array layers. The flattened values are 1, 2, 3, and 4."
  },
  {
    "id": 340,
    "question": "What is printed?\n\nconsole.log(JSON.stringify([10, 2, 1].sort()));",
    "options": [
      "[1,2,10]",
      "[10,1,2]",
      "[2,1,10]",
      "[1,10,2]"
    ],
    "correctIndex": 3,
    "explanation": "sort without a comparator converts elements to strings and sorts them lexicographically. In string order, 10 comes between 1 and 2."
  },
  {
    "id": 341,
    "question": "What is printed?\n\nconst a = [3, 1, 2];\nconst r = a.sort((x, y) => x - y);\nconsole.log(JSON.stringify({ same: a === r, a }));",
    "options": [
      "{\"same\":true,\"a\":[1,2,3]}",
      "{\"same\":false,\"a\":[1,2,3]}",
      "{\"same\":true,\"a\":[3,1,2]}",
      "{\"same\":false,\"a\":[3,1,2]}"
    ],
    "correctIndex": 0,
    "explanation": "sort mutates the array and returns that same array object. The numeric comparator orders the values as 1, 2, 3."
  },
  {
    "id": 342,
    "question": "What is printed?\n\nconst a = [1, 2, 3];\nconst b = a.slice(1);\nb.push(9);\nconsole.log(JSON.stringify({ a, b }));",
    "options": [
      "{\"a\":[1,2,3,9],\"b\":[2,3,9]}",
      "{\"a\":[1,2,3],\"b\":[2,3,9]}",
      "{\"a\":[1,2,3],\"b\":[1,2,3,9]}",
      "{\"a\":[2,3,9],\"b\":[2,3,9]}"
    ],
    "correctIndex": 1,
    "explanation": "slice returns a new array containing elements from index 1 onward. Pushing into b does not change a."
  },
  {
    "id": 343,
    "question": "What is printed?\n\nconst a = [1, 2, 3, 4];\nconst r = a.splice(1, 2, 9);\nconsole.log(JSON.stringify({ a, r }));",
    "options": [
      "{\"a\":[1,9,4],\"r\":[1,2]}",
      "{\"a\":[1,2,9,4],\"r\":[2,3]}",
      "{\"a\":[1,9,4],\"r\":[2,3]}",
      "{\"a\":[1,2,3,4],\"r\":[9]}"
    ],
    "correctIndex": 2,
    "explanation": "splice removes two elements starting at index 1 and inserts 9 in their place. It returns the removed elements [2,3] and mutates a."
  },
  {
    "id": 344,
    "question": "What is printed?\n\nconst a = [1, 2, 3];\nconst r = a.splice(-1, 1);\nconsole.log(JSON.stringify({ a, r }));",
    "options": [
      "{\"a\":[1,2,3],\"r\":[3]}",
      "{\"a\":[1],\"r\":[2,3]}",
      "{\"a\":[1,2],\"r\":[2]}",
      "{\"a\":[1,2],\"r\":[3]}"
    ],
    "correctIndex": 3,
    "explanation": "A negative start counts from the end, so -1 targets the last element. splice removes 3, returns [3], and leaves a as [1,2]."
  },
  {
    "id": 345,
    "question": "What is printed?\n\nconst a = [1, 2, 3];\nconst r = a.reverse();\nconsole.log(JSON.stringify({ same: a === r, first: a[0] }));",
    "options": [
      "{\"same\":true,\"first\":3}",
      "{\"same\":false,\"first\":3}",
      "{\"same\":true,\"first\":1}",
      "{\"same\":false,\"first\":1}"
    ],
    "correctIndex": 0,
    "explanation": "reverse mutates the array and returns the same array reference. After reversal, the first element is 3."
  },
  {
    "id": 346,
    "question": "What is printed?\n\nconst a = [1];\nconst b = a.concat([2]);\nconsole.log(JSON.stringify({ a, b }));",
    "options": [
      "{\"a\":[1,2],\"b\":[1,2]}",
      "{\"a\":[1],\"b\":[1,2]}",
      "{\"a\":[1],\"b\":[2]}",
      "{\"a\":[2],\"b\":[1,2]}"
    ],
    "correctIndex": 1,
    "explanation": "concat returns a new array and does not mutate the receiver. The new array contains the elements of a followed by 2."
  },
  {
    "id": 347,
    "question": "What is printed?\n\nconst obj = { x: 0 };\nconst a = Array(3).fill(obj);\na[0].x = 1;\nconsole.log(JSON.stringify(a));",
    "options": [
      "[{\"x\":1},{\"x\":0},{\"x\":0}]",
      "[{\"x\":1},{\"x\":1},{\"x\":0}]",
      "[{\"x\":1},{\"x\":1},{\"x\":1}]",
      "[{\"x\":0},{\"x\":0},{\"x\":0}]"
    ],
    "correctIndex": 2,
    "explanation": "fill repeats the same value, and that value is one object reference. Mutating through a[0] is visible through every slot."
  },
  {
    "id": 348,
    "question": "What is printed?\n\nconsole.log(JSON.stringify(Array.from({ length: 3 }, (_, i) => i * 2)));",
    "options": [
      "[0,1,2]",
      "[1,2,3]",
      "[2,4,6]",
      "[0,2,4]"
    ],
    "correctIndex": 3,
    "explanation": "Array.from turns the array-like object into three undefined values and maps each one. The index parameter produces 0, 2, and 4."
  },
  {
    "id": 349,
    "question": "What is printed?\n\nconsole.log(JSON.stringify({ of: Array.of(3).length, ctor: Array(3).length }));",
    "options": [
      "{\"of\":1,\"ctor\":3}",
      "{\"of\":3,\"ctor\":3}",
      "{\"of\":1,\"ctor\":1}",
      "{\"of\":0,\"ctor\":3}"
    ],
    "correctIndex": 0,
    "explanation": "Array.of treats its arguments as elements, so it creates one element. The Array constructor with one number uses it as length."
  },
  {
    "id": 350,
    "question": "What is printed?\n\nconsole.log(JSON.stringify([1, 2, 3, 4, 5].copyWithin(0, 3)));",
    "options": [
      "[1,2,3,4,5]",
      "[4,5,3,4,5]",
      "[3,4,5,4,5]",
      "[4,5,1,2,3]"
    ],
    "correctIndex": 1,
    "explanation": "copyWithin copies from index 3 to the end into position 0. Values 4 and 5 overwrite the first two slots, and the array is returned mutated."
  },
  {
    "id": 351,
    "question": "What is printed?\n\nconsole.log([NaN].includes(NaN));",
    "options": [
      "false",
      "0",
      "true",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "includes uses the SameValueZero algorithm, which treats NaN as equal to NaN. The search therefore finds the element."
  },
  {
    "id": 352,
    "question": "What is printed?\n\nconsole.log([NaN].indexOf(NaN));",
    "options": [
      "0",
      "1",
      "NaN",
      "-1"
    ],
    "correctIndex": 3,
    "explanation": "indexOf uses strict equality, and NaN is not strictly equal to itself. No match is found, so it returns -1."
  },
  {
    "id": 353,
    "question": "What is printed?\n\nconst a = [1];\nconst b = a;\nb.push(2);\nconsole.log(a.length);",
    "options": [
      "2",
      "1",
      "3",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "Assignment copies the array reference, not the array contents. Both variables point to the same array, so push changes what a sees."
  },
  {
    "id": 354,
    "question": "What is printed?\n\nconst a = [{ n: 1 }];\nconst b = [...a];\nb[0].n = 2;\nconsole.log(a[0].n);",
    "options": [
      "1",
      "2",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "The array spread creates a new outer array but copies nested references. The object at index 0 is shared, so changing n is visible through a."
  },
  {
    "id": 355,
    "question": "What is printed?\n\nconsole.log(JSON.stringify([...\"abc\"]));",
    "options": [
      "[\"abc\"]",
      "[\"a,b,c\"]",
      "[\"a\",\"b\",\"c\"]",
      "[3]"
    ],
    "correctIndex": 2,
    "explanation": "A string is iterable, so array spread expands it into individual characters. JSON.stringify shows the three character strings."
  },
  {
    "id": 356,
    "question": "What is printed?\n\nconst [first, ...rest] = [1, 2, 3];\nconsole.log(JSON.stringify({ first, rest }));",
    "options": [
      "{\"first\":1,\"rest\":[3]}",
      "{\"first\":[1],\"rest\":[2,3]}",
      "{\"first\":1,\"rest\":[]}",
      "{\"first\":1,\"rest\":[2,3]}"
    ],
    "correctIndex": 3,
    "explanation": "Array destructuring assigns the first element to first. The rest pattern collects all remaining elements into a new array."
  },
  {
    "id": 357,
    "question": "What is printed?\n\nconst { a = 1, b = 2 } = { a: undefined, b: null };\nconsole.log(JSON.stringify({ a, b }));",
    "options": [
      "{\"a\":1,\"b\":null}",
      "{\"a\":1,\"b\":2}",
      "{\"a\":undefined,\"b\":null}",
      "{\"a\":undefined,\"b\":2}"
    ],
    "correctIndex": 0,
    "explanation": "Destructuring defaults apply only when the property is undefined. The null value is kept because it is not undefined."
  },
  {
    "id": 358,
    "question": "What is printed?\n\nconst { n: value } = { n: 7 };\nconsole.log(value);",
    "options": [
      "undefined",
      "7",
      "n",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "The destructuring pattern reads property n but binds it to the local name value. The printed value is 7."
  },
  {
    "id": 359,
    "question": "What is printed?\n\nconst { user: { name = \"guest\" } = {} } = {};\nconsole.log(name);",
    "options": [
      "undefined",
      "null",
      "guest",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "The user property is missing, so the nested default {} is used. Destructuring name from that empty object then applies the guest default."
  },
  {
    "id": 360,
    "question": "What is printed?\n\nconst k = \"id\";\nconst o = { [k]: 1, k: 2 };\nconsole.log(JSON.stringify(o));",
    "options": [
      "{\"k\":1,\"k\":2}",
      "{\"id\":1,\"id\":2}",
      "{\"k\":2,\"id\":1}",
      "{\"id\":1,\"k\":2}"
    ],
    "correctIndex": 3,
    "explanation": "The bracketed key uses the value of k as the property name, giving id. The unbracketed k property is named literally k."
  },
  {
    "id": 361,
    "question": "What is printed?\n\nconst o = { b: 1, 2: \"two\", 1: \"one\", a: 3 };\nconsole.log(Object.keys(o).join(\",\"));",
    "options": [
      "1,2,b,a",
      "b,2,1,a",
      "2,1,b,a",
      "b,1,2,a"
    ],
    "correctIndex": 0,
    "explanation": "Integer-like keys are listed first in ascending numeric order. String keys follow in insertion order, giving b and then a."
  },
  {
    "id": 362,
    "question": "What is printed?\n\nconsole.log(Object.values({ a: 1, b: 2 }).reduce((s, n) => s + n, 0));",
    "options": [
      "0",
      "3",
      "NaN",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Object.values returns [1,2] in the same property order used by Object.keys. reduce adds those numbers to the initial value 0."
  },
  {
    "id": 363,
    "question": "What is printed?\n\nconsole.log(JSON.stringify(Object.entries({ a: 1, b: 2 })));",
    "options": [
      "{\"a\":1,\"b\":2}",
      "[\"a\",\"b\"]",
      "[[\"a\",1],[\"b\",2]]",
      "[1,2]"
    ],
    "correctIndex": 2,
    "explanation": "Object.entries returns an array of key-value pairs. Each pair is a two-element array, so JSON.stringify shows nested arrays."
  },
  {
    "id": 364,
    "question": "What is printed?\n\nconsole.log(JSON.stringify(Object.fromEntries([[\"a\", 1], [\"b\", 2]])));",
    "options": [
      "[[\"a\",1],[\"b\",2]]",
      "[\"a\",\"b\"]",
      "[1,2]",
      "{\"a\":1,\"b\":2}"
    ],
    "correctIndex": 3,
    "explanation": "Object.fromEntries builds an object from iterable pairs. Each pair supplies the property name and value."
  },
  {
    "id": 365,
    "question": "What is printed?\n\nconst src = { n: 1 };\nconst dst = Object.assign({}, src);\ndst.n = 2;\nconsole.log(JSON.stringify({ src, dst }));",
    "options": [
      "{\"src\":{\"n\":1},\"dst\":{\"n\":2}}",
      "{\"src\":{\"n\":2},\"dst\":{\"n\":2}}",
      "{\"src\":{\"n\":1},\"dst\":{\"n\":1}}",
      "{\"src\":{},\"dst\":{\"n\":2}}"
    ],
    "correctIndex": 0,
    "explanation": "Object.assign copies own enumerable properties into a fresh target object. Changing the copied primitive property does not affect src."
  },
  {
    "id": 366,
    "question": "What is printed?\n\nconst target = { a: 1 };\nconst r = Object.assign(target, { b: 2 });\nconsole.log(JSON.stringify({ same: r === target, target }));",
    "options": [
      "{\"same\":false,\"target\":{\"a\":1,\"b\":2}}",
      "{\"same\":true,\"target\":{\"a\":1,\"b\":2}}",
      "{\"same\":true,\"target\":{\"b\":2}}",
      "{\"same\":false,\"target\":{\"a\":1}}"
    ],
    "correctIndex": 1,
    "explanation": "Object.assign mutates and returns its target. The source property b is added to target, so both target and r refer to the same object."
  },
  {
    "id": 367,
    "question": "What is printed?\n\nconst o = { a: { b: 1 } };\nconsole.log(o.x?.b);",
    "options": [
      "null",
      "0",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "Optional chaining short-circuits when o.x is undefined. The expression evaluates to undefined instead of throwing while reading b."
  },
  {
    "id": 368,
    "question": "What is printed?\n\nconst o = {};\nconsole.log(o.fn?.());",
    "options": [
      "null",
      "TypeError",
      "0",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "Optional call syntax checks whether o.fn is callable. Since it is undefined, the call is skipped and the expression yields undefined."
  },
  {
    "id": 369,
    "question": "What is printed?\n\nconsole.log(JSON.stringify([0 ?? 5, 0 || 5]));",
    "options": [
      "[0,5]",
      "[5,5]",
      "[0,0]",
      "[5,0]"
    ],
    "correctIndex": 0,
    "explanation": "Nullish coalescing falls back only for null or undefined, so 0 is kept. Logical OR falls back for all falsy values, so it returns 5."
  },
  {
    "id": 370,
    "question": "What is printed?\n\nconst n = NaN;\nconsole.log(n ?? 1);",
    "options": [
      "1",
      "NaN",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Nullish coalescing only replaces null or undefined. NaN is neither, so the left operand is returned."
  },
  {
    "id": 371,
    "question": "What is printed?\n\nconst o = { a: 1, b: undefined, c: function () {} };\nconsole.log(JSON.stringify(JSON.parse(JSON.stringify(o))));",
    "options": [
      "{\"a\":1,\"b\":null}",
      "{\"a\":1,\"c\":null}",
      "{\"a\":1}",
      "{\"a\":1,\"b\":undefined,\"c\":null}"
    ],
    "correctIndex": 2,
    "explanation": "JSON.stringify omits object properties whose values are undefined or functions. The parsed object only contains a, so stringifying it gives {\"a\":1}."
  },
  {
    "id": 372,
    "question": "What is printed?\n\nconst o = { d: new Date(0) };\nconsole.log(JSON.stringify(JSON.parse(JSON.stringify(o))));",
    "options": [
      "{\"d\":{}}",
      "{\"d\":0}",
      "{\"d\":\"1970-01-01T00:00:00Z\"}",
      "{\"d\":\"1970-01-01T00:00:00.000Z\"}"
    ],
    "correctIndex": 3,
    "explanation": "Date objects have a toJSON method that returns an ISO string. The round trip leaves that string in the parsed object."
  },
  {
    "id": 373,
    "question": "What is printed?\n\nconst s = '{\"n\":2}';\nconsole.log(JSON.parse(s, (k, v) => k === \"n\" ? v * 2 : v).n);",
    "options": [
      "4",
      "2",
      "NaN",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "JSON.parse calls the reviver for every key. When the key is n, the reviver doubles the numeric value from 2 to 4."
  },
  {
    "id": 374,
    "question": "What is printed?\n\nconst m = new Map();\nconst k = {};\nm.set(k, 1);\nconsole.log(m.get({}));",
    "options": [
      "1",
      "undefined",
      "null",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Map compares object keys by identity, not structure. The object passed to get is different from k, so no entry is found."
  },
  {
    "id": 375,
    "question": "What is printed?\n\nconst m = new Map([[1, \"a\"], [1, \"b\"]]);\nconsole.log(JSON.stringify({ size: m.size, value: m.get(1) }));",
    "options": [
      "{\"size\":2,\"value\":\"a\"}",
      "{\"size\":2,\"value\":\"b\"}",
      "{\"size\":1,\"value\":\"b\"}",
      "{\"size\":1,\"value\":\"a\"}"
    ],
    "correctIndex": 2,
    "explanation": "Map keys must be unique under its equality rules. Setting key 1 twice keeps one entry and replaces the value with b."
  },
  {
    "id": 376,
    "question": "What is printed?\n\nconsole.log(JSON.stringify([...new Map([[\"a\", 1], [\"b\", 2]])]));",
    "options": [
      "[\"a\",\"b\"]",
      "[1,2]",
      "{\"a\":1,\"b\":2}",
      "[[\"a\",1],[\"b\",2]]"
    ],
    "correctIndex": 3,
    "explanation": "Spreading a Map yields its entries in insertion order. Each entry is a two-element array containing the key and value."
  },
  {
    "id": 377,
    "question": "What is printed?\n\nconsole.log(new Set([1, 2, 2, NaN, NaN]).size);",
    "options": [
      "3",
      "2",
      "4",
      "5"
    ],
    "correctIndex": 0,
    "explanation": "A Set keeps unique values only. Duplicate 2 values collapse to one, and duplicate NaN values also collapse to one."
  },
  {
    "id": 378,
    "question": "What is printed?\n\nconsole.log(new Set([NaN]).has(NaN));",
    "options": [
      "false",
      "true",
      "0",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Set uses SameValueZero equality for membership. That algorithm treats NaN as equal to itself."
  },
  {
    "id": 379,
    "question": "What is printed?\n\nconst a = new Set([1, 2]);\nconst b = new Set([2, 3]);\nconsole.log([...a].filter(x => !b.has(x)).join(\",\"));",
    "options": [
      "2",
      "1,2",
      "1",
      "3"
    ],
    "correctIndex": 2,
    "explanation": "Spreading a gives [1,2], and filter removes any value that b contains. Only 1 remains, and join produces the string 1."
  },
  {
    "id": 380,
    "question": "What is printed?\n\nconst groups = [1, 2, 3, 4].reduce((g, n) => (g[n % 2 ? \"odd\" : \"even\"].push(n), g), { odd: [], even: [] });\nconsole.log(JSON.stringify(groups));",
    "options": [
      "{\"odd\":[2,4],\"even\":[1,3]}",
      "{\"odd\":[1,2,3,4],\"even\":[]}",
      "{\"odd\":[],\"even\":[1,2,3,4]}",
      "{\"odd\":[1,3],\"even\":[2,4]}"
    ],
    "correctIndex": 3,
    "explanation": "The reducer pushes each number into odd or even based on the remainder. The comma expression returns the same accumulator object after each push."
  },
  {
    "id": 381,
    "question": "What is logged, in order?\n\nconsole.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");",
    "options": [
      "A B C D",
      "A D C B",
      "A D B C",
      "D A C B"
    ],
    "correctIndex": 1,
    "explanation": "Synchronous logs run first, so A and D print immediately. Promise callbacks are microtasks and run before timer tasks, so C prints before B."
  },
  {
    "id": 382,
    "question": "What is logged?\n\nPromise.resolve(2)\n  .then(v => v + 1)\n  .then(v => console.log(v));",
    "options": [
      "2",
      "4",
      "3",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "The first then receives 2 and returns 3. The next then receives that returned value and logs 3."
  },
  {
    "id": 383,
    "question": "What is logged?\n\nPromise.resolve(1)\n  .then(v => Promise.resolve(v + 4))\n  .then(v => console.log(v));",
    "options": [
      "5",
      "1",
      "Promise { 5 }",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "A then callback that returns a promise makes the chain wait for that promise. The resolved value 5 is passed to the next then."
  },
  {
    "id": 384,
    "question": "What is logged?\n\nPromise.resolve()\n  .then(() => { throw new Error(\"x\"); })\n  .catch(e => console.log(e.message));",
    "options": [
      "nothing",
      "Error: x",
      "x1",
      "x"
    ],
    "correctIndex": 3,
    "explanation": "Throwing inside then rejects the derived promise. catch receives the Error and logs its message x."
  },
  {
    "id": 385,
    "question": "What is logged?\n\nPromise.reject(\"bad\")\n  .then(v => console.log(\"ok\", v))\n  .catch(e => console.log(\"caught\", e));",
    "options": [
      "ok bad",
      "caught bad",
      "bad",
      "caught undefined"
    ],
    "correctIndex": 1,
    "explanation": "A rejected promise skips the fulfillment handler in then. The rejection travels to catch, which logs caught and the reason bad."
  },
  {
    "id": 386,
    "question": "What is logged, in order?\n\nPromise.resolve(7)\n  .finally(() => console.log(\"cleanup\"))\n  .then(v => console.log(v));",
    "options": [
      "7",
      "cleanup",
      "cleanup 7",
      "7 cleanup"
    ],
    "correctIndex": 2,
    "explanation": "finally runs before the following then. It does not change the fulfilled value, so 7 reaches the next then."
  },
  {
    "id": 387,
    "question": "What is logged?\n\nPromise.resolve(1)\n  .finally(() => 99)\n  .then(v => console.log(v));",
    "options": [
      "1",
      "99",
      "undefined",
      "1 99"
    ],
    "correctIndex": 0,
    "explanation": "An ordinary return value from finally is ignored for the fulfilled value. The original value 1 continues through the chain."
  },
  {
    "id": 388,
    "question": "What is logged?\n\nPromise.resolve(1)\n  .finally(() => Promise.reject(\"oops\"))\n  .catch(e => console.log(e));",
    "options": [
      "1",
      "oops",
      "cleanup",
      "nothing"
    ],
    "correctIndex": 1,
    "explanation": "If the finally callback returns a rejected promise, the chain adopts that rejection. catch then logs oops."
  },
  {
    "id": 389,
    "question": "What is logged?\n\nPromise.all([Promise.resolve(1), 2, Promise.resolve(3)])\n  .then(v => console.log(v));",
    "options": [
      "[1,3]",
      "[1,2,3]",
      "[3,2,1]",
      "1,2,3"
    ],
    "correctIndex": 1,
    "explanation": "Promise.all converts non-promises with Promise.resolve and waits for every item. The result array preserves input order."
  },
  {
    "id": 390,
    "question": "What is logged?\n\nPromise.all([Promise.resolve(1), Promise.reject(\"x\"), Promise.resolve(3)])\n  .catch(e => console.log(e));",
    "options": [
      "1",
      "undefined",
      "x",
      "Error: x"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all rejects as soon as any input rejects. catch receives the first rejection reason x."
  },
  {
    "id": 391,
    "question": "What is logged?\n\nPromise.race([\n  new Promise(r => setTimeout(() => r(\"timer\"), 0)),\n  Promise.resolve(\"now\")\n]).then(v => console.log(v));",
    "options": [
      "now",
      "timer",
      "now timer",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Promise.resolve is already fulfilled when race is called. Its microtask settlement happens before the timer task, so it wins."
  },
  {
    "id": 392,
    "question": "What is logged?\n\nPromise.race([\n  new Promise((_, rej) => setTimeout(() => rej(\"late\"), 50)),\n  Promise.reject(\"early\")\n]).catch(e => console.log(e));",
    "options": [
      "late",
      "late early",
      "undefined",
      "early"
    ],
    "correctIndex": 3,
    "explanation": "Promise.reject is settled immediately, while the timer is still pending. race rejects with early and the later rejection is irrelevant."
  },
  {
    "id": 393,
    "question": "What is logged?\n\nPromise.allSettled([Promise.resolve(1), Promise.reject(\"x\")])\n  .then(r => console.log(r.map(x => x.status).join(\",\")));",
    "options": [
      "fulfilled,fulfilled",
      "fulfilled,rejected",
      "rejected,fulfilled",
      "rejected,rejected"
    ],
    "correctIndex": 1,
    "explanation": "allSettled waits for every promise and never short-circuits on rejection. Each result object has a status in input order."
  },
  {
    "id": 394,
    "question": "What is logged?\n\nPromise.allSettled([Promise.reject(\"x\"), Promise.resolve(4)])\n  .then(r => console.log(r[0].reason, r[1].value));",
    "options": [
      "undefined 4",
      "x undefined",
      "x 4",
      "4 x"
    ],
    "correctIndex": 2,
    "explanation": "A fulfilled result exposes value, while a rejected result exposes reason. The first entry has reason x and the second has value 4."
  },
  {
    "id": 395,
    "question": "What is logged?\n\nPromise.any([\n  Promise.reject(\"a\"),\n  Promise.resolve(\"b\"),\n  Promise.resolve(\"c\")\n]).then(v => console.log(v));",
    "options": [
      "b",
      "c",
      "a",
      "AggregateError"
    ],
    "correctIndex": 0,
    "explanation": "Promise.any ignores rejections and fulfills with the first fulfilled value. The b promise fulfills before c."
  },
  {
    "id": 396,
    "question": "What is logged?\n\nPromise.any([Promise.reject(\"a\"), Promise.reject(\"b\")])\n  .catch(e => console.log(e.constructor.name));",
    "options": [
      "a",
      "b",
      "Error",
      "AggregateError"
    ],
    "correctIndex": 3,
    "explanation": "Promise.any rejects only when every input rejects. The rejection reason is an AggregateError containing those errors."
  },
  {
    "id": 397,
    "question": "What is logged?\n\nasync function f() {\n  const v = await Promise.resolve(3);\n  return v + 1;\n}\nf().then(console.log);",
    "options": [
      "3",
      "4",
      "undefined",
      "Promise { 4 }"
    ],
    "correctIndex": 1,
    "explanation": "await unwraps the resolved promise to 3, and the async function returns 4. Calling then on that returned promise logs 4."
  },
  {
    "id": 398,
    "question": "What is logged, in order?\n\nconsole.log(\"A\");\nasync function f() {\n  console.log(\"B\");\n  await 0;\n  console.log(\"C\");\n}\nf();\nconsole.log(\"D\");",
    "options": [
      "A B C D",
      "A D B C",
      "A B D C",
      "A D C B"
    ],
    "correctIndex": 2,
    "explanation": "The async function runs synchronously until await, so B logs before D. The continuation after await is a microtask, so C logs after D."
  },
  {
    "id": 399,
    "question": "What is logged?\n\nasync function f() {\n  throw new Error(\"boom\");\n}\nf().catch(e => console.log(e.message));",
    "options": [
      "boom",
      "Error",
      "nothing",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Throwing in an async function rejects its returned promise. catch receives the Error and logs its message."
  },
  {
    "id": 400,
    "question": "What is logged, in order?\n\nasync function f() {\n  try { await Promise.reject(\"bad\"); }\n  catch (e) { console.log(\"caught\", e); }\n  return \"done\";\n}\nf().then(v => console.log(v));",
    "options": [
      "done caught bad",
      "caught done bad",
      "bad done",
      "caught bad done"
    ],
    "correctIndex": 3,
    "explanation": "The awaited rejection is caught locally, so caught bad logs first. The function then fulfills with done, which the final then logs."
  },
  {
    "id": 401,
    "question": "What is logged, in order?\n\nasync function f() {\n  try { await Promise.reject(\"bad\"); }\n  finally { console.log(\"finally\"); }\n}\nf().catch(e => console.log(e));",
    "options": [
      "bad finally",
      "finally bad",
      "finally",
      "bad"
    ],
    "correctIndex": 1,
    "explanation": "finally runs even when the awaited promise rejects. It logs before the caller catch receives the rejection reason bad."
  },
  {
    "id": 402,
    "question": "What is logged?\n\nasync function inner() { await null; return 1; }\nasync function outer() {\n  const v = await inner();\n  console.log(v + 1);\n}\nouter();",
    "options": [
      "1",
      "undefined",
      "2",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "Awaiting inner waits for its returned promise and unwraps 1. Adding 1 gives the logged value 2."
  },
  {
    "id": 403,
    "question": "What is logged, in order?\n\nconst d = (v, ms) => new Promise(r => setTimeout(() => { console.log(v); r(v); }, ms));\nasync function f() {\n  const a = d(\"A\", 20);\n  const b = d(\"B\", 1);\n  await Promise.all([a, b]);\n}\nf();",
    "options": [
      "B A",
      "A B",
      "A B B A",
      "nothing"
    ],
    "correctIndex": 0,
    "explanation": "Both delays start before the await, so they run concurrently. The 1 ms timer logs B before the 20 ms timer logs A."
  },
  {
    "id": 404,
    "question": "What is logged?\n\nconst d = v => new Promise(r => setTimeout(() => r(v), 10));\nasync function seq() {\n  const a = await d(\"A\");\n  const b = await d(\"B\");\n  return a + b;\n}\nseq().then(console.log);",
    "options": [
      "BA",
      "A",
      "B",
      "AB"
    ],
    "correctIndex": 3,
    "explanation": "The second await starts only after the first promise resolves, so the calls are sequential. The returned strings concatenate to AB."
  },
  {
    "id": 405,
    "question": "What is logged?\n\n(async () => {\n  const v = await Promise.resolve(2);\n  console.log(v * 3);\n})();",
    "options": [
      "2",
      "6",
      "undefined",
      "Promise { 6 }"
    ],
    "correctIndex": 1,
    "explanation": "The async IIFE starts immediately. await unwraps 2, and multiplying by 3 logs 6."
  },
  {
    "id": 406,
    "question": "What is logged?\n\nconst thenable = { then(resolve) { resolve(\"thenable\"); } };\n(async () => {\n  console.log(await thenable);\n})();",
    "options": [
      "undefined",
      "[object Object]",
      "thenable",
      "0"
    ],
    "correctIndex": 2,
    "explanation": "await accepts thenables, not only real promises. It calls then and resumes with the value passed to resolve."
  },
  {
    "id": 407,
    "question": "What is logged?\n\nasync function f() { return 5; }\nPromise.resolve(1)\n  .then(() => f())\n  .then(v => console.log(v));",
    "options": [
      "5",
      "1",
      "undefined",
      "Promise { 5 }"
    ],
    "correctIndex": 0,
    "explanation": "The then callback returns the promise from f. The next then waits for it and receives the fulfilled value 5."
  },
  {
    "id": 408,
    "question": "What is logged, in order?\n\nPromise.resolve()\n  .then(() => { throw \"one\"; })\n  .catch(e => { console.log(e); return \"fallback\"; })\n  .then(v => console.log(v));",
    "options": [
      "fallback",
      "one",
      "one one",
      "one fallback"
    ],
    "correctIndex": 3,
    "explanation": "The thrown string rejects the chain and catch logs one. Returning fallback from catch fulfills the derived promise for the next then."
  },
  {
    "id": 409,
    "question": "What is logged?\n\nconst p = new Promise(() => { throw new Error(\"bad\"); });\np.catch(e => console.log(e.message));",
    "options": [
      "nothing",
      "bad",
      "Error: bad",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "A throw inside the executor rejects the new promise automatically. catch receives the Error and logs bad."
  },
  {
    "id": 410,
    "question": "What is logged?\n\nPromise.resolve(Promise.reject(\"x\"))\n  .catch(e => console.log(e));",
    "options": [
      "Promise { x }",
      "undefined",
      "x",
      "resolve"
    ],
    "correctIndex": 2,
    "explanation": "Promise.resolve adopts a promise passed to it instead of wrapping it. The rejection reason x reaches catch."
  },
  {
    "id": 411,
    "question": "What is logged?\n\nPromise.reject(\"x\")\n  .then(null, e => e + \"!\")\n  .then(v => console.log(v));",
    "options": [
      "x!",
      "x",
      "undefined",
      "x1"
    ],
    "correctIndex": 0,
    "explanation": "The second argument to then handles rejection. Returning e plus an exclamation point fulfills the derived promise with x!."
  },
  {
    "id": 412,
    "question": "What is logged?\n\nPromise.reject(\"x\")\n  .then(null, e => { throw e + \"1\"; })\n  .catch(e => console.log(e));",
    "options": [
      "x",
      "x!",
      "undefined",
      "x1"
    ],
    "correctIndex": 3,
    "explanation": "The rejection handler throws x1, which rejects the derived promise. The following catch logs that new rejection reason."
  },
  {
    "id": 413,
    "question": "What is logged, in order?\n\nconsole.log(\"1\");\nPromise.resolve().then(() => console.log(\"2\"));\nasync function f() { await null; console.log(\"3\"); }\nf();\nconsole.log(\"4\");",
    "options": [
      "1 2 3 4",
      "1 4 2 3",
      "1 4 3 2",
      "1 2 4 3"
    ],
    "correctIndex": 1,
    "explanation": "Synchronous code logs 1 and 4 first. Microtasks then run in queue order, and the then job was queued before the await continuation."
  },
  {
    "id": 414,
    "question": "What is logged, in order?\n\nsetTimeout(() => console.log(\"timer\"), 0);\nPromise.resolve()\n  .then(() => Promise.resolve())\n  .then(() => console.log(\"micro\"));",
    "options": [
      "timer micro",
      "timer",
      "micro timer",
      "nothing"
    ],
    "correctIndex": 2,
    "explanation": "The chained then callbacks are microtasks, including the one scheduled after adopting a resolved promise. Microtasks drain before timer tasks."
  },
  {
    "id": 415,
    "question": "What is logged, in order?\n\nsetTimeout(() => {\n  console.log(\"timer\");\n  Promise.resolve().then(() => console.log(\"inner\"));\n}, 0);\nPromise.resolve().then(() => console.log(\"outer\"));",
    "options": [
      "outer timer inner",
      "timer outer inner",
      "outer inner timer",
      "timer inner outer"
    ],
    "correctIndex": 0,
    "explanation": "The outer promise microtask runs before the timer callback. The inner microtask is queued inside the timer and runs after that callback finishes."
  },
  {
    "id": 416,
    "question": "What is logged, in order?\n\nconsole.log(\"A\");\nqueueMicrotask(() => console.log(\"B\"));\nPromise.resolve().then(() => console.log(\"C\"));\nsetTimeout(() => console.log(\"D\"), 0);\nconsole.log(\"E\");",
    "options": [
      "A B C D E",
      "A E C B D",
      "A E B D C",
      "A E B C D"
    ],
    "correctIndex": 3,
    "explanation": "A and E are synchronous. queueMicrotask and promise then are microtasks in scheduling order, and the timer runs after them."
  },
  {
    "id": 417,
    "question": "What is logged?\n\nasync function a() { return Promise.reject(\"x\"); }\nasync function b() {\n  try { await a(); }\n  catch (e) { console.log(e); }\n}\nb();",
    "options": [
      "nothing",
      "x",
      "Error: x",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "An async function adopts a rejected promise it returns. Awaiting a rejects inside b, so catch logs x."
  },
  {
    "id": 418,
    "question": "What is logged?\n\nasync function f() {\n  return { then(resolve) { resolve(42); } };\n}\nf().then(v => console.log(v));",
    "options": [
      "undefined",
      "[object Object]",
      "42",
      "Promise { 42 }"
    ],
    "correctIndex": 2,
    "explanation": "Async return values are resolved like promises, which assimilates thenables. The thenable calls resolve with 42, so the chain logs 42."
  },
  {
    "id": 419,
    "question": "What is logged?\n\nconst p = Promise.reject(\"x\");\nPromise.resolve().then(() => p.catch(e => console.log(e)));",
    "options": [
      "x",
      "nothing",
      "undefined",
      "Error: x"
    ],
    "correctIndex": 0,
    "explanation": "The catch handler is attached in a microtask during the same turn. It handles the rejection before the runtime treats it as unhandled."
  },
  {
    "id": 420,
    "question": "What is logged?\n\nconst d = (v, ms) => new Promise(r => setTimeout(() => r(v), ms));\nPromise.all([d(\"A\", 30), d(\"B\", 5)])\n  .then(v => console.log(v.join(\" \")));",
    "options": [
      "B A",
      "A",
      "B",
      "A B"
    ],
    "correctIndex": 3,
    "explanation": "The second timer finishes first, but Promise.all preserves input order. The logged array values are A then B."
  },
  {
    "id": 421,
    "question": "What is logged?\n\nconst d = (v, ms) => new Promise(r => setTimeout(() => r(v), ms));\nPromise.race([d(\"slow\", 50), d(\"fast\", 5)])\n  .then(v => console.log(v));",
    "options": [
      "slow",
      "fast",
      "slow fast",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Promise.race settles with the first promise to settle. The 5 ms timer fulfills before the 50 ms timer."
  },
  {
    "id": 422,
    "question": "What is logged?\n\nPromise.allSettled([\n  Promise.reject(\"x\"),\n  new Promise(r => setTimeout(() => r(9), 0))\n]).then(r => console.log(r[1].value));",
    "options": [
      "undefined",
      "x",
      "9",
      "fulfilled"
    ],
    "correctIndex": 2,
    "explanation": "allSettled does not stop after a rejection. It waits for the timer promise, whose fulfilled result has value 9."
  },
  {
    "id": 423,
    "question": "What is logged, in order?\n\nasync function f() {\n  for (const n of [1, 2]) {\n    const v = await Promise.resolve(n);\n    console.log(v);\n  }\n}\nf();",
    "options": [
      "1 2",
      "2 1",
      "1",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Each loop iteration pauses at await before continuing. The values are therefore logged in sequence as 1 then 2."
  },
  {
    "id": 424,
    "question": "What is logged, in order?\n\nPromise.resolve(1)\n  .then(v => { console.log(v); })\n  .then(v => console.log(v));",
    "options": [
      "1 1",
      "undefined undefined",
      "1",
      "1 undefined"
    ],
    "correctIndex": 3,
    "explanation": "The first then logs 1 but has no return statement. A then callback with no return fulfills the derived promise with undefined."
  },
  {
    "id": 425,
    "question": "What is logged, in order?\n\nPromise.reject(\"x\")\n  .catch(e => \"recovered\")\n  .finally(() => console.log(\"done\"))\n  .then(v => console.log(v));",
    "options": [
      "recovered",
      "done recovered",
      "done x",
      "x done"
    ],
    "correctIndex": 1,
    "explanation": "catch converts the rejection into recovered. finally logs done without changing the value, so recovered reaches the final then."
  },
  {
    "id": 426,
    "question": "What is logged?\n\nPromise.resolve(1)\n  .then(() => Promise.reject(\"x\"))\n  .then(() => console.log(\"success\"))\n  .catch(e => console.log(e));",
    "options": [
      "success",
      "success x",
      "x",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Returning a rejected promise from then rejects the derived promise. The following fulfillment handler is skipped and catch logs x."
  },
  {
    "id": 427,
    "question": "What is logged, in order?\n\nPromise.reject(\"a\")\n  .catch(e => { console.log(e); return Promise.reject(\"b\"); })\n  .catch(e => console.log(e));",
    "options": [
      "a b",
      "b a",
      "a",
      "b"
    ],
    "correctIndex": 0,
    "explanation": "The first catch logs a and returns a rejected promise. That new rejection is handled by the second catch, which logs b."
  },
  {
    "id": 428,
    "question": "What is logged?\n\nasync function f() {\n  try {\n    const v = await Promise.reject(\"x\");\n    console.log(v);\n  } catch (e) { console.log(\"caught\", e); }\n}\nf();",
    "options": [
      "x",
      "caught",
      "x caught",
      "caught x"
    ],
    "correctIndex": 3,
    "explanation": "Awaiting a rejected promise throws the rejection reason into the async function. catch handles it and logs caught and x."
  },
  {
    "id": 429,
    "question": "What is logged, in order?\n\nsetTimeout(() => console.log(\"timer\"), 0);\nnew Promise((res, rej) => rej(\"x\"))\n  .catch(e => console.log(e));",
    "options": [
      "timer x",
      "x timer",
      "timer",
      "x"
    ],
    "correctIndex": 1,
    "explanation": "The executor rejects synchronously, but promise callbacks run as microtasks. The catch callback logs x before the timer task."
  },
  {
    "id": 430,
    "question": "What is logged?\n\nconst t = v => new Promise(r => setTimeout(() => r(v), 0));\n(async () => {\n  const [a, b] = await Promise.all([t(1), t(2)]);\n  console.log(a + b);\n})();",
    "options": [
      "0",
      "1 2",
      "3",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all waits for both timers and returns [1, 2]. Destructuring gives a and b, and their sum is 3."
  },
  {
    "id": 431,
    "question": "What is printed?\nfunction make() {\n  let n = 1;\n  return { inc: () => ++n, value: () => n };\n}\nconst x = make();\nx.inc();\nconsole.log(x.value());",
    "options": [
      "0",
      "1",
      "2",
      "ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "Both methods close over the same n binding. inc changes it from 1 to 2, and value reads that updated value."
  },
  {
    "id": 432,
    "question": "What is printed?\nconst fns = [];\nfor (var i = 0; i < 3; i++) {\n  fns.push(() => i);\n}\nconsole.log(fns[1]());",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "var creates one function-scoped binding for i. After the loop finishes, i is 3, so every arrow reads 3."
  },
  {
    "id": 433,
    "question": "What is printed?\nconst fns = [];\nfor (let i = 0; i < 3; i++) {\n  fns.push(() => i);\n}\nconsole.log(fns[1]());",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 1,
    "explanation": "let creates a fresh binding for each loop iteration. The arrow stored on the second iteration keeps that iteration value, 1."
  },
  {
    "id": 434,
    "question": "What is printed?\nconst obj = { x: 2, f: function (a) { return this.x + a; } };\nconsole.log(obj.f.call({ x: 5 }, 3));",
    "options": [
      "5",
      "8",
      "10",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "call sets this to the first argument and passes 3 as a. The expression is therefore 5 + 3."
  },
  {
    "id": 435,
    "question": "What is printed?\nconst obj = { x: 10 };\nfunction f(a, b) { return this.x + a + b; }\nconsole.log(f.apply(obj, [1, 2]));",
    "options": [
      "3",
      "11",
      "12",
      "13"
    ],
    "correctIndex": 3,
    "explanation": "apply calls f with this set to obj and spreads the array as arguments. The result is 10 + 1 + 2."
  },
  {
    "id": 436,
    "question": "What is printed?\nfunction f() { return this.n; }\nconst g = f.bind({ n: 4 });\nconsole.log(g.call({ n: 9 }));",
    "options": [
      "4",
      "9",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "bind permanently fixes this for g. A later call cannot replace the bound object, so this.n is 4."
  },
  {
    "id": 437,
    "question": "What is printed?\nfunction F(n) { this.n = n; }\nconst B = F.bind(null, 7);\nconsole.log(new B().n);",
    "options": [
      "7",
      "null",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "When a bound function is used with new, the bound this is ignored and a fresh instance is used. The bound argument 7 is still prepended."
  },
  {
    "id": 438,
    "question": "What is printed or thrown?\n\"use strict\";\nfunction run(cb) { return cb(); }\nconst o = { v: 4, f() { return this.v; } };\nconsole.log(run(o.f));",
    "options": [
      "4",
      "undefined",
      "null",
      "TypeError"
    ],
    "correctIndex": 3,
    "explanation": "The extracted method loses its receiver. In strict mode the plain call sets this to undefined, so reading this.v throws a TypeError."
  },
  {
    "id": 439,
    "question": "What is printed?\nconst o = { v: 5, f() { return [1].map(() => this.v); } };\nconsole.log(o.f()[0]);",
    "options": [
      "0",
      "1",
      "5",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "The arrow callback captures this from the surrounding f method, where this is o. map returns [5], so the first element is 5."
  },
  {
    "id": 440,
    "question": "What is printed?\nconst o = { v: 5, f() { return [1].map(function () { return this.v; }, this); } };\nconsole.log(o.f()[0]);",
    "options": [
      "undefined",
      "1",
      "5",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "The second argument to map becomes this for the regular callback. Since f is called on o, this.v is 5."
  },
  {
    "id": 441,
    "question": "What is printed?\nfunction P(n) { this.n = n; return { n: 9 }; }\nconsole.log(new P(2).n);",
    "options": [
      "2",
      "9",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "A constructor that returns an object replaces the newly created instance. The returned object has n equal to 9."
  },
  {
    "id": 442,
    "question": "What is printed?\nfunction P(n) { this.n = n; return 7; }\nconsole.log(new P(2).n);",
    "options": [
      "2",
      "7",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "A primitive return value from a constructor is ignored. The new instance keeps the n property assigned in the function body."
  },
  {
    "id": 443,
    "question": "What is printed?\nfunction A() {}\nA.prototype.x = 1;\nconst a = new A();\nA.prototype.x = 2;\nconsole.log(a.x);",
    "options": [
      "1",
      "2",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "The instance has no own x property. Property lookup follows the prototype chain at access time and finds the updated prototype value 2."
  },
  {
    "id": 444,
    "question": "What is printed?\nfunction A() {}\nA.prototype.x = 1;\nconst a = new A();\na.x = 3;\ndelete a.x;\nconsole.log(a.x);",
    "options": [
      "1",
      "3",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "Assignment creates an own x property on a. Deleting it reveals the prototype property again, so lookup returns 1."
  },
  {
    "id": 445,
    "question": "What is printed?\nconst proto = { x: 1 };\nconst o = Object.create(proto);\no.x = 2;\nconsole.log([proto.x, o.x].join(\"-\"));",
    "options": [
      "1-1",
      "1-2",
      "2-2",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "o delegates to proto, but assigning o.x creates an own property. The own value 2 shadows the prototype value 1."
  },
  {
    "id": 446,
    "question": "What is printed?\nconst o = Object.create(null);\nconsole.log(o.toString);",
    "options": [
      "Object",
      "[object Object]",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "Object.create(null) produces an object with no prototype. It does not inherit Object.prototype.toString, so the lookup returns undefined."
  },
  {
    "id": 447,
    "question": "What is printed?\nfunction A() {}\nconst a = new A();\nA.prototype = {};\nconsole.log(a instanceof A);",
    "options": [
      "true",
      "false",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "a keeps its original internal prototype link. Reassigning A.prototype changes what future instances use, so instanceof no longer matches."
  },
  {
    "id": 448,
    "question": "What is printed?\nclass A { f() { return 1; } }\nconst a = new A();\nconsole.log(a.hasOwnProperty(\"f\"));",
    "options": [
      "true",
      "false",
      "1",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Class methods are placed on A.prototype, not on each instance. The instance reaches f by prototype delegation, so hasOwnProperty is false."
  },
  {
    "id": 449,
    "question": "What is printed?\nclass A { static f() { return this.n; } }\nA.n = 3;\nconst B = class extends A {};\nB.n = 4;\nconsole.log(B.f());",
    "options": [
      "3",
      "4",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Static methods are inherited by subclasses. Calling B.f makes this the B constructor, so the method reads B.n, which is 4."
  },
  {
    "id": 450,
    "question": "What is printed?\nclass A { static n = 2; static f() { return this.n; } }\nclass B extends A {}\nB.n = 6;\nconsole.log(B.f());",
    "options": [
      "2",
      "4",
      "6",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "B inherits both the static field and the static method. The inherited method uses this, which is B, and B.n was changed to 6."
  },
  {
    "id": 451,
    "question": "What is printed?\nclass A {\n  #x = 1;\n  get x() { return this.#x; }\n  inc() { return ++this.#x; }\n}\nconst a = new A();\na.inc();\nconsole.log(a.x);",
    "options": [
      "0",
      "1",
      "2",
      "SyntaxError"
    ],
    "correctIndex": 2,
    "explanation": "The private field is only reachable inside the class. inc increments it from 1 to 2 and the getter returns that value."
  },
  {
    "id": 452,
    "question": "What is printed?\nclass A {\n  #x = 1;\n  has(o) { return #x in o; }\n}\nconst a = new A();\nconsole.log(a.has(a));",
    "options": [
      "true",
      "false",
      "undefined",
      "SyntaxError"
    ],
    "correctIndex": 0,
    "explanation": "The private-in check asks whether o carries the private field brand for #x. The instance a does, so the result is true."
  },
  {
    "id": 453,
    "question": "What is printed?\nconst o = { _v: 1, get v() { return this._v * 2; }, set v(x) { this._v = x + 1; } };\no.v = 4;\nconsole.log(o.v);",
    "options": [
      "4",
      "5",
      "8",
      "10"
    ],
    "correctIndex": 3,
    "explanation": "The setter changes _v to 5. Reading v then runs the getter, which doubles 5 to 10."
  },
  {
    "id": 454,
    "question": "What is printed?\nconst p = { set v(x) { this._v = x; }, get v() { return this._v + 1; } };\nconst o = Object.create(p);\no.v = 4;\nconsole.log(o.v);",
    "options": [
      "4",
      "5",
      "NaN",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "The inherited setter runs with this set to o and creates o._v. The inherited getter then reads that value and adds 1."
  },
  {
    "id": 455,
    "question": "What is printed?\nclass A { f() { return 1; } }\nclass B extends A { f() { return super.f() + 2; } }\nconsole.log(new B().f());",
    "options": [
      "1",
      "2",
      "3",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "super.f calls the method from A.prototype with the B instance as this. It returns 1, and B adds 2."
  },
  {
    "id": 456,
    "question": "What is printed?\nclass A { constructor() { this.x = 1; } }\nclass B extends A { constructor() { super(); this.y = 2; } }\nconsole.log(Object.keys(new B()).join(\"-\"));",
    "options": [
      "x-y",
      "y-x",
      "x,y",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "super runs the parent constructor first, adding x. The child constructor then adds y, so insertion order is x then y."
  },
  {
    "id": 457,
    "question": "What is printed?\nclass A { x = 1; f() { return this.x; } }\nclass B extends A { x = 2; }\nconsole.log(new B().f());",
    "options": [
      "1",
      "2",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "The method is inherited, but this is the B instance. The B class field sets its own x to 2, overriding the value from A."
  },
  {
    "id": 458,
    "question": "What is printed?\nclass A { f() { return \"A\"; } }\nclass B extends A { f() { return super.f() + \"B\"; } }\nclass C extends B { f() { return super.f() + \"C\"; } }\nconsole.log(new C().f());",
    "options": [
      "A",
      "ABC",
      "CBA",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "C calls B through super, and B calls A through super. The strings concatenate in the order A, B, C."
  },
  {
    "id": 459,
    "question": "What is printed?\nfunction once(fn) {\n  let done = false, value;\n  return () => {\n    if (!done) { done = true; value = fn(); }\n    return value;\n  };\n}\nlet n = 0;\nconst f = once(() => ++n);\nf(); f();\nconsole.log(n);",
    "options": [
      "0",
      "1",
      "2",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "The returned function closes over done and value. Only the first call runs fn, so n is incremented once."
  },
  {
    "id": 460,
    "question": "What is printed?\nconst memo = new Map();\nfunction fib(n) {\n  if (n < 2) return n;\n  if (memo.has(n)) return memo.get(n);\n  const v = fib(n - 1) + fib(n - 2);\n  memo.set(n, v);\n  return v;\n}\nconsole.log(fib(5));",
    "options": [
      "3",
      "5",
      "8",
      "RangeError"
    ],
    "correctIndex": 1,
    "explanation": "The Map caches each computed Fibonacci value. fib(5) evaluates to fib(4) plus fib(3), which is 3 plus 2."
  },
  {
    "id": 461,
    "question": "What is printed?\nconst f = function g(n) { return n === 0 ? 1 : n * g(n - 1); };\nconst alias = f;\nconsole.log(alias(3));",
    "options": [
      "1",
      "3",
      "6",
      "ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "A named function expression has its own internal name g. Recursion still works through alias, computing 3 times 2 times 1."
  },
  {
    "id": 462,
    "question": "What is printed?\nconst o = (function () {\n  let n = 0;\n  return { inc() { return ++n; }, dec() { return --n; } };\n})();\no.inc();\nconsole.log(o.dec());",
    "options": [
      "0",
      "1",
      "2",
      "ReferenceError"
    ],
    "correctIndex": 0,
    "explanation": "The IIFE creates one private n shared by both methods. inc makes n equal to 1, then dec decrements it back to 0."
  },
  {
    "id": 463,
    "question": "What is printed?\nfunction add(a, b, c) { return a + b + c; }\nconst add5 = add.bind(null, 5);\nconsole.log(add5(2, 3));",
    "options": [
      "5",
      "7",
      "10",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "bind prepends 5 to future arguments. The later arguments 2 and 3 fill b and c, so the sum is 10."
  },
  {
    "id": 464,
    "question": "What is printed?\nfunction sum() { return Array.prototype.reduce.call(arguments, (a, b) => a + b, 0); }\nconsole.log(sum(1, 2, 3));",
    "options": [
      "0",
      "3",
      "6",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "arguments is array-like, so reduce needs a length and indexed items. call supplies arguments as this and reduce totals 1, 2 and 3."
  },
  {
    "id": 465,
    "question": "What is printed?\nclass A { constructor() { this.n = 2; this.f = () => this.n; } }\nconst g = new A().f;\nconsole.log(g());",
    "options": [
      "0",
      "2",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "The arrow function assigned in the constructor captures this from that constructor call. Extracting it does not change the captured this."
  },
  {
    "id": 466,
    "question": "What is printed or thrown?\nclass A { constructor() { this.n = 2; } f() { return this.n; } }\nconst g = new A().f;\nconsole.log(g());",
    "options": [
      "0",
      "2",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 3,
    "explanation": "Class methods are strict and do not capture this. The detached call leaves this undefined, so reading this.n throws a TypeError."
  },
  {
    "id": 467,
    "question": "What is printed?\nfunction A(n) { this.n = n; }\nA.prototype.f = function () { return this.n; };\nconst o = { n: 9 };\nconsole.log(A.prototype.f.call(o));",
    "options": [
      "0",
      "2",
      "9",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "call supplies o as this even though the function came from A.prototype. The expression returns o.n, which is 9."
  },
  {
    "id": 468,
    "question": "What is printed?\nfunction A() {}\nA.prototype.arr = [];\nconst a = new A(), b = new A();\na.arr.push(1);\nconsole.log(b.arr.length);",
    "options": [
      "0",
      "1",
      "2",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Neither instance has its own arr, so both delegate to the same array on A.prototype. Pushing through a mutates that shared array."
  },
  {
    "id": 469,
    "question": "What is printed?\nclass A {\n  static [Symbol.hasInstance](x) { return x && x.tag === \"A\"; }\n}\nconsole.log({ tag: \"A\" } instanceof A);",
    "options": [
      "true",
      "false",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "instanceof calls the custom Symbol.hasInstance method on A. The object has tag set to A, so the method returns true."
  },
  {
    "id": 470,
    "question": "What is printed?\nconst o = Object.create(null);\nconsole.log(o instanceof Object);",
    "options": [
      "true",
      "false",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "instanceof walks the left operand prototype chain looking for Object.prototype. A null-prototype object has no such link."
  },
  {
    "id": 471,
    "question": "What is printed?\nconst o = { get x() { throw new Error(\"boom\"); } };\ntry { o.x; } catch (e) { console.log(e.message); }",
    "options": [
      "boom",
      "Error",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "Reading x invokes the getter. The getter throws an Error whose message is boom, and the catch block prints that message."
  },
  {
    "id": 472,
    "question": "What is printed?\nconst o = { set x(v) { this.y = v + 1; } };\no.x = 4;\nconsole.log(o.x);",
    "options": [
      "4",
      "5",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "The assignment runs the setter and sets y to 5. There is no getter for x, so reading x returns undefined."
  },
  {
    "id": 473,
    "question": "What is printed?\nclass A {\n  #double(x) { return x * 2; }\n  value(x) { return this.#double(x); }\n}\nconsole.log(new A().value(3));",
    "options": [
      "3",
      "6",
      "undefined",
      "SyntaxError"
    ],
    "correctIndex": 1,
    "explanation": "Private methods are callable only from inside the declaring class. value passes 3 to #double, which returns 6."
  },
  {
    "id": 474,
    "question": "What is printed?\nclass A {\n  static #n = 1;\n  static get n() { return this.#n; }\n  static inc() { return ++this.#n; }\n}\nA.inc();\nconsole.log(A.n);",
    "options": [
      "1",
      "2",
      "3",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "A static private field stores class-level state. inc changes it from 1 to 2, and the static getter reads 2."
  },
  {
    "id": 475,
    "question": "What is printed?\nfunction method(name) { return function () { return this[name]; }; }\nconst o = { x: 7, getX: method(\"x\") };\nconsole.log(o.getX());",
    "options": [
      "7",
      "\"x\"",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "The factory returns a regular function with dynamic this. Calling it as o.getX sets this to o, so this[name] is 7."
  },
  {
    "id": 476,
    "question": "What is printed?\nfunction make() { let n = 0; return { inc: () => ++n, value: () => n }; }\nconst a = make(), b = make();\na.inc();\nconsole.log([a.value(), b.value()].join(\"-\"));",
    "options": [
      "1-0",
      "1-1",
      "0-0",
      "2-0"
    ],
    "correctIndex": 0,
    "explanation": "Each call to make creates a separate n binding. Only a was incremented, so a sees 1 and b still sees 0."
  },
  {
    "id": 477,
    "question": "What is printed?\nfunction A() {}\nconst a = new A();\nconsole.log(a.constructor === A);",
    "options": [
      "true",
      "false",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "The default A.prototype object has a constructor property pointing back to A. The instance finds it through the prototype chain."
  },
  {
    "id": 478,
    "question": "What is printed?\nclass A { get label() { return \"A\"; } }\nclass B extends A { get label() { return super.label + \"B\"; } }\nconsole.log(new B().label);",
    "options": [
      "A",
      "AB",
      "B",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "The subclass getter overrides the parent getter but calls it with super. The parent returns A, then the subclass appends B."
  },
  {
    "id": 479,
    "question": "What is printed?\nfunction memoize(f) {\n  const cache = new Map();\n  return n => cache.has(n) ? cache.get(n) : (cache.set(n, f(n)), cache.get(n));\n}\nlet calls = 0;\nconst sq = memoize(n => { calls++; return n * n; });\nsq(4);\nsq(4);\nconsole.log(calls);",
    "options": [
      "0",
      "1",
      "2",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "The returned function closes over a cache keyed by argument. The second call with 4 finds the cached value and does not invoke f."
  },
  {
    "id": 480,
    "question": "What is printed?\nfunction A(n) { this.n = n; }\nA.prototype.f = function () { return this.n * 2; };\nconst o = Object.create(A.prototype);\no.n = 5;\nconsole.log(o.f());",
    "options": [
      "5",
      "10",
      "NaN",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Object.create gives o access to A.prototype without calling A. The delegated method reads the own n property from o and doubles it."
  },
  {
    "id": 481,
    "question": "What is logged?\n\ntry {\n  throw new TypeError(\"bad\");\n} catch (e) {\n  console.log(e.name);\n} finally {\n  console.log(\"done\");\n}",
    "options": [
      "TypeError only",
      "TypeError\ndone",
      "done",
      "ReferenceError\ndone"
    ],
    "correctIndex": 1,
    "explanation": "The thrown TypeError is caught, so its name is logged first. The finally block always runs afterward, so done is logged next."
  },
  {
    "id": 482,
    "question": "What is logged?\n\nfunction f() {\n  try {\n    return 1;\n  } finally {\n    return 2;\n  }\n}\nconsole.log(f());",
    "options": [
      "1",
      "2 then 1",
      "undefined",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "The try block starts to return 1, but the finally block runs before the function actually exits. A return in finally replaces the pending return value with 2."
  },
  {
    "id": 483,
    "question": "What is logged?\n\ntry {\n  try {\n    throw new Error(\"x\");\n  } catch {\n    throw new RangeError(\"y\");\n  }\n} catch (e) {\n  console.log(e instanceof RangeError, e.message);\n}",
    "options": [
      "true y",
      "false y",
      "RangeError y",
      "Error x"
    ],
    "correctIndex": 0,
    "explanation": "The inner catch catches the first error and throws a RangeError. The outer catch receives that new error, so the instanceof check is true and the message is y."
  },
  {
    "id": 484,
    "question": "What is logged?\n\nclass HttpError extends Error {\n  constructor(status) {\n    super(\"HTTP \" + status);\n    this.name = \"HttpError\";\n  }\n}\ntry { throw new HttpError(404); } catch (e) { console.log(e.name + \":\" + e.message); }",
    "options": [
      "Error:HTTP 404",
      "HttpError:404",
      "HttpError:HTTP 404",
      "TypeError:HTTP 404"
    ],
    "correctIndex": 2,
    "explanation": "super sets the message to HTTP 404. Assigning this.name changes the error name to HttpError, so the concatenated output is HttpError:HTTP 404."
  },
  {
    "id": 485,
    "question": "What is logged?\n\ntry {\n  throw 0;\n} catch (e) {\n  console.log(e, typeof e);\n}",
    "options": [
      "0 object",
      "0 number",
      "undefined number",
      "0 undefined"
    ],
    "correctIndex": 1,
    "explanation": "JavaScript can throw any value, not only Error objects. The caught value is the number 0, so typeof e is number."
  },
  {
    "id": 486,
    "question": "What is logged?\n\nconst s = '{\"a\":1,\"b\":2}';\nconst o = JSON.parse(s, (k, v) => k === \"b\" ? v * 10 : v);\nconsole.log(o.b);",
    "options": [
      "1",
      "2",
      "10",
      "20"
    ],
    "correctIndex": 3,
    "explanation": "JSON.parse calls the reviver for each property. When the key is b, the value 2 is multiplied by 10, giving 20."
  },
  {
    "id": 487,
    "question": "What is logged?\n\nconsole.log(JSON.stringify({\n  a: undefined,\n  b: () => 1,\n  c: null\n}));",
    "options": [
      "{\"c\":null}",
      "{\"a\":null,\"b\":null,\"c\":null}",
      "{}",
      "{\"c\":null,\"a\":undefined}"
    ],
    "correctIndex": 0,
    "explanation": "JSON.stringify omits object properties whose values are undefined or functions. The null value is valid JSON, so only c remains."
  },
  {
    "id": 488,
    "question": "What is logged?\n\nconsole.log(JSON.stringify([\n  undefined,\n  function () {},\n  null,\n  NaN\n]));",
    "options": [
      "[undefined,null,null,NaN]",
      "[null,null,null,NaN]",
      "[null,null,null,null]",
      "[]"
    ],
    "correctIndex": 2,
    "explanation": "In arrays, JSON.stringify converts undefined, functions, and NaN to null. The existing null also stays null, so all four entries become null."
  },
  {
    "id": 489,
    "question": "What is logged?\n\ntry {\n  JSON.parse('{bad}');\n} catch (e) {\n  console.log(e.name);\n}",
    "options": [
      "TypeError",
      "SyntaxError",
      "JSONError",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "The text is not valid JSON, so JSON.parse throws a SyntaxError. The catch block logs the error name."
  },
  {
    "id": 490,
    "question": "What is logged?\n\nconst o = { a: 1, b: 2, c: 3 };\nconsole.log(JSON.stringify(o, [\"b\", \"c\"]));",
    "options": [
      "{\"a\":1,\"b\":2,\"c\":3}",
      "{\"a\":1}",
      "{}",
      "{\"b\":2,\"c\":3}"
    ],
    "correctIndex": 3,
    "explanation": "An array replacer acts as a whitelist of property names. Only b and c are included in the resulting JSON string."
  },
  {
    "id": 491,
    "question": "What is logged?\n\nconst o = {\n  t: 1,\n  toJSON() { return { t: this.t + 1 }; }\n};\nconsole.log(JSON.stringify(o));",
    "options": [
      "{\"t\":2}",
      "{\"t\":1}",
      "{\"toJSON\":2}",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "JSON.stringify calls toJSON on an object before serializing it. The returned object has t set to 2, so that is what is serialized."
  },
  {
    "id": 492,
    "question": "What is logged?\n\nconsole.log(\n  parseInt(\"0x10\"),\n  parseInt(\"0x10\", 10),\n  parseInt(\"11\", 2)\n);",
    "options": [
      "16 16 3",
      "0 16 3",
      "16 0 3",
      "16 10 3"
    ],
    "correctIndex": 2,
    "explanation": "Without a radix, parseInt recognizes the 0x prefix and returns 16. With radix 10 parsing stops at x, so the result is 0, and binary 11 is 3."
  },
  {
    "id": 493,
    "question": "What is logged?\n\nconsole.log(\n  Number(\"\"),\n  Number(\"   \"),\n  Number(\"12px\")\n);",
    "options": [
      "NaN NaN NaN",
      "0 0 NaN",
      "0 0 0",
      "undefined undefined NaN"
    ],
    "correctIndex": 1,
    "explanation": "Number converts an empty string or whitespace-only string to 0. A string with trailing nonnumeric characters is not a valid number, so it becomes NaN."
  },
  {
    "id": 494,
    "question": "What is logged?\n\nconsole.log(\n  Number(true),\n  Number(false),\n  Number(null),\n  Number([2])\n);",
    "options": [
      "1 0 undefined 2",
      "true false NaN 2",
      "1 0 NaN 2",
      "1 0 0 2"
    ],
    "correctIndex": 3,
    "explanation": "Number converts true to 1, false to 0, and null to 0. A one-element array converts to its element string, so [2] becomes the number 2."
  },
  {
    "id": 495,
    "question": "What is logged?\n\nconsole.log(\"a-a-a\".replace(\"a\", \"x\"));",
    "options": [
      "x-a-a",
      "x-x-x",
      "a-a-a",
      "x"
    ],
    "correctIndex": 0,
    "explanation": "replace with a string pattern replaces only the first match. The first a becomes x and the rest of the string stays unchanged."
  },
  {
    "id": 496,
    "question": "What is logged?\n\nconsole.log(\"a-a-a\".replaceAll(\"a\", \"x\"));",
    "options": [
      "x-a-a",
      "a-a-a",
      "x-x-x",
      "xxx"
    ],
    "correctIndex": 2,
    "explanation": "replaceAll replaces every matching occurrence of the substring. All three a characters are replaced by x, while the hyphens remain."
  },
  {
    "id": 497,
    "question": "What is logged?\n\nconsole.log(\"a,b,c,\".split(\",\").join(\"|\"));",
    "options": [
      "a|b|c",
      "a|b|c|",
      "a,b,c,",
      "a||b||c||"
    ],
    "correctIndex": 1,
    "explanation": "split keeps an empty trailing field for the final comma, producing four parts. Joining with a pipe gives a|b|c|."
  },
  {
    "id": 498,
    "question": "What is logged?\n\nconsole.log(\"abcdef\".slice(-3, -1));",
    "options": [
      "cde",
      "cd",
      "def",
      "de"
    ],
    "correctIndex": 3,
    "explanation": "Negative slice indexes count from the end. The range starts at d and ends before the last character, so the result is de."
  },
  {
    "id": 499,
    "question": "What is logged?\n\nconst s = \"abcabc\";\nconsole.log(s.indexOf(\"bc\", 2));",
    "options": [
      "4",
      "2",
      "5",
      "-1"
    ],
    "correctIndex": 0,
    "explanation": "indexOf starts searching at index 2, so the earlier match at index 1 is ignored. The next bc starts at index 4."
  },
  {
    "id": 500,
    "question": "What is logged?\n\nconsole.log(\"abcabc\".includes(\"bc\", 3));",
    "options": [
      "false",
      "undefined",
      "true",
      "0"
    ],
    "correctIndex": 2,
    "explanation": "includes starts checking at index 3. The substring bc occurs at index 4, so the method returns true."
  },
  {
    "id": 501,
    "question": "What is logged?\n\nconst s = \"Level\";\nconst r = s.split(\"\").reverse().join(\"\");\nconsole.log(s.toLowerCase() === r.toLowerCase());",
    "options": [
      "false",
      "true",
      "throw",
      "Level"
    ],
    "correctIndex": 1,
    "explanation": "The reversed string is leveL. Lowercasing both sides gives level and level, so the strict equality check is true."
  },
  {
    "id": 502,
    "question": "What is logged?\n\nconst a = [3, 1, 3, 2, 1];\nconsole.log([...new Set(a)].sort((x, y) => x - y).join(\"\"));",
    "options": [
      "1323",
      "1123",
      "1233",
      "123"
    ],
    "correctIndex": 3,
    "explanation": "Set keeps only unique values, giving 3, 1, and 2. The numeric sort orders them as 1, 2, 3 and join produces 123."
  },
  {
    "id": 503,
    "question": "What is logged?\n\nconst a = [1, 2, 3, 4, 5];\nconsole.log(a.filter(n => n % 2 === 0).length);",
    "options": [
      "2",
      "3",
      "5",
      "4"
    ],
    "correctIndex": 0,
    "explanation": "The filter keeps values divisible by 2, which are 2 and 4. The resulting array has length 2."
  },
  {
    "id": 504,
    "question": "What is logged?\n\nconsole.log([1, [2, [3]]].flat(2).join(\"-\"));",
    "options": [
      "1-2",
      "1-2-3-4",
      "1-2-3",
      "4-3-2-1"
    ],
    "correctIndex": 2,
    "explanation": "flat with depth 2 expands both nested array levels. Joining the flattened values with a hyphen gives 1-2-3."
  },
  {
    "id": 505,
    "question": "What is logged?\n\nconst users = [\n  { n: \"A\", active: false },\n  { n: \"B\", active: true }\n];\nconsole.log(users.find(u => u.active).n);",
    "options": [
      "A",
      "B",
      "undefined",
      "active"
    ],
    "correctIndex": 1,
    "explanation": "find returns the first object whose active property is true. That object has n equal to B."
  },
  {
    "id": 506,
    "question": "What is logged?\n\nconsole.log([].every(Boolean), [].some(Boolean));",
    "options": [
      "false false",
      "true true",
      "false true",
      "true false"
    ],
    "correctIndex": 3,
    "explanation": "every returns true for an empty array because no element fails the test. some returns false because there is no element that passes."
  },
  {
    "id": 507,
    "question": "What is logged?\n\nconsole.log([10, 2, 1].sort().join(\",\"));",
    "options": [
      "1,10,2",
      "1,2,10",
      "10,2,1",
      "2,10,1"
    ],
    "correctIndex": 0,
    "explanation": "Without a comparator, sort converts elements to strings and orders them lexicographically. In that order 10 comes before 2."
  },
  {
    "id": 508,
    "question": "What is logged?\n\nconsole.log([10, 2, 1].sort((a, b) => a - b).join(\",\"));",
    "options": [
      "1,10,2",
      "10,2,1",
      "1,2,10",
      "2,1,10"
    ],
    "correctIndex": 2,
    "explanation": "The comparator returns a numeric difference, so the array is sorted by ascending numeric value. Joining produces 1,2,10."
  },
  {
    "id": 509,
    "question": "What is logged?\n\nconsole.log(Array.from(\"abc\", c => c.charCodeAt(0)).join(\"-\"));",
    "options": [
      "a-b-c",
      "97-98-99",
      "0-1-2",
      "97,98,99"
    ],
    "correctIndex": 1,
    "explanation": "Array.from treats the string as an iterable and maps each character through the callback. The character codes are 97, 98, and 99."
  },
  {
    "id": 510,
    "question": "What is logged?\n\nconsole.log([1, 2, 3, 4].reduce((a, b) => a + b, 0));",
    "options": [
      "0",
      "9",
      "undefined",
      "10"
    ],
    "correctIndex": 3,
    "explanation": "The initial accumulator is 0, and each element is added to it. The final accumulated value is 10."
  },
  {
    "id": 511,
    "question": "What is logged?\n\nconst counts = [\"a\", \"b\", \"a\"].reduce(\n  (acc, x) => (acc[x] = (acc[x] || 0) + 1, acc),\n  {}\n);\nconsole.log(counts.a, counts.b);",
    "options": [
      "2 1",
      "1 2",
      "2 2",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "The accumulator starts as an empty object and is mutated on each call. The comma operator returns acc so reductions continue, giving counts of 2 and 1."
  },
  {
    "id": 512,
    "question": "What is logged?\n\nconsole.log([\"a\", \"b\", \"c\"].reduceRight((acc, x) => acc + x));",
    "options": [
      "abc",
      "acb",
      "cba",
      "bac"
    ],
    "correctIndex": 2,
    "explanation": "reduceRight visits elements from right to left. With no initial value, c starts the accumulator and a and b are appended, giving cba."
  },
  {
    "id": 513,
    "question": "What is logged?\n\nconsole.log([4, 9, 2].reduce(\n  (m, n) => n > m ? n : m,\n  -Infinity\n));",
    "options": [
      "2",
      "9",
      "-Infinity",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "The callback keeps the larger of the accumulator and the current element. Starting at negative infinity lets 9 become the final maximum."
  },
  {
    "id": 514,
    "question": "What is logged?\n\nconsole.log([1, 2, 3].reduce((s, n) => s + \":\" + n, \"v\"));",
    "options": [
      "1:2:3",
      "v1:2:3",
      "v:1:2",
      "v:1:2:3"
    ],
    "correctIndex": 3,
    "explanation": "The string v is the initial accumulator. Each number is appended with a leading colon, producing v:1:2:3."
  },
  {
    "id": 515,
    "question": "What is logged?\n\nfunction f(n) {\n  return n <= 1 ? 1 : n * f(n - 1);\n}\nconsole.log(f(5));",
    "options": [
      "120",
      "24",
      "125",
      "15"
    ],
    "correctIndex": 0,
    "explanation": "This recursive function computes a factorial. The chain is 5 * 4 * 3 * 2 * 1, which is 120."
  },
  {
    "id": 516,
    "question": "What is logged?\n\nfunction fib(n) {\n  return n < 2 ? n : fib(n - 1) + fib(n - 2);\n}\nconsole.log(fib(6));",
    "options": [
      "5",
      "6",
      "8",
      "13"
    ],
    "correctIndex": 2,
    "explanation": "The recursive definition returns n for 0 and 1, then adds the previous two terms. fib(6) is 8."
  },
  {
    "id": 517,
    "question": "What is logged?\n\nfunction c(n) {\n  console.log(n);\n  return n === 0 ? \"end\" : c(n - 1);\n}\nconsole.log(c(2));",
    "options": [
      "2\n1\n0",
      "2\n1\n0\nend",
      "0\n1\n2\nend",
      "end"
    ],
    "correctIndex": 1,
    "explanation": "Each recursive call logs n before calling the next lower value. When n reaches 0 the function returns end, which the outer console.log then prints."
  },
  {
    "id": 518,
    "question": "What is logged?\n\nfunction sum(a, i = 0) {\n  return i === a.length ? 0 : a[i] + sum(a, i + 1);\n}\nconsole.log(sum([1, 2, 3]));",
    "options": [
      "0",
      "3",
      "5",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "The base case returns 0 after the last index. Unwinding adds 3, then 2, then 1, for a total of 6."
  },
  {
    "id": 519,
    "question": "What is logged?\n\nfunction rev(s) {\n  return s ? rev(s.slice(1)) + s[0] : \"\";\n}\nconsole.log(rev(\"abc\"));",
    "options": [
      "cba",
      "abc",
      "acb",
      "bca"
    ],
    "correctIndex": 0,
    "explanation": "The function removes the first character, reverses the rest, then appends that first character at the end. Reversing abc gives cba."
  },
  {
    "id": 520,
    "question": "What is logged?\n\nfunction once(fn) {\n  let done = false;\n  return (...args) => done ? undefined : (done = true, fn(...args));\n}\nconst f = once(x => x * 2);\nconsole.log(f(3), f(4));",
    "options": [
      "6 8",
      "6 6",
      "6 undefined",
      "undefined undefined"
    ],
    "correctIndex": 2,
    "explanation": "The closure keeps done between calls. The first call runs fn and returns 6, while the second call returns undefined without calling fn."
  },
  {
    "id": 521,
    "question": "What is logged?\n\nfunction throttle(fn) {\n  let last = 0;\n  return x => x - last >= 2 ? (last = x, fn(x)) : undefined;\n}\nconst f = throttle(x => x * 10);\nconsole.log(f(1), f(2), f(3));",
    "options": [
      "10 20 30",
      "undefined 20 undefined",
      "10 undefined 20",
      "undefined 20 20"
    ],
    "correctIndex": 1,
    "explanation": "The call with 1 is too close to last 0, so it returns undefined. The call with 2 passes and updates last to 2, making the call with 3 too close."
  },
  {
    "id": 522,
    "question": "What is logged?\n\nfunction debounce(fn) {\n  let timer, last;\n  return {\n    call(x) { last = x; clearTimeout(timer); timer = setTimeout(() => fn(last), 0); },\n    flush() { clearTimeout(timer); fn(last); }\n  };\n}\nlet out = \"\";\nconst d = debounce(x => out += x);\nd.call(\"a\"); d.call(\"b\"); d.flush(); console.log(out);",
    "options": [
      "ab",
      "a",
      "empty string",
      "b"
    ],
    "correctIndex": 3,
    "explanation": "Each call cancels the pending timer and stores the newest value. flush cancels the timer and runs fn only with the latest value, b."
  },
  {
    "id": 523,
    "question": "What is logged?\n\nfunction memo(fn) {\n  const cache = {};\n  return x => x in cache ? cache[x] : (cache[x] = fn(x));\n}\nconst f = memo(x => x * x);\nconsole.log(f(3), f(3));",
    "options": [
      "9 9",
      "9 undefined",
      "undefined 9",
      "3 3"
    ],
    "correctIndex": 0,
    "explanation": "The first call stores the result for key 3 in the closure cache. The second call finds that key and returns the cached value 9 without recomputing."
  },
  {
    "id": 524,
    "question": "What is logged?\n\nconst features = { structuredClone: undefined };\nconsole.log(\"structuredClone\" in features ? \"listed\" : \"missing\");",
    "options": [
      "missing",
      "undefined",
      "listed",
      "throw"
    ],
    "correctIndex": 2,
    "explanation": "The in operator checks whether a property key exists on the object. A property set to undefined still exists, so the result is listed."
  },
  {
    "id": 525,
    "question": "What is logged?\n\ndocument.querySelector(\"#btn\").addEventListener(\"click\", e => {\n  console.log(e.target.id, e.currentTarget.id);\n});\n// click #btn",
    "options": [
      "btn undefined",
      "btn btn",
      "#btn #btn",
      "undefined btn"
    ],
    "correctIndex": 1,
    "explanation": "When the button itself is clicked, event.target and event.currentTarget both refer to that button. Its id is btn."
  },
  {
    "id": 526,
    "question": "What is logged?\n\ndocument.querySelector(\"#child\").addEventListener(\"click\", () => console.log(\"child\"));\ndocument.querySelector(\"#parent\").addEventListener(\"click\", () => console.log(\"parent\"));\n// click #child",
    "options": [
      "parent",
      "child",
      "parent\nchild",
      "child\nparent"
    ],
    "correctIndex": 3,
    "explanation": "The child handler runs during the target phase. The click then bubbles to the parent, so parent is logged second."
  },
  {
    "id": 527,
    "question": "What is logged?\n\nlocalStorage.setItem(\"count\", 2);\nconsole.log(localStorage.getItem(\"count\"), typeof localStorage.getItem(\"count\"));",
    "options": [
      "2 string",
      "2 number",
      "null string",
      "\"2\" object"
    ],
    "correctIndex": 0,
    "explanation": "Web Storage stores values as strings. getItem returns the string 2, so typeof is string."
  },
  {
    "id": 528,
    "question": "What is logged?\n\nconst response = {\n  ok: true,\n  json: () => Promise.resolve({ items: [1, 2] })\n};\nresponse.json().then(data => console.log(data.items.length));",
    "options": [
      "0",
      "undefined",
      "2",
      "1"
    ],
    "correctIndex": 2,
    "explanation": "response.json resolves to the object with an items array. That array has two elements, so its length is 2."
  },
  {
    "id": 529,
    "question": "What is logged?\n\n// lib.js\nexport const step = 2;\nexport default 10;\n// main.js\nimport base, { step as delta } from \"./lib.js\";\nconsole.log(base + delta);",
    "options": [
      "10",
      "12",
      "2",
      "102"
    ],
    "correctIndex": 1,
    "explanation": "The default export is imported as base, and the named export step is renamed to delta. Adding 10 and 2 gives 12."
  },
  {
    "id": 530,
    "question": "What is logged?\n\nconst a = { n: 1, nested: { ok: true } };\nconst b = structuredClone(a);\nb.nested.ok = false;\nconsole.log(a.nested.ok, b.nested.ok, a === b);",
    "options": [
      "true true false",
      "false false true",
      "true false true",
      "true false false"
    ],
    "correctIndex": 3,
    "explanation": "structuredClone deep-copies the object, including nested objects. Changing b.nested.ok does not affect a, and the two root objects are different references."
  }
];
