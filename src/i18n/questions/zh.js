// Chinese questions. Keep the same ids, options order and correctIndex
// in every other language file - only the texts are translated.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "哪个关键字声明的常量不能被重新赋值？",
    "options": [
      "var",
      "let",
      "const",
      "static"
    ],
    "correctIndex": 2,
    "explanation": "`const` 创建一个只读绑定。重新赋值会抛出 TypeError。注意：`const` 对象的属性仍可修改——只是绑定本身固定不变。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/const",
    "topics": [
      "variables",
      "scope"
    ]
  },
  {
    "id": 2,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(typeof null);",
    "options": [
      "\"null\"",
      "\"undefined\"",
      "\"object\"",
      "\"string\""
    ],
    "correctIndex": 2,
    "explanation": "这是第一个 JavaScript 引擎留下的著名历史 bug：`typeof null` 是 `\"object\"`。它从未被修复，因为修复会破坏旧代码。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/typeof",
    "topics": [
      "data-types",
      "operators"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "`==` 和 `===` 有什么区别？",
    "options": [
      "`===` 速度更快",
      "`==` 仅适用于数字",
      "=== 在不转换的情况下同时检查值和类型",
      "没有区别"
    ],
    "correctIndex": 2,
    "explanation": "`==` 在比较前会转换类型（“宽松”相等：`1 == \"1\"` 为 true）。`===`（严格相等）要求类型和值都相同，所以 `1 === \"1\"` 为 false。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Strict_equality",
    "topics": [
      "coercion",
      "equality"
    ]
  },
  {
    "id": 4,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(2 + \"2\");",
    "options": [
      "4",
      "\"22\"",
      "NaN",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "当 `+` 遇到字符串操作数时，JavaScript 会把另一个操作数转换成字符串并拼接：`2 + \"2\"` 变成 `\"22\"`。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Addition",
    "topics": [
      "coercion",
      "operators",
      "strings"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "变量声明但未赋值时，JavaScript 自动赋给它的值是什么？",
    "options": [
      "null",
      "undefined",
      "NaN",
      "false"
    ],
    "correctIndex": 1,
    "explanation": "`let x;` 会让 `x` 等于 `undefined`。`null` 不同——它是程序员故意设置的、表示“这里没有对象”的值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/undefined",
    "topics": [
      "variables",
      "data-types"
    ]
  },
  {
    "id": 6,
    "type": "practical",
    "question": "哪个数组方法会通过转换每个元素创建一个新数组？",
    "options": [
      "forEach",
      "map",
      "push",
      "sort"
    ],
    "correctIndex": 1,
    "explanation": "`map` 为每个元素调用你的函数，并把返回值收集到一个新数组中。`forEach` 只是遍历——它返回 `undefined`。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/map",
    "topics": [
      "arrays",
      "array-methods"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "在箭头函数中，`this` 是……",
    "options": [
      "绑定到被点击的元素",
      "总是全局对象",
      "取自定义它所在周围作用域的 this（词法绑定）",
      "Undefined"
    ],
    "correctIndex": 2,
    "explanation": "箭头函数不会创建自己的 `this`——它使用函数定义所在作用域的 `this`。这就是为什么在类方法回调中使用箭头函数很方便。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/Arrow_functions",
    "topics": [
      "scope",
      "functions",
      "this-binding"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "`async` 函数总是返回什么？",
    "options": [
      "直接返回该值",
      "一个 Promise",
      "undefined",
      "一个生成器"
    ],
    "correctIndex": 1,
    "explanation": "`async` 函数总是返回一个 Promise。在其中 `return 5` 会让该 Promise 解析为 `5`，抛出错误则会让它被拒绝。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "functions",
      "promises",
      "async-await"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "什么是闭包（closure）？",
    "options": [
      "关闭文件的一种方式",
      "一个函数，即使其创建作用域已结束，仍能访问该作用域中的变量",
      "一个私有类字段",
      "HTML 中的结束标签"
    ],
    "correctIndex": 1,
    "explanation": "当一个函数在另一个函数内部创建时，它会“封闭”外层变量并使其保持存活。计数器、工厂函数和私有状态在 JS 中正是这样实现的。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Closures",
    "topics": [
      "scope",
      "closures",
      "functions"
    ]
  },
  {
    "id": 10,
    "type": "practical",
    "question": "这里会发生什么？\n\nconsole.log(x);\nlet x = 10;",
    "options": [
      "输出 10",
      "输出 undefined",
      "输出 null",
      "抛出 ReferenceError"
    ],
    "correctIndex": 3,
    "explanation": "`let` 和 `const` 声明会被提升，但执行到达它们之前处于“暂时性死区”。提前访问会抛出 ReferenceError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let",
    "topics": [
      "variables",
      "scope",
      "hoisting"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "`NaN === NaN` 的结果是什么？",
    "options": [
      "true",
      "false",
      "undefined",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "`NaN` 与任何值都不相等——连它自己也不等。所以 `NaN === NaN` 是 `false`。请使用 `Number.isNaN(value)` 来检测它。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/NaN",
    "topics": [
      "data-types",
      "equality"
    ]
  },
  {
    "id": 12,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconst [a, b] = [1, 2, 3];\nconsole.log(b);",
    "options": [
      "1",
      "2",
      "3",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "数组解构按位置取元素：`a` 得到 `1`，`b` 得到 `2`。第三个元素（3）在这里没有被赋值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "variables",
      "arrays",
      "destructuring"
    ]
  },
  {
    "id": 13,
    "type": "practical",
    "question": "展开语法在 `[1, ...[2, 3], 4]` 中起什么作用？",
    "options": [
      "把数组 [2, 3] 作为单个元素添加",
      "把元素相乘",
      "把 [2, 3] 展开为单独的元素，结果为 [1, 2, 3, 4]",
      "抛出错误"
    ],
    "correctIndex": 2,
    "explanation": "`...` 把可迭代对象展开为独立元素。`[1, ...[2, 3], 4]` 产生 `[1, 2, 3, 4]`。展开语法也常用于复制数组/对象而不修改原值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Spread_syntax",
    "topics": [
      "arrays",
      "spread-rest"
    ]
  },
  {
    "id": 14,
    "type": "practical",
    "question": "这些日志的输出顺序是什么？\n\nconsole.log(\"1\");\nsetTimeout(() => console.log(\"2\"), 0);\nconsole.log(\"3\");",
    "options": [
      "1, 2, 3",
      "1, 3, 2",
      "2, 1, 3",
      "3, 1, 2"
    ],
    "correctIndex": 1,
    "explanation": "`setTimeout` 回调要等当前调用栈清空后（事件循环）才会执行。所以同步日志先运行：1，然后 3，定时器回调最后运行：2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Event_loop",
    "topics": [
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "运行后还能修改这个对象吗？\n\nconst user = { name: \"Sam\" };\nuser.name = \"Alex\";",
    "options": [
      "不能——const 对象是冻结的",
      "可以——const 只防止重新赋值绑定，不防止修改属性",
      "不能——会抛出错误",
      "可以，但仅在严格模式下"
    ],
    "correctIndex": 1,
    "explanation": "`const` 防止重新赋值绑定（`user = {...}` 会抛出错误），但对象本身仍可修改。使用 `Object.freeze(user)` 才能让它真正不可变。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/const",
    "topics": [
      "variables",
      "objects"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "下面哪个值在 JavaScript 中是假值（falsy）？",
    "options": [
      "\"0\"",
      "[]",
      "{}",
      "\"\"（空字符串）"
    ],
    "correctIndex": 3,
    "explanation": "假值只有少数几个：`false`、`0`、`\"\"`、`null`、`undefined` 和 `NaN`。令人意外的是，`[]` 和 `{}` 是真值——即使为空也是。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Falsy",
    "topics": [
      "data-types",
      "truthiness"
    ]
  },
  {
    "id": 17,
    "type": "practical",
    "question": "`parseInt(\"42px\")` 返回什么？",
    "options": [
      "Error",
      "42",
      "NaN",
      "420"
    ],
    "correctIndex": 1,
    "explanation": "`parseInt` 读取开头的数字，遇到第一个非数字字符就停止，所以 `\"42px\"` 变成了 `42`。如果开头没有数字，它返回 `NaN`。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/parseInt",
    "topics": [
      "coercion",
      "strings"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "可选链（`?.`）有什么作用？\n\nuser?.address?.city",
    "options": [
      "任何部分缺失时抛出错误",
      "当值是 null 或 undefined 时安全地返回 undefined，而不是抛出错误",
      "删除缺失的属性",
      "对对象的键排序"
    ],
    "correctIndex": 1,
    "explanation": "如果 `?.` 前面的值是 `null` 或 `undefined`，整个表达式会变成 `undefined`，而不会抛出 TypeError。它让深层访问既安全又易读。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "objects",
      "optional-chaining"
    ]
  },
  {
    "id": 19,
    "type": "practical",
    "question": "`\"5\" - 1` 的结果是什么？",
    "options": [
      "\"51\"",
      "4",
      "\"4\"",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "与 `+` 不同，`-` 运算符总是把操作数转换成数字。`\"5\" - 1` 会把 `\"5\"` 转成 `5`，得到 `4`。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Subtraction",
    "topics": [
      "coercion",
      "operators"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "哪个方法返回一个只包含通过测试元素的新数组？",
    "options": [
      "slice",
      "filter",
      "find",
      "splice"
    ],
    "correctIndex": 1,
    "explanation": "`filter` 保留回调返回真值的元素。`find` 只返回第一个匹配项，`slice`/`splice` 则截取连续的区间。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/filter",
    "topics": [
      "arrays",
      "array-methods"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "在文件开头写 `\"use strict\"` 有什么作用？",
    "options": [
      "让代码运行得更快",
      "启用严格模式：静默的错误（如使用未声明变量）会变成错误",
      "强制所有字符串大写",
      "禁用控制台"
    ],
    "correctIndex": 1,
    "explanation": "严格模式会把常见的粗心错误变成抛出的错误——例如给未声明的变量赋值——并禁止某些过时语法。现代模块默认运行在严格模式下。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Strict_mode",
    "topics": [
      "strict-mode",
      "error-handling"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "如何检查一个对象是否是某个类/构造函数的实例？",
    "options": [
      "typeof obj === MyClass",
      "obj instanceof MyClass",
      "obj is MyClass",
      "MyClass.of(obj)"
    ],
    "correctIndex": 1,
    "explanation": "`instanceof` 运算符沿原型链向上查找，报告构造函数的原型是否在其中。`[] instanceof Array` 为 `true`。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/instanceof",
    "topics": [
      "operators",
      "prototypes",
      "classes"
    ]
  },
  {
    "id": 23,
    "type": "practical",
    "question": "`[1, 2, 3].reduce((sum, n) => sum + n, 0)` 返回什么？",
    "options": [
      "6",
      "3",
      "0",
      "[1, 2, 3]"
    ],
    "correctIndex": 0,
    "explanation": "`reduce` 把数组折叠成单个值：从初始值 `0` 开始，把每个元素传入回调。0 + 1 + 2 + 3 = 6。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce",
    "topics": [
      "arrays",
      "array-methods"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "模板字符串（反引号）可以用来……",
    "options": [
      "编写多行字符串并嵌入 ${表达式}",
      "运行 SQL 查询",
      "定义类",
      "只能包含 HTML"
    ],
    "correctIndex": 0,
    "explanation": "反引号字符串可以跨行，并能用 `${...}` 嵌入值：`` `Hello, ${name}!` ``。它是用 `+` 拼接字符串的现代替代品。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "strings",
      "template-literals"
    ]
  },
  {
    "id": 25,
    "type": "practical",
    "question": "`console.log(Boolean([]))` 输出什么？",
    "options": [
      "false",
      "true",
      "undefined",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "数组是对象，而 JavaScript 中所有对象都是真值——空对象也不例外。所以 `Boolean([])` 是 `true`。只有前面列出的少数假值会转换为 `false`。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Boolean",
    "topics": [
      "data-types",
      "truthiness"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "这样定义的函数会立即运行一次：\n\n(function () { /* ... */ })();\n\n它叫什么？",
    "options": [
      "回调函数",
      "IIFE（立即执行函数表达式）",
      "闭包",
      "工厂函数"
    ],
    "correctIndex": 1,
    "explanation": "IIFE 是用括号包裹并立即调用的函数表达式。模块出现之前，它是创建私有作用域的标准做法。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/IIFE",
    "topics": [
      "scope",
      "closures",
      "functions"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "`await` 在 `async` 函数里做什么？",
    "options": [
      "暂停当前函数，直到 Promise 敲定，然后用其值继续执行",
      "阻塞整个浏览器",
      "启动一个新线程",
      "重复执行该函数"
    ],
    "correctIndex": 0,
    "explanation": "`await` 只暂停当前 async 函数（不会暂停页面），直到 Promise 解析，然后用解析值继续。如果它被拒绝，就会进入 `catch`。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "promises",
      "async-await"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "用 async/await 时如何处理被拒绝的 Promise？",
    "options": [
      "在 await 外面包一层 try/catch",
      "使用 `await.catch()`",
      "无法处理——它会崩溃",
      "使用 switch 语句"
    ],
    "correctIndex": 0,
    "explanation": "在 `try` 中被 await 的已拒绝 Promise 会跳到 `catch`，就像抛出的错误一样。如果没有 catch，拒绝会一直传播到 async 函数的调用者。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/try...catch",
    "topics": [
      "error-handling",
      "promises",
      "async-await"
    ]
  },
  {
    "id": 29,
    "type": "practical",
    "question": "`console.log(0.1 + 0.2 === 0.3)` 输出什么？",
    "options": [
      "true",
      "false",
      "Error",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "JavaScript 中的数字是 IEEE-754 双精度浮点数，0.1 + 0.2 实际上等于 0.30000000000000004。因此浮点相等比较不可靠——应使用小容差来比较。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Number",
    "topics": [
      "data-types",
      "equality"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "关于用 `===` 比较对象，下面哪项正确？",
    "options": [
      "属性值相同的两个对象是 ===",
      "只有引用相同（同一对象）的对象之间才是 ===",
      "=== 把对象转换成字符串再比较",
      "对于对象，=== 总是返回 false"
    ],
    "correctIndex": 1,
    "explanation": "对于对象，`===` 比较的是引用而非内容：`const a = {}; a === {}` 为 `false`，但 `a === a` 为 `true`。深度相等需要辅助函数或用 JSON 比较。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Strict_equality",
    "topics": [
      "equality",
      "objects"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "在 `let a = 10; let b = a; b = 20;` 中，`a` 的值是多少？",
    "options": [
      "10",
      "20",
      "undefined",
      "ReferenceError"
    ],
    "correctIndex": 0,
    "explanation": "基本类型的值是按值复制的。`b` 被重新赋值不会影响 `a`，因此 `a` 仍然等于 10。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Data_structures",
    "topics": [
      "variables",
      "data-types"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "在 `const a = { n: 1 }; const b = a; b.n = 2;` 中，`a.n` 的值是多少？",
    "options": [
      "1",
      "undefined",
      "2",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "对象绑定持有对同一个对象的引用。通过 `b` 修改对象，会同时改变 `a` 所引用的同一个对象。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Data_structures",
    "topics": [
      "data-types",
      "variables",
      "objects"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "关于 `const` 对象绑定的哪一项说法是正确的？",
    "options": [
      "对象不能被修改",
      "所有属性都变成只读",
      "只能被重新赋值一次",
      "绑定不能被重新赋值，但对象的属性可以被修改"
    ],
    "correctIndex": 3,
    "explanation": "`const` 只阻止标识符被重新赋值，并不阻止它持有的对象被修改。除非属性被设为不可写，否则属性赋值仍然允许。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/const",
    "topics": [
      "variables",
      "objects"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "字符串是基本类型，为什么 `\"abc\"`.toUpperCase() 也可以工作？",
    "options": [
      "字符串基本类型实际上是可变对象",
      "JavaScript 会为属性访问创建一个临时的 String 包装对象",
      "字符串方法会修改原始基本值",
      "只有在调用了 Object.assign 之后，toUpperCase 才可用"
    ],
    "correctIndex": 1,
    "explanation": "对基本类型的值进行属性访问时，JavaScript 会先将其包装进对应的包装对象。该方法返回一个新的字符串，并且不会修改原值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String",
    "topics": [
      "strings",
      "data-types"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "给 `obj.x = null` 赋值，最直接的含义是什么？",
    "options": [
      "x 有意不设置对象值",
      "x 创建了一个新的对象",
      "x 变成了未声明",
      "x 被转换为数字 0"
    ],
    "correctIndex": 0,
    "explanation": "`null` 是一种基本类型的值，常用来表示有意缺失的对象值。不过这个属性在对象上仍然存在。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/null",
    "topics": [
      "data-types"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "关于 Symbol 值，哪一项说法是正确的？",
    "options": [
      "描述相同的两个 Symbol 是相等的",
      "Symbol 是围绕字符串的包装对象",
      "在字符串拼接中，Symbol 会被自动转换",
      "每次调用 `Symbol()` 都会创建一个唯一的、可以作为对象键的基本值"
    ],
    "correctIndex": 3,
    "explanation": "每次调用 `Symbol()` 都会生成一个唯一的基本值。Symbol 适合作为非字符串的对象属性键，但描述相同并不意味着两个 Symbol 相等。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol",
    "topics": [
      "symbols",
      "data-types"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "在涉及 BigInt 和 Number 混合运算的算术中，例如 `1n + 2`，会发生什么？",
    "options": [
      "3",
      "3n",
      "TypeError",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "BigInt 和 Number 的值不能直接进行混合运算。需要使用显式转换，但可能导致精度丢失。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "operators"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "对 `Number(\"   \")` 这样的字符串进行数值转换，结果是多少？",
    "options": [
      "NaN",
      "0",
      "Infinity",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "仅包含空白字符的字符串进行数值转换会得到 0。如果字符串不为空且包含非数字字符，则会得到 NaN。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Number",
    "topics": [
      "coercion",
      "data-types"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "哪一个表达式会显式地把一个值转换为数字？",
    "options": [
      "+value",
      "!!value",
      "typeof value",
      "value.toString()"
    ],
    "correctIndex": 0,
    "explanation": "一元加号会对操作数执行数值转换。双重否定会转换为布尔值，`typeof` 返回字符串，`toString` 会转换为字符串。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Unary_plus",
    "topics": [
      "coercion",
      "operators"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "在布尔上下文中，哪一个值是假值？",
    "options": [
      "[]",
      "{}",
      "NaN",
      "function () {}"
    ],
    "correctIndex": 2,
    "explanation": "NaN 是 JavaScript 中几种假值之一。空数组、空对象和函数都是真值，因为它们是对象或可调用对象。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Falsy",
    "topics": [
      "truthiness",
      "data-types"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "为什么条件为 `[]` 的 if 语句会执行它的分支？",
    "options": [
      "空数组是假值",
      "JavaScript 会把数组长度和 0 比较",
      "在条件中数组会被转换为 null",
      "空数组是一个对象，而对象是真值"
    ],
    "correctIndex": 3,
    "explanation": "数组是对象，普通对象总是真值。条件检查的是数组本身的值，而不是数组是否有元素。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Truthy",
    "topics": [
      "truthiness",
      "arrays"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "在 `const x = 0 || \"fallback\";` 中，`x` 被赋值为什么？",
    "options": [
      "true",
      "false",
      "0",
      "\"fallback\""
    ],
    "correctIndex": 3,
    "explanation": "逻辑或运算符返回的是操作数本身，不一定是布尔值。因为 0 是假值，所以表达式返回右操作数，即 \"fallback\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Logical_OR",
    "topics": [
      "operators",
      "truthiness"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "当 `user` 为 null 时，`user && user.name` 返回什么？",
    "options": [
      "TypeError",
      "undefined",
      "null",
      "false"
    ],
    "correctIndex": 2,
    "explanation": "逻辑与运算符在左侧操作数为假值时会短路。由于 null 是假值，右侧操作数不会被求值，返回的是 null。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Logical_AND",
    "topics": [
      "operators",
      "truthiness"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "`0 ?? 10` 的结果是多少？",
    "options": [
      "0",
      "10",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "空值合并运算符只有在左侧操作数为 null 或 undefined 时才返回右操作数。0 都不是，所以返回 0。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "nullish-coalescing",
      "operators"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "对于没有自定义转换方法、且是普通对象的值，字符串强制转换时首先会尝试哪个方法？",
    "options": [
      "valueOf()",
      "toString()",
      "toJSON()",
      "constructor()"
    ],
    "correctIndex": 1,
    "explanation": "对于普通对象且没有自定义转换方法，在进行字符串强制转换时，会先尝试 `toString`。如果存在自定义的 `Symbol.toPrimitive` 方法，它会优先被使用。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/toString",
    "topics": [
      "coercion",
      "objects"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "在函数内部，`var` 声明属于哪个作用域？",
    "options": [
      "只有最近的块",
      "只有当前语句",
      "所在（最近外层）函数的作用域，如果在函数外则是全局作用域",
      "只有声明它的文件"
    ],
    "correctIndex": 2,
    "explanation": "`var` 声明是函数作用域的，而不是块作用域的。if 和 for 这样的块不会创建独立的 `var` 作用域。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/var",
    "topics": [
      "scope",
      "variables"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "在函数内部，`console.log(x); var x = 3;` 会打印什么？",
    "options": [
      "undefined",
      "3",
      "ReferenceError",
      "null"
    ],
    "correctIndex": 0,
    "explanation": "`var` 绑定会被提升到其所在函数作用域的顶部，并初始值为 undefined。3 的赋值发生在 log 之后。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/var",
    "topics": [
      "hoisting",
      "scope",
      "variables"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "为什么函数声明可以在同一个作用域中出现在它定义的位置之前就被调用？",
    "options": [
      "函数声明会被包装进一个 Promise",
      "JavaScript 会把它当作类方法",
      "函数声明只有在 await 边界之后才会运行",
      "声明会在实例化期间和函数值一起被提升"
    ],
    "correctIndex": 3,
    "explanation": "函数声明和初始化后的函数值一起被提升。因此在声明出现在源代码中之前，它就可以被调用了。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/function",
    "topics": [
      "hoisting",
      "functions"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "当把函数表达式赋值给 `const`，并在其定义行之前被调用时，通常会发生什么？",
    "options": [
      "它总是可以工作，因为函数表达式会提升其值",
      "在表达式被求值之前，`const` 绑定是未初始化的，因此访问时会抛出",
      "它返回 undefined，并且调用被忽略",
      "它总是会导致 SyntaxError"
    ],
    "correctIndex": 1,
    "explanation": "函数表达式不会像函数声明那样被提升。由于使用了 `const`，绑定要等到初始化器执行完才初始化，因此提前访问会抛出错误。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/function",
    "topics": [
      "hoisting",
      "variables",
      "functions"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "在 `const f = function g() { return g === f; }; f();` 这行代码中，返回什么？",
    "options": [
      "SyntaxError",
      "false",
      "true",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "命名函数表达式会为自己的名字创建一个内部绑定。`g` 和 `f` 都指向同一个函数对象。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/function",
    "topics": [
      "functions",
      "scope",
      "equality"
    ]
  },
  {
    "id": 51,
    "type": "theoretical",
    "question": "对于 `function sum(a, b = 0, ...rest) {}`，`sum.length` 的值是多少？",
    "options": [
      "0",
      "2",
      "3",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "函数的 `length` 属性统计的是第一个带有默认值的参数之前的参数个数。只有 `a` 符合条件，所以 `sum.length` 是 1。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/length",
    "topics": [
      "functions",
      "spread-rest"
    ]
  },
  {
    "id": 52,
    "type": "theoretical",
    "question": "哪一项特性让内部函数在外部函数返回后还能保持对外部变量的访问？",
    "options": [
      "闭包",
      "原型链",
      "事件循环",
      "回调队列"
    ],
    "correctIndex": 0,
    "explanation": "闭包是函数和它词法环境的组合。内部函数可以在外层函数调用结束后继续读取该环境中的变量。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Closures",
    "topics": [
      "closures",
      "scope",
      "functions"
    ]
  },
  {
    "id": 53,
    "type": "theoretical",
    "question": "闭包保留访问的是什么？",
    "options": [
      "创建时每个值的拷贝",
      "它词法环境中的变量绑定",
      "调用栈的快照",
      "只有全局变量"
    ],
    "correctIndex": 1,
    "explanation": "闭包捕获的是绑定，而不是值的独立拷贝。如果被捕获的绑定之后发生变化，闭包会观察到更新后的值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Closures",
    "topics": [
      "closures",
      "scope",
      "variables"
    ]
  },
  {
    "id": 54,
    "type": "theoretical",
    "question": "在 `for (var i = 0; i < 3; i++) { setTimeout(() => console.log(i)); }` 这个循环之后，会输出什么？",
    "options": [
      "0, 1, 2",
      "0, 0, 0",
      "3, 3, 3",
      "ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "`var` 创建了一个在所有回调中共享的函数作用域绑定。计时器会在循环结束后执行，此时 `i` 的值是 3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Closures",
    "topics": [
      "closures",
      "scope",
      "timers"
    ]
  },
  {
    "id": 55,
    "type": "theoretical",
    "question": "在 `for (let i = 0; i < 3; i++) { setTimeout(() => console.log(i)); }` 这个循环之后，会输出什么？",
    "options": [
      "3, 3, 3",
      "循环后会报 ReferenceError",
      "0, 0, 0",
      "0, 1, 2"
    ],
    "correctIndex": 3,
    "explanation": "`let` 在 for 循环中声明会在每次迭代中创建一个新的绑定。每个回调都捕获了自己那一轮迭代的 `i` 值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let",
    "topics": [
      "closures",
      "scope",
      "variables"
    ]
  },
  {
    "id": 56,
    "type": "theoretical",
    "question": "在脚本代码中，IIFE（立即执行函数表达式）的常见用途是什么？",
    "options": [
      "立即在自己的作用域中运行代码，并避免全局污染",
      "把任何函数都转换成 async 函数",
      "强制整个程序使用严格模式",
      "创建新的原型链"
    ],
    "correctIndex": 0,
    "explanation": "立即执行函数表达式会在它被定义时就立即执行。它的局部变量不会留在全局命名空间中。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/IIFE",
    "topics": [
      "functions",
      "scope"
    ]
  },
  {
    "id": 57,
    "type": "theoretical",
    "question": "哪一个箭头函数返回了一个属性 `x` 等于 1 的对象字面量？",
    "options": [
      "const f = () => { x: 1 };",
      "const f = () => ({ x: 1 });",
      "const f = () => new { x: 1 };",
      "const f = () => x: 1;"
    ],
    "correctIndex": 1,
    "explanation": "给对象字面量加上括号会让它成为表达式，而不是函数体。不加括号时大括号会被解析成块，函数因此返回 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/Arrow_functions",
    "topics": [
      "functions",
      "objects"
    ]
  },
  {
    "id": 58,
    "type": "theoretical",
    "question": "哪一种函数没有自己独立的原型属性，也不能和 new 一起使用？",
    "options": [
      "函数声明",
      "函数表达式",
      "箭头函数",
      "对象方法"
    ],
    "correctIndex": 2,
    "explanation": "箭头函数不是构造函数，也没有自己的原型属性。使用 new 调用箭头函数会抛出 TypeError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/Arrow_functions",
    "topics": [
      "functions",
      "prototypes"
    ]
  },
  {
    "id": 59,
    "type": "theoretical",
    "question": "在箭头函数内部，`arguments` 这个名字指的是什么？",
    "options": [
      "一个只包含箭头参数的数组",
      "一个空对象",
      "一个参数名 Map",
      "最近的、不是箭头函数的外层函数的 arguments 对象"
    ],
    "correctIndex": 3,
    "explanation": "箭头函数不会创建自己的 `arguments` 绑定。箭头函数内部对 `arguments` 的引用会解析到最近的、有 arguments 的那层非箭头函数。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/Arrow_functions",
    "topics": [
      "functions",
      "scope"
    ]
  },
  {
    "id": 60,
    "type": "theoretical",
    "question": "像 `...nums` 这样的 rest 参数在函数体内部是如何表示的？",
    "options": [
      "一个真正的 Array",
      "一个没有 length 的类数组对象",
      "一个字符串",
      "只是一个没有索引的迭代器"
    ],
    "correctIndex": 0,
    "explanation": "rest 参数会把剩余参数收集到一个真正的 Array 中。可以用它的数组方法和索引。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/rest_parameters",
    "topics": [
      "spread-rest",
      "arrays",
      "functions"
    ]
  },
  {
    "id": 61,
    "type": "theoretical",
    "question": "对于 `function f(x = 5) { return x; }`，`f(null)` 返回什么？",
    "options": [
      "5",
      "null",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "默认参数值只会在参数为 undefined 时生效，而不是为 null。传入 null 时，`x` 的值就是 null。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/Default_parameters",
    "topics": [
      "functions"
    ]
  },
  {
    "id": 62,
    "type": "theoretical",
    "question": "对于 `let n = 1; function f(x = n) { return x; } n = 2; f();`，返回什么？",
    "options": [
      "1",
      "undefined",
      "2",
      "ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "默认参数表达式会在函数被调用时进行求值。由于调用时 `n` 的值是 2，`x` 就变成了 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/Default_parameters",
    "topics": [
      "functions",
      "scope"
    ]
  },
  {
    "id": 63,
    "type": "theoretical",
    "question": "在使用默认参数时，参数顺序一般来说哪种最可预测？",
    "options": [
      "把有默认值的参数放在必需参数之前",
      "把 rest 参数放在默认参数之前",
      "只在 rest 参数之后才使用默认值",
      "把必需参数放在有默认值的参数之前"
    ],
    "correctIndex": 3,
    "explanation": "参数是从左到右依次赋值的，因此把必需参数放在前面可以避免意外。调用者仍然可以显式传入 undefined 来请求使用默认值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/Default_parameters",
    "topics": [
      "functions"
    ]
  },
  {
    "id": 64,
    "type": "theoretical",
    "question": "对于 `function f({ x = 1 } = {}) { return x; }`，`f()` 返回什么？",
    "options": [
      "1",
      "undefined",
      "null",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "空对象作为默认值可以防止解构 undefined。属性默认值会在 `x` 缺失时提供 1。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment",
    "topics": [
      "destructuring",
      "functions"
    ]
  },
  {
    "id": 65,
    "type": "theoretical",
    "question": "哪一种操作可以直接作用于普通函数中的 `arguments` 对象？",
    "options": [
      "arguments.map(callback)",
      "arguments.slice(1)",
      "arguments.length",
      "arguments.includes(value)"
    ],
    "correctIndex": 2,
    "explanation": "`arguments` 是类数组：它有索引条目和 `length` 属性。它并不继承 Array 的方法，比如 `map`、`slice` 或 `includes`。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/arguments",
    "topics": [
      "functions",
      "arrays"
    ]
  },
  {
    "id": 66,
    "type": "theoretical",
    "question": "在非严格模式且参数很简单的代码中，修改 `arguments[0]` 也可能改变第一个参数。哪一项特性可以防止这种映射行为？",
    "options": [
      "使用两个参数",
      "添加一个默认参数或 rest 参数",
      "用更少的参数来调用",
      "提前返回"
    ],
    "correctIndex": 1,
    "explanation": "简单参数列表可能会创建一个映射了 `arguments` 的对象。使用默认、rest 或解构参数可以让 `arguments` 对象不再映射。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/arguments",
    "topics": [
      "functions",
      "spread-rest",
      "strict-mode"
    ]
  },
  {
    "id": 67,
    "type": "theoretical",
    "question": "`use strict` 指令可以放在哪里，从而为整个脚本或函数启用严格模式？",
    "options": [
      "在任何可执行语句之后",
      "只能在类构造函数内部",
      "只能在模块中",
      "在脚本顶部或函数体顶部"
    ],
    "correctIndex": 3,
    "explanation": "严格模式指令必须出现在其脚本或函数体中的其他语句之前。模块默认已经是严格模式。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Strict_mode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 68,
    "type": "theoretical",
    "question": "在严格模式下，当代码给一个未声明的标识符赋值时会发生什么？",
    "options": [
      "抛出 ReferenceError",
      "创建一个新的全局变量",
      "创建一个局部变量",
      "返回 undefined"
    ],
    "correctIndex": 0,
    "explanation": "严格模式会将错误的全局创建变成错误。给一个未声明的标识符赋值会抛出 ReferenceError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Strict_mode",
    "topics": [
      "strict-mode",
      "variables",
      "error-handling"
    ]
  },
  {
    "id": 69,
    "type": "theoretical",
    "question": "在以 `f()` 方式调用的严格模式普通函数中，`this` 的值是多少？",
    "options": [
      "全局对象",
      "undefined",
      "函数本身",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "在严格模式下，`this` 不会因为未绑定调用而被包装或替换为全局对象，它仍然是 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this",
    "topics": [
      "strict-mode",
      "this-binding"
    ]
  },
  {
    "id": 70,
    "type": "theoretical",
    "question": "对于 `obj.method()` 这个调用，`this` 在作为方法使用的普通函数中是什么？",
    "options": [
      "方法函数对象本身",
      "全局对象",
      "点号之前的那个对象",
      "始终是 undefined"
    ],
    "correctIndex": 2,
    "explanation": "方法调用会使用接收者对象作为 `this`。在 `obj.method()` 中，接收者是 `obj`。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this",
    "topics": [
      "this-binding",
      "functions"
    ]
  },
  {
    "id": 71,
    "type": "theoretical",
    "question": "为什么一个被分离的方法会失去它原来的接收者？",
    "options": [
      "方法会永久保存原来的接收者",
      "访问对象属性时属性会被复制",
      "普通函数中 `this` 会被忽略",
      "判断依据是调用位置，而不是函数被定义的位置"
    ],
    "correctIndex": 3,
    "explanation": "对于普通函数，`this` 来自函数是如何被调用的。去掉了 `obj.method()` 的调用形式，就会不再有 `obj` 作为接收者。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this",
    "topics": [
      "this-binding",
      "functions"
    ]
  },
  {
    "id": 72,
    "type": "theoretical",
    "question": "哪一个调用会将 `this` 设置为 user，并把 1 和 2 作为单独的参数传给 fn？",
    "options": [
      "fn.call(user, [1, 2])",
      "fn.apply(user, 1, 2)",
      "fn.call(user, 1, 2)",
      "fn.bind([1, 2], user)"
    ],
    "correctIndex": 2,
    "explanation": "Function.prototype.call 把 thisArg 放在最前，后面跟着单独的参数。使用数组形式的是 apply。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/call",
    "topics": [
      "this-binding",
      "functions"
    ]
  },
  {
    "id": 73,
    "type": "theoretical",
    "question": "哪一个方法可以使用指定的 thisArg 和一个类数组形式的参数列表来调用一个函数？",
    "options": [
      "call",
      "apply",
      "bind",
      "valueOf"
    ],
    "correctIndex": 1,
    "explanation": "`apply` 会使用数组或类数组对象来调用函数。call 接收单独的参数值，`bind` 返回一个新的函数。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/apply",
    "topics": [
      "this-binding",
      "functions"
    ]
  },
  {
    "id": 74,
    "type": "theoretical",
    "question": "`fn.bind(obj)` 返回什么？",
    "options": [
      "fn 的立即返回值",
      "一个新的、把 `this` 固定为 obj 的函数",
      "一个包装 fn 的普通对象",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "`bind` 不会立即调用函数。它返回一个新的函数，之后调用它的时候才会把 `this` 固定到指定的对象上。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/bind",
    "topics": [
      "this-binding",
      "functions"
    ]
  },
  {
    "id": 75,
    "type": "theoretical",
    "question": "当普通函数用 `new` 调用时，在构造过程中，`this` 指的是什么？",
    "options": [
      "新创建的实例",
      "全局对象",
      "调用方函数",
      "原型对象本身"
    ],
    "correctIndex": 0,
    "explanation": "`new` 会创建一个新对象，并把这个对象作为 `this` 传给构造函数。通常通过 `this` 来添加实例字段。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/new",
    "topics": [
      "this-binding",
      "prototypes",
      "functions"
    ]
  },
  {
    "id": 76,
    "type": "theoretical",
    "question": "如果一个用 `new` 调用的构造函数显式地返回一个基本值，会怎么样？",
    "options": [
      "返回这个基本值",
      "返回新创建的那个对象",
      "抛出一个 TypeError",
      "返回 undefined"
    ],
    "correctIndex": 1,
    "explanation": "构造函数只有通过返回对象才能改变结果。返回的基本值会被忽略，因此会返回新创建的实例。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/new",
    "topics": [
      "prototypes",
      "this-binding",
      "functions"
    ]
  },
  {
    "id": 77,
    "type": "theoretical",
    "question": "递归函数为什么需要基本情况？",
    "options": [
      "让函数变得异步",
      "把 `this` 绑定到调用方",
      "停止递归调用并防止调用栈无限增长",
      "启用 rest 参数"
    ],
    "correctIndex": 2,
    "explanation": "基本情况为递归提供了一个终止条件。没有它的话，递归调用会一直累积，直到引擎耗尽调用栈。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Functions",
    "topics": [
      "recursion",
      "functions"
    ]
  },
  {
    "id": 78,
    "type": "theoretical",
    "question": "哪一种错误通常会从永远不会到达基本情况的递归中产生？",
    "options": [
      "过多递归通常会导致 RangeError 或 InternalError",
      "无效递归会导致 SyntaxError",
      "调用函数会导致 TypeError",
      "缺少 `this` 会导致 ReferenceError"
    ],
    "correctIndex": 0,
    "explanation": "过度的递归调用会耗尽调用栈。根据引擎的不同，报告的错误是 RangeError 或 InternalError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Errors/Too_much_recursion",
    "topics": [
      "recursion",
      "error-handling",
      "debugging"
    ]
  },
  {
    "id": 79,
    "type": "theoretical",
    "question": "哪一项说法最准确地描述了一个纯函数？",
    "options": [
      "它总是返回 Promise",
      "它总是会修改输入",
      "它必须使用递归",
      "它对相同的输入会返回相同的结果，并且没有可观察到的副作用"
    ],
    "correctIndex": 3,
    "explanation": "纯函数的定义是：对相同的输入总能产生相同的输出，并且没有可观察到的副作用，比如修改外部状态。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Functions",
    "topics": [
      "functions"
    ]
  },
  {
    "id": 80,
    "type": "theoretical",
    "question": "关于函数声明和函数表达式，哪一项说法是正确的？",
    "options": [
      "在所有情况下，函数声明都可以直接作为参数传递",
      "函数表达式会产生一个函数值，并且可以在期望表达式的地方使用它",
      "只有 async 函数声明是表达式",
      "声明和表达式具有相同的语法"
    ],
    "correctIndex": 1,
    "explanation": "函数表达式会求值为一个函数对象，因此它可以赋值、作为参数传递或立即调用。声明则是一种语句形式。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/function",
    "topics": [
      "functions",
      "hoisting"
    ]
  },
  {
    "id": 81,
    "type": "theoretical",
    "question": "在对象字面量中，当 key 为 'score' 时，像 { [key]: 1 } 这样的计算属性键会起什么作用？",
    "options": [
      "它创建一个字面名为 key 的属性",
      "它创建一个字面名为 [key] 的属性",
      "它创建一个名为 score 的属性",
      "它会产生语法错误"
    ],
    "correctIndex": 2,
    "explanation": "键周围的方括号会让 JavaScript 计算表达式并将其结果用作属性键。由于 key 包含 'score'，属性名为 score。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Object_initializer",
    "topics": [
      "objects",
      "operators"
    ]
  },
  {
    "id": 82,
    "type": "theoretical",
    "question": "在对象字面量中，简写形式 { name } 是什么意思？",
    "options": [
      "它创建一个值为字符串 name 的属性",
      "它等同于使用名为 name 的变量的 { name: name }",
      "它创建一个始终返回字符串 name 的方法",
      "它创建一个以 symbol 为键的属性"
    ],
    "correctIndex": 1,
    "explanation": "简写属性会从同名变量中取值。对象会获得一个名为 name 的自有属性，其值为该变量的值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Object_initializer",
    "topics": [
      "objects",
      "variables"
    ]
  },
  {
    "id": 83,
    "type": "theoretical",
    "question": "Object.create(proto) 使用什么作为新对象的原型？",
    "options": [
      "将 proto 的浅拷贝作为自有属性",
      "始终是 Object.prototype",
      "null，因为无法提供父对象",
      "一个内部原型为 proto 的对象"
    ],
    "correctIndex": 3,
    "explanation": "Object.create 将新对象内部的 [[Prototype]] 槽设置为它的第一个参数。它不会把 proto 的属性复制到新对象上。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/create",
    "topics": [
      "prototypes",
      "objects"
    ]
  },
  {
    "id": 84,
    "type": "theoretical",
    "question": "对于继承的属性，哪种检查会返回 false？",
    "options": [
      "key in obj",
      "Object.hasOwn(obj, key)",
      "obj[key] !== undefined",
      "Reflect.has(obj, key)"
    ],
    "correctIndex": 1,
    "explanation": "Object.hasOwn 只检查自有属性。in 运算符和 Reflect.has 也会搜索原型链，而当值为 undefined 时，值检查无法区分属性是继承自原型还是根本不存在。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwn",
    "topics": [
      "objects",
      "prototypes"
    ]
  },
  {
    "id": 85,
    "type": "theoretical",
    "question": "读取 obj.missing 且该键不是自有属性时，默认会发生什么？",
    "options": [
      "读取总会抛出 ReferenceError",
      "引擎会自动创建一个新的自有属性",
      "引擎会沿原型链查找，直到找到该键或链结束",
      "无论原型链如何，读取都会返回 Object.prototype"
    ],
    "correctIndex": 2,
    "explanation": "属性查找先检查对象本身，然后检查原型链中的每个对象。如果在到达 null 之前没有找到匹配项，结果为 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain",
    "topics": [
      "prototypes",
      "objects"
    ]
  },
  {
    "id": 86,
    "type": "theoretical",
    "question": "哪个调用会返回 obj 的内部原型？",
    "options": [
      "Object.getPrototypeOf(obj)",
      "obj.constructor.prototype",
      "Object.prototype",
      "Object.getOwnPropertyDescriptor(obj)"
    ],
    "correctIndex": 0,
    "explanation": "Object.getPrototypeOf 读取对象的内部 [[Prototype]]。constructor 属性可能被遮蔽，因此 obj.constructor.prototype 并不可靠。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/getPrototypeOf",
    "topics": [
      "prototypes",
      "objects"
    ]
  },
  {
    "id": 87,
    "type": "theoretical",
    "question": "为什么在已使用的对象上通常避免使用 Object.setPrototypeOf？",
    "options": [
      "它会永久冻结该对象",
      "它会把所有数据属性转换为访问器",
      "创建后更改内部原型可能会使依赖稳定形状的引擎去优化",
      "它会先删除所有自有属性"
    ],
    "correctIndex": 2,
    "explanation": "创建后更改内部原型可能会使引擎对对象布局的假设失效。通常更好的做法是用 Object.create 或 class 一开始就创建正确的原型。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/setPrototypeOf",
    "topics": [
      "prototypes",
      "objects",
      "performance"
    ]
  },
  {
    "id": 88,
    "type": "theoretical",
    "question": "对于普通构造函数，哪句话最能描述 new C() 的作用？",
    "options": [
      "它以全局对象作为 this 调用 C 并返回 undefined",
      "它创建一个以 C.prototype 为原型的新对象，以该对象作为 this 调用 C，然后返回该对象",
      "它把 C 的所有静态属性复制到一个普通对象上",
      "它仅在 C 是箭头函数时才有效"
    ],
    "correctIndex": 1,
    "explanation": "会创建一个原型为 C.prototype 的新对象，构造函数以该对象作为 this 运行，原始类型的返回值会被忽略。如果构造函数返回一个对象，该对象即为结果。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/new",
    "topics": [
      "prototypes",
      "functions",
      "this-binding"
    ]
  },
  {
    "id": 89,
    "type": "theoretical",
    "question": "默认情况下，obj instanceof C 检查什么？",
    "options": [
      "obj 是否由与 C 完全相同的源代码创建",
      "obj 是否有名为 prototype 的自有属性",
      "C 是否有名为 constructor 的自有属性",
      "C.prototype 是否出现在 obj 原型链的任意位置"
    ],
    "correctIndex": 3,
    "explanation": "普通的 instanceof 检查会遍历 obj 的原型链查找 C.prototype。原型关系可以被更改，因此该检查针对的是原型链而非创建历史。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/instanceof",
    "topics": [
      "prototypes",
      "operators"
    ]
  },
  {
    "id": 90,
    "type": "theoretical",
    "question": "类如何自定义 value instanceof MyClass 的结果？",
    "options": [
      "定义静态方法 [Symbol.hasInstance](value)",
      "定义名为 instanceof 的实例方法",
      "重写 Object.prototype.toString",
      "使该类不可扩展"
    ],
    "correctIndex": 0,
    "explanation": "当静态 Symbol.hasInstance 方法存在时，instanceof 会调用它。该方法接收左侧的值并返回一个布尔值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/hasInstance",
    "topics": [
      "classes",
      "prototypes",
      "symbols"
    ]
  },
  {
    "id": 91,
    "type": "theoretical",
    "question": "哪个属性描述符对象对 Object.defineProperty 是有效的？",
    "options": [
      "{ value: 1, get() { return 1; } }",
      "{ writable: true, set(v) { this.value = v; } }",
      "{ value: 1, writable: true, enumerable: true, configurable: true }",
      "{ get() { return 1; }, configurable: true, enumerable: true, writable: false }"
    ],
    "correctIndex": 2,
    "explanation": "常规的数据描述符可以定义 value、writable、enumerable 和 configurable。描述符不能把数据属性与 get 或 set 混用。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty",
    "topics": [
      "property-descriptors",
      "objects",
      "getters-setters"
    ]
  },
  {
    "id": 92,
    "type": "theoretical",
    "question": "一个已有的数据属性的 writable 设为 false。当严格模式代码对其赋值时会发生什么？",
    "options": [
      "该属性变为可配置",
      "抛出 TypeError",
      "在严格模式下赋值静默成功",
      "该属性被转换为 setter"
    ],
    "correctIndex": 1,
    "explanation": "不可写的数据属性不能被赋予新值。非严格模式会静默忽略该赋值，但严格模式会抛出 TypeError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty",
    "topics": [
      "property-descriptors",
      "strict-mode",
      "objects"
    ]
  },
  {
    "id": 93,
    "type": "theoretical",
    "question": "Object.keys(obj) 返回什么？",
    "options": [
      "所有自有属性，包括 symbol 键",
      "所有继承的字符串键",
      "仅不可枚举的自有字符串键",
      "由自有可枚举字符串键组成的数组"
    ],
    "correctIndex": 3,
    "explanation": "Object.keys 列出键为字符串的自有可枚举属性。它排除 symbol、继承属性和不可枚举属性。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/keys",
    "topics": [
      "objects",
      "property-descriptors"
    ]
  },
  {
    "id": 94,
    "type": "theoretical",
    "question": "如果属性描述符的 configurable 为 false、writable 为 true，哪种更改仍然允许？",
    "options": [
      "为该数据属性赋一个新值",
      "把 configurable 改为 true",
      "把 enumerable 改为 false",
      "把它转换为访问器"
    ],
    "correctIndex": 0,
    "explanation": "当 configurable 为 false、writable 为 true 时，仍可更改存储的值。需要可配置性的描述符更改（如更改可枚举性或转换为访问器）会被阻止。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty",
    "topics": [
      "property-descriptors",
      "objects"
    ]
  },
  {
    "id": 95,
    "type": "theoretical",
    "question": "一个访问器属性有 getter 但没有 setter。在严格模式下对其赋值会发生什么？",
    "options": [
      "该值被存储为一个新的数据属性",
      "getter 以被赋的值作为参数被调用",
      "抛出 TypeError",
      "该赋值总被静默忽略而不报错"
    ],
    "correctIndex": 2,
    "explanation": "没有 setter 的访问器无法接受赋值。严格模式下赋值会抛出 TypeError；非严格模式下则被忽略。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/get",
    "topics": [
      "getters-setters",
      "property-descriptors",
      "strict-mode"
    ]
  },
  {
    "id": 96,
    "type": "theoretical",
    "question": "一个访问器属性有 setter 但没有 getter。读取它的结果是什么？",
    "options": [
      "最后一次传给 setter 的值",
      "undefined",
      "setter 函数本身",
      "抛出 ReferenceError"
    ],
    "correctIndex": 1,
    "explanation": "读取访问器会调用其 getter。当不存在 getter 时，即使之前调用过 setter，读取结果也是 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/set",
    "topics": [
      "getters-setters",
      "property-descriptors"
    ]
  },
  {
    "id": 97,
    "type": "theoretical",
    "question": "给定 const proto = { get label() { return this.name; } }; const a = Object.create(proto); a.name = 'Ada'; a.label 是什么？",
    "options": [
      "undefined",
      "空字符串",
      "Ada",
      "抛出 TypeError"
    ],
    "correctIndex": 2,
    "explanation": "getter 以 a 作为接收者运行，因此 this.name 找到的是 a 上的自有属性。getter 并不绑定到定义它的对象。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this",
    "topics": [
      "getters-setters",
      "this-binding",
      "prototypes"
    ]
  },
  {
    "id": 98,
    "type": "theoretical",
    "question": "关于 Object.assign(target, source)，哪项说法是准确的？",
    "options": [
      "它既复制继承属性也复制自有属性",
      "它为每个嵌套对象创建深拷贝",
      "它忽略以 symbol 为键的属性",
      "它复制自有可枚举的字符串和 symbol 属性，且是浅拷贝"
    ],
    "correctIndex": 3,
    "explanation": "Object.assign 从 source 读取自有可枚举的字符串和 symbol 属性并写入 target。它是浅拷贝，并使用 Get 和 Set 操作，因此 getter 和 setter 可能会运行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/assign",
    "topics": [
      "objects",
      "getters-setters"
    ]
  },
  {
    "id": 99,
    "type": "theoretical",
    "question": "const copy = { ...obj } 的作用是什么？",
    "options": [
      "创建 obj 的深拷贝",
      "创建 obj 自有可枚举属性的浅拷贝",
      "创建一个原型相同但没有属性的对象",
      "除非 obj 是类实例，否则会抛出错误"
    ],
    "correctIndex": 1,
    "explanation": "对象展开会枚举自有可枚举属性并将它们定义在一个新的普通对象上。嵌套对象是共享的，因此拷贝是浅的。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Spread_syntax",
    "topics": [
      "spread-rest",
      "objects"
    ]
  },
  {
    "id": 100,
    "type": "theoretical",
    "question": "在 Object.freeze(obj) 之后，哪项说法是正确的？",
    "options": [
      "该对象不能新增或删除属性，其数据属性也不能被重写",
      "所有嵌套对象也被冻结",
      "所有数据属性都变为 getter",
      "对象的原型被移除"
    ],
    "correctIndex": 0,
    "explanation": "Object.freeze 使对象不可扩展，并把属性标记为不可配置和不可写。它是浅操作，因此属性引用的对象仍可改变。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze",
    "topics": [
      "property-descriptors",
      "objects"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Object.seal(obj) 阻止什么？",
    "options": [
      "对已有属性的所有赋值",
      "仅阻止访问继承属性",
      "添加或删除属性，并使已有属性不可配置",
      "所有更改，包括嵌套对象的修改"
    ],
    "correctIndex": 2,
    "explanation": "密封使对象不可扩展，并使已有属性不可配置。已有可写的数据属性仍可被赋值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/seal",
    "topics": [
      "property-descriptors",
      "objects"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Object.preventExtensions(obj) 的主要作用是什么？",
    "options": [
      "它阻止读取不存在的属性",
      "它使所有属性不可写",
      "它移除 obj 的原型",
      "它阻止添加新的自有属性"
    ],
    "correctIndex": 3,
    "explanation": "不可扩展的对象不能获得新的自有属性。当描述符允许时，已有属性仍可被修改或删除。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/preventExtensions",
    "topics": [
      "objects",
      "property-descriptors"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "哪个表达式用于测试属性是否存在于对象本身或其原型链的任意位置？",
    "options": [
      "'x' in obj",
      "Object.hasOwn(obj, 'x')",
      "Object.keys(obj).includes('x')",
      "obj.hasOwnProperty('x')"
    ],
    "correctIndex": 0,
    "explanation": "in 运算符会在整个原型链中检查属性键。Object.hasOwn 和 hasOwnProperty 调用只检查自有属性。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/in",
    "topics": [
      "prototypes",
      "operators",
      "objects"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "当 x 是可配置的自有属性时，delete obj.x 的作用是什么？",
    "options": [
      "它把 x 设为 null 但保留该属性",
      "它删除所有同名的继承属性",
      "它删除自有属性并返回 true",
      "它使 x 不可枚举"
    ],
    "correctIndex": 2,
    "explanation": "删除可配置的自有属性会把它从对象中移除。对于不可配置的属性，delete 会失败而不会删除它。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/delete",
    "topics": [
      "property-descriptors",
      "objects"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "for (const key in obj) 会枚举什么？",
    "options": [
      "仅自有的 symbol 键",
      "可枚举的字符串键，包括继承的键",
      "仅不可枚举的自有键",
      "仅定义在原型上的方法"
    ],
    "correctIndex": 1,
    "explanation": "for...in 循环会访问对象及其原型链上可枚举的字符串键。它不访问 symbol 键，继承的键可以用 Object.hasOwn 过滤掉。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for...in",
    "topics": [
      "objects",
      "prototypes",
      "property-descriptors"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Object.entries(obj) 返回什么？",
    "options": [
      "由所有自有 symbol 键组成的数组",
      "一个包含继承属性的对象",
      "不可枚举描述符的列表",
      "由自有可枚举的字符串键 [key, value] 对组成的数组"
    ],
    "correctIndex": 3,
    "explanation": "Object.entries 为键为字符串的自有可枚举属性返回由两个元素组成的数组。不包括 symbol 键和继承属性。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/entries",
    "topics": [
      "objects",
      "property-descriptors"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "哪个表达式能从 [['a', 1], ['b', 2]] 创建对象？",
    "options": [
      "Object.fromEntries([['a', 1], ['b', 2]])",
      "Object.entries([['a', 1], ['b', 2]])",
      "Object.assign([['a', 1], ['b', 2]])",
      "Object.create([['a', 1], ['b', 2]])"
    ],
    "correctIndex": 0,
    "explanation": "Object.fromEntries 把键值对的可迭代对象转换为新对象。对于字符串键的数据，它是 Object.entries 的逆操作。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/fromEntries",
    "topics": [
      "objects",
      "arrays"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "如何创建一个没有继承属性或方法的对象？",
    "options": [
      "调用 Object.freeze({})",
      "使用空对象字面量并删除 Object.prototype",
      "使用 Object.create(null)",
      "使用 Object.seal(null)"
    ],
    "correctIndex": 2,
    "explanation": "Object.create(null) 把内部原型设为 null，因此新对象没有 Object.prototype 上的方法（如 toString）。它常用于安全的查找表。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/create",
    "topics": [
      "prototypes",
      "objects"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "当方括号表示法使用 obj[1] 时，使用的是什么属性键？",
    "options": [
      "数字 1，不进行转换",
      "字符串 '1'",
      "名为 1 的 symbol",
      "两个键，一个数字键和一个字符串键"
    ],
    "correctIndex": 1,
    "explanation": "属性键必须是字符串或 symbol。数字表达式在查找前会转换为字符串，因此 obj[1] 访问的是与 obj['1'] 相同的键。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Property_accessors",
    "topics": [
      "objects",
      "coercion"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "当 obj.profile 为 null 时，obj?.profile?.name 的结果是什么？",
    "options": [
      "TypeError",
      "null",
      "空对象",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "当点号前的值为 null 或 undefined 时，可选链会短路返回 undefined。它可防止后续属性访问抛出异常。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining",
      "objects"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "在非严格模式代码中，普通函数以 f() 而非对象方法的形式调用时，其中的 this 是什么？",
    "options": [
      "globalThis",
      "undefined",
      "函数对象 f",
      "一个新创建的空对象"
    ],
    "correctIndex": 0,
    "explanation": "普通调用不提供接收者。非严格模式下 this 默认为全局对象，而严格模式下为 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this",
    "topics": [
      "this-binding",
      "functions",
      "strict-mode"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "当 method 是普通函数时，obj.method() 中的 this 是什么？",
    "options": [
      "全局对象",
      "始终为 undefined",
      "作为调用接收者的对象 obj",
      "函数本身"
    ],
    "correctIndex": 2,
    "explanation": "成员调用语法把点号前的值作为接收者。函数定义在哪里不会改变该接收者。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this",
    "topics": [
      "this-binding",
      "functions",
      "objects"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "在 const m = obj.method 之后，严格模式下 m() 会怎样？",
    "options": [
      "它会自动以 obj 作为 this 调用",
      "由于接收者丢失，调用时 this 为 undefined",
      "它会抛出错误，因为方法不能被分离",
      "它把 this 绑定到全局对象"
    ],
    "correctIndex": 1,
    "explanation": "函数并不永久绑定到存储它的对象。作为普通函数调用时不提供接收者，因此严格模式下 this 的值为 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this",
    "topics": [
      "this-binding",
      "functions",
      "strict-mode"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "哪个调用会以 ctx 作为 this 调用 fn，并把 1 和 2 作为单独的参数传入？",
    "options": [
      "fn(ctx, 1, 2)",
      "fn.apply(ctx, 1, 2)",
      "fn.bind(1, 2, ctx)",
      "fn.call(ctx, 1, 2)"
    ],
    "correctIndex": 3,
    "explanation": "Function.prototype.call 先接收 this 值，然后逐个接收参数。Function.prototype.apply 则以类数组对象的形式接收参数。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/call",
    "topics": [
      "this-binding",
      "functions"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "哪个表达式把数组 [1, 2] 作为单独的参数传入，并以 ctx 作为 this？",
    "options": [
      "fn.apply(ctx, [1, 2])",
      "fn.call(ctx, [1, 2])",
      "fn.bind([1, 2])",
      "fn(ctx, [1, 2])"
    ],
    "correctIndex": 0,
    "explanation": "Function.prototype.apply 把第二个参数用作调用参数的类数组列表。以 ctx 为第一个参数时，效果等同于以 ctx 作为 this、参数 1 和 2 调用 fn。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/apply",
    "topics": [
      "this-binding",
      "functions"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "const g = fn.bind(ctx, 1) 创建了什么？",
    "options": [
      "一个行为与 fn 完全相同的别名",
      "ctx 的一个绑定副本",
      "一个新函数，其 this 固定为 ctx，并预置 1 作为第一个参数",
      "一个解析为 fn 结果的 Promise"
    ],
    "correctIndex": 2,
    "explanation": "bind 返回一个 this 值固定、并可预置参数的新函数。之后传给 g 的参数会追加在绑定参数之后。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/bind",
    "topics": [
      "this-binding",
      "functions"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "当绑定函数用 new 调用时，哪项说法是准确的？",
    "options": [
      "绑定的 this 值仍被用作实例",
      "新创建的对象被用作 this，但预置参数仍然生效",
      "该调用总抛出 TypeError",
      "所有绑定参数都被丢弃"
    ],
    "correctIndex": 1,
    "explanation": "构造绑定函数时会忽略绑定的 this 值，使用新实例。绑定参数列表仍会前置到构造函数参数之前。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/bind",
    "topics": [
      "this-binding",
      "functions",
      "prototypes"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "关于类声明，哪项说法是准确的？",
    "options": [
      "它们只是伪装的函数声明",
      "它们在进入作用域时、任何代码运行前就已初始化",
      "它们可以像普通函数一样不用 new 就调用",
      "它们是块级作用域的，在声明被求值前处于未初始化状态"
    ],
    "correctIndex": 3,
    "explanation": "类声明创建块级作用域的绑定，直到求值到达声明处才会初始化。提前访问该绑定会抛出 ReferenceError，不用 new 调用类会抛出 TypeError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/class",
    "topics": [
      "classes",
      "scope",
      "hoisting"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "用 class 语法定义的普通实例方法存储在哪里？",
    "options": [
      "作为每个实例的可枚举自有属性",
      "在类的原型对象上，且不可枚举",
      "仅在构造函数闭包中",
      "作为类构造函数的静态属性"
    ],
    "correctIndex": 1,
    "explanation": "类体中的方法被安装在 ClassName.prototype 上，且不可枚举。实例通过原型链找到它们，而不是各自持有一份方法副本。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes",
    "topics": [
      "classes",
      "prototypes"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "基类构造函数返回 42。new C() 的结果是什么？",
    "options": [
      "42",
      "抛出 TypeError",
      "正常创建的 C 实例，因为构造函数返回原始值会被忽略",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "对于基类构造函数，返回对象会覆盖新创建的实例。返回原始值会被忽略，因此产生的是正常的实例。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/constructor",
    "topics": [
      "classes",
      "functions"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "为什么派生类的构造函数必须在使用 this 之前调用 super()？",
    "options": [
      "这只是风格规则，没有运行时影响",
      "基类构造函数必须初始化 this，提前读取它会抛出 ReferenceError",
      "它把静态字段复制到实例中",
      "它创建类的原型对象"
    ],
    "correctIndex": 1,
    "explanation": "派生构造函数中的 this 值由父类的构造过程初始化。在 super() 之前访问它会抛出 ReferenceError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/super",
    "topics": [
      "classes",
      "inheritance",
      "this-binding"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "类的公有实例字段是在什么时候添加的？",
    "options": [
      "在类定义时作为构造函数的属性添加",
      "仅在 getter 首次读取它们时",
      "在原型链被删除之后",
      "在基类构造函数体运行之前，或在派生类中 super() 返回之后立即添加"
    ],
    "correctIndex": 3,
    "explanation": "每个实例会在相应的构造时点获得自己的字段属性。字段初始化器按实例分别求值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/Public_class_fields",
    "topics": [
      "classes",
      "objects"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "关于用 #name 声明的私有字段，哪项说法是准确的？",
    "options": [
      "它们是名称被隐藏的普通字符串属性",
      "它们会出现在 Object.getOwnPropertyNames 中",
      "它们是由语法强制的私有名称，只能在声明它们的类内部访问",
      "它们作为可枚举属性被继承"
    ],
    "correctIndex": 2,
    "explanation": "私有字段不是普通属性，无法通过字符串键访问。JavaScript 通过品牌检查来强制访问限制，因此声明类外部的代码无法读写它们。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/Private_elements",
    "topics": [
      "classes",
      "objects"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "关于类的静态成员，哪项说法是准确的？",
    "options": [
      "它们是类构造函数的属性，可通过静态继承在子类中访问",
      "它们在构造时被复制到每个实例上",
      "它们仅在其他静态方法内部可用",
      "它们必须用 #name 声明"
    ],
    "correctIndex": 0,
    "explanation": "静态方法或字段是类构造函数的成员，而非实例的成员。由于 extends 通过原型链把子类构造函数链接到基类构造函数，静态成员会被继承。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/static",
    "topics": [
      "classes",
      "inheritance",
      "prototypes"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "ES 模块中的顶层绑定是如何作用域化的？",
    "options": [
      "它们总会成为 globalThis 的属性",
      "它们位于模块作用域中，除非显式暴露，否则不是全局的",
      "它们仅在 import 语句内部局部有效",
      "它们与页面上的每个传统脚本共享同一个作用域"
    ],
    "correctIndex": 1,
    "explanation": "每个 ES 模块都有自己独立的作用域。绑定必须导出才能被其他地方导入，导入模块并不会把它们放入全局作用域。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "modules",
      "scope"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "一个模块包含 export const limit = 10。哪条 import 语句能正确读取它？",
    "options": [
      "import limit from './config.js';",
      "import { limit: 10 } from './config.js';",
      "import limit = require('./config.js');",
      "import { limit } from './config.js';"
    ],
    "correctIndex": 3,
    "explanation": "具名导出用花括号和导出的名称导入。默认导入使用不同的语法，不能匹配名为 limit 的具名导出。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/import",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "一个模块有 export default class User。哪项说法是准确的？",
    "options": [
      "导入模块可以为默认绑定选择任意本地名称",
      "导入必须写成从该模块 import { User }",
      "默认导出不能是类",
      "默认类只能被同一文件夹中的模块导入"
    ],
    "correctIndex": 0,
    "explanation": "默认导出不用花括号导入，本地名称由导入方决定。相比之下，具名导出要按导出的名称匹配。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/export",
    "topics": [
      "modules",
      "classes"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "import * as api from './api.js' 创建了什么？",
    "options": [
      "每个导出值的深拷贝",
      "一个模块命名空间对象，其属性暴露具名导出",
      "一个可调用来运行模块的函数",
      "一个名为 api 的全局变量"
    ],
    "correctIndex": 1,
    "explanation": "命名空间导入会创建一个对象，其属性对应导出的绑定。这些属性是实时导出值的只读视图，而非拷贝的值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/import",
    "topics": [
      "modules",
      "objects"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "import('./report.js') 返回什么？",
    "options": [
      "模块的源代码文本",
      "一个同步导出模块的函数",
      "undefined，因为 import 只是声明",
      "一个解析为模块命名空间对象的 Promise"
    ],
    "correctIndex": 3,
    "explanation": "动态 import 是一个异步加载模块的表达式。它返回一个 Promise，其解析值为模块命名空间对象。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/import",
    "topics": [
      "modules",
      "promises"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "在 ES 模块内部，import.meta.url 提供什么？",
    "options": [
      "宿主提供的当前模块的 URL",
      "仅第一个被导入模块的 URL",
      "默认导出的值",
      "指向模块命名空间对象的 Promise"
    ],
    "correctIndex": 0,
    "explanation": "import.meta 仅在模块中可用，用于暴露宿主提供的元数据。浏览器把 url 设为加载该模块所用的 URL。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/import.meta",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "哪一组名称表示 Promise 在其生命周期中可以处于的三种状态？",
    "options": [
      "fulfilled、rejected、canceled",
      "pending、resolved、completed",
      "pending、fulfilled、rejected",
      "idle、running、done"
    ],
    "correctIndex": 2,
    "explanation": "Promise 一开始就处于 pending 状态，最终变为 fulfilled 或 rejected。一旦不再是 pending，就称为 settled，但 settled 只是一个统称，并不是第三种状态。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "在 promise.then(onFulfilled, onRejected) 中，当 promise 被拒绝时哪个回调会执行？",
    "options": [
      "onRejected",
      "onFulfilled",
      "finally",
      "catch"
    ],
    "correctIndex": 0,
    "explanation": "then 的第二个参数是拒绝处理函数。第一个参数只在 promise 兑现时调用。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/then",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": ".then 兑现处理函数返回的值会怎样？",
    "options": [
      "它会改变原 promise 的值",
      "它被忽略",
      "它总会被转换为 undefined",
      "它成为 .then 返回的 promise 的兑现值"
    ],
    "correctIndex": 3,
    "explanation": ".then 返回的 promise 会采用处理函数的结果。如果处理函数返回另一个 promise，链式 promise 会等待并采用该 promise 的结果。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/then",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Promise.all 什么时候会拒绝？",
    "options": [
      "只有在所有输入的 promise 都拒绝之后",
      "只要任一输入的 promise 拒绝就立即拒绝，并使用该拒绝原因",
      "在所有输入都敲定后，以 AggregateError 拒绝",
      "永远不会，因为它总是等待兑现"
    ],
    "correctIndex": 1,
    "explanation": "Promise.all 会在任一输入 promise 拒绝时立即拒绝，并使用该拒绝原因。其他操作可能仍会继续，但组合后的 promise 已经被拒绝。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "什么决定了 Promise.race 的结果？",
    "options": [
      "第一个兑现的输入 promise",
      "索引最小的输入 promise",
      "第一个敲定的输入 promise，无论兑现还是拒绝",
      "最后一个敲定的输入 promise"
    ],
    "correctIndex": 2,
    "explanation": "Promise.race 的结果取决于第一个敲定的输入 promise。如果这第一次敲定是拒绝，那么 race 的 promise 也会拒绝。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/race",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "在所有输入完成后，Promise.allSettled 会提供什么？",
    "options": [
      "一个由结果对象组成的数组，其 status 为 fulfilled 或 rejected",
      "只有第一个拒绝原因",
      "一个包含所有原因的 AggregateError",
      "一个表示所有 promise 是否都兑现的布尔值"
    ],
    "correctIndex": 0,
    "explanation": "Promise.allSettled 在每个输入都敲定后兑现，并同时包含成功和失败的结果。输入的拒绝会作为结果对象报告，而不会让组合 promise 拒绝。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "当 Promise.any 接收到的 promise 全部拒绝时会怎样？",
    "options": [
      "它以 undefined 兑现",
      "它立即以第一个拒绝原因拒绝",
      "它的行为与 Promise.race 完全相同",
      "它以包含所有拒绝原因的 AggregateError 拒绝"
    ],
    "correctIndex": 3,
    "explanation": "Promise.any 以第一个兑现的输入 promise 的结果兑现。只有当所有输入都拒绝时它才会拒绝，并报告一个 AggregateError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/any",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "哪项描述最准确地说明了 promise.catch(onRejected)？",
    "options": [
      "它只对已经被拒绝的 promise 有效",
      "它注册一个拒绝处理函数并返回一个新的 promise，因此恢复后链条可以继续执行",
      "它会移除链上所有之前的处理函数",
      "它会把每次拒绝转换为同步抛出"
    ],
    "correctIndex": 1,
    "explanation": "catch 是只带拒绝处理函数的 then 的简写。它返回一个新的 promise，因此在处理函数中返回一个值可以让链条恢复。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/catch",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "关于 Promise.prototype.finally，哪项是正确的？",
    "options": [
      "它以兑现值作为参数",
      "它只在 promise 兑现时运行",
      "它在 promise 敲定时运行，通常保留原有结果",
      "它总是把拒绝转换为兑现"
    ],
    "correctIndex": 2,
    "explanation": "无论 promise 兑现还是拒绝，finally 都会在敲定后运行。除非回调抛出异常，或返回一个拒绝或一直 pending 的 promise，否则它会原样传递原有结果。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/finally",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "当 await 的操作数不是 Promise 值时，它会做什么？",
    "options": [
      "它在异步恢复后以该值继续执行，无需等待 promise 敲定",
      "它抛出 TypeError",
      "它永远等待",
      "它把该值转换为一个被拒绝的 promise"
    ],
    "correctIndex": 0,
    "explanation": "await 会把操作数当作已兑现的 promise，然后暂停 async 函数。函数会在微任务中以该值作为 await 的结果恢复执行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "promises",
      "microtasks"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "当 async 函数抛出错误时会发生什么？",
    "options": [
      "错误被忽略",
      "错误立即被打印，执行继续",
      "函数返回 undefined",
      "函数返回的 promise 会拒绝，等待它的调用方会看到一个抛出的错误"
    ],
    "correctIndex": 3,
    "explanation": "在 async 函数内部，抛出的错误会走 promise 拒绝的路径。await 表达式会把该拒绝在调用处重新转换为抛出。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "包围在 await 表达式外的 try/catch 块会捕获什么？",
    "options": [
      "只捕获源文件中的语法错误",
      "捕获被 await 的 promise 的拒绝，以及 try 块内的同步抛出",
      "只捕获 setTimeout 回调抛出的错误",
      "什么都不捕获，因为 await 不能用在 try 块中"
    ],
    "correctIndex": 1,
    "explanation": "当 await 收到一个被拒绝的 promise 时，它会在该行抛出拒绝原因。外层的 catch 也能捕获 await 之前或之后抛出的同步错误。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/try...catch",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "在经典脚本中，如果在 async 函数外使用 await 会发生什么？",
    "options": [
      "它返回 undefined",
      "它暂停整个脚本，直到某个 promise 敲定",
      "这是一个 SyntaxError；顶层 await 只在模块中可用",
      "它自动创建一个全局 promise"
    ],
    "correctIndex": 2,
    "explanation": "除非代码是支持顶层 await 的模块，否则 await 关键字只在 async 函数内有效。经典脚本不能在顶层使用 await。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "modules"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "如何让两个独立的异步操作并发运行？",
    "options": [
      "同时启动两个 promise，并对它们 await Promise.all",
      "先 await 第一个 promise，再启动第二个",
      "把两个调用都包在 finally 块中",
      "对两个 promise 调用 JSON.stringify"
    ],
    "correctIndex": 0,
    "explanation": "在启动下一个操作前先 await 每个操作，会使总时间大致等于各延迟之和。Promise.all 会同时启动它们并等待最慢的那个。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
    "topics": [
      "promises",
      "async-await"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "如果 Promise.all 中的一个 promise 被拒绝，其他操作会被取消吗？",
    "options": [
      "会，JavaScript 会自动取消列表中的每个 promise",
      "会，但只取消用 fetch 创建的 promise",
      "不会，但因为事件循环停止，它们会立即停止运行",
      "不会，Promise.all 停止等待，但其他操作仍可继续"
    ],
    "correctIndex": 3,
    "explanation": "一旦某个输入拒绝，Promise.all 就停止等待，但它不会取消其他 promise。这些操作中的副作用仍可能发生。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "setTimeout(() => console.log('timeout'), 0); Promise.resolve().then(() => console.log('promise')); console.log('sync'); 的日志顺序是什么？",
    "options": [
      "timeout、promise、sync",
      "sync、promise、timeout",
      "promise、sync、timeout",
      "sync、timeout、promise"
    ],
    "correctIndex": 1,
    "explanation": "当前脚本先输出 sync。Promise 回调是微任务，会在 setTimeout 任务之前运行，因此接着输出 promise，最后输出 timeout。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Event_loop",
    "topics": [
      "event-loop",
      "microtasks",
      "timers"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "queueMicrotask(callback) 的作用是什么？",
    "options": [
      "在所有渲染之后的下一个宏任务中运行回调",
      "在当前函数继续执行前立即运行回调",
      "把回调加入微任务队列",
      "为该回调创建一个新的 Web Worker"
    ],
    "correctIndex": 2,
    "explanation": "queueMicrotask 会把一个微任务排入微任务队列。它会在当前调用栈清空后、任务队列中的下一个任务之前运行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/queueMicrotask",
    "topics": [
      "microtasks",
      "event-loop"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "一个任务完成后，事件循环如何处理微任务？",
    "options": [
      "在取下一个任务前清空微任务队列",
      "在页面关闭前一直忽略微任务",
      "在任何微任务之前先运行所有定时器",
      "只运行一个微任务，然后立即渲染"
    ],
    "correctIndex": 0,
    "explanation": "当调用栈为空时，事件循环会执行一个任务，然后清空微任务队列。由其他微任务排入的微任务也会在下一个任务之前运行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Event_loop",
    "topics": [
      "event-loop",
      "microtasks"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "在 setTimeout(callback, 0) 中，延迟为 0 意味着什么？",
    "options": [
      "回调在当前脚本结束前运行",
      "回调同步运行",
      "回调永远不会运行",
      "回调被安排到未来的任务中，最小延迟约为零毫秒"
    ],
    "correctIndex": 3,
    "explanation": "零延迟并不意味着立即执行。回调会作为未来的任务排队，只有当前调用栈和待处理的微任务完成后才能运行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/setTimeout",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "关于 setInterval，哪项说法是准确的？",
    "options": [
      "即使主线程繁忙，它也会准时运行回调",
      "它按指定的延迟反复将回调排队，并返回一个 interval id",
      "它只在延迟后运行一次回调",
      "它只能在 async 函数内使用"
    ],
    "correctIndex": 1,
    "explanation": "setInterval 会按指定的延迟反复将回调排队，但只有调用栈空闲时回调才能运行。它返回一个 interval id，可传给 clearInterval。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/setInterval",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 151,
    "type": "theoretical",
    "question": "如果一个微任务又排入另一个微任务，第二个微任务何时运行？",
    "options": [
      "在下一个定时器任务之后",
      "仅在下一次浏览器渲染之后",
      "在下一个任务之前，同一次微任务清空过程中",
      "永远不会，因为微任务不能排入微任务"
    ],
    "correctIndex": 2,
    "explanation": "事件循环会持续清空微任务队列，直到队列为空。因此，由微任务排入的另一个微任务会在下一个任务开始前运行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Event_loop",
    "topics": [
      "microtasks",
      "event-loop"
    ]
  },
  {
    "id": 152,
    "type": "theoretical",
    "question": "为什么在浏览器中做动画时首选 requestAnimationFrame？",
    "options": [
      "它在下一次重绘前运行，并与显示器刷新同步",
      "它总是在所有同步代码之前完成",
      "它完全绕过事件循环",
      "它保证网络请求先完成"
    ],
    "correctIndex": 0,
    "explanation": "requestAnimationFrame 会把回调安排在下一次浏览器重绘前，并与显示器刷新率同步。setTimeout 的延迟与渲染无关。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/requestAnimationFrame",
    "topics": [
      "event-loop",
      "performance"
    ]
  },
  {
    "id": 153,
    "type": "theoretical",
    "question": "调用生成器函数时会发生什么？",
    "options": [
      "它的整个函数体立即运行",
      "它返回第一个 yield 的值",
      "除非传入一个值，否则它会抛出错误",
      "它返回一个生成器对象，直到调用 next 才会运行函数体"
    ],
    "correctIndex": 3,
    "explanation": "调用生成器函数会创建一个生成器对象。函数体只在调用 next 时开始执行，并在每个 yield 处暂停。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator",
    "topics": [
      "generators"
    ]
  },
  {
    "id": 154,
    "type": "theoretical",
    "question": "哪项描述最准确地说明了生成器中的 yield？",
    "options": [
      "它永久删除生成器函数",
      "它暂停执行并返回一个值，之后的 next 调用可以把一个值传回",
      "它自动创建一个新的 Promise",
      "它退出生成器而不产生值"
    ],
    "correctIndex": 1,
    "explanation": "yield 表达式会暂停生成器并向调用方提供一个值。之后 next 调用传入的值会成为该暂停处 yield 表达式的结果。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/yield",
    "topics": [
      "generators"
    ]
  },
  {
    "id": 155,
    "type": "theoretical",
    "question": "在生成器内部，yield* 的作用是什么？",
    "options": [
      "只产出可迭代对象的最终值",
      "把生成器转换为 async 函数",
      "委托给另一个可迭代对象，转发其产出的值和最终返回值",
      "创建生成器对象的浅拷贝"
    ],
    "correctIndex": 2,
    "explanation": "yield* 会在生成器内部迭代另一个可迭代对象。该对象产出的值会经由外层生成器产出，其返回值成为 yield* 的结果。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/yield*",
    "topics": [
      "generators",
      "iterators"
    ]
  },
  {
    "id": 156,
    "type": "theoretical",
    "question": "for...of 循环如何消费生成器？",
    "options": [
      "它反复调用 next，直到迭代器结果的 done 为 true",
      "它像数组一样对生成器进行索引",
      "它在循环开始前就把生成器函数体运行完",
      "它只读取生成器的返回值"
    ],
    "correctIndex": 0,
    "explanation": "生成器遵循迭代器协议，因此 for...of 每次迭代都会调用 next。当迭代器结果的 done 为 true 时，循环停止。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for...of",
    "topics": [
      "generators",
      "iterators"
    ]
  },
  {
    "id": 157,
    "type": "theoretical",
    "question": "对暂停的生成器调用 return 时会发生什么？",
    "options": [
      "生成器从头重新开始",
      "除非 done 为 true，否则生成器忽略该调用",
      "它抛出 SyntaxError",
      "它在运行所有生效的 finally 块后关闭生成器"
    ],
    "correctIndex": 3,
    "explanation": "调用 return 会结束生成器，并执行诸如生效的 finally 块之类的清理代码。之后的 next 调用会报告生成器已结束。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator/return",
    "topics": [
      "generators"
    ]
  },
  {
    "id": 158,
    "type": "theoretical",
    "question": "为什么生成器常被称为一次性的？",
    "options": [
      "它一生只能用一个参数调用",
      "耗尽之后，next 返回 done true，而不是重新播放值",
      "它只能在一个函数作用域内工作",
      "它不能存储局部变量"
    ],
    "correctIndex": 1,
    "explanation": "生成器实例会在函数体中推进并保留内部位置。一旦耗尽，它不会自动重新开始。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator/next",
    "topics": [
      "generators",
      "iterators"
    ]
  },
  {
    "id": 159,
    "type": "theoretical",
    "question": "调用异步生成器函数会返回什么？",
    "options": [
      "一个由 promise 组成的普通数组",
      "一个包含所有值的已兑现 promise",
      "一个异步迭代器，其 next 方法返回迭代器结果的 promise",
      "一个在每个 yield 处拒绝的同步生成器"
    ],
    "correctIndex": 2,
    "explanation": "调用异步生成器函数会返回一个异步迭代器。它的 next 方法返回一个 promise，该 promise 会兑现为迭代器结果对象。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function*",
    "topics": [
      "generators",
      "async-iteration"
    ]
  },
  {
    "id": 160,
    "type": "theoretical",
    "question": "for await...of 的作用是什么？",
    "options": [
      "迭代异步可迭代对象，并 await 每次 next 的结果",
      "等到所有浏览器任务完成后才开始循环",
      "把同步数组转换为生成器",
      "只有所有 promise 都拒绝时才运行循环体"
    ],
    "correctIndex": 0,
    "explanation": "for await...of 用于消费异步可迭代对象。它 await 迭代器返回的每个 promise，并把结果值绑定到循环变量。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for-await...of",
    "topics": [
      "async-iteration",
      "async-await"
    ]
  },
  {
    "id": 161,
    "type": "theoretical",
    "question": "哪个众所周知的符号（well-known symbol）把对象标记为异步可迭代？",
    "options": [
      "Symbol.iterator",
      "Symbol.toPrimitive",
      "Symbol.hasInstance",
      "Symbol.asyncIterator"
    ],
    "correctIndex": 3,
    "explanation": "异步可迭代对象提供一个以 Symbol.asyncIterator 为键的方法。该方法返回一个供 for await...of 使用的异步迭代器。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/asyncIterator",
    "topics": [
      "async-iteration",
      "symbols"
    ]
  },
  {
    "id": 162,
    "type": "theoretical",
    "question": "异步生成器函数内允许使用什么？",
    "options": [
      "只能使用同步的 yield 语句",
      "await 表达式以及能随时间产出一个个值的 yield",
      "不能使用 await，因为生成器是同步的",
      "只能使用带 promise 值的 return 语句"
    ],
    "correctIndex": 1,
    "explanation": "异步生成器可以在函数体中 await promise，并随时间逐个产出值。每次 next 调用都会等待生成器产生下一个迭代器结果。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function*",
    "topics": [
      "generators",
      "async-iteration",
      "async-await"
    ]
  },
  {
    "id": 163,
    "type": "theoretical",
    "question": "异步迭代器的 next 方法与同步迭代器的 next 方法有何不同？",
    "options": [
      "它无法报告 done",
      "它只能调用一次",
      "它返回一个关于迭代器结果的 promise，而不是直接返回结果",
      "迭代器耗尽时它总是抛出错误"
    ],
    "correctIndex": 2,
    "explanation": "同步 next 调用会立即返回迭代器结果对象。异步 next 调用返回一个 promise，该 promise 会兑现为这类对象。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Iteration_protocols",
    "topics": [
      "async-iteration",
      "iterators"
    ]
  },
  {
    "id": 164,
    "type": "theoretical",
    "question": "如何取消正在进行中的 fetch 请求？",
    "options": [
      "把 AbortController 的 signal 传给 fetch，并在控制器上调用 abort",
      "在 fetch 的 promise 上调用 Promise.cancel",
      "把 fetch.timeout 设为零",
      "在附加到响应的 then 处理函数中抛出错误"
    ],
    "correctIndex": 0,
    "explanation": "把 controller.signal 传给 fetch 会将请求与控制器关联。在浏览器中调用 abort 会让 fetch 的 promise 以一个 AbortError DOMException 拒绝。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortController",
    "topics": [
      "fetch",
      "abort-controller"
    ]
  },
  {
    "id": 165,
    "type": "theoretical",
    "question": "在控制器上调用 abort 后，AbortSignal 具有什么特点？",
    "options": [
      "它的 aborted 属性变为 false",
      "可以通过调用 reset 重新使用",
      "它会自动兑现页面中的所有 promise",
      "它的 aborted 属性为 true，且该 signal 无法重置"
    ],
    "correctIndex": 3,
    "explanation": "被中止的 signal 在其整个生命周期内保持中止状态。监听器可以对 abort 事件作出反应，但 signal 无法回到未中止状态。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortSignal",
    "topics": [
      "abort-controller"
    ]
  },
  {
    "id": 166,
    "type": "theoretical",
    "question": "Response.ok 表示什么？",
    "options": [
      "响应体已经被读取",
      "HTTP 状态码在 200 到 299 之间",
      "fetch 从不使用 HTTPS",
      "响应来自浏览器缓存"
    ],
    "correctIndex": 1,
    "explanation": "状态码在 200 到 299 之间时，Response.ok 为 true。fetch 只在网络或请求失败时拒绝 promise，因此 404 和 500 响应仍会兑现。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Response/ok",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 167,
    "type": "theoretical",
    "question": "response.json() 返回什么？",
    "options": [
      "原始响应体组成的字符串",
      "一个 Headers 对象",
      "一个兑现为解析后 JSON 值的 promise",
      "该请求的 AbortSignal"
    ],
    "correctIndex": 2,
    "explanation": "json 方法以 JSON 形式读取响应体并返回一个 promise。await 它即可得到解析后的 JavaScript 值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Response/json",
    "topics": [
      "fetch",
      "json",
      "promises"
    ]
  },
  {
    "id": 168,
    "type": "theoretical",
    "question": "关于 fetch 的 Headers 对象，哪项说法是准确的？",
    "options": [
      "标头字段名被规范化为小写",
      "标头名称在所有情况下都区分大小写",
      "标头只能读取，不能设置",
      "Headers 只存储响应状态码"
    ],
    "correctIndex": 0,
    "explanation": "Headers 会把标头字段名规范化为小写，并提供 get、set、has 等方法。出于安全原因，某些标头会受到浏览器限制。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Headers",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 169,
    "type": "theoretical",
    "question": "什么时候 promise 拒绝会被视为未处理？",
    "options": [
      "promise 一创建就被视为未处理",
      "只有当它以 Error 对象拒绝时",
      "只有当 promise 在 setTimeout 内创建时",
      "当微任务检查点结束时仍未附加拒绝处理函数"
    ],
    "correctIndex": 3,
    "explanation": "微任务检查点结束时仍没有处理函数的拒绝会被视为未处理。浏览器可以触发 unhandledrejection 事件，而运行时可能发出警告或终止程序。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/unhandledrejection_event",
    "topics": [
      "promises",
      "error-handling",
      "microtasks"
    ]
  },
  {
    "id": 170,
    "type": "theoretical",
    "question": "PromiseRejectionEvent 上通常有哪些字段？",
    "options": [
      "status 和 body",
      "promise 和 reason",
      "target 和 intervalId",
      "signal 和 aborted"
    ],
    "correctIndex": 1,
    "explanation": "unhandledrejection 事件对象把被拒绝的 promise 暴露为 promise，把拒绝值暴露为 reason。这些字段有助于日志记录或集中恢复。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/PromiseRejectionEvent",
    "topics": [
      "promises",
      "error-handling",
      "events"
    ]
  },
  {
    "id": 171,
    "type": "theoretical",
    "question": "在浏览器中，对 unhandledrejection 事件调用 preventDefault 会怎样？",
    "options": [
      "取消原始 promise",
      "把拒绝转换为已兑现的 promise",
      "把该拒绝标记为已处理，并可抑制默认的错误报告",
      "重新启动被拒绝的操作"
    ],
    "correctIndex": 2,
    "explanation": "对 unhandledrejection 事件调用 preventDefault 会告诉浏览器该拒绝已被处理。这可以抑制针对该拒绝的默认错误报告。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/unhandledrejection_event",
    "topics": [
      "events",
      "error-handling",
      "promises"
    ]
  },
  {
    "id": 172,
    "type": "theoretical",
    "question": "为什么给 Promise.reject(reason) 附加 catch 可以避免未处理拒绝警告？",
    "options": [
      "被拒绝的 promise 现在有了拒绝处理函数",
      "拒绝原因被删除",
      "catch 把 promise 状态改为 pending",
      "事件循环会忽略 catch 之后的所有 promise"
    ],
    "correctIndex": 0,
    "explanation": "附加拒绝处理函数会把该拒绝标记为已处理。catch 回调接收拒绝原因，并可以返回一个值来恢复链条。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/catch",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 173,
    "type": "theoretical",
    "question": "当传入 thenable 时，Promise.resolve 会怎么做？",
    "options": [
      "把 thenable 作为兑现值包装起来，而不调用它",
      "以 TypeError 拒绝",
      "忽略 thenable，并以 undefined 兑现",
      "通过调用其 then 方法采用 thenable 的最终状态"
    ],
    "correctIndex": 3,
    "explanation": "Promise 的同化会调用 thenable 的 then 方法，并跟随其最终的敲定结果。这使原生 promise 能与其他 promise 实现互操作。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/resolve",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 174,
    "type": "theoretical",
    "question": "为什么 promise 最终不能以另一个 promise 作为兑现值？",
    "options": [
      "promise 不能存储对象值",
      "解析过程会采用 promise 或 thenable，因此外层 promise 会镜像其最终状态",
      "已兑现的 promise 必须始终包含 undefined",
      "JavaScript 会把 promise 转换为数字"
    ],
    "correctIndex": 1,
    "explanation": "经过同化后，promise 只能以非 promise 值兑现。如果解析值是 promise 或 thenable，外层 promise 会等待并镜像其最终状态。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/resolve",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 175,
    "type": "theoretical",
    "question": ".then 回调何时被调用？",
    "options": [
      "在 promise 敲定的那一刻同步调用",
      "只在下一个定时器触发后",
      "作为微任务，在当前同步代码执行完之后",
      "只在页面重新加载时"
    ],
    "correctIndex": 2,
    "explanation": "promise 敲定后会把其响应回调排入微任务队列。即使 promise 早已敲定，.then 也不会同步调用处理函数。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/then",
    "topics": [
      "promises",
      "microtasks"
    ]
  },
  {
    "id": 176,
    "type": "theoretical",
    "question": "什么是 thenable？",
    "options": [
      "具有可调用的 then 方法的对象",
      "只能拒绝的 promise",
      "由 setTimeout 安排的函数",
      "一种特殊的生成器迭代器"
    ],
    "correctIndex": 0,
    "explanation": "thenable 是任何具有可调用 then 方法的对象。Promise 解析和 await 都会通过跟随该方法来同化 thenable。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/resolve",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 177,
    "type": "theoretical",
    "question": "如果 onFulfilled 处理函数抛出错误会怎样？",
    "options": [
      "错误被忽略",
      "原始 promise 永远保持 pending",
      "错误被传递给 setTimeout",
      ".then 返回的 promise 会拒绝，下游 catch 处理函数可以接收到它"
    ],
    "correctIndex": 3,
    "explanation": "promise 响应中的抛出会被捕获为 .then 返回 promise 的拒绝。它不会同步抛到周围的代码中。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/then",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 178,
    "type": "theoretical",
    "question": "如果 catch 处理函数抛出错误会怎样？",
    "options": [
      "错误消失",
      "catch 返回的 promise 会拒绝，因此需要另一个下游处理函数",
      "原始 promise 变为已兑现",
      "处理函数会永远重试"
    ],
    "correctIndex": 1,
    "explanation": "catch 处理函数与其他 promise 响应一样。从它抛出错误会让 catch 返回的 promise 拒绝。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/catch",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 179,
    "type": "theoretical",
    "question": "当某个输入拒绝时，Promise.allSettled 与 Promise.all 有何不同？",
    "options": [
      "两者都立即以相同原因拒绝",
      "Promise.allSettled 拒绝，而 Promise.all 兑现",
      "Promise.allSettled 仍以所有状态兑现，而 Promise.all 提前拒绝",
      "没有区别"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all 在第一次拒绝时就拒绝，而 Promise.allSettled 会等待所有输入。allSettled 的结果会描述每一个结果，不会短路。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 180,
    "type": "theoretical",
    "question": "运行大量异步任务时，限制并发的常用方法是什么？",
    "options": [
      "使用一个小型工作池，最多启动 N 个任务，每完成一个就启动下一个",
      "在 for 循环内先 await 每个任务再启动下一个，并称之为并行",
      "为所有任务创建一个 Promise，并依靠 Promise.race 让它们慢慢运行",
      "用相同的延迟把每个任务包在 setTimeout 中"
    ],
    "correctIndex": 0,
    "explanation": "工作池通过最多启动 N 个任务、每完成一个就启动下一个来限制进行中的 promise 数量。同时运行所有任务可能压垮资源，而严格的串行执行可能更慢。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
    "topics": [
      "promises",
      "async-await"
    ]
  },
  {
    "id": 181,
    "type": "theoretical",
    "question": "执行 const data = { config: { retries: 0 } }; const { config: { retries: x = 3 }, timeout = 500 } = data; 之后，x 的值是多少？",
    "options": [
      "3",
      "500",
      "0",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "嵌套模式读取 config.retries，解构默认值仅在值为 undefined 时生效；重命名将该值绑定到 x。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring",
      "objects"
    ]
  },
  {
    "id": 182,
    "type": "theoretical",
    "question": "对于 const [first, ...rest] = [1, 2, 3];，rest 包含什么？",
    "options": [
      "[2, 3]",
      "[1, 2, 3]",
      "3",
      "[1]"
    ],
    "correctIndex": 0,
    "explanation": "数组模式中的 rest 元素会把所有剩余元素收集到一个新数组中。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring",
      "spread-rest",
      "arrays"
    ]
  },
  {
    "id": 183,
    "type": "theoretical",
    "question": "执行 const { a, b: renamed, ...rest } = { a: 1, b: 2, c: 3, d: 4 }; 后，rest 中保留了哪些属性？",
    "options": [
      "{ a: 1, b: 2 }",
      "{ c: 3 }",
      "{ b: 2, c: 3, d: 4 }",
      "{ c: 3, d: 4 }"
    ],
    "correctIndex": 3,
    "explanation": "a 属性被直接取出，b 在重命名后被取出，因此 rest 接收剩余的自有可枚举属性。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring",
      "spread-rest",
      "objects"
    ]
  },
  {
    "id": 184,
    "type": "theoretical",
    "question": "调用 f() 时，function f({ a = 1, b = 2 } = {}) { return a + b; } 返回什么？",
    "options": [
      "SyntaxError",
      "3",
      "NaN",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "参数的默认空对象避免了对 undefined 进行解构，属性默认值提供了 1 和 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/Default_parameters",
    "topics": [
      "destructuring",
      "functions"
    ]
  },
  {
    "id": 185,
    "type": "theoretical",
    "question": "Math.max(...[3, 1, 4]) 的作用是什么？",
    "options": [
      "将数组元素展开为各自的参数",
      "创建一个参数数组",
      "原样返回该数组",
      "抛出错误，因为 Math.max 需要以逗号分隔的数字"
    ],
    "correctIndex": 0,
    "explanation": "展开语法将数组展开为独立的参数，因此 Math.max 比较的是 3、1 和 4。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Spread_syntax",
    "topics": [
      "spread-rest",
      "arrays"
    ]
  },
  {
    "id": 186,
    "type": "theoretical",
    "question": "哪个函数签名会把前两个参数之后的所有参数收集到一个数组中？",
    "options": [
      "function f(first, second, args)",
      "function f(...first, second)",
      "function f(first, second, ...args)",
      "function f(first, second, [args])"
    ],
    "correctIndex": 2,
    "explanation": "rest 参数必须位于末尾，并且始终是剩余参数组成的数组。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/rest_parameters",
    "topics": [
      "spread-rest",
      "functions"
    ]
  },
  {
    "id": 187,
    "type": "theoretical",
    "question": "执行 const merged = { a: 1, b: 2, ...{ b: 3, c: 4 } }; 后，merged 是什么？",
    "options": [
      "{ a: 1, b: 2 }",
      "{ b: 3, c: 4 }",
      "{ a: 1, b: 2, c: 3 }",
      "{ a: 1, b: 3, c: 4 }"
    ],
    "correctIndex": 3,
    "explanation": "对象展开按顺序复制属性；后面同键的属性会覆盖前面的。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Spread_syntax",
    "topics": [
      "spread-rest",
      "objects"
    ]
  },
  {
    "id": 188,
    "type": "theoretical",
    "question": "哪个 rest 参数声明是有效的？",
    "options": [
      "function f(...args, last) {}",
      "function f(a, ...args) {}",
      "function f(...args,) {}",
      "function f(...args = []) {}"
    ],
    "correctIndex": 1,
    "explanation": "rest 参数必须位于末尾，不能有默认值，也不能带尾随逗号。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/rest_parameters",
    "topics": [
      "spread-rest",
      "functions"
    ]
  },
  {
    "id": 189,
    "type": "theoretical",
    "question": "当 method 不存在时，obj.method?.() 会做什么？",
    "options": [
      "总是抛出 TypeError",
      "调用 obj.method，并将 this 设为 undefined",
      "不调用任何东西，返回 undefined",
      "返回 null"
    ],
    "correctIndex": 2,
    "explanation": "可选调用会检查被调用者是否为 null 或 undefined，当它缺失时安全地返回 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining",
      "functions"
    ]
  },
  {
    "id": 190,
    "type": "theoretical",
    "question": "当 obj 为 null 时，const key = \"id\"; obj?.[key]?.value 的结果是什么？",
    "options": [
      "在 obj?. 处抛出错误",
      "返回一个空对象",
      "返回 null",
      "返回 undefined"
    ],
    "correctIndex": 3,
    "explanation": "带方括号的可选链可处理动态键；当 obj 为 null 或 undefined 时，第二次可选访问会短路。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining",
      "objects"
    ]
  },
  {
    "id": 191,
    "type": "theoretical",
    "question": "在 const result = maybe?.prop?.(sideEffect()); 中，当 maybe 为 null 时，sideEffect 会被调用吗？",
    "options": [
      "不会，链在计算调用参数之前就短路了",
      "会，调用一次",
      "会，调用两次",
      "仅当 prop 为 null 时"
    ],
    "correctIndex": 0,
    "explanation": "如果可选链的基础值为 null 或 undefined，整条链会短路，调用参数不会被求值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining",
      "functions"
    ]
  },
  {
    "id": 192,
    "type": "theoretical",
    "question": "对于 const count = 0;，count || 10 和 count ?? 10 的结果分别是什么？",
    "options": [
      "都是 10",
      "10 和 0",
      "0 和 10",
      "都是 0"
    ],
    "correctIndex": 1,
    "explanation": "逻辑或（||）对任何假值都会取回退值，而空值合并（??）仅在 null 或 undefined 时取回退值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "nullish-coalescing",
      "truthiness",
      "operators"
    ]
  },
  {
    "id": 193,
    "type": "theoretical",
    "question": "哪个表达式在不给混合运算符加括号的情况下是有效的？",
    "options": [
      "const x = a || b ?? c;",
      "const x = a && b ?? c;",
      "const x = a ?? b || c;",
      "const x = (a || b) ?? c;"
    ],
    "correctIndex": 3,
    "explanation": "当 ?? 与 || 或 && 直接混用时，JavaScript 要求加括号以明确优先级。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "nullish-coalescing",
      "operators"
    ]
  },
  {
    "id": 194,
    "type": "theoretical",
    "question": "模板字符串中的插值表达式是如何求值的？",
    "options": [
      "在解析时求值一次并永久缓存",
      "仅在将字面量赋给变量时求值",
      "每次求值时从左到右执行，并将结果转换为字符串",
      "作为位运算"
    ],
    "correctIndex": 2,
    "explanation": "每次求值模板字面量时，插值表达式都会从左到右求值，然后转换为字符串。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals"
    ]
  },
  {
    "id": 195,
    "type": "theoretical",
    "question": "在标签模板中，标签函数的第一个参数是什么？",
    "options": [
      "一个已处理字符串的数组，其 raw 属性保存原始字符串",
      "仅最终字符串",
      "标签函数本身",
      "一个以表达式值为键的对象"
    ],
    "correctIndex": 0,
    "explanation": "标签函数接收已处理的字符串片段组成的数组，该数组的 raw 属性包含原始文本。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "functions"
    ]
  },
  {
    "id": 196,
    "type": "theoretical",
    "question": "String.raw 的主要作用是什么？",
    "options": [
      "移除所有转义序列",
      "使用原始模板字符串返回字符串，因此转义序列不会被解释",
      "将字符串转换为原始字节",
      "总是返回 Promise"
    ],
    "correctIndex": 1,
    "explanation": "String.raw 利用标签数据，使转义序列保持原样而不被解释。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/raw",
    "topics": [
      "template-literals",
      "string-methods"
    ]
  },
  {
    "id": 197,
    "type": "theoretical",
    "question": "Symbol(\"id\") === Symbol(\"id\") 的值是什么？",
    "options": [
      "true，描述决定身份",
      "true，所有 Symbol 都会被驻留",
      "false，每次调用都会创建一个唯一的 Symbol 值",
      "SyntaxError"
    ],
    "correctIndex": 2,
    "explanation": "每次调用 Symbol 都会创建一个新的唯一值，即使描述相同。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol",
    "topics": [
      "symbols"
    ]
  },
  {
    "id": 198,
    "type": "theoretical",
    "question": "哪种操作可以取出对象中以 Symbol 为键的自有属性？",
    "options": [
      "Object.keys",
      "Object.values",
      "JSON.stringify 的输出",
      "Object.getOwnPropertySymbols"
    ],
    "correctIndex": 3,
    "explanation": "Object.keys 和 JSON.stringify 会忽略 Symbol 键，而 Object.getOwnPropertySymbols 返回以 Symbol 为键的自有属性。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertySymbols",
    "topics": [
      "symbols",
      "objects"
    ]
  },
  {
    "id": 199,
    "type": "theoretical",
    "question": "对象必须提供什么才能被 for...of 识别为可迭代对象？",
    "options": [
      "一个返回迭代器对象的 Symbol.iterator 方法",
      "仅有 length 属性",
      "一个 valueOf 方法",
      "一个 toJSON 方法"
    ],
    "correctIndex": 0,
    "explanation": "可迭代协议要求提供 Symbol.iterator 方法，该方法返回一个实现迭代器协议的对象。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/iterator",
    "topics": [
      "iterators",
      "symbols"
    ]
  },
  {
    "id": 200,
    "type": "theoretical",
    "question": "Symbol.for(\"token\") === Symbol.for(\"token\") 的值是什么？",
    "options": [
      "false",
      "true",
      "取决于描述是否不同",
      "抛出 TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Symbol.for 使用全局 Symbol 注册表，因此相同的键返回同一个共享的 Symbol 值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/for",
    "topics": [
      "symbols"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "哪个表达式能安全地创建 BigInt？",
    "options": [
      "Math.floor(9007199254740993)",
      "new BigInt(9007199254740993)",
      "BigInt(1.5)",
      "9007199254740993n"
    ],
    "correctIndex": 3,
    "explanation": "n 后缀创建 BigInt 字面量；BigInt() 也适用于整数和整数字符串，但不适用于小数。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "data-types"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "在 1n + 1 中混用 BigInt 和 Number 会发生什么？",
    "options": [
      "返回 2n",
      "返回 2",
      "抛出 TypeError",
      "返回 NaN"
    ],
    "correctIndex": 2,
    "explanation": "BigInt 与 Number 之间的算术运算不会隐式进行；两个操作数必须显式转换为同一类型。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "operators",
      "coercion"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "哪个数值字面量是有效的？",
    "options": [
      "1_000_000",
      "100__000",
      "100_",
      "0_1"
    ],
    "correctIndex": 0,
    "explanation": "分隔符必须位于数字之间；重复使用、放在末尾或前导零之后都是语法错误。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Lexical_grammar",
    "topics": [
      "data-types"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "2 ** 3 ** 2 的值是多少？",
    "options": [
      "64",
      "512",
      "36",
      "24"
    ],
    "correctIndex": 1,
    "explanation": "幂运算是右结合的，因此等价于 2 ** (3 ** 2)，结果为 512。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Exponentiation",
    "topics": [
      "operators"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "为什么 -2 ** 2 是无效的 JavaScript？",
    "options": [
      "一元减号的优先级高于幂运算",
      "幂运算完全不能使用负数",
      "一元表达式不加括号不能作为 ** 的左操作数",
      "仅在严格模式下返回 -4"
    ],
    "correctIndex": 2,
    "explanation": "用 (-2) ** 2 得到 4，用 -(2 ** 2) 得到 -4；语法不允许一元表达式直接出现在 ** 左侧。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Exponentiation",
    "topics": [
      "operators"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "执行 const m = new Map(); m.set({}, \"a\"); m.set({}, \"b\"); 后，m.size 是多少？",
    "options": [
      "0",
      "1，值为 \"b\"",
      "2，但第一个键被覆盖",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "Map 按身份比较对象键，因此分别创建的两个空对象是不同的键。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Map 的迭代采用什么顺序？",
    "options": [
      "按键值排序",
      "条目的插入顺序",
      "可能变化的哈希顺序",
      "按字符串化键的字母顺序"
    ],
    "correctIndex": 1,
    "explanation": "Map 按照条目首次插入的顺序迭代其键值对。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map",
    "topics": [
      "map-set",
      "iterators"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Map 将哪一对视为相同的键？",
    "options": [
      "NaN 和 NaN",
      "0 和 \"0\"（字符串）",
      "true 和 1",
      "[] 和 []"
    ],
    "correctIndex": 0,
    "explanation": "Map 的键使用 SameValueZero 相等比较，因此 NaN 与 NaN 匹配、0 与 -0 匹配，但不会进行类型转换。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map",
    "topics": [
      "map-set",
      "equality"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "[...new Set([1, 1, \"2\", 2, NaN, NaN])] 的值是什么？",
    "options": [
      "[1, \"2\", 2]",
      "[1, 1, \"2\", 2, NaN, NaN]",
      "[1, \"2\", 2, NaN]",
      "[1, \"2\", NaN]"
    ],
    "correctIndex": 2,
    "explanation": "Set 使用 SameValueZero 相等比较去除重复项，因此 NaN 会被去重，字符串 \"2\" 与数字 2 仍被视为不同。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Set",
    "topics": [
      "map-set",
      "spread-rest"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "哪个值可以用作 WeakMap 的键？",
    "options": [
      "42",
      "\"key\"",
      "null",
      "一个对象"
    ],
    "correctIndex": 3,
    "explanation": "WeakMap 的键必须是对象，并且这些对象键是弱引用的，因此可以被垃圾回收。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/WeakMap",
    "topics": [
      "map-set",
      "memory-management"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "为什么 WeakMap 不能被迭代或查询大小？",
    "options": [
      "因为值必须是原始类型",
      "因为键是弱引用且可能被回收，枚举会暴露不确定的状态",
      "因为 WeakMap 只存储字符串",
      "因为 WeakMap 已被弃用"
    ],
    "correctIndex": 1,
    "explanation": "WeakMap 特意不提供 size 和迭代，因为有效的弱引用键可能在垃圾回收时消失。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/WeakMap",
    "topics": [
      "map-set",
      "memory-management"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "WeakSet 与 Set 的区别是什么？",
    "options": [
      "它只存储对象，并且对它们保持弱引用",
      "它允许重复的原始值",
      "它是有序且可迭代的",
      "它把值转换为字符串"
    ],
    "correctIndex": 0,
    "explanation": "WeakSet 只接受对象值并对它们保持弱引用，因此其中的条目不会阻止垃圾回收。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/WeakSet",
    "topics": [
      "map-set",
      "memory-management"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "迭代器的 next() 方法返回什么？",
    "options": [
      "一个解析为某值的 Promise",
      "下一个可迭代对象本身",
      "一个带有 value 和 done 属性的对象",
      "结束时返回 undefined，否则返回原始值"
    ],
    "correctIndex": 2,
    "explanation": "迭代器协议规定 next() 返回一个带 value 和 done 字段的 IteratorResult 对象。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Iteration_protocols",
    "topics": [
      "iterators"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "关于可迭代对象和迭代器，哪条说法是正确的？",
    "options": [
      "每个可迭代对象都是它自己的迭代器",
      "迭代器必须有 Symbol.iterator",
      "实现 next 就足以用于 for...of",
      "可迭代对象拥有返回迭代器的 Symbol.iterator"
    ],
    "correctIndex": 3,
    "explanation": "for...of 会向数据源请求 Symbol.iterator，然后消费该方法返回的迭代器。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Iteration_protocols",
    "topics": [
      "iterators",
      "symbols"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "对于 const a = [\"x\"]; a.extra = 1;，哪种循环会访问 extra 属性？",
    "options": [
      "for...of",
      "for...in",
      "都不会",
      "都会"
    ],
    "correctIndex": 1,
    "explanation": "for...in 会枚举可枚举的字符串键（包括自定义键），而 for...of 消费的是可迭代的值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for...in",
    "topics": [
      "iterators",
      "objects"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "for (const x of { a: 1 }) 会发生什么？",
    "options": [
      "抛出 TypeError，因为该对象不可迭代",
      "输出 \"a\"",
      "输出 1",
      "什么都不做"
    ],
    "correctIndex": 0,
    "explanation": "普通对象没有 Symbol.iterator 方法，因此 for...of 无法获取迭代器并抛出错误。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for...of",
    "topics": [
      "iterators",
      "objects"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "对于产生 Promise 的同步可迭代对象，for await...of 会产生什么值？",
    "options": [
      "Promise 对象本身",
      "什么都不产生，因为可迭代对象必须是异步的",
      "已解析的值",
      "由已敲定结果组成的数组"
    ],
    "correctIndex": 2,
    "explanation": "循环会等待每个产生的值，因此在循环体中 Promise 表现为已解析的值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for-await...of",
    "topics": [
      "async-iteration",
      "iterators",
      "promises"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Array.from 可以把哪种数据源转换为数组？",
    "options": [
      "仅普通对象",
      "仅字符串",
      "仅迭代器，不包括类数组对象",
      "类数组对象和可迭代对象都可以"
    ],
    "correctIndex": 3,
    "explanation": "Array.from 接受可迭代对象以及带有 length 属性的类数组对象。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/from",
    "topics": [
      "arrays",
      "array-methods",
      "iterators"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "哪条说法正确地对比了数组展开与对象展开？",
    "options": [
      "数组展开复制可枚举的字符串键；对象展开需要迭代器",
      "数组展开需要可迭代对象；对象展开复制自有可枚举属性",
      "两者总是创建可迭代值的深拷贝",
      "两者使用相同的 ToObject 转换"
    ],
    "correctIndex": 1,
    "explanation": "数组展开会消费可迭代对象，而对象展开会把自有可枚举的字符串和 Symbol 属性复制到新对象中。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Spread_syntax",
    "topics": [
      "spread-rest",
      "objects",
      "arrays"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "[1, [2, [3]]].flat() 返回什么？",
    "options": [
      "[1, 2, [3]]",
      "[1, 2, 3]",
      "[1, [2], [3]]",
      "[3, 2, 1]"
    ],
    "correctIndex": 0,
    "explanation": "flat 默认深度为 1，因此只展开外层嵌套数组，保留 [3] 不变。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/flat",
    "topics": [
      "arrays",
      "array-methods"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "flatMap 与先调用 map 再调用 flat(1) 有什么不同？",
    "options": [
      "它跳过空位",
      "它总是展开到任意深度",
      "概念上它应用回调函数并展开一层，但效率更高",
      "它反转数组"
    ],
    "correctIndex": 2,
    "explanation": "flatMap 相当于先 map（带回调）再展开一层，但将两步合并为一次遍历。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/flatMap",
    "topics": [
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "[\"a\", \"b\", \"c\"].at(-1) 返回什么？",
    "options": [
      "undefined",
      "\"a\"",
      "-1",
      "\"c\""
    ],
    "correctIndex": 3,
    "explanation": "at 接受负数索引，其中 -1 表示数组的最后一个元素。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/at",
    "topics": [
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "[1, 3, 5, 4].findLast((n) => n % 2 === 0) 返回什么？",
    "options": [
      "3",
      "4",
      "undefined",
      "1"
    ],
    "correctIndex": 1,
    "explanation": "findLast 从末尾开始扫描，返回最后一个通过谓词的元素，即 4。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/findLast",
    "topics": [
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "在 [NaN] 中，includes 能找到哪个值？",
    "options": [
      "NaN",
      "找不到任何值",
      "undefined",
      "仅 -0"
    ],
    "correctIndex": 0,
    "explanation": "includes 使用 SameValueZero 相等比较，它认为 NaN 与自身相等。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/includes",
    "topics": [
      "array-methods",
      "arrays",
      "equality"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "[10, 2, 1].sort() 的默认排序结果是什么？",
    "options": [
      "数值升序：[1, 2, 10]",
      "数值降序：[10, 2, 1]",
      "按字符串形式的字典序：[1, 10, 2]",
      "不变：[10, 2, 1]"
    ],
    "correctIndex": 2,
    "explanation": "没有比较函数时，sort 会把元素转换为字符串并按字典序比较。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/sort",
    "topics": [
      "array-methods",
      "arrays",
      "coercion"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "在没有初始值的情况下对空数组调用 reduce 会发生什么？",
    "options": [
      "返回 0",
      "返回 undefined",
      "返回 NaN",
      "抛出 TypeError"
    ],
    "correctIndex": 3,
    "explanation": "没有初始值时，reduce 会使用第一个元素作为累加器；空数组没有这样的元素，因此会抛出错误。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce",
    "topics": [
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "在 s.replace(pattern, callback) 中，callback 接收什么参数？",
    "options": [
      "仅匹配的子字符串",
      "匹配项、捕获组、偏移量以及完整字符串",
      "仅替换字符串",
      "一个替换内容的 Map"
    ],
    "correctIndex": 1,
    "explanation": "callback 接收匹配的子字符串、各个捕获内容、偏移量以及完整输入字符串；如果存在命名捕获组，它会作为最后一个参数提供。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/replace",
    "topics": [
      "string-methods",
      "strings",
      "functions"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "String.prototype.matchAll 有什么使用要求？",
    "options": [
      "正则表达式必须带有全局标志，并返回迭代器",
      "模式必须是无标志的字符串",
      "它会修改原始字符串",
      "它只返回第一个匹配项"
    ],
    "correctIndex": 0,
    "explanation": "matchAll 要求使用全局正则表达式，并返回遍历所有匹配项（包括捕获组）的迭代器。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/matchAll",
    "topics": [
      "string-methods",
      "iterators"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "关于名为 #secret 的私有类字段，哪条说法是正确的？",
    "options": [
      "它是一个名为 \"#secret\" 的普通字符串属性",
      "可以通过方括号记法用 \"#secret\" 访问它",
      "它是语法层面的私有元素，只能在类体内访问",
      "它是可被 Object.keys 列出的可配置属性"
    ],
    "correctIndex": 2,
    "explanation": "以 # 命名的私有元素不是字符串属性；JavaScript 强制只能在类体内访问它们。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/Private_elements",
    "topics": [
      "classes",
      "property-descriptors"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "顶层 await 可以直接用在哪里？",
    "options": [
      "任何传统脚本中",
      "在 ES 模块中，它会延迟该模块及其导入者的求值",
      "仅能在类字段初始化器中",
      "非模块脚本中的普通函数内"
    ],
    "correctIndex": 1,
    "explanation": "模块顶层的 await 只允许在模块中使用，依赖模块会等待该异步求值完成。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "modules",
      "async-await"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "一个 button 嵌套在 div 中，两个元素都通过 addEventListener(type, handler) 注册了 click 监听器且未传入 options。点击 button 时，处理程序的执行顺序是什么？",
    "options": [
      "先执行 div 的处理程序，再执行 button 的处理程序",
      "只执行 button 的处理程序，因为冒泡默认是禁用的",
      "先执行 button 的处理程序，再执行 div 的处理程序",
      "两个处理程序的执行顺序由浏览器任意决定"
    ],
    "correctIndex": 2,
    "explanation": "click 事件默认会冒泡，因此目标 button 上的处理程序在目标阶段先执行，祖先 div 上的处理程序在冒泡阶段后执行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/EventTarget/addEventListener",
    "topics": [
      "events",
      "dom"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "在绑定到 ul 元素的单个 click 监听器中，用户点击嵌套的 li 时，event.target 指向什么？",
    "options": [
      "实际被点击的最内层元素，例如 li 或其子元素",
      "始终是 ul，因为监听器注册在它上面",
      "所有事件都是 document 对象",
      "当前获得键盘焦点的元素"
    ],
    "correctIndex": 0,
    "explanation": "event.target 是派发事件的对象，即点击命中的最深层元素。这正是事件委托得以实现的基础。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Event/target",
    "topics": [
      "events",
      "dom"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Event 的哪个属性始终指向其 addEventListener 回调正在执行的元素？",
    "options": [
      "event.target",
      "event.source",
      "event.relatedTarget",
      "event.currentTarget"
    ],
    "correctIndex": 3,
    "explanation": "event.currentTarget 指向正在调用其监听器的对象，而 event.target 始终是原始事件目标。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Event/currentTarget",
    "topics": [
      "events"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "开发者想阻止 click 事件传到祖先监听器，但仍允许浏览器默认行为（例如打开链接）。哪个调用可以实现？",
    "options": [
      "event.preventDefault()",
      "event.stopPropagation()",
      "event.stopImmediatePropagation() 与 event.preventDefault() 一起使用",
      "在监听器中 return false"
    ],
    "correctIndex": 1,
    "explanation": "stopPropagation 阻止事件传播到祖先上的其他监听器，但不取消默认行为。preventDefault 的作用正好相反，而在 addEventListener 处理程序中 return false 没有特殊含义。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Event/stopPropagation",
    "topics": [
      "events"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "向 addEventListener 传入 { capture: true } 作为第三个参数会有什么效果？",
    "options": [
      "它会阻止处理程序在冒泡阶段被调用",
      "它把处理程序注册在 window 上而不是该元素上",
      "它把处理程序注册为在目标阶段之前的捕获阶段执行",
      "它让处理程序在微任务中异步执行"
    ],
    "correctIndex": 2,
    "explanation": "capture 设为 true 时，监听器会在事件从 window 向下传到目标的过程中被调用，早于目标阶段和冒泡阶段的监听器。该处理程序仍然是同步执行的。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/EventTarget/addEventListener",
    "topics": [
      "events",
      "dom"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "为什么调用 removeEventListener 可能无法移除之前添加的监听器？",
    "options": [
      "因为 removeEventListener 需要使用与添加时相同的函数引用和相同的 capture 设置",
      "因为事件触发过一次后监听器就无法再移除",
      "因为 removeEventListener 只对以 { once: true } 添加的监听器有效",
      "因为浏览器只在页面卸载时移除监听器"
    ],
    "correctIndex": 0,
    "explanation": "浏览器通过事件类型、回调函数引用和捕获标志来匹配监听器。传入一个新的箭头函数或不同的 capture 值会创建一个不同的注册项，无法被原来的调用移除。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/EventTarget/removeEventListener",
    "topics": [
      "events",
      "memory-management"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "用 addEventListener(type, handler, { once: true }) 注册监听器有什么效果？",
    "options": [
      "只有事件是可信事件时处理程序才运行",
      "处理程序在第一次运行前就被移除",
      "处理程序在除第一次之外的每次事件上运行",
      "处理程序最多运行一次，随后自动被移除"
    ],
    "correctIndex": 3,
    "explanation": "once 选项让浏览器在监听器第一次调用后将其移除，适合一次性初始化和清理，无需手动调用 removeEventListener。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/EventTarget/addEventListener",
    "topics": [
      "events"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "在父元素上使用事件委托而不是给每个子元素都绑定监听器，主要原因是什么？",
    "options": [
      "委托的监听器总是在捕获阶段执行",
      "单个监听器对之后添加的子元素同样有效，并减少注册的处理程序数量",
      "委托会自动禁用浏览器默认行为",
      "委托是监听键盘事件的唯一方式"
    ],
    "correctIndex": 1,
    "explanation": "由于事件会冒泡，一个父元素监听器就能处理当前及未来后代元素的事件。这降低了内存占用，也避免了动态更新 DOM 后重新绑定处理程序。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Event/bubbles",
    "topics": [
      "events",
      "dom",
      "performance"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "对于 focus 或 mouseover 事件，哪个属性表示指针或焦点移出或移入的元素？",
    "options": [
      "event.currentTarget",
      "event.srcElement",
      "event.relatedTarget",
      "event.origin"
    ],
    "correctIndex": 2,
    "explanation": "relatedTarget 保存 focusin、focusout、mouseover 和 mouseout 等切换事件中涉及的另一个元素。没有相关元素时为 null。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/FocusEvent/relatedTarget",
    "topics": [
      "events",
      "dom"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "CustomEvent 的哪个属性承载构造函数 init 对象中传入的应用特定数据？",
    "options": [
      "event.detail",
      "event.data",
      "event.payload",
      "event.body"
    ],
    "correctIndex": 0,
    "explanation": "CustomEvent 构造函数的 init 字典接受 detail 字段，监听器从 event.detail 读取该值。这是传递自定义事件数据的惯用方式。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/CustomEvent",
    "topics": [
      "events"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "调用 element.dispatchEvent(new Event('click')) 会做什么？",
    "options": [
      "它在该元素上注册一个 click 监听器",
      "它取消该元素上的所有 click 监听器",
      "它像事件真的发生一样同步调用该元素的 click 监听器，但不触发浏览器默认行为",
      "它让浏览器导航到该元素"
    ],
    "correctIndex": 2,
    "explanation": "dispatchEvent 让事件依次经过 DOM 事件阶段并同步调用已注册的监听器。以编程方式派发的事件不会执行默认行为，例如激活链接。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/EventTarget/dispatchEvent",
    "topics": [
      "events",
      "dom"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "sessionStorage 与 localStorage 有何区别？",
    "options": [
      "sessionStorage 在所有标签页之间共享，而 localStorage 是每标签页独立的",
      "sessionStorage 的数据在页面会话结束时被清除，而 localStorage 的数据会一直保留直到被显式删除",
      "sessionStorage 可以直接存储对象，而 localStorage 只存储字符串",
      "sessionStorage 会随每个 HTTP 请求发送，而 localStorage 不会"
    ],
    "correctIndex": 1,
    "explanation": "两者都以源为作用范围存储字符串键值对，但 sessionStorage 仅限于单个页面会话，在该标签页或会话结束时被清除。localStorage 在浏览器重启后仍然存在，直到被清除。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/sessionStorage",
    "topics": [
      "browser-storage"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "用 setItem 将普通 JavaScript 对象存入 localStorage 会发生什么？",
    "options": [
      "对象按引用存储并保持动态关联",
      "浏览器抛出 SyntaxError，不存储任何内容",
      "对象会自动压缩为二进制",
      "除非先进行序列化，否则对象会被转换为字符串，通常是 \"[object Object]\""
    ],
    "correctIndex": 3,
    "explanation": "Web Storage 的值都是字符串，因此 setItem 会通过字符串转换强制转换非字符串值。要保留结构和类型，存储前用 JSON.stringify 序列化，读取后用 JSON.parse 解析。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/localStorage",
    "topics": [
      "browser-storage",
      "json"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "当一个标签页修改 localStorage 时，StorageEvent 在哪里触发？",
    "options": [
      "在其他同源文档中触发，但不在做出修改的文档中触发",
      "只在做出修改的标签页中触发",
      "在所有源的所有标签页中触发",
      "永远不会触发，因为存储变更是静默的"
    ],
    "correctIndex": 0,
    "explanation": "storage 事件是发送给同一源的其他浏览上下文的跨文档通知。执行写入的文档不会收到它，因此通常需要直接更新自己的 UI。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/StorageEvent",
    "topics": [
      "browser-storage",
      "events"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "一个 fetch Promise 成功兑现。哪项检查能告诉你 HTTP 响应状态是否在 2xx 范围内？",
    "options": [
      "检查 response.body 是否不为 null",
      "检查 response.text() 是否返回非空字符串",
      "检查 response.ok",
      "检查 Promise 是否未被拒绝"
    ],
    "correctIndex": 2,
    "explanation": "状态码在 200 到 299 之间时 Response.ok 为 true。Promise 兑现仅表示浏览器收到了响应，并不代表请求在 HTTP 层面成功。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Response/ok",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "默认情况下，fetch 收到 404 响应时会发生什么？",
    "options": [
      "Promise 立即以 TypeError 被拒绝",
      "Promise 兑现，得到一个 ok 为 false、status 为 404 的 Response",
      "浏览器抛出 SyntaxError",
      "请求会自动用 GET 重试"
    ],
    "correctIndex": 1,
    "explanation": "fetch 只在网络层面出现问题时才拒绝，例如连接失败或请求被阻止。HTTP 错误状态也是有效响应，因此调用方必须自行检查 response.ok 或 response.status。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/fetch",
    "topics": [
      "fetch",
      "promises"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "为什么对同一个 Response 调用两次 response.json() 会出现 \"body stream already read\" 错误？",
    "options": [
      "每次页面加载 JSON 只能解析一次",
      "第二次调用总是返回 undefined，不会报错",
      "response.json() 要求使用 POST 请求",
      "Response 的 body 是只能消费一次的流"
    ],
    "correctIndex": 3,
    "explanation": "Response body 的读取器消费的是单个流，第一次读取后 body 就被标记为已使用。如果两个使用者都需要相同数据，请在读取前使用 response.clone()。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Response/json",
    "topics": [
      "fetch",
      "json"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "哪个 API 可以取消进行中的 fetch 请求？",
    "options": [
      "在 fetch 的 options 中传入来自 AbortController 的 AbortSignal",
      "用请求 URL 调用 window.cancelFetch()",
      "在请求头中设置 fetch.timeout",
      "在 Promise 兑现后调用 response.abort()"
    ],
    "correctIndex": 0,
    "explanation": "创建 AbortController 并在 fetch 的 init 字典中传入其 signal，就可以调用 abort() 让待定的 Promise 以 AbortError 被拒绝。并不存在 cancelFetch 函数或 fetch 超时请求头。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortController",
    "topics": [
      "fetch",
      "abort-controller"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Headers 接口如何处理请求头名称？",
    "options": [
      "它们区分大小写，必须与服务器使用的拼写完全一致",
      "它们在 HTTP 请求中会自动转换为小写",
      "它们不区分大小写，因此 Content-Type 和 content-type 指的是同一个头",
      "只允许以 X- 开头的自定义头"
    ],
    "correctIndex": 2,
    "explanation": "HTTP 头字段名不区分大小写，Headers 接口也据此进行规范化比较。这意味着无论名称大小写如何，查找都能正常工作。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Headers",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "两个 URL 的主机名和协议相同，但一个使用端口 443，另一个使用端口 8443。它们同源吗？",
    "options": [
      "是，因为主机名相同",
      "否，因为协议、主机和端口必须全部匹配",
      "是，只要两者都使用 HTTPS",
      "否，因为端口只有在 HTTP 中才会被忽略，HTTPS 不会"
    ],
    "correctIndex": 1,
    "explanation": "源由协议、主机和端口共同组成。即使协议和主机名相同，端口不同也会构成不同的源，这会影响 CORS 和脚本访问权限。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/Security/Same-origin_policy",
    "topics": [
      "security",
      "cors"
    ]
  },
  {
    "id": 251,
    "type": "theoretical",
    "question": "为什么带有自定义头 X-Auth-Token 的跨域请求会触发预检 OPTIONS 请求？",
    "options": [
      "因为所有 GET 请求都需要预检",
      "因为自定义头会使响应无法缓存",
      "因为除非有用户手势，否则浏览器会阻止所有自定义头",
      "因为非简单头使请求成为非简单请求，浏览器会先询问许可再发送"
    ],
    "correctIndex": 3,
    "explanation": "CORS 预检可以保护服务器，使其免受使用简单跨域请求无法产生的头或方法的请求影响。自定义头不属于 CORS 安全列出的头，因此浏览器会先发送 OPTIONS 来检查服务器策略。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/CORS",
    "topics": [
      "cors",
      "fetch"
    ]
  },
  {
    "id": 252,
    "type": "theoretical",
    "question": "在不使用凭据的情况下，服务器需要发送哪个响应头才能允许来自 https://app.example.com 的跨域 fetch？",
    "options": [
      "Access-Control-Allow-Origin: https://app.example.com",
      "Allow-Origin: https://app.example.com",
      "Access-Control-Request-Method: GET",
      "Cross-Origin-Resource-Policy: cross-site"
    ],
    "correctIndex": 0,
    "explanation": "Access-Control-Allow-Origin 指明哪个源可以读取响应，可以是明确的源或通配符。Access-Control-Request-Method 是浏览器在预检请求中发送的，而不是服务器发送的。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Access-Control-Allow-Origin",
    "topics": [
      "cors",
      "fetch"
    ]
  },
  {
    "id": 253,
    "type": "theoretical",
    "question": "为什么对于包含 cookie 等凭据的跨域请求，不接受 Access-Control-Allow-Origin: *？",
    "options": [
      "因为通配符值会在 24 小时后过期",
      "因为浏览器从不在跨域请求中发送 cookie",
      "因为带凭据的请求需要明确的源，而不是通配符",
      "因为通配符只对 POST 请求有效"
    ],
    "correctIndex": 2,
    "explanation": "当 credentials 模式为 include 时，CORS 协议要求服务器指明确切的请求源，并发送 Access-Control-Allow-Credentials: true。通配符被有意拒绝，以避免泄露带凭据的数据。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/CORS",
    "topics": [
      "cors",
      "security",
      "fetch"
    ]
  },
  {
    "id": 254,
    "type": "theoretical",
    "question": "同源策略的主要目的是什么？",
    "options": [
      "通过跨站点缓存脚本让网站加载更快",
      "防止来自一个源的文档读取另一个源的敏感数据",
      "保证所有 JavaScript 都在严格模式下运行",
      "阻止不同服务器之间的所有网络请求"
    ],
    "correctIndex": 1,
    "explanation": "同源策略将文档相互隔离，使恶意页面无法读取其他站点的 DOM、存储或网络数据。只有当对方站点明确允许时（例如通过 CORS），才允许跨域读取。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/Security/Same-origin_policy",
    "topics": [
      "security",
      "cors"
    ]
  },
  {
    "id": 255,
    "type": "theoretical",
    "question": "在传统的浏览器脚本中，哪种声明会在全局 window 对象上创建属性？",
    "options": [
      "let",
      "const",
      "class",
      "var"
    ],
    "correctIndex": 3,
    "explanation": "传统脚本中顶层的 var 会成为全局对象的属性。顶层的 let、const 和 class 声明位于全局词法环境中，但不是 window 的属性。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/var",
    "topics": [
      "variables",
      "scope"
    ]
  },
  {
    "id": 256,
    "type": "theoretical",
    "question": "在通过 type=\"module\" 加载的 JavaScript 模块中，顶层的 this 表现如何？",
    "options": [
      "它是 undefined，而不是全局对象",
      "它始终等于 window",
      "它等于模块命名空间对象",
      "它等于加载该模块的 script 元素"
    ],
    "correctIndex": 0,
    "explanation": "模块始终处于严格模式并有自己的作用域，因此顶层的 this 是 undefined。确实需要全局对象的代码可以使用 globalThis。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "modules",
      "strict-mode",
      "this-binding"
    ]
  },
  {
    "id": 257,
    "type": "theoretical",
    "question": "setTimeout(callback, 0) 能保证什么？",
    "options": [
      "回调立即运行，在当前脚本结束之前",
      "回调在任何已兑现的 Promise 回调之前运行",
      "回调被排入队列，在当前任务完成后、至少经过指定延迟时运行",
      "回调在单独的线程中并行运行"
    ],
    "correctIndex": 2,
    "explanation": "零延迟并不意味着立即执行。回调会在当前任务完成后进入任务队列，浏览器还可能对嵌套定时器强制施加最小延迟。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/setTimeout",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 258,
    "type": "theoretical",
    "question": "哪个函数可以取消由 setInterval 创建的重复定时器？",
    "options": [
      "仅 clearTimeout",
      "clearInterval",
      "cancelAnimationFrame",
      "stopInterval"
    ],
    "correctIndex": 1,
    "explanation": "clearInterval 接受 setInterval 返回的 id 并停止后续调用。实际上 clearTimeout 和 clearInterval 共用同一个定时器 id 池，但 clearInterval 能更清晰地表达意图。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/setInterval",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 259,
    "type": "theoretical",
    "question": "为什么在流畅的视觉动画中通常首选 requestAnimationFrame 而不是 setInterval？",
    "options": [
      "它每秒运行回调的次数比任何定时器都多",
      "它保证回调在 Web Worker 中运行",
      "它会在一帧后自动取消自身",
      "它把回调安排在下次重绘之前执行，并在后台标签页中暂停"
    ],
    "correctIndex": 3,
    "explanation": "requestAnimationFrame 让回调与显示器刷新同步，并允许浏览器在隐藏标签页中节流或暂停工作。与固定定时器相比，这避免了无谓的工作并减少可见的卡顿。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/requestAnimationFrame",
    "topics": [
      "performance",
      "timers",
      "dom"
    ]
  },
  {
    "id": 260,
    "type": "theoretical",
    "question": "当前同步脚本执行完毕后，谁先运行：已兑现 Promise 的回调，还是 setTimeout(callback, 0) 的回调？",
    "options": [
      "Promise 回调，因为微任务会在下一个任务之前清空",
      "setTimeout 回调，因为定时器优先级更高",
      "它们总是按代码中调用的顺序运行",
      "由浏览器随机选择"
    ],
    "correctIndex": 0,
    "explanation": "Promise 回调属于微任务，微任务队列会在当前任务结束后、下一个任务（如定时器回调）开始前被完全清空。如果微任务不断调度新的微任务，可能会导致定时器被饿死。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/EventLoop",
    "topics": [
      "event-loop",
      "microtasks",
      "promises"
    ]
  },
  {
    "id": 261,
    "type": "theoretical",
    "question": "代码读取未声明的变量时会抛出哪种错误类型？",
    "options": [
      "TypeError",
      "SyntaxError",
      "ReferenceError",
      "RangeError"
    ],
    "correctIndex": 2,
    "explanation": "ReferenceError 表示无法解析某个绑定。TypeError 表示值的类型不对，SyntaxError 表示源代码无效。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/ReferenceError",
    "topics": [
      "error-handling",
      "scope"
    ]
  },
  {
    "id": 262,
    "type": "theoretical",
    "question": "表达式 null.f() 会抛出哪种错误类型？",
    "options": [
      "ReferenceError",
      "TypeError",
      "URIError",
      "EvalError"
    ],
    "correctIndex": 1,
    "explanation": "当对类型不合适的值执行操作时（例如从 null 读取属性或调用非函数值），会抛出 TypeError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/TypeError",
    "topics": [
      "error-handling",
      "data-types"
    ]
  },
  {
    "id": 263,
    "type": "theoretical",
    "question": "try 块执行 return 1，finally 块执行 return 2。函数返回什么值？",
    "options": [
      "1，因为 try 块先返回",
      "undefined，因为 finally 中的 return 会被忽略",
      "函数抛出 SyntaxError",
      "2，因为 finally 中的 return 会覆盖待返回的值"
    ],
    "correctIndex": 3,
    "explanation": "finally 块总会在控制权离开 try 语句前运行，其中的 return 或 throw 会替换 try 或 catch 中待传递的完成值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/try...catch",
    "topics": [
      "error-handling",
      "functions"
    ]
  },
  {
    "id": 264,
    "type": "theoretical",
    "question": "可选的 catch 绑定语法 try { work(); } catch { cleanup(); } 有什么作用？",
    "options": [
      "它让你无需为异常对象命名即可处理错误",
      "它只捕获同步错误，不捕获 Promise 拒绝",
      "它会阻止 finally 块运行",
      "它把错误转换为警告"
    ],
    "correctIndex": 0,
    "explanation": "省略 catch 参数时，抛出的值会被直接丢弃，但代码块仍会执行。当恢复逻辑不需要检查错误本身时，这很有用。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/try...catch",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 265,
    "type": "theoretical",
    "question": "将错误包装为新错误时，哪个 Error 选项可以保留原始错误？",
    "options": [
      "new Error(message, { parent })",
      "new Error(message, { original })",
      "new Error(message, { cause })",
      "new Error(message, { from })"
    ],
    "correctIndex": 2,
    "explanation": "cause 选项把原始错误保存在新的 Error 实例上，可通过 error.cause 访问。当底层故障被转换为领域特定错误时，这能保留诊断链条。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Error/cause",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 266,
    "type": "theoretical",
    "question": "定义一个继承 Error 的自定义错误类时，最重要的细节是什么？",
    "options": [
      "它必须恰好命名为 Error",
      "它应调用 super(message)，并通常设置 this.name 以便诊断信息易读",
      "它必须重写 toString，否则无法被抛出",
      "它必须用 const 而不是 class 声明"
    ],
    "correctIndex": 1,
    "explanation": "调用 super(message) 会初始化 message 和 stack 属性，设置 this.name 使日志和 instanceof 检查更易理解。任何对象都可以被抛出，因此不必重写 toString。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Error",
    "topics": [
      "error-handling",
      "classes"
    ]
  },
  {
    "id": 267,
    "type": "theoretical",
    "question": "在 JavaScript 中，throw 语句可以抛出哪些值？",
    "options": [
      "只有 Error 对象",
      "只有字符串",
      "只有带 message 属性的对象",
      "任何值，不过推荐抛出 Error 对象"
    ],
    "correctIndex": 3,
    "explanation": "throw 表达式接受任何 JavaScript 值，包括原始值。推荐使用 Error 实例，因为它们自动带有 message，通常还带有堆栈跟踪。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/throw",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 268,
    "type": "theoretical",
    "question": "没有附加 catch 处理程序的 Promise 拒绝会发生什么？",
    "options": [
      "浏览器报告未处理的 Promise 拒绝，但脚本继续执行",
      "整个页面立即停止渲染",
      "Promise 静默兑现为 undefined",
      "拒绝会自动重试三次"
    ],
    "correctIndex": 0,
    "explanation": "拒绝不会同步抛出，因此缺少处理程序时会通过 unhandledrejection 机制或控制台报告。与未捕获异常不同，它本身不会中断脚本其余部分的执行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/catch",
    "topics": [
      "error-handling",
      "promises",
      "debugging"
    ]
  },
  {
    "id": 269,
    "type": "theoretical",
    "question": "开发者工具打开时，debugger; 语句有什么效果？",
    "options": [
      "它向控制台输出一条警告并继续执行",
      "它抛出 DebuggerError",
      "它在该行暂停执行，以便你检查状态",
      "它禁用页面上后续的断点"
    ],
    "correctIndex": 2,
    "explanation": "当调试器已附加时，debugger 语句相当于一个编程设置的断点。如果没有调试工具，它不会产生可见效果。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 270,
    "type": "theoretical",
    "question": "在典型的前端构建中，转译和打包有什么区别？",
    "options": [
      "它们是压缩 CSS 的同义词",
      "转译会为较旧的运行时重写语法，而打包会把模块和资源合并为更少的文件",
      "转译负责合并文件，而打包负责把类型注解转换为运行时检查",
      "打包只在浏览器中运行，而转译只在服务器上运行"
    ],
    "correctIndex": 1,
    "explanation": "Babel 等转译器把较新的语法转换为较旧的目标语法，而 webpack 或 Vite 等打包器解析导入并打包模块以供发布。两者通常在构建时运行，而不是在浏览器中。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "bundlers",
      "modules"
    ]
  },
  {
    "id": 271,
    "type": "theoretical",
    "question": "在典型的 JavaScript 引擎中，对象什么时候可以被垃圾回收？",
    "options": [
      "在引用它的变量离开作用域后立即回收，即使还存在其他引用",
      "正好闲置 30 秒之后",
      "当它无法再从任何根（如全局变量或活动调用栈）到达时",
      "仅在页面关闭时"
    ],
    "correctIndex": 2,
    "explanation": "引擎使用可达性而不是引用计数。当从全局对象或活动栈帧等根出发的引用链都无法到达某个对象时，它就可以被回收。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Memory_Management",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 272,
    "type": "theoretical",
    "question": "哪种模式会在长期运行的单页应用中造成内存泄漏？",
    "options": [
      "在循环中使用 let",
      "对小对象调用 JSON.parse",
      "对事件处理程序函数使用 const",
      "把已从文档中移除的游离 DOM 节点继续保存在全局数组中"
    ],
    "correctIndex": 3,
    "explanation": "从文档中移除节点并不会释放它，只要应用代码仍持有引用。全局缓存和被遗忘的监听器是让脱离的子树保持存活的常见根。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Memory_Management",
    "topics": [
      "memory-management",
      "dom",
      "events"
    ]
  },
  {
    "id": 273,
    "type": "theoretical",
    "question": "在把元数据与 DOM 元素关联时，WeakMap 为什么有助于避免内存泄漏？",
    "options": [
      "它的键是弱引用的，因此当键对象在其他地方不可达时，对应条目可以被回收",
      "它会在固定超时后自动删除所有条目",
      "它只以字符串形式存储值",
      "为了安全起见，它完全阻止垃圾回收"
    ],
    "correctIndex": 0,
    "explanation": "WeakMap 的键不会让对象保持存活。当元素被移除且没有其他引用时，元素本身及其元数据条目都可以被自动回收。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/WeakMap",
    "topics": [
      "memory-management",
      "map-set",
      "dom"
    ]
  },
  {
    "id": 274,
    "type": "theoretical",
    "question": "浏览器动画循环中什么会导致布局抖动？",
    "options": [
      "连续两次读取同一元素的样式",
      "使用 CSS transform 来移动元素",
      "在循环中交替写入样式与读取 offsetHeight 等布局属性",
      "使用 requestAnimationFrame 而不是 setInterval"
    ],
    "correctIndex": 2,
    "explanation": "写入样式会使布局失效，而读取几何属性会迫使浏览器立即重新计算。在一帧内反复写后读会破坏批处理，并可能占用大部分帧时间。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Performance",
    "topics": [
      "performance",
      "dom"
    ]
  },
  {
    "id": 275,
    "type": "theoretical",
    "question": "事件处理中的防抖（debouncing）用于什么场景？",
    "options": [
      "每个动画帧最多运行一次处理程序",
      "把处理程序延迟到一连串事件停止一段设定时间后才执行一次",
      "把回调转换为 Promise",
      "移除事件的浏览器默认行为"
    ],
    "correctIndex": 1,
    "explanation": "防抖函数会在每次事件到来时重启计时器，只在事件暂停后才执行，非常适合搜索输入和窗口缩放处理。相比之下，节流（throttling）以稳定的最高频率运行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/setTimeout",
    "topics": [
      "performance",
      "events",
      "timers"
    ]
  },
  {
    "id": 276,
    "type": "theoretical",
    "question": "为什么把不可信文本直接赋值给 element.innerHTML 很危险？",
    "options": [
      "对字符串它总是抛出 TypeError",
      "它比使用 textContent 慢，但除此之外是安全的",
      "它会自动把页面资源下载两次",
      "文本中的 script 元素或事件处理程序属性等标记可能被解析并执行"
    ],
    "correctIndex": 3,
    "explanation": "innerHTML 会把字符串解析为 HTML，因此攻击者控制的内容可以引入可执行的标记和属性。使用 textContent 或严格的净化器可以避免这种解析。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Element/innerHTML",
    "topics": [
      "security",
      "dom"
    ]
  },
  {
    "id": 277,
    "type": "theoretical",
    "question": "在会改变状态的表单中，反 CSRF 令牌的主要作用是什么？",
    "options": [
      "证明请求来自应用页面，因为第三方站点无法读取该令牌",
      "对传输中的表单数据进行加密",
      "让表单提交更快",
      "允许无需 CORS 的跨域请求"
    ],
    "correctIndex": 0,
    "explanation": "表单中包含并由服务器校验的每会话密钥可以防止外部站点伪造已认证的请求。传输加密是 TLS 的职责，而不是 CSRF 令牌的职责。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/Security",
    "topics": [
      "security"
    ]
  },
  {
    "id": 278,
    "type": "theoretical",
    "question": "哪个 DOM 属性可以安全地插入用户提供的文本而不将其解析为 HTML？",
    "options": [
      "innerHTML",
      "outerHTML",
      "textContent",
      "insertAdjacentHTML"
    ],
    "correctIndex": 2,
    "explanation": "textContent 设置节点的文本内容，并把所有尖括号当作普通字符。基于 HTML 的替代属性会解析标记，可能引入不需要的元素或脚本。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Node/textContent",
    "topics": [
      "security",
      "dom"
    ]
  },
  {
    "id": 279,
    "type": "theoretical",
    "question": "与传统脚本相比，带 type=\"module\" 的 script 元素默认行为如何？",
    "options": [
      "它像没有 defer 的传统脚本一样同步运行并阻塞解析",
      "它是延迟执行的，在文档解析完成后运行，并有自己的模块作用域",
      "它在 Web Worker 中运行，而不是主线程",
      "它不能导入其他文件"
    ],
    "correctIndex": 1,
    "explanation": "模块脚本会自动延迟执行，并在文档解析完成后运行。它们还使用严格模式和独立作用域，并且可以通过静态或动态 import 导入其他模块。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "modules",
      "strict-mode",
      "performance"
    ]
  },
  {
    "id": 280,
    "type": "theoretical",
    "question": "在单元测试中，mock 或 stub 的主要作用是什么？",
    "options": [
      "彻底消除对集成测试的需求",
      "自动修复测试发现的缺陷",
      "让测试套件在生产环境而非开发环境中运行",
      "用受控的替代品替换依赖项，使该单元可以被隔离测试"
    ],
    "correctIndex": 3,
    "explanation": "mock 和 stub 消除了测试中的网络、时序和数据库等不确定因素，使测试只针对被测单元。仍然需要集成测试来验证真实的协作者能否协同工作。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(1 + 2 + \"3\" + 4 + 5);",
    "options": [
      "12",
      "15",
      "3345",
      "33345"
    ],
    "correctIndex": 2,
    "explanation": "加法从左到右分组计算。1 + 2 等于 3，加上 \"3\" 得到 \"33\"，其余数字依次拼接为 \"3345\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Addition",
    "topics": [
      "coercion",
      "operators"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(\"5\" - 2 + \"3\");",
    "options": [
      "33",
      "5",
      "3",
      "233"
    ],
    "correctIndex": 0,
    "explanation": "减法会把 \"5\" 转换为 5，因此 \"5\" - 2 等于 3。再加上字符串 \"3\" 会把结果转回文本，得到 \"33\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Subtraction",
    "topics": [
      "coercion",
      "operators"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log([] + {});",
    "options": [
      "[object Object]0",
      "[object Object]",
      "0",
      "{}"
    ],
    "correctIndex": 1,
    "explanation": "数组会转换为空字符串，对象会转换为 \"[object Object]\"。两者相加得到 \"[object Object]\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Addition",
    "topics": [
      "coercion",
      "data-types",
      "operators"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(typeof [], typeof NaN, typeof /x/);",
    "options": [
      "object function object",
      "object number function",
      "function number object",
      "object number object"
    ],
    "correctIndex": 3,
    "explanation": "typeof [] 是 \"object\"，typeof NaN 是 \"number\"（尽管它表示非数值），typeof /x/ 是 \"object\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/typeof",
    "topics": [
      "data-types",
      "operators"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(NaN === NaN, Object.is(NaN, NaN));",
    "options": [
      "true true",
      "false false",
      "false true",
      "true false"
    ],
    "correctIndex": 2,
    "explanation": "NaN 永远不会与自身严格相等。Object.is 则认为 NaN 等于 NaN。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/is",
    "topics": [
      "equality",
      "data-types"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(\"0\" == false, \"\" == 0, \"0\" == 0);",
    "options": [
      "true true true",
      "true false true",
      "false true true",
      "false false false"
    ],
    "correctIndex": 0,
    "explanation": "宽松相等会把这些比较中的字符串和布尔值转换为数字。三次比较最终都是 0 与 0 相比。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Equality_comparisons_and_sameness",
    "topics": [
      "equality",
      "coercion"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(null == 0, null >= 0, null > 0);",
    "options": [
      "true true false",
      "false true false",
      "false false true",
      "true false true"
    ],
    "correctIndex": 1,
    "explanation": "null == 0 为 false，因为 null 只与 undefined 宽松相等。关系比较会把 null 转换为 0，因此 null >= 0 为 true，而 null > 0 为 false。",
    "mdnUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Comparison_Operators",
    "topics": [
      "equality",
      "coercion",
      "operators"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(undefined == null, undefined == 0, null == 0);",
    "options": [
      "false false true",
      "true true false",
      "false true false",
      "true false false"
    ],
    "correctIndex": 3,
    "explanation": "undefined 和 null 彼此宽松相等，但不与其他原始值相等。这里两者都不等于 0，所以结果是 true、false、false。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Equality_comparisons_and_sameness",
    "topics": [
      "equality",
      "coercion"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(\"\" == false, [] == false, [0] == false);",
    "options": [
      "true false true",
      "false true true",
      "true true true",
      "false false false"
    ],
    "correctIndex": 2,
    "explanation": "宽松相等会把空字符串转换为 0。[] 和 [0] 都会先转成字符串，再转成数字，因此每次比较都是 0 == false。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Equality_comparisons_and_sameness",
    "topics": [
      "equality",
      "coercion"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log([0] == false, [1] == true, [\"1\"] == 2);",
    "options": [
      "true true false",
      "false true false",
      "true false true",
      "false false true"
    ],
    "correctIndex": 0,
    "explanation": "数组在宽松相等前会先转换为字符串。\"0\" 转为 0，\"1\" 转为 1，而 true 转为 1，2 与 1 不匹配。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Equality_comparisons_and_sameness",
    "topics": [
      "equality",
      "coercion"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(JSON.stringify(\" \" + null + undefined + NaN));",
    "options": [
      "\"nullundefinedNaN\"",
      "\" nullundefinedNaN\"",
      "\" nullundefinedNaN3\"",
      "\"undefinedNaN\""
    ],
    "correctIndex": 1,
    "explanation": "一旦出现第一个字符串操作数，后续操作数都会按文本拼接。null、undefined 和 NaN 变成它们的字符串形式，JSON.stringify 让开头的空格可见。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Addition",
    "topics": [
      "coercion",
      "operators"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(3 * \"2\" - 1, \"3\" / \"1\", \"2\" ** 3);",
    "options": [
      "5 3 6",
      "3 3 8",
      "5 1 8",
      "5 3 8"
    ],
    "correctIndex": 3,
    "explanation": "乘法、除法和幂运算会把数字字符串转换为数字。结果分别是 6 - 1、3 / 1 和 2 的三次方。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Exponentiation",
    "topics": [
      "coercion",
      "operators"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(5 % \"2\", -5 % 2, 5 % -2);",
    "options": [
      "1 1 -1",
      "1 -1 -1",
      "1 -1 1",
      "-1 -1 1"
    ],
    "correctIndex": 2,
    "explanation": "字符串会转换为数字。JavaScript 在余数中保留被除数的符号，因此 -5 % 2 是 -1，5 % -2 是 1。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Remainder",
    "topics": [
      "coercion",
      "operators"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(+\"3\", +\"\", +\"abc\", -\"3\");",
    "options": [
      "3 0 NaN -3",
      "3 NaN NaN -3",
      "3 0 0 -3",
      "NaN 0 NaN 3"
    ],
    "correctIndex": 0,
    "explanation": "一元加号会转换为数字，因此 \"3\" 变成 3，\"\" 变成 0。\"abc\" 变成 NaN，对 \"3\" 使用一元减号得到 -3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Unary_plus",
    "topics": [
      "coercion",
      "operators"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log([] && {} ? \"truthy\" : \"falsy\");",
    "options": [
      "falsy",
      "truthy",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "数组和普通对象即使为空也是真值。&& 表达式得到该对象，三元运算符将其视为 true。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Truthy",
    "topics": [
      "truthiness",
      "operators"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(Boolean(\"false\"), Boolean(0), Boolean([]));",
    "options": [
      "false false true",
      "true true false",
      "false true true",
      "true false true"
    ],
    "correctIndex": 3,
    "explanation": "非空字符串和对象都是真值，而数字 0 是假值。Boolean 依次返回 true、false、true。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Boolean",
    "topics": [
      "truthiness",
      "data-types"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nlet x = 0;\nconsole.log(x && 5, x || 7, x ?? 7);",
    "options": [
      "5 7 7",
      "0 7 7",
      "0 7 0",
      "0 5 0"
    ],
    "correctIndex": 2,
    "explanation": "0 是假值，所以 && 返回 0，|| 返回 7。空值合并只检查 null 或 undefined，因此返回 0。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "operators",
      "truthiness",
      "nullish-coalescing"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(JSON.stringify([null ?? \"d\", undefined ?? \"d\", 0 ?? \"d\", \"\" ?? \"d\"]));",
    "options": [
      "[\"d\",\"d\",0,\"\"]",
      "[\"d\",\"d\",\"d\",\"d\"]",
      "[0,0,0,\"\"]",
      "[\"d\",\"d\",0,\"d\"]"
    ],
    "correctIndex": 0,
    "explanation": "空值合并只替换 null 和 undefined。0 和空字符串会被保留，JSON.stringify 将它们清晰地显示出来。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "nullish-coalescing",
      "truthiness"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(1 || 2, 0 || 2, null || 3, \"\" || 4);",
    "options": [
      "2 2 3 4",
      "1 2 3 4",
      "1 2 3 3",
      "1 0 null 4"
    ],
    "correctIndex": 1,
    "explanation": "逻辑或返回第一个真值操作数。这里只有 0、null 和空字符串需要回退值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Logical_OR",
    "topics": [
      "truthiness",
      "operators"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nlet x = 0;\nconsole.log(x || 10, x ?? 10);",
    "options": [
      "0 0",
      "10 10",
      "0 10",
      "10 0"
    ],
    "correctIndex": 3,
    "explanation": "假值 0 使逻辑或选择 10。空值合并不把 0 视为缺失，因此保留 0。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "truthiness",
      "nullish-coalescing"
    ]
  },
  {
    "id": 301,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(a);\nvar a = 2;\nconsole.log(a);",
    "options": [
      "undefined 2",
      "ReferenceError",
      "2 2",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "var 声明会被提升并在执行前初始化为 undefined。赋值为 2 发生在第二次输出之前。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/var",
    "topics": [
      "hoisting",
      "scope",
      "variables"
    ]
  },
  {
    "id": 302,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(f());\nfunction f() { return 3; }",
    "options": [
      "undefined",
      "ReferenceError",
      "3",
      "9"
    ],
    "correctIndex": 2,
    "explanation": "函数声明会连同函数体一起被提升。在文本定义之前调用 f 仍会返回 3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/function",
    "topics": [
      "hoisting",
      "functions"
    ]
  },
  {
    "id": 303,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(typeof g);\nvar g = function () {};\nconsole.log(typeof g);",
    "options": [
      "function function",
      "undefined function",
      "undefined undefined",
      "ReferenceError function"
    ],
    "correctIndex": 1,
    "explanation": "var 声明被提升为 undefined，而赋值的函数值不会被提升。赋值之后，typeof g 是 \"function\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/var",
    "topics": [
      "hoisting",
      "functions",
      "scope"
    ]
  },
  {
    "id": 304,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nfunction demo() {\n  console.log(typeof f);\n  var f = 1;\n  function f() {}\n  console.log(f);\n}\ndemo();",
    "options": [
      "undefined 1",
      "function function",
      "1 1",
      "function 1"
    ],
    "correctIndex": 3,
    "explanation": "在 demo 内部，函数声明被提升并初始化，所以第一次输出看到的是一个函数。之后的赋值把同一个绑定改为 1。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/function",
    "topics": [
      "hoisting",
      "scope",
      "functions"
    ]
  },
  {
    "id": 305,
    "type": "practical",
    "question": "会报告什么错误？\n\ntry {\n  console.log(x);\n  let x = 1;\n} catch (e) {\n  console.log(e.name);\n}",
    "options": [
      "TypeError",
      "SyntaxError",
      "ReferenceError",
      "RangeError"
    ],
    "correctIndex": 2,
    "explanation": "let 绑定在进入代码块时创建，但直到声明语句执行前都保持未初始化。先读取它会抛出 ReferenceError，catch 会输出其名称。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let",
    "topics": [
      "scope",
      "hoisting",
      "error-handling"
    ]
  },
  {
    "id": 306,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nlet x = 1;\ntry {\n  { console.log(x); let x = 2; }\n} catch (e) {\n  console.log(e.name, x);\n}",
    "options": [
      "ReferenceError 1",
      "1 2",
      "ReferenceError 2",
      "SyntaxError 1"
    ],
    "correctIndex": 0,
    "explanation": "内部的 let x 在整个代码块中遮蔽外部 x，在第一次输出时仍处于暂时性死区。catch 输出 ReferenceError，随后输出未改变的外部值 1。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let",
    "topics": [
      "scope",
      "hoisting"
    ]
  },
  {
    "id": 307,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nvar x = 1;\n{ let x = 2; console.log(x); }\nconsole.log(x);",
    "options": [
      "1 2",
      "2 1",
      "2 2",
      "SyntaxError"
    ],
    "correctIndex": 1,
    "explanation": "块级作用域的 let x 与函数作用域的 var x 彼此独立。内部输出 2，外部仍输出 1。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let",
    "topics": [
      "scope",
      "variables"
    ]
  },
  {
    "id": 308,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconst fs = [];\nfor (var i = 0; i < 3; i++) fs.push(() => i);\nconsole.log(fs[0](), fs[1](), fs[2]());",
    "options": [
      "0 1 2",
      "1 2 3",
      "0 0 0",
      "3 3 3"
    ],
    "correctIndex": 3,
    "explanation": "所有箭头函数都闭包捕获同一个 var 绑定。循环结束后该绑定为 3，因此每次调用都输出 3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/var",
    "topics": [
      "closures",
      "scope",
      "functions"
    ]
  },
  {
    "id": 309,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconst fs = [];\nfor (let i = 0; i < 3; i++) fs.push(() => i);\nconsole.log(JSON.stringify(fs.map(f => f())));",
    "options": [
      "[3,3,3]",
      "[0,0,0]",
      "[0,1,2]",
      "[1,2,3]"
    ],
    "correctIndex": 2,
    "explanation": "每次使用 let 的循环迭代都会创建一个新的绑定供箭头函数捕获。对这些函数求值得到 0、1、2，JSON.stringify 去掉了空格。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let",
    "topics": [
      "closures",
      "scope",
      "functions"
    ]
  },
  {
    "id": 310,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconst obj = {\n  x: 1,\n  f: function () { \"use strict\"; return this && this.x; }\n};\nconst g = obj.f;\nconsole.log(obj.f(), g());",
    "options": [
      "1 undefined",
      "1 1",
      "undefined 1",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "严格模式函数先作为方法调用，因此 this 是 obj，this && this.x 为 1。提取后直接调用时 this 为 undefined，守卫表达式返回 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this",
    "topics": [
      "this-binding",
      "strict-mode",
      "functions"
    ]
  },
  {
    "id": 311,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nfunction f() { \"use strict\"; return this === undefined; }\nconsole.log(f());",
    "options": [
      "false",
      "true",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "严格模式指令使普通函数调用中的 this 为 undefined。因此与 undefined 的比较返回 true。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Strict_mode",
    "topics": [
      "strict-mode",
      "this-binding"
    ]
  },
  {
    "id": 312,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconst obj = { x: 2, f() { return this.x; } };\nconst nested = { x: 5, f: obj.f };\nconsole.log(nested.f(), obj.f.call({ x: 9 }));",
    "options": [
      "2 9",
      "5 2",
      "2 5",
      "5 9"
    ],
    "correctIndex": 3,
    "explanation": "nested.f 作为 nested 的方法调用，所以 this.x 是 5。call 显式把第二次调用的 this 设为 x 为 9 的对象。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/call",
    "topics": [
      "this-binding",
      "functions"
    ]
  },
  {
    "id": 313,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nlet x = 1;\nswitch (x) {\n  case 1: console.log(\"a\");\n  case 2: console.log(\"b\"); break;\n  default: console.log(\"c\");\n}",
    "options": [
      "a",
      "a b c",
      "a b",
      "b"
    ],
    "correctIndex": 2,
    "explanation": "case 1 匹配并输出 a。case 2 之前没有 break，执行会继续穿透，在 break 前输出 b。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/switch",
    "topics": [
      "equality"
    ]
  },
  {
    "id": 314,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nlet x = 3;\nswitch (x) {\n  case 1: console.log(\"a\"); break;\n  case 3: console.log(\"c\");\n  case 4: console.log(\"d\"); break;\n  default: console.log(\"z\");\n}",
    "options": [
      "c d",
      "c",
      "c d z",
      "z"
    ],
    "correctIndex": 0,
    "explanation": "case 3 匹配并输出 c。由于没有 break，它会继续执行 case 4，输出 d，然后在 break 处停止。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/switch",
    "topics": [
      "equality"
    ]
  },
  {
    "id": 315,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nswitch (\"1\") {\n  case 1: console.log(\"number\"); break;\n  default: console.log(\"other\");\n}",
    "options": [
      "number",
      "other",
      "number other",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "switch 比较使用严格相等。字符串 \"1\" 与数字 1 不匹配，因此执行 default 分支。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/switch",
    "topics": [
      "equality",
      "coercion"
    ]
  },
  {
    "id": 316,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log((1, 2, 3));",
    "options": [
      "1",
      "2",
      "123",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "逗号运算符会求值每个操作数并返回最后一个。括号中的表达式因此求值为 3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Comma_operator",
    "topics": [
      "operators"
    ]
  },
  {
    "id": 317,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nlet x = 0;\nconsole.log((x++, x + 1, x));",
    "options": [
      "0",
      "2",
      "1",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "x++ 把 x 增加到 1，同时返回旧值，而旧值在这里被丢弃。中间的 x + 1 也被丢弃，最终的 x 是 1。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Comma_operator",
    "topics": [
      "operators"
    ]
  },
  {
    "id": 318,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nfor (let i = 0, j = 5; i < j; i++, j--) console.log(i + j);",
    "options": [
      "5 5 5",
      "5 5",
      "0 5 1 4",
      "4 4 4"
    ],
    "correctIndex": 0,
    "explanation": "for 的更新子句使用逗号运算符同时递增 i 和递减 j。从 0 和 5 开始，三次迭代中它们的和始终为 5。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for",
    "topics": [
      "operators"
    ]
  },
  {
    "id": 319,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(2 + true, 2 + false, true + true);",
    "options": [
      "2 2 2",
      "3 2 2",
      "3 2 1",
      "true false 2"
    ],
    "correctIndex": 1,
    "explanation": "当 + 的某个操作数是布尔值时，布尔值会转换为数字。三个和分别是 3、2、2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Addition",
    "topics": [
      "coercion",
      "operators"
    ]
  },
  {
    "id": 320,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(\"3\" * \"2\" + \"1\");",
    "options": [
      "6",
      "7",
      "61",
      "321"
    ],
    "correctIndex": 2,
    "explanation": "乘法把两个字符串都转换为数字，得到 6。再加上字符串 \"1\" 会进行拼接，而不是数值相加。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Addition",
    "topics": [
      "coercion",
      "operators"
    ]
  },
  {
    "id": 321,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(1 < 2 < 3, 3 < 2 < 1);",
    "options": [
      "true false",
      "false true",
      "false false",
      "true true"
    ],
    "correctIndex": 3,
    "explanation": "第一次比较变成 true < 3，即 1 < 3。第二次变成 false < 1，即 0 < 1，所以两个结果都是 true。",
    "mdnUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Comparison_Operators",
    "topics": [
      "coercion",
      "operators"
    ]
  },
  {
    "id": 322,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(\"b\" > \"a\", \"10\" > \"9\", \"10\" > 9);",
    "options": [
      "true false true",
      "true true true",
      "false false true",
      "true false false"
    ],
    "correctIndex": 0,
    "explanation": "当两个操作数都是字符串时，比较按字典序进行，因此 \"10\" 小于 \"9\"。当一个操作数是数字时，数值比较使 \"10\" 大于 9。",
    "mdnUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Comparison_Operators",
    "topics": [
      "coercion",
      "operators"
    ]
  },
  {
    "id": 323,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log({} + 1, 1 + {});",
    "options": [
      "1[object Object] [object Object]1",
      "[object Object]1 1[object Object]",
      "[object Object] [object Object]",
      "11"
    ],
    "correctIndex": 1,
    "explanation": "在参数位置，{} 是对象字面量，其原始字符串为 \"[object Object]\"。在它之前或之后加 1 只改变这段文本出现的位置。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Addition",
    "topics": [
      "coercion",
      "operators",
      "data-types"
    ]
  },
  {
    "id": 324,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(typeof (function () {}), typeof (class C {}), typeof Symbol(\"x\"), typeof 1n);",
    "options": [
      "function object symbol bigint",
      "function function symbol number",
      "function function symbol bigint",
      "object function symbol bigint"
    ],
    "correctIndex": 2,
    "explanation": "函数表达式、类、Symbol 值和 BigInt 值的 typeof 结果分别是 function、function、symbol 和 bigint。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/typeof",
    "topics": [
      "data-types",
      "symbols",
      "bigint"
    ]
  },
  {
    "id": 325,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(typeof NaN, typeof Infinity, typeof -Infinity);",
    "options": [
      "string number number",
      "number string number",
      "number number string",
      "number number number"
    ],
    "correctIndex": 3,
    "explanation": "NaN、Infinity 和 -Infinity 都是 Number 类型的值。它们的 typeof 结果是 \"number\"，即使 NaN 表示非数值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/typeof",
    "topics": [
      "data-types"
    ]
  },
  {
    "id": 326,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(void 0, void \"x\", typeof void 0);",
    "options": [
      "undefined undefined undefined",
      "undefined x undefined",
      "undefined undefined string",
      "0 x undefined"
    ],
    "correctIndex": 0,
    "explanation": "void 会求值其操作数并始终产生 undefined。typeof void 0 也是 undefined，因此三个参数都输出 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/void",
    "topics": [
      "operators",
      "data-types"
    ]
  },
  {
    "id": 327,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(+[], +[1], +[1, 2], +\"\");",
    "options": [
      "0 1 0 NaN",
      "0 1 NaN 0",
      "NaN 1 NaN 0",
      "0 NaN NaN 0"
    ],
    "correctIndex": 1,
    "explanation": "一元加号使用数字转换。空数组变成 \"\" 再变成 0，[1] 变成 1，[1, 2] 变成 \"1,2\" 即 NaN，空字符串变成 0。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Unary_plus",
    "topics": [
      "coercion",
      "data-types",
      "operators"
    ]
  },
  {
    "id": 328,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(!\"\", !0, !1, ![], !!{});",
    "options": [
      "false false true true false",
      "true true false true false",
      "true true false false true",
      "true true false false false"
    ],
    "correctIndex": 2,
    "explanation": "逻辑非返回布尔值并依据真值判断。空字符串和 0 是假值，1、数组和对象是真值，因此对对象双重非运算为 true。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Logical_NOT",
    "topics": [
      "truthiness",
      "operators"
    ]
  },
  {
    "id": 329,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log((null ?? 0) || 5, (0 ?? 1) || 2);",
    "options": [
      "0 2",
      "5 1",
      "0 1",
      "5 2"
    ],
    "correctIndex": 3,
    "explanation": "第一次空值合并把 null 变成 0，随后或运算把这个 0 替换为 5。第二组中 0 不是空值，因此空值合并保留 0，或运算再选择 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "nullish-coalescing",
      "truthiness",
      "operators"
    ]
  },
  {
    "id": 330,
    "type": "practical",
    "question": "这段代码会输出什么？\n\nconsole.log(typeof (0, function () {}), (0, 1, 2));",
    "options": [
      "function 2",
      "function 0",
      "object 2",
      "function 1"
    ],
    "correctIndex": 0,
    "explanation": "typeof (0, function () {}) 对最后一个逗号操作数（一个函数）应用 typeof。第二个括号中的逗号表达式同样返回其最后一个操作数 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Comma_operator",
    "topics": [
      "operators",
      "data-types"
    ]
  },
  {
    "id": 331,
    "type": "practical",
    "question": "输出是什么？\n\nconst a = [1, , 3];\nconst r = a.map(x => x * 2);\nconsole.log(JSON.stringify(r));",
    "options": [
      "[2,NaN,6]",
      "[2,null,6]",
      "[2,undefined,6]",
      "[2,0,6]"
    ],
    "correctIndex": 1,
    "explanation": "map 会跳过空位并在结果中保留该空位，因此回调函数只对 1 和 3 运行。JSON.stringify 将稀疏空位渲染为 null，得到 [2,null,6]。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/map",
    "topics": [
      "arrays",
      "array-methods",
      "json"
    ]
  },
  {
    "id": 332,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(JSON.stringify([NaN, 0, -1, 2].filter(Boolean)));",
    "options": [
      "[NaN,-1,2]",
      "[0,-1,2]",
      "[-1,2]",
      "[NaN,0,-1,2]"
    ],
    "correctIndex": 2,
    "explanation": "filter 保留回调结果为真值（truthy）的值。Boolean 将 NaN 和 0 转换为 false，而 -1 和 2 是真值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/filter",
    "topics": [
      "array-methods",
      "truthiness",
      "json"
    ]
  },
  {
    "id": 333,
    "type": "practical",
    "question": "输出或抛出什么？\n\nconst r = [].reduce((a, b) => a + b);\nconsole.log(r);",
    "options": [
      "TypeError",
      "undefined",
      "0",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "当数组为空、无法调用回调时，reduce 需要提供初始值。没有初始值，它会在 console.log 执行之前抛出 TypeError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce",
    "topics": [
      "array-methods",
      "error-handling"
    ]
  },
  {
    "id": 334,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log([].reduce((a, b) => a + b, 5));",
    "options": [
      "undefined",
      "5",
      "0",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "有了初始值，reduce 就可以处理空数组。回调不会运行，因此初始值 5 原样返回。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce",
    "topics": [
      "array-methods"
    ]
  },
  {
    "id": 335,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(JSON.stringify({ every: [].every(Boolean), some: [].some(Boolean) }));",
    "options": [
      "{\"every\":false,\"some\":false}",
      "{\"every\":false,\"some\":true}",
      "{\"every\":true,\"some\":false}",
      "{\"every\":true,\"some\":true}"
    ],
    "correctIndex": 2,
    "explanation": "对于空数组，every 返回 true，因为没有任何元素未通过测试。some 返回 false，因为没有任何元素通过测试。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/every",
    "topics": [
      "array-methods",
      "objects",
      "json"
    ]
  },
  {
    "id": 336,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log([NaN].find(x => x === NaN));",
    "options": [
      "NaN",
      "0",
      "null",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "find 返回第一个使回调结果为真值的元素。NaN 永远不会严格等于自身，因此没有元素匹配，find 返回 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/find",
    "topics": [
      "array-methods",
      "equality"
    ]
  },
  {
    "id": 337,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log([1, NaN, 3].findIndex(Number.isNaN));",
    "options": [
      "1",
      "-1",
      "0",
      "2"
    ],
    "correctIndex": 0,
    "explanation": "findIndex 会把值、索引和数组传给回调。Number.isNaN 只使用第一个参数，在索引 1 处找到 NaN，并返回该索引。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/findIndex",
    "topics": [
      "array-methods",
      "data-types"
    ]
  },
  {
    "id": 338,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(JSON.stringify([1, [2, [3]]].flat()));",
    "options": [
      "[1,2,3]",
      "[1,2,[3]]",
      "[1,[2,[3]]]",
      "[1,[2,3]]"
    ],
    "correctIndex": 1,
    "explanation": "不传深度参数时，flat 只展开一层。内部数组 [3] 仍然存在，因为它深达两层。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/flat",
    "topics": [
      "arrays",
      "array-methods"
    ]
  },
  {
    "id": 339,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(JSON.stringify([1, [2, [3, [4]]]].flat(Infinity)));",
    "options": [
      "[1,2,[3,[4]]]",
      "[1,2,3,[4]]",
      "[1,2,3,4]",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "flat 接受 Infinity 作为深度，并递归移除所有嵌套的数组层。展开后的值是 1、2、3 和 4。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/flat",
    "topics": [
      "arrays",
      "array-methods"
    ]
  },
  {
    "id": 340,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(JSON.stringify([10, 2, 1].sort()));",
    "options": [
      "[1,2,10]",
      "[10,1,2]",
      "[2,1,10]",
      "[1,10,2]"
    ],
    "correctIndex": 3,
    "explanation": "不带比较器时，sort 会把元素转换为字符串并按字典序排序。按字符串顺序，10 位于 1 和 2 之间。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/sort",
    "topics": [
      "array-methods",
      "strings",
      "coercion"
    ]
  },
  {
    "id": 341,
    "type": "practical",
    "question": "输出是什么？\n\nconst a = [3, 1, 2];\nconst r = a.sort((x, y) => x - y);\nconsole.log(JSON.stringify({ same: a === r, a }));",
    "options": [
      "{\"same\":true,\"a\":[1,2,3]}",
      "{\"same\":false,\"a\":[1,2,3]}",
      "{\"same\":true,\"a\":[3,1,2]}",
      "{\"same\":false,\"a\":[3,1,2]}"
    ],
    "correctIndex": 0,
    "explanation": "sort 会修改原数组并返回同一个数组对象。数值比较器将这些值排列为 1、2、3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/sort",
    "topics": [
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 342,
    "type": "practical",
    "question": "输出是什么？\n\nconst a = [1, 2, 3];\nconst b = a.slice(1);\nb.push(9);\nconsole.log(JSON.stringify({ a, b }));",
    "options": [
      "{\"a\":[1,2,3,9],\"b\":[2,3,9]}",
      "{\"a\":[1,2,3],\"b\":[2,3,9]}",
      "{\"a\":[1,2,3],\"b\":[1,2,3,9]}",
      "{\"a\":[2,3,9],\"b\":[2,3,9]}"
    ],
    "correctIndex": 1,
    "explanation": "slice 返回一个包含从索引 1 开始的元素的新数组。向 b 中 push 不会改变 a。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/slice",
    "topics": [
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 343,
    "type": "practical",
    "question": "输出是什么？\n\nconst a = [1, 2, 3, 4];\nconst r = a.splice(1, 2, 9);\nconsole.log(JSON.stringify({ a, r }));",
    "options": [
      "{\"a\":[1,9,4],\"r\":[1,2]}",
      "{\"a\":[1,2,9,4],\"r\":[2,3]}",
      "{\"a\":[1,9,4],\"r\":[2,3]}",
      "{\"a\":[1,2,3,4],\"r\":[9]}"
    ],
    "correctIndex": 2,
    "explanation": "splice 从索引 1 开始移除两个元素，并在其位置插入 9。它返回被移除的元素 [2,3]，并修改 a。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/splice",
    "topics": [
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 344,
    "type": "practical",
    "question": "输出是什么？\n\nconst a = [1, 2, 3];\nconst r = a.splice(-1, 1);\nconsole.log(JSON.stringify({ a, r }));",
    "options": [
      "{\"a\":[1,2,3],\"r\":[3]}",
      "{\"a\":[1],\"r\":[2,3]}",
      "{\"a\":[1,2],\"r\":[2]}",
      "{\"a\":[1,2],\"r\":[3]}"
    ],
    "correctIndex": 3,
    "explanation": "负数的起始位置从末尾开始计数，因此 -1 指向最后一个元素。splice 移除 3，返回 [3]，并使 a 保持为 [1,2]。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/splice",
    "topics": [
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 345,
    "type": "practical",
    "question": "输出是什么？\n\nconst a = [1, 2, 3];\nconst r = a.reverse();\nconsole.log(JSON.stringify({ same: a === r, first: a[0] }));",
    "options": [
      "{\"same\":true,\"first\":3}",
      "{\"same\":false,\"first\":3}",
      "{\"same\":true,\"first\":1}",
      "{\"same\":false,\"first\":1}"
    ],
    "correctIndex": 0,
    "explanation": "reverse 会修改原数组并返回同一个数组引用。反转后，第一个元素是 3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/reverse",
    "topics": [
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 346,
    "type": "practical",
    "question": "输出是什么？\n\nconst a = [1];\nconst b = a.concat([2]);\nconsole.log(JSON.stringify({ a, b }));",
    "options": [
      "{\"a\":[1,2],\"b\":[1,2]}",
      "{\"a\":[1],\"b\":[1,2]}",
      "{\"a\":[1],\"b\":[2]}",
      "{\"a\":[2],\"b\":[1,2]}"
    ],
    "correctIndex": 1,
    "explanation": "concat 返回一个新数组，不会修改原数组。新数组包含 a 的元素，后接 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/concat",
    "topics": [
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 347,
    "type": "practical",
    "question": "输出是什么？\n\nconst obj = { x: 0 };\nconst a = Array(3).fill(obj);\na[0].x = 1;\nconsole.log(JSON.stringify(a));",
    "options": [
      "[{\"x\":1},{\"x\":0},{\"x\":0}]",
      "[{\"x\":1},{\"x\":1},{\"x\":0}]",
      "[{\"x\":1},{\"x\":1},{\"x\":1}]",
      "[{\"x\":0},{\"x\":0},{\"x\":0}]"
    ],
    "correctIndex": 2,
    "explanation": "fill 重复的是同一个值，而该值是一个对象引用。通过 a[0] 进行的修改在每个位置都可见。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/fill",
    "topics": [
      "array-methods",
      "arrays",
      "objects"
    ]
  },
  {
    "id": 348,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(JSON.stringify(Array.from({ length: 3 }, (_, i) => i * 2)));",
    "options": [
      "[0,1,2]",
      "[1,2,3]",
      "[2,4,6]",
      "[0,2,4]"
    ],
    "correctIndex": 3,
    "explanation": "Array.from 将类数组对象转换为三个 undefined 值并逐一映射。索引参数产生 0、2 和 4。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/from",
    "topics": [
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 349,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(JSON.stringify({ of: Array.of(3).length, ctor: Array(3).length }));",
    "options": [
      "{\"of\":1,\"ctor\":3}",
      "{\"of\":3,\"ctor\":3}",
      "{\"of\":1,\"ctor\":1}",
      "{\"of\":0,\"ctor\":3}"
    ],
    "correctIndex": 0,
    "explanation": "Array.of 将其参数视为元素，因此只创建一个元素。而传入一个数字时，Array 构造函数将其作为长度。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/of",
    "topics": [
      "arrays",
      "array-methods"
    ]
  },
  {
    "id": 350,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(JSON.stringify([1, 2, 3, 4, 5].copyWithin(0, 3)));",
    "options": [
      "[1,2,3,4,5]",
      "[4,5,3,4,5]",
      "[3,4,5,4,5]",
      "[4,5,1,2,3]"
    ],
    "correctIndex": 1,
    "explanation": "copyWithin 将索引 3 到末尾的元素复制到位置 0。值 4 和 5 覆盖了前两个位置，并返回修改后的数组。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/copyWithin",
    "topics": [
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log([NaN].includes(NaN));",
    "options": [
      "false",
      "0",
      "true",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "includes 使用 SameValueZero 算法，该算法认为 NaN 等于 NaN。因此搜索找到了该元素。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/includes",
    "topics": [
      "array-methods",
      "equality"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log([NaN].indexOf(NaN));",
    "options": [
      "0",
      "1",
      "NaN",
      "-1"
    ],
    "correctIndex": 3,
    "explanation": "indexOf 使用严格相等，而 NaN 不严格等于自身。没有找到匹配项，因此返回 -1。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/indexOf",
    "topics": [
      "array-methods",
      "equality"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "输出是什么？\n\nconst a = [1];\nconst b = a;\nb.push(2);\nconsole.log(a.length);",
    "options": [
      "2",
      "1",
      "3",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "赋值复制的是数组引用，而不是数组内容。两个变量指向同一个数组，因此 push 会改变 a 所看到的内容。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Assignment",
    "topics": [
      "arrays",
      "array-methods",
      "variables"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "输出是什么？\n\nconst a = [{ n: 1 }];\nconst b = [...a];\nb[0].n = 2;\nconsole.log(a[0].n);",
    "options": [
      "1",
      "2",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "数组展开会创建一个新的外层数组，但复制的是嵌套引用。索引 0 处的对象被共享，因此修改 n 会通过 a 体现出来。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Spread_syntax",
    "topics": [
      "spread-rest",
      "arrays",
      "objects"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(JSON.stringify([...\"abc\"]));",
    "options": [
      "[\"abc\"]",
      "[\"a,b,c\"]",
      "[\"a\",\"b\",\"c\"]",
      "[3]"
    ],
    "correctIndex": 2,
    "explanation": "字符串是可迭代的，因此数组展开会将其展开为单个字符。JSON.stringify 显示三个字符字符串。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Spread_syntax",
    "topics": [
      "spread-rest",
      "strings",
      "string-methods"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "输出是什么？\n\nconst [first, ...rest] = [1, 2, 3];\nconsole.log(JSON.stringify({ first, rest }));",
    "options": [
      "{\"first\":1,\"rest\":[3]}",
      "{\"first\":[1],\"rest\":[2,3]}",
      "{\"first\":1,\"rest\":[]}",
      "{\"first\":1,\"rest\":[2,3]}"
    ],
    "correctIndex": 3,
    "explanation": "数组解构将第一个元素赋给 first。剩余模式（rest）将所有剩余元素收集到一个新数组中。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring",
      "spread-rest",
      "arrays"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "输出是什么？\n\nconst { a = 1, b = 2 } = { a: undefined, b: null };\nconsole.log(JSON.stringify({ a, b }));",
    "options": [
      "{\"a\":1,\"b\":null}",
      "{\"a\":1,\"b\":2}",
      "{\"a\":undefined,\"b\":null}",
      "{\"a\":undefined,\"b\":2}"
    ],
    "correctIndex": 0,
    "explanation": "解构默认值仅在属性为 undefined 时生效。null 不是 undefined，因此被保留。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring",
      "objects"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "输出是什么？\n\nconst { n: value } = { n: 7 };\nconsole.log(value);",
    "options": [
      "undefined",
      "7",
      "n",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "解构模式读取属性 n，但将其绑定到本地名称 value。打印出的值是 7。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring",
      "objects"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "输出是什么？\n\nconst { user: { name = \"guest\" } = {} } = {};\nconsole.log(name);",
    "options": [
      "undefined",
      "null",
      "guest",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "user 属性缺失，因此使用嵌套默认值 {}。从该空对象解构 name 时，再应用 guest 默认值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring",
      "objects"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "输出是什么？\n\nconst k = \"id\";\nconst o = { [k]: 1, k: 2 };\nconsole.log(JSON.stringify(o));",
    "options": [
      "{\"k\":1,\"k\":2}",
      "{\"id\":1,\"id\":2}",
      "{\"k\":2,\"id\":1}",
      "{\"id\":1,\"k\":2}"
    ],
    "correctIndex": 3,
    "explanation": "带方括号的键使用 k 的值作为属性名，即 id。不带方括号的 k 属性名就是字面的 k。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Object_initializer",
    "topics": [
      "objects",
      "property-descriptors"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "输出是什么？\n\nconst o = { b: 1, 2: \"two\", 1: \"one\", a: 3 };\nconsole.log(Object.keys(o).join(\",\"));",
    "options": [
      "1,2,b,a",
      "b,2,1,a",
      "2,1,b,a",
      "b,1,2,a"
    ],
    "correctIndex": 0,
    "explanation": "类似整数的键首先按数字升序列出。字符串键随后按插入顺序排列，得到 b 然后是 a。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/keys",
    "topics": [
      "objects",
      "property-descriptors"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(Object.values({ a: 1, b: 2 }).reduce((s, n) => s + n, 0));",
    "options": [
      "0",
      "3",
      "NaN",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Object.values 按与 Object.keys 相同的属性顺序返回 [1,2]。reduce 将这些数字加到初始值 0 上。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/values",
    "topics": [
      "objects",
      "property-descriptors",
      "array-methods"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(JSON.stringify(Object.entries({ a: 1, b: 2 })));",
    "options": [
      "{\"a\":1,\"b\":2}",
      "[\"a\",\"b\"]",
      "[[\"a\",1],[\"b\",2]]",
      "[1,2]"
    ],
    "correctIndex": 2,
    "explanation": "Object.entries 返回键值对的数组。每一对都是包含两个元素的数组，因此 JSON.stringify 显示嵌套数组。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/entries",
    "topics": [
      "objects",
      "property-descriptors"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(JSON.stringify(Object.fromEntries([[\"a\", 1], [\"b\", 2]])));",
    "options": [
      "[[\"a\",1],[\"b\",2]]",
      "[\"a\",\"b\"]",
      "[1,2]",
      "{\"a\":1,\"b\":2}"
    ],
    "correctIndex": 3,
    "explanation": "Object.fromEntries 根据可迭代的键值对构建对象。每一对提供属性名和值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/fromEntries",
    "topics": [
      "objects",
      "property-descriptors"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "输出是什么？\n\nconst src = { n: 1 };\nconst dst = Object.assign({}, src);\ndst.n = 2;\nconsole.log(JSON.stringify({ src, dst }));",
    "options": [
      "{\"src\":{\"n\":1},\"dst\":{\"n\":2}}",
      "{\"src\":{\"n\":2},\"dst\":{\"n\":2}}",
      "{\"src\":{\"n\":1},\"dst\":{\"n\":1}}",
      "{\"src\":{},\"dst\":{\"n\":2}}"
    ],
    "correctIndex": 0,
    "explanation": "Object.assign 将自身可枚举属性复制到一个新的目标对象。修改复制过来的原始值属性不会影响 src。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/assign",
    "topics": [
      "objects",
      "property-descriptors"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "输出是什么？\n\nconst target = { a: 1 };\nconst r = Object.assign(target, { b: 2 });\nconsole.log(JSON.stringify({ same: r === target, target }));",
    "options": [
      "{\"same\":false,\"target\":{\"a\":1,\"b\":2}}",
      "{\"same\":true,\"target\":{\"a\":1,\"b\":2}}",
      "{\"same\":true,\"target\":{\"b\":2}}",
      "{\"same\":false,\"target\":{\"a\":1}}"
    ],
    "correctIndex": 1,
    "explanation": "Object.assign 会修改并返回其目标对象。源对象的属性 b 被添加到 target，因此 target 和 r 指向同一个对象。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/assign",
    "topics": [
      "objects",
      "property-descriptors"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "输出是什么？\n\nconst o = { a: { b: 1 } };\nconsole.log(o.x?.b);",
    "options": [
      "null",
      "0",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "当 o.x 为 undefined 时，可选链会短路。表达式求值为 undefined，而不是在读取 b 时抛出错误。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining",
      "objects"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "输出是什么？\n\nconst o = {};\nconsole.log(o.fn?.());",
    "options": [
      "null",
      "TypeError",
      "0",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "可选调用语法会检查 o.fn 是否可调用。由于它是 undefined，调用被跳过，表达式结果为 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining",
      "functions"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(JSON.stringify([0 ?? 5, 0 || 5]));",
    "options": [
      "[0,5]",
      "[5,5]",
      "[0,0]",
      "[5,0]"
    ],
    "correctIndex": 0,
    "explanation": "空值合并运算符仅在值为 null 或 undefined 时才回退，因此保留 0。逻辑或对所有假值都会回退，因此返回 5。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "nullish-coalescing",
      "truthiness",
      "operators"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "输出是什么？\n\nconst n = NaN;\nconsole.log(n ?? 1);",
    "options": [
      "1",
      "NaN",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "空值合并运算符只替换 null 或 undefined。NaN 两者都不是，因此返回左操作数。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "nullish-coalescing",
      "data-types"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "输出是什么？\n\nconst o = { a: 1, b: undefined, c: function () {} };\nconsole.log(JSON.stringify(JSON.parse(JSON.stringify(o))));",
    "options": [
      "{\"a\":1,\"b\":null}",
      "{\"a\":1,\"c\":null}",
      "{\"a\":1}",
      "{\"a\":1,\"b\":undefined,\"c\":null}"
    ],
    "correctIndex": 2,
    "explanation": "JSON.stringify 会省略值为 undefined 或函数的对象属性。解析后的对象只包含 a，因此将其字符串化得到 {\"a\":1}。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "json",
      "objects"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "输出是什么？\n\nconst o = { d: new Date(0) };\nconsole.log(JSON.stringify(JSON.parse(JSON.stringify(o))));",
    "options": [
      "{\"d\":{}}",
      "{\"d\":0}",
      "{\"d\":\"1970-01-01T00:00:00Z\"}",
      "{\"d\":\"1970-01-01T00:00:00.000Z\"}"
    ],
    "correctIndex": 3,
    "explanation": "Date 对象有一个 toJSON 方法，返回 ISO 字符串。经过往返转换后，该字符串保留在解析后的对象中。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "json",
      "objects"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "输出是什么？\n\nconst s = '{\"n\":2}';\nconsole.log(JSON.parse(s, (k, v) => k === \"n\" ? v * 2 : v).n);",
    "options": [
      "4",
      "2",
      "NaN",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "JSON.parse 会为每个键调用 reviver 函数。当键为 n 时，reviver 将数值从 2 翻倍为 4。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse",
    "topics": [
      "json",
      "functions"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "输出是什么？\n\nconst m = new Map();\nconst k = {};\nm.set(k, 1);\nconsole.log(m.get({}));",
    "options": [
      "1",
      "undefined",
      "null",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Map 按标识（identity）而非结构比较对象键。传给 get 的对象与 k 不同，因此找不到对应条目。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map",
    "topics": [
      "map-set",
      "objects"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "输出是什么？\n\nconst m = new Map([[1, \"a\"], [1, \"b\"]]);\nconsole.log(JSON.stringify({ size: m.size, value: m.get(1) }));",
    "options": [
      "{\"size\":2,\"value\":\"a\"}",
      "{\"size\":2,\"value\":\"b\"}",
      "{\"size\":1,\"value\":\"b\"}",
      "{\"size\":1,\"value\":\"a\"}"
    ],
    "correctIndex": 2,
    "explanation": "Map 的键在其相等规则下必须唯一。两次设置键 1 只保留一个条目，并将值替换为 b。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(JSON.stringify([...new Map([[\"a\", 1], [\"b\", 2]])]));",
    "options": [
      "[\"a\",\"b\"]",
      "[1,2]",
      "{\"a\":1,\"b\":2}",
      "[[\"a\",1],[\"b\",2]]"
    ],
    "correctIndex": 3,
    "explanation": "展开 Map 会按插入顺序产生其条目。每个条目都是包含键和值的两元素数组。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map",
    "topics": [
      "map-set",
      "spread-rest"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(new Set([1, 2, 2, NaN, NaN]).size);",
    "options": [
      "3",
      "2",
      "4",
      "5"
    ],
    "correctIndex": 0,
    "explanation": "Set 只保留唯一值。重复的 2 合并为一个，重复的 NaN 也合并为一个。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Set",
    "topics": [
      "map-set",
      "equality"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(new Set([NaN]).has(NaN));",
    "options": [
      "false",
      "true",
      "0",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Set 使用 SameValueZero 相等算法判断成员资格。该算法认为 NaN 等于自身。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Set",
    "topics": [
      "map-set",
      "equality"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "输出是什么？\n\nconst a = new Set([1, 2]);\nconst b = new Set([2, 3]);\nconsole.log([...a].filter(x => !b.has(x)).join(\",\"));",
    "options": [
      "2",
      "1,2",
      "1",
      "3"
    ],
    "correctIndex": 2,
    "explanation": "展开 a 得到 [1,2]，filter 移除 b 包含的所有值。只剩下 1，join 产生字符串 1。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Set",
    "topics": [
      "map-set",
      "spread-rest",
      "array-methods"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "输出是什么？\n\nconst groups = [1, 2, 3, 4].reduce((g, n) => (g[n % 2 ? \"odd\" : \"even\"].push(n), g), { odd: [], even: [] });\nconsole.log(JSON.stringify(groups));",
    "options": [
      "{\"odd\":[2,4],\"even\":[1,3]}",
      "{\"odd\":[1,2,3,4],\"even\":[]}",
      "{\"odd\":[],\"even\":[1,2,3,4]}",
      "{\"odd\":[1,3],\"even\":[2,4]}"
    ],
    "correctIndex": 3,
    "explanation": "归约函数根据余数将每个数字推入 odd 或 even。逗号表达式在每次 push 后返回同一个累加器对象。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce",
    "topics": [
      "array-methods",
      "arrays",
      "objects"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "按顺序输出的是什么？\n\nconsole.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");",
    "options": [
      "A B C D",
      "A D C B",
      "A D B C",
      "D A C B"
    ],
    "correctIndex": 1,
    "explanation": "同步日志先执行，因此 A 和 D 立即输出。Promise 回调是微任务，在定时器任务之前运行，所以 C 在 B 之前输出。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/EventLoop",
    "topics": [
      "event-loop",
      "microtasks",
      "timers"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "输出的是什么？\n\nPromise.resolve(2)\n  .then(v => v + 1)\n  .then(v => console.log(v));",
    "options": [
      "2",
      "4",
      "3",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "第一个 then 接收 2 并返回 3。下一个 then 接收到这个返回值并输出 3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/then",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "输出的是什么？\n\nPromise.resolve(1)\n  .then(v => Promise.resolve(v + 4))\n  .then(v => console.log(v));",
    "options": [
      "5",
      "1",
      "Promise { 5 }",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "返回 Promise 的 then 回调会让整条链等待该 Promise。解析出的值 5 被传给下一个 then。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/then",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "输出的是什么？\n\nPromise.resolve()\n  .then(() => { throw new Error(\"x\"); })\n  .catch(e => console.log(e.message));",
    "options": [
      "nothing",
      "Error: x",
      "x1",
      "x"
    ],
    "correctIndex": 3,
    "explanation": "在 then 中抛出错误会拒绝派生的 Promise。catch 接收到该 Error 并输出其消息 x。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/catch",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "输出的是什么？\n\nPromise.reject(\"bad\")\n  .then(v => console.log(\"ok\", v))\n  .catch(e => console.log(\"caught\", e));",
    "options": [
      "ok bad",
      "caught bad",
      "bad",
      "caught undefined"
    ],
    "correctIndex": 1,
    "explanation": "被拒绝的 Promise 会跳过 then 中的成功处理函数。拒绝传递到 catch，它输出 caught 和原因 bad。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/catch",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "按顺序输出的是什么？\n\nPromise.resolve(7)\n  .finally(() => console.log(\"cleanup\"))\n  .then(v => console.log(v));",
    "options": [
      "7",
      "cleanup",
      "cleanup 7",
      "7 cleanup"
    ],
    "correctIndex": 2,
    "explanation": "finally 在后面的 then 之前运行。它不改变已完成的值，所以 7 会传到下一个 then。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/finally",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "输出的是什么？\n\nPromise.resolve(1)\n  .finally(() => 99)\n  .then(v => console.log(v));",
    "options": [
      "1",
      "99",
      "undefined",
      "1 99"
    ],
    "correctIndex": 0,
    "explanation": "finally 中的普通返回值不会影响已完成的值，会被忽略。原始值 1 继续沿链传递。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/finally",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "输出的是什么？\n\nPromise.resolve(1)\n  .finally(() => Promise.reject(\"oops\"))\n  .catch(e => console.log(e));",
    "options": [
      "1",
      "oops",
      "cleanup",
      "nothing"
    ],
    "correctIndex": 1,
    "explanation": "如果 finally 回调返回一个被拒绝的 Promise，整条链会采用该拒绝状态。随后 catch 输出 oops。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/finally",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "输出的是什么？\n\nPromise.all([Promise.resolve(1), 2, Promise.resolve(3)])\n  .then(v => console.log(v));",
    "options": [
      "[1,3]",
      "[1,2,3]",
      "[3,2,1]",
      "1,2,3"
    ],
    "correctIndex": 1,
    "explanation": "Promise.all 会用 Promise.resolve 转换非 Promise 值并等待每一项。结果数组保持输入的顺序。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
    "topics": [
      "promises",
      "arrays"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "输出的是什么？\n\nPromise.all([Promise.resolve(1), Promise.reject(\"x\"), Promise.resolve(3)])\n  .catch(e => console.log(e));",
    "options": [
      "1",
      "undefined",
      "x",
      "Error: x"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all 在任意输入被拒绝时会立即拒绝。catch 接收到第一个拒绝原因 x。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "输出的是什么？\n\nPromise.race([\n  new Promise(r => setTimeout(() => r(\"timer\"), 0)),\n  Promise.resolve(\"now\")\n]).then(v => console.log(v));",
    "options": [
      "now",
      "timer",
      "now timer",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "调用 race 时，Promise.resolve 已经完成。它的微任务结算发生在定时器任务之前，因此它胜出。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/race",
    "topics": [
      "promises",
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "输出的是什么？\n\nPromise.race([\n  new Promise((_, rej) => setTimeout(() => rej(\"late\"), 50)),\n  Promise.reject(\"early\")\n]).catch(e => console.log(e));",
    "options": [
      "late",
      "late early",
      "undefined",
      "early"
    ],
    "correctIndex": 3,
    "explanation": "Promise.reject 已经立即结算，而定时器仍在等待中。race 以 early 拒绝，之后发生的拒绝不再相关。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/race",
    "topics": [
      "promises",
      "timers",
      "abort-controller"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "输出的是什么？\n\nPromise.allSettled([Promise.resolve(1), Promise.reject(\"x\")])\n  .then(r => console.log(r.map(x => x.status).join(\",\")));",
    "options": [
      "fulfilled,fulfilled",
      "fulfilled,rejected",
      "rejected,fulfilled",
      "rejected,rejected"
    ],
    "correctIndex": 1,
    "explanation": "allSettled 会等待所有 Promise，不会因拒绝而提前结束。每个结果对象按输入顺序带有 status。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "输出的是什么？\n\nPromise.allSettled([Promise.reject(\"x\"), Promise.resolve(4)])\n  .then(r => console.log(r[0].reason, r[1].value));",
    "options": [
      "undefined 4",
      "x undefined",
      "x 4",
      "4 x"
    ],
    "correctIndex": 2,
    "explanation": "已完成的结果暴露 value，被拒绝的结果暴露 reason。第一项的 reason 是 x，第二项的 value 是 4。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "输出的是什么？\n\nPromise.any([\n  Promise.reject(\"a\"),\n  Promise.resolve(\"b\"),\n  Promise.resolve(\"c\")\n]).then(v => console.log(v));",
    "options": [
      "b",
      "c",
      "a",
      "AggregateError"
    ],
    "correctIndex": 0,
    "explanation": "Promise.any 忽略拒绝，并以第一个兑现的输入值兑现。b 对应的 Promise 在 c 之前完成。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/any",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "输出的是什么？\n\nPromise.any([Promise.reject(\"a\"), Promise.reject(\"b\")])\n  .catch(e => console.log(e.constructor.name));",
    "options": [
      "a",
      "b",
      "Error",
      "AggregateError"
    ],
    "correctIndex": 3,
    "explanation": "Promise.any 只有在所有输入都被拒绝时才会拒绝。拒绝原因是一个包含这些错误的 AggregateError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/any",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "输出的是什么？\n\nasync function f() {\n  const v = await Promise.resolve(3);\n  return v + 1;\n}\nf().then(console.log);",
    "options": [
      "3",
      "4",
      "undefined",
      "Promise { 4 }"
    ],
    "correctIndex": 1,
    "explanation": "await 将已解析的 Promise 解包为 3，异步函数返回 4。对返回的 Promise 调用 then 会输出 4。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "按顺序输出的是什么？\n\nconsole.log(\"A\");\nasync function f() {\n  console.log(\"B\");\n  await 0;\n  console.log(\"C\");\n}\nf();\nconsole.log(\"D\");",
    "options": [
      "A B C D",
      "A D B C",
      "A B D C",
      "A D C B"
    ],
    "correctIndex": 2,
    "explanation": "异步函数在 await 之前同步执行，所以 B 在 D 之前输出。await 之后的续体是微任务，所以 C 在 D 之后输出。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/EventLoop",
    "topics": [
      "async-await",
      "event-loop",
      "microtasks"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "输出的是什么？\n\nasync function f() {\n  throw new Error(\"boom\");\n}\nf().catch(e => console.log(e.message));",
    "options": [
      "boom",
      "Error",
      "nothing",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "在异步函数中抛出错误会使其返回的 Promise 被拒绝。catch 接收到该 Error 并输出其消息。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "按顺序输出的是什么？\n\nasync function f() {\n  try { await Promise.reject(\"bad\"); }\n  catch (e) { console.log(\"caught\", e); }\n  return \"done\";\n}\nf().then(v => console.log(v));",
    "options": [
      "done caught bad",
      "caught done bad",
      "bad done",
      "caught bad done"
    ],
    "correctIndex": 3,
    "explanation": "await 的拒绝在本地被捕获，因此先输出 caught bad。随后函数以 done 完成，最后的 then 输出它。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "error-handling",
      "promises"
    ]
  },
  {
    "id": 401,
    "type": "practical",
    "question": "按顺序输出的是什么？\n\nasync function f() {\n  try { await Promise.reject(\"bad\"); }\n  finally { console.log(\"finally\"); }\n}\nf().catch(e => console.log(e));",
    "options": [
      "bad finally",
      "finally bad",
      "finally",
      "bad"
    ],
    "correctIndex": 1,
    "explanation": "即使 await 的 Promise 被拒绝，finally 也会执行。它在调用方的 catch 收到拒绝原因 bad 之前输出 finally。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/finally",
    "topics": [
      "async-await",
      "error-handling",
      "promises"
    ]
  },
  {
    "id": 402,
    "type": "practical",
    "question": "输出的是什么？\n\nasync function inner() { await null; return 1; }\nasync function outer() {\n  const v = await inner();\n  console.log(v + 1);\n}\nouter();",
    "options": [
      "1",
      "undefined",
      "2",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "await inner 会等待其返回的 Promise 并解包出 1。加 1 后得到输出值 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 403,
    "type": "practical",
    "question": "按顺序输出的是什么？\n\nconst d = (v, ms) => new Promise(r => setTimeout(() => { console.log(v); r(v); }, ms));\nasync function f() {\n  const a = d(\"A\", 20);\n  const b = d(\"B\", 1);\n  await Promise.all([a, b]);\n}\nf();",
    "options": [
      "B A",
      "A B",
      "A B B A",
      "nothing"
    ],
    "correctIndex": 0,
    "explanation": "两个延迟都在 await 之前开始，因此并发运行。1 毫秒的定时器先输出 B，20 毫秒的定时器后输出 A。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
    "topics": [
      "async-await",
      "promises",
      "timers"
    ]
  },
  {
    "id": 404,
    "type": "practical",
    "question": "输出的是什么？\n\nconst d = v => new Promise(r => setTimeout(() => r(v), 10));\nasync function seq() {\n  const a = await d(\"A\");\n  const b = await d(\"B\");\n  return a + b;\n}\nseq().then(console.log);",
    "options": [
      "BA",
      "A",
      "B",
      "AB"
    ],
    "correctIndex": 3,
    "explanation": "第二个 await 只有在第一个 Promise 解析后才开始，所以这些调用是顺序执行的。返回的字符串拼接为 AB。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "promises",
      "timers"
    ]
  },
  {
    "id": 405,
    "type": "practical",
    "question": "输出的是什么？\n\n(async () => {\n  const v = await Promise.resolve(2);\n  console.log(v * 3);\n})();",
    "options": [
      "2",
      "6",
      "undefined",
      "Promise { 6 }"
    ],
    "correctIndex": 1,
    "explanation": "异步 IIFE 立即开始执行。await 解包出 2，乘以 3 后输出 6。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "functions"
    ]
  },
  {
    "id": 406,
    "type": "practical",
    "question": "输出的是什么？\n\nconst thenable = { then(resolve) { resolve(\"thenable\"); } };\n(async () => {\n  console.log(await thenable);\n})();",
    "options": [
      "undefined",
      "[object Object]",
      "thenable",
      "0"
    ],
    "correctIndex": 2,
    "explanation": "await 不仅接受真正的 Promise，也接受 thenable。它会调用 then，并用传给 resolve 的值恢复执行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 407,
    "type": "practical",
    "question": "输出的是什么？\n\nasync function f() { return 5; }\nPromise.resolve(1)\n  .then(() => f())\n  .then(v => console.log(v));",
    "options": [
      "5",
      "1",
      "undefined",
      "Promise { 5 }"
    ],
    "correctIndex": 0,
    "explanation": "then 回调返回 f 的 Promise。下一个 then 会等待它，并接收到已完成的值 5。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 408,
    "type": "practical",
    "question": "按顺序输出的是什么？\n\nPromise.resolve()\n  .then(() => { throw \"one\"; })\n  .catch(e => { console.log(e); return \"fallback\"; })\n  .then(v => console.log(v));",
    "options": [
      "fallback",
      "one",
      "one one",
      "one fallback"
    ],
    "correctIndex": 3,
    "explanation": "抛出的字符串使链被拒绝，catch 输出 one。catch 返回 fallback 会让派生 Promise 完成，供下一个 then 使用。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/catch",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 409,
    "type": "practical",
    "question": "输出的是什么？\n\nconst p = new Promise(() => { throw new Error(\"bad\"); });\np.catch(e => console.log(e.message));",
    "options": [
      "nothing",
      "bad",
      "Error: bad",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "执行器中抛出错误会自动拒绝新建的 Promise。catch 接收到该 Error 并输出 bad。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 410,
    "type": "practical",
    "question": "输出的是什么？\n\nPromise.resolve(Promise.reject(\"x\"))\n  .catch(e => console.log(e));",
    "options": [
      "Promise { x }",
      "undefined",
      "x",
      "resolve"
    ],
    "correctIndex": 2,
    "explanation": "Promise.resolve 会采用传入的 Promise，而不是将其包装。拒绝原因 x 到达 catch。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/resolve",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 411,
    "type": "practical",
    "question": "输出的是什么？\n\nPromise.reject(\"x\")\n  .then(null, e => e + \"!\")\n  .then(v => console.log(v));",
    "options": [
      "x!",
      "x",
      "undefined",
      "x1"
    ],
    "correctIndex": 0,
    "explanation": "then 的第二个参数处理拒绝。返回 e 加一个感叹号会以 x! 完成派生 Promise。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/then",
    "topics": [
      "promises",
      "functions"
    ]
  },
  {
    "id": 412,
    "type": "practical",
    "question": "输出的是什么？\n\nPromise.reject(\"x\")\n  .then(null, e => { throw e + \"1\"; })\n  .catch(e => console.log(e));",
    "options": [
      "x",
      "x!",
      "undefined",
      "x1"
    ],
    "correctIndex": 3,
    "explanation": "拒绝处理函数抛出 x1，使派生 Promise 被拒绝。后面的 catch 输出这个新的拒绝原因。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/catch",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 413,
    "type": "practical",
    "question": "按顺序输出的是什么？\n\nconsole.log(\"1\");\nPromise.resolve().then(() => console.log(\"2\"));\nasync function f() { await null; console.log(\"3\"); }\nf();\nconsole.log(\"4\");",
    "options": [
      "1 2 3 4",
      "1 4 2 3",
      "1 4 3 2",
      "1 2 4 3"
    ],
    "correctIndex": 1,
    "explanation": "同步代码先输出 1 和 4。随后微任务按队列顺序执行，而 then 任务在 await 续体之前就已入队。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/EventLoop",
    "topics": [
      "event-loop",
      "microtasks",
      "async-await"
    ]
  },
  {
    "id": 414,
    "type": "practical",
    "question": "按顺序输出的是什么？\n\nsetTimeout(() => console.log(\"timer\"), 0);\nPromise.resolve()\n  .then(() => Promise.resolve())\n  .then(() => console.log(\"micro\"));",
    "options": [
      "timer micro",
      "timer",
      "micro timer",
      "nothing"
    ],
    "correctIndex": 2,
    "explanation": "链式 then 回调都是微任务，包括在采用已解析 Promise 后安排的那个。微任务会在定时器任务之前清空。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/EventLoop",
    "topics": [
      "event-loop",
      "microtasks",
      "timers"
    ]
  },
  {
    "id": 415,
    "type": "practical",
    "question": "按顺序输出的是什么？\n\nsetTimeout(() => {\n  console.log(\"timer\");\n  Promise.resolve().then(() => console.log(\"inner\"));\n}, 0);\nPromise.resolve().then(() => console.log(\"outer\"));",
    "options": [
      "outer timer inner",
      "timer outer inner",
      "outer inner timer",
      "timer inner outer"
    ],
    "correctIndex": 0,
    "explanation": "外层 Promise 的微任务在定时器回调之前运行。内层微任务在定时器内部入队，并在该回调结束后运行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/EventLoop",
    "topics": [
      "event-loop",
      "microtasks",
      "timers"
    ]
  },
  {
    "id": 416,
    "type": "practical",
    "question": "按顺序输出的是什么？\n\nconsole.log(\"A\");\nqueueMicrotask(() => console.log(\"B\"));\nPromise.resolve().then(() => console.log(\"C\"));\nsetTimeout(() => console.log(\"D\"), 0);\nconsole.log(\"E\");",
    "options": [
      "A B C D E",
      "A E C B D",
      "A E B D C",
      "A E B C D"
    ],
    "correctIndex": 3,
    "explanation": "A 和 E 是同步的。queueMicrotask 和 Promise then 是按调度顺序执行的微任务，定时器在它们之后运行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/queueMicrotask",
    "topics": [
      "microtasks",
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 417,
    "type": "practical",
    "question": "输出的是什么？\n\nasync function a() { return Promise.reject(\"x\"); }\nasync function b() {\n  try { await a(); }\n  catch (e) { console.log(e); }\n}\nb();",
    "options": [
      "nothing",
      "x",
      "Error: x",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "异步函数会采用其返回的被拒绝 Promise。await a 在 b 中抛出拒绝，因此 catch 输出 x。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "error-handling",
      "promises"
    ]
  },
  {
    "id": 418,
    "type": "practical",
    "question": "输出的是什么？\n\nasync function f() {\n  return { then(resolve) { resolve(42); } };\n}\nf().then(v => console.log(v));",
    "options": [
      "undefined",
      "[object Object]",
      "42",
      "Promise { 42 }"
    ],
    "correctIndex": 2,
    "explanation": "异步函数的返回值会像 Promise 一样被解析，从而同化 thenable。该 thenable 用 42 调用 resolve，所以链输出 42。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises",
      "objects"
    ]
  },
  {
    "id": 419,
    "type": "practical",
    "question": "输出的是什么？\n\nconst p = Promise.reject(\"x\");\nPromise.resolve().then(() => p.catch(e => console.log(e)));",
    "options": [
      "x",
      "nothing",
      "undefined",
      "Error: x"
    ],
    "correctIndex": 0,
    "explanation": "catch 处理函数在同一轮次的微任务中被附加。它在运行时将其视为未处理之前就处理了该拒绝。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/catch",
    "topics": [
      "promises",
      "error-handling",
      "microtasks"
    ]
  },
  {
    "id": 420,
    "type": "practical",
    "question": "输出的是什么？\n\nconst d = (v, ms) => new Promise(r => setTimeout(() => r(v), ms));\nPromise.all([d(\"A\", 30), d(\"B\", 5)])\n  .then(v => console.log(v.join(\" \")));",
    "options": [
      "B A",
      "A",
      "B",
      "A B"
    ],
    "correctIndex": 3,
    "explanation": "第二个定时器先完成，但 Promise.all 保持输入顺序。输出的数组值是先 A 后 B。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
    "topics": [
      "promises",
      "timers",
      "arrays"
    ]
  },
  {
    "id": 421,
    "type": "practical",
    "question": "输出的是什么？\n\nconst d = (v, ms) => new Promise(r => setTimeout(() => r(v), ms));\nPromise.race([d(\"slow\", 50), d(\"fast\", 5)])\n  .then(v => console.log(v));",
    "options": [
      "slow",
      "fast",
      "slow fast",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Promise.race 以最先结算的 Promise 结算。5 毫秒的定时器在 50 毫秒的定时器之前完成。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/race",
    "topics": [
      "promises",
      "timers"
    ]
  },
  {
    "id": 422,
    "type": "practical",
    "question": "输出的是什么？\n\nPromise.allSettled([\n  Promise.reject(\"x\"),\n  new Promise(r => setTimeout(() => r(9), 0))\n]).then(r => console.log(r[1].value));",
    "options": [
      "undefined",
      "x",
      "9",
      "fulfilled"
    ],
    "correctIndex": 2,
    "explanation": "allSettled 在拒绝后不会停止。它会等待定时器的 Promise，其已完成结果的 value 是 9。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled",
    "topics": [
      "promises",
      "fetch",
      "timers"
    ]
  },
  {
    "id": 423,
    "type": "practical",
    "question": "按顺序输出的是什么？\n\nasync function f() {\n  for (const n of [1, 2]) {\n    const v = await Promise.resolve(n);\n    console.log(v);\n  }\n}\nf();",
    "options": [
      "1 2",
      "2 1",
      "1",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "每次循环迭代都会在 await 处暂停后再继续。因此这些值按顺序输出为 1 然后 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "async-iteration"
    ]
  },
  {
    "id": 424,
    "type": "practical",
    "question": "按顺序输出的是什么？\n\nPromise.resolve(1)\n  .then(v => { console.log(v); })\n  .then(v => console.log(v));",
    "options": [
      "1 1",
      "undefined undefined",
      "1",
      "1 undefined"
    ],
    "correctIndex": 3,
    "explanation": "第一个 then 输出 1，但没有 return 语句。没有返回值的 then 回调会以 undefined 完成派生 Promise。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/then",
    "topics": [
      "promises",
      "functions"
    ]
  },
  {
    "id": 425,
    "type": "practical",
    "question": "按顺序输出的是什么？\n\nPromise.reject(\"x\")\n  .catch(e => \"recovered\")\n  .finally(() => console.log(\"done\"))\n  .then(v => console.log(v));",
    "options": [
      "recovered",
      "done recovered",
      "done x",
      "x done"
    ],
    "correctIndex": 1,
    "explanation": "catch 将拒绝转换为 recovered。finally 输出 done 而不改变值，因此 recovered 到达最后的 then。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/finally",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 426,
    "type": "practical",
    "question": "输出的是什么？\n\nPromise.resolve(1)\n  .then(() => Promise.reject(\"x\"))\n  .then(() => console.log(\"success\"))\n  .catch(e => console.log(e));",
    "options": [
      "success",
      "success x",
      "x",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "从 then 返回被拒绝的 Promise 会使派生 Promise 被拒绝。后面的成功处理函数被跳过，catch 输出 x。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/then",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 427,
    "type": "practical",
    "question": "按顺序输出的是什么？\n\nPromise.reject(\"a\")\n  .catch(e => { console.log(e); return Promise.reject(\"b\"); })\n  .catch(e => console.log(e));",
    "options": [
      "a b",
      "b a",
      "a",
      "b"
    ],
    "correctIndex": 0,
    "explanation": "第一个 catch 输出 a 并返回一个被拒绝的 Promise。这个新的拒绝由第二个 catch 处理，它输出 b。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/catch",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 428,
    "type": "practical",
    "question": "输出的是什么？\n\nasync function f() {\n  try {\n    const v = await Promise.reject(\"x\");\n    console.log(v);\n  } catch (e) { console.log(\"caught\", e); }\n}\nf();",
    "options": [
      "x",
      "caught",
      "x caught",
      "caught x"
    ],
    "correctIndex": 3,
    "explanation": "await 被拒绝的 Promise 会把拒绝原因抛入异步函数。catch 处理它并输出 caught 和 x。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 429,
    "type": "practical",
    "question": "按顺序输出的是什么？\n\nsetTimeout(() => console.log(\"timer\"), 0);\nnew Promise((res, rej) => rej(\"x\"))\n  .catch(e => console.log(e));",
    "options": [
      "timer x",
      "x timer",
      "timer",
      "x"
    ],
    "correctIndex": 1,
    "explanation": "执行器同步拒绝，但 Promise 回调作为微任务运行。catch 回调在定时器任务之前输出 x。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/EventLoop",
    "topics": [
      "event-loop",
      "microtasks",
      "timers"
    ]
  },
  {
    "id": 430,
    "type": "practical",
    "question": "输出的是什么？\n\nconst t = v => new Promise(r => setTimeout(() => r(v), 0));\n(async () => {\n  const [a, b] = await Promise.all([t(1), t(2)]);\n  console.log(a + b);\n})();",
    "options": [
      "0",
      "1 2",
      "3",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all 等待两个定时器并返回 [1, 2]。解构得到 a 和 b，它们的和是 3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
    "topics": [
      "promises",
      "async-await",
      "destructuring"
    ]
  },
  {
    "id": 431,
    "type": "practical",
    "question": "输出是什么？\nfunction make() {\n  let n = 1;\n  return { inc: () => ++n, value: () => n };\n}\nconst x = make();\nx.inc();\nconsole.log(x.value());",
    "options": [
      "0",
      "1",
      "2",
      "ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "两个方法都闭包捕获同一个 n 绑定。inc 把它从 1 改为 2，value 读取更新后的值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Closures",
    "topics": [
      "closures",
      "functions"
    ]
  },
  {
    "id": 432,
    "type": "practical",
    "question": "输出是什么？\nconst fns = [];\nfor (var i = 0; i < 3; i++) {\n  fns.push(() => i);\n}\nconsole.log(fns[1]());",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "var 为 i 创建的是函数作用域的单一绑定。循环结束后 i 为 3，所以每个箭头函数都读取到 3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Closures",
    "topics": [
      "closures",
      "scope",
      "variables"
    ]
  },
  {
    "id": 433,
    "type": "practical",
    "question": "输出是什么？\nconst fns = [];\nfor (let i = 0; i < 3; i++) {\n  fns.push(() => i);\n}\nconsole.log(fns[1]());",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 1,
    "explanation": "let 为每次循环迭代创建新的绑定。第二次迭代保存的箭头函数保留该次迭代的值 1。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Closures",
    "topics": [
      "closures",
      "scope",
      "variables"
    ]
  },
  {
    "id": 434,
    "type": "practical",
    "question": "输出是什么？\nconst obj = { x: 2, f: function (a) { return this.x + a; } };\nconsole.log(obj.f.call({ x: 5 }, 3));",
    "options": [
      "5",
      "8",
      "10",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "call 把 this 设为第一个参数，并将 3 作为 a 传入。因此表达式为 5 + 3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/call",
    "topics": [
      "this-binding",
      "functions"
    ]
  },
  {
    "id": 435,
    "type": "practical",
    "question": "输出是什么？\nconst obj = { x: 10 };\nfunction f(a, b) { return this.x + a + b; }\nconsole.log(f.apply(obj, [1, 2]));",
    "options": [
      "3",
      "11",
      "12",
      "13"
    ],
    "correctIndex": 3,
    "explanation": "apply 调用 f 时把 this 设为 obj，并将数组展开为参数。结果是 10 + 1 + 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/apply",
    "topics": [
      "this-binding",
      "functions"
    ]
  },
  {
    "id": 436,
    "type": "practical",
    "question": "输出是什么？\nfunction f() { return this.n; }\nconst g = f.bind({ n: 4 });\nconsole.log(g.call({ n: 9 }));",
    "options": [
      "4",
      "9",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "bind 为 g 永久固定了 this。之后的 call 无法替换已绑定的对象，所以 this.n 是 4。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/bind",
    "topics": [
      "this-binding",
      "functions"
    ]
  },
  {
    "id": 437,
    "type": "practical",
    "question": "输出是什么？\nfunction F(n) { this.n = n; }\nconst B = F.bind(null, 7);\nconsole.log(new B().n);",
    "options": [
      "7",
      "null",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "当绑定函数与 new 一起使用时，绑定的 this 会被忽略，而是使用新创建的实例。绑定的参数 7 仍会被前置传入。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/bind",
    "topics": [
      "this-binding",
      "functions",
      "prototypes"
    ]
  },
  {
    "id": 438,
    "type": "practical",
    "question": "输出是什么，还是会抛出异常？\n\"use strict\";\nfunction run(cb) { return cb(); }\nconst o = { v: 4, f() { return this.v; } };\nconsole.log(run(o.f));",
    "options": [
      "4",
      "undefined",
      "null",
      "TypeError"
    ],
    "correctIndex": 3,
    "explanation": "提取出来的方法丢失了接收者。在严格模式下普通调用会把 this 设为 undefined，因此读取 this.v 会抛出 TypeError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this",
    "topics": [
      "this-binding",
      "strict-mode"
    ]
  },
  {
    "id": 439,
    "type": "practical",
    "question": "输出是什么？\nconst o = { v: 5, f() { return [1].map(() => this.v); } };\nconsole.log(o.f()[0]);",
    "options": [
      "0",
      "1",
      "5",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "箭头函数回调从外围的 f 方法捕获 this，此时 this 是 o。map 返回 [5]，所以第一个元素是 5。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/Arrow_functions",
    "topics": [
      "this-binding",
      "functions",
      "array-methods"
    ]
  },
  {
    "id": 440,
    "type": "practical",
    "question": "输出是什么？\nconst o = { v: 5, f() { return [1].map(function () { return this.v; }, this); } };\nconsole.log(o.f()[0]);",
    "options": [
      "undefined",
      "1",
      "5",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "map 的第二个参数会成为普通回调中的 this。由于 f 是在 o 上调用的，this.v 为 5。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/map",
    "topics": [
      "this-binding",
      "array-methods",
      "functions"
    ]
  },
  {
    "id": 441,
    "type": "practical",
    "question": "输出是什么？\nfunction P(n) { this.n = n; return { n: 9 }; }\nconsole.log(new P(2).n);",
    "options": [
      "2",
      "9",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "构造函数如果返回一个对象，就会取代新创建的实例。返回的对象中 n 等于 9。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/new",
    "topics": [
      "prototypes",
      "functions"
    ]
  },
  {
    "id": 442,
    "type": "practical",
    "question": "输出是什么？\nfunction P(n) { this.n = n; return 7; }\nconsole.log(new P(2).n);",
    "options": [
      "2",
      "7",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "构造函数返回原始值会被忽略。新实例保留函数体中赋值的 n 属性。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/new",
    "topics": [
      "prototypes",
      "functions"
    ]
  },
  {
    "id": 443,
    "type": "practical",
    "question": "输出是什么？\nfunction A() {}\nA.prototype.x = 1;\nconst a = new A();\nA.prototype.x = 2;\nconsole.log(a.x);",
    "options": [
      "1",
      "2",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "实例没有自己的 x 属性。属性查找在访问时沿原型链进行，找到更新后的原型值 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain",
    "topics": [
      "prototypes",
      "objects"
    ]
  },
  {
    "id": 444,
    "type": "practical",
    "question": "输出是什么？\nfunction A() {}\nA.prototype.x = 1;\nconst a = new A();\na.x = 3;\ndelete a.x;\nconsole.log(a.x);",
    "options": [
      "1",
      "3",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "赋值会在 a 上创建自己的 x 属性。删除它后原型属性再次显现，因此查找返回 1。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain",
    "topics": [
      "prototypes",
      "objects"
    ]
  },
  {
    "id": 445,
    "type": "practical",
    "question": "输出是什么？\nconst proto = { x: 1 };\nconst o = Object.create(proto);\no.x = 2;\nconsole.log([proto.x, o.x].join(\"-\"));",
    "options": [
      "1-1",
      "1-2",
      "2-2",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "o 委托给 proto，但给 o.x 赋值会创建自有属性。自有值 2 遮蔽了原型值 1。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/create",
    "topics": [
      "prototypes",
      "objects"
    ]
  },
  {
    "id": 446,
    "type": "practical",
    "question": "输出是什么？\nconst o = Object.create(null);\nconsole.log(o.toString);",
    "options": [
      "Object",
      "[object Object]",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "Object.create(null) 创建一个没有原型的对象。它不继承 Object.prototype.toString，所以查找返回 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/create",
    "topics": [
      "prototypes",
      "objects"
    ]
  },
  {
    "id": 447,
    "type": "practical",
    "question": "输出是什么？\nfunction A() {}\nconst a = new A();\nA.prototype = {};\nconsole.log(a instanceof A);",
    "options": [
      "true",
      "false",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "a 保留原有的内部原型链接。重新给 A.prototype 赋值只影响之后的实例，因此 instanceof 不再匹配。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/instanceof",
    "topics": [
      "prototypes",
      "objects"
    ]
  },
  {
    "id": 448,
    "type": "practical",
    "question": "输出是什么？\nclass A { f() { return 1; } }\nconst a = new A();\nconsole.log(a.hasOwnProperty(\"f\"));",
    "options": [
      "true",
      "false",
      "1",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "类方法放在 A.prototype 上，而不是每个实例上。实例通过原型委托访问 f，所以 hasOwnProperty 返回 false。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/Method_definitions",
    "topics": [
      "classes",
      "prototypes",
      "objects"
    ]
  },
  {
    "id": 449,
    "type": "practical",
    "question": "输出是什么？\nclass A { static f() { return this.n; } }\nA.n = 3;\nconst B = class extends A {};\nB.n = 4;\nconsole.log(B.f());",
    "options": [
      "3",
      "4",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "静态方法会被子类继承。调用 B.f 时 this 是 B 构造函数，因此方法读取 B.n，其值为 4。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/static",
    "topics": [
      "classes",
      "inheritance",
      "this-binding"
    ]
  },
  {
    "id": 450,
    "type": "practical",
    "question": "输出是什么？\nclass A { static n = 2; static f() { return this.n; } }\nclass B extends A {}\nB.n = 6;\nconsole.log(B.f());",
    "options": [
      "2",
      "4",
      "6",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "B 同时继承了静态字段和静态方法。继承的方法使用 this（即 B），而 B.n 已被改为 6。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/static",
    "topics": [
      "classes",
      "inheritance",
      "this-binding"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "输出是什么？\nclass A {\n  #x = 1;\n  get x() { return this.#x; }\n  inc() { return ++this.#x; }\n}\nconst a = new A();\na.inc();\nconsole.log(a.x);",
    "options": [
      "0",
      "1",
      "2",
      "SyntaxError"
    ],
    "correctIndex": 2,
    "explanation": "私有字段只能在类内部访问。inc 把它从 1 增加到 2，getter 返回该值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/Private_properties",
    "topics": [
      "classes",
      "getters-setters"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "输出是什么？\nclass A {\n  #x = 1;\n  has(o) { return #x in o; }\n}\nconst a = new A();\nconsole.log(a.has(a));",
    "options": [
      "true",
      "false",
      "undefined",
      "SyntaxError"
    ],
    "correctIndex": 0,
    "explanation": "private-in 检查判断 o 是否带有 #x 的私有字段标记。实例 a 带有该标记，所以结果为 true。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/Private_properties",
    "topics": [
      "classes"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "输出是什么？\nconst o = { _v: 1, get v() { return this._v * 2; }, set v(x) { this._v = x + 1; } };\no.v = 4;\nconsole.log(o.v);",
    "options": [
      "4",
      "5",
      "8",
      "10"
    ],
    "correctIndex": 3,
    "explanation": "setter 把 _v 改为 5。随后读取 v 会触发 getter，将 5 翻倍得到 10。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/get",
    "topics": [
      "getters-setters",
      "objects",
      "this-binding"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "输出是什么？\nconst p = { set v(x) { this._v = x; }, get v() { return this._v + 1; } };\nconst o = Object.create(p);\no.v = 4;\nconsole.log(o.v);",
    "options": [
      "4",
      "5",
      "NaN",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "继承的 setter 以 o 为 this 执行并创建 o._v。继承的 getter 随后读取该值并加 1。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/get",
    "topics": [
      "getters-setters",
      "prototypes",
      "this-binding"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "输出是什么？\nclass A { f() { return 1; } }\nclass B extends A { f() { return super.f() + 2; } }\nconsole.log(new B().f());",
    "options": [
      "1",
      "2",
      "3",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "super.f 以 B 实例作为 this 调用 A.prototype 上的方法。它返回 1，B 再加上 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/super",
    "topics": [
      "classes",
      "inheritance"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "输出是什么？\nclass A { constructor() { this.x = 1; } }\nclass B extends A { constructor() { super(); this.y = 2; } }\nconsole.log(Object.keys(new B()).join(\"-\"));",
    "options": [
      "x-y",
      "y-x",
      "x,y",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "super 先执行父类构造函数，添加 x。子类构造函数随后添加 y，所以插入顺序是 x 然后 y。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/constructor",
    "topics": [
      "classes",
      "inheritance"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "输出是什么？\nclass A { x = 1; f() { return this.x; } }\nclass B extends A { x = 2; }\nconsole.log(new B().f());",
    "options": [
      "1",
      "2",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "方法是继承的，但 this 是 B 实例。B 的类字段把自己的 x 设为 2，覆盖了 A 的值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/Public_class_fields",
    "topics": [
      "classes",
      "inheritance"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "输出是什么？\nclass A { f() { return \"A\"; } }\nclass B extends A { f() { return super.f() + \"B\"; } }\nclass C extends B { f() { return super.f() + \"C\"; } }\nconsole.log(new C().f());",
    "options": [
      "A",
      "ABC",
      "CBA",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "C 通过 super 调用 B，B 又通过 super 调用 A。字符串按 A、B、C 的顺序拼接。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/super",
    "topics": [
      "classes",
      "inheritance"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "输出是什么？\nfunction once(fn) {\n  let done = false, value;\n  return () => {\n    if (!done) { done = true; value = fn(); }\n    return value;\n  };\n}\nlet n = 0;\nconst f = once(() => ++n);\nf(); f();\nconsole.log(n);",
    "options": [
      "0",
      "1",
      "2",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "返回的函数闭包捕获 done 和 value。只有第一次调用会执行 fn，所以 n 只增加一次。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Closures",
    "topics": [
      "closures",
      "functions"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "输出是什么？\nconst memo = new Map();\nfunction fib(n) {\n  if (n < 2) return n;\n  if (memo.has(n)) return memo.get(n);\n  const v = fib(n - 1) + fib(n - 2);\n  memo.set(n, v);\n  return v;\n}\nconsole.log(fib(5));",
    "options": [
      "3",
      "5",
      "8",
      "RangeError"
    ],
    "correctIndex": 1,
    "explanation": "Map 缓存每个计算出的斐波那契值。fib(5) 等于 fib(4) 加 fib(3)，即 3 加 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map",
    "topics": [
      "recursion",
      "map-set",
      "functions"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "输出是什么？\nconst f = function g(n) { return n === 0 ? 1 : n * g(n - 1); };\nconst alias = f;\nconsole.log(alias(3));",
    "options": [
      "1",
      "3",
      "6",
      "ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "命名函数表达式有自己的内部名称 g。通过 alias 递归仍然有效，计算 3 乘以 2 乘以 1。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions",
    "topics": [
      "recursion",
      "functions"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "输出是什么？\nconst o = (function () {\n  let n = 0;\n  return { inc() { return ++n; }, dec() { return --n; } };\n})();\no.inc();\nconsole.log(o.dec());",
    "options": [
      "0",
      "1",
      "2",
      "ReferenceError"
    ],
    "correctIndex": 0,
    "explanation": "IIFE 创建一个私有的 n，由两个方法共享。inc 使 n 等于 1，随后 dec 把它减回 0。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Closures",
    "topics": [
      "closures",
      "modules",
      "functions"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "输出是什么？\nfunction add(a, b, c) { return a + b + c; }\nconst add5 = add.bind(null, 5);\nconsole.log(add5(2, 3));",
    "options": [
      "5",
      "7",
      "10",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "bind 会在后续参数前预先加上 5。之后传入的 2 和 3 填充 b 和 c，因此和为 10。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/bind",
    "topics": [
      "functions",
      "this-binding"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "输出是什么？\nfunction sum() { return Array.prototype.reduce.call(arguments, (a, b) => a + b, 0); }\nconsole.log(sum(1, 2, 3));",
    "options": [
      "0",
      "3",
      "6",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "arguments 是类数组对象，因此 reduce 需要 length 和带索引的元素。call 提供 arguments 作为 this，reduce 将 1、2、3 相加。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/call",
    "topics": [
      "functions",
      "array-methods",
      "iterators"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "输出是什么？\nclass A { constructor() { this.n = 2; this.f = () => this.n; } }\nconst g = new A().f;\nconsole.log(g());",
    "options": [
      "0",
      "2",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "构造函数中赋值的箭头函数从那次构造调用中捕获 this。把它提取出来不会改变已捕获的 this。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/Arrow_functions",
    "topics": [
      "classes",
      "closures",
      "this-binding"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "输出是什么，还是会抛出异常？\nclass A { constructor() { this.n = 2; } f() { return this.n; } }\nconst g = new A().f;\nconsole.log(g());",
    "options": [
      "0",
      "2",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 3,
    "explanation": "类方法是严格的，不会捕获 this。分离调用使 this 为 undefined，因此读取 this.n 会抛出 TypeError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this",
    "topics": [
      "classes",
      "this-binding",
      "strict-mode"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "输出是什么？\nfunction A(n) { this.n = n; }\nA.prototype.f = function () { return this.n; };\nconst o = { n: 9 };\nconsole.log(A.prototype.f.call(o));",
    "options": [
      "0",
      "2",
      "9",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "call 提供 o 作为 this，即使该函数来自 A.prototype。表达式返回 o.n，即 9。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/call",
    "topics": [
      "this-binding",
      "prototypes",
      "functions"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "输出是什么？\nfunction A() {}\nA.prototype.arr = [];\nconst a = new A(), b = new A();\na.arr.push(1);\nconsole.log(b.arr.length);",
    "options": [
      "0",
      "1",
      "2",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "两个实例都没有自己的 arr，因此都委托给 A.prototype 上的同一个数组。通过 a 调用 push 会修改这个共享数组。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain",
    "topics": [
      "prototypes",
      "objects",
      "arrays"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "输出是什么？\nclass A {\n  static [Symbol.hasInstance](x) { return x && x.tag === \"A\"; }\n}\nconsole.log({ tag: \"A\" } instanceof A);",
    "options": [
      "true",
      "false",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "instanceof 会调用 A 上自定义的 Symbol.hasInstance 方法。该对象的 tag 为 A，所以方法返回 true。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/hasInstance",
    "topics": [
      "classes",
      "symbols"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "输出是什么？\nconst o = Object.create(null);\nconsole.log(o instanceof Object);",
    "options": [
      "true",
      "false",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "instanceof 沿左操作数的原型链查找 Object.prototype。原型为 null 的对象没有这样的链接。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/instanceof",
    "topics": [
      "prototypes",
      "objects"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "输出是什么？\nconst o = { get x() { throw new Error(\"boom\"); } };\ntry { o.x; } catch (e) { console.log(e.message); }",
    "options": [
      "boom",
      "Error",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "读取 x 会调用 getter。getter 抛出一条消息为 boom 的 Error，catch 块打印该消息。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/get",
    "topics": [
      "getters-setters",
      "error-handling",
      "objects"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "输出是什么？\nconst o = { set x(v) { this.y = v + 1; } };\no.x = 4;\nconsole.log(o.x);",
    "options": [
      "4",
      "5",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "赋值会触发 setter，把 y 设为 5。x 没有 getter，所以读取 x 返回 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/set",
    "topics": [
      "getters-setters",
      "objects"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "输出是什么？\nclass A {\n  #double(x) { return x * 2; }\n  value(x) { return this.#double(x); }\n}\nconsole.log(new A().value(3));",
    "options": [
      "3",
      "6",
      "undefined",
      "SyntaxError"
    ],
    "correctIndex": 1,
    "explanation": "私有方法只能在声明它的类内部调用。value 把 3 传给 #double，后者返回 6。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/Private_properties",
    "topics": [
      "classes"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "输出是什么？\nclass A {\n  static #n = 1;\n  static get n() { return this.#n; }\n  static inc() { return ++this.#n; }\n}\nA.inc();\nconsole.log(A.n);",
    "options": [
      "1",
      "2",
      "3",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "静态私有字段存储类级别的状态。inc 把它从 1 改为 2，静态 getter 读取到 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/Private_properties",
    "topics": [
      "classes",
      "getters-setters"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "输出是什么？\nfunction method(name) { return function () { return this[name]; }; }\nconst o = { x: 7, getX: method(\"x\") };\nconsole.log(o.getX());",
    "options": [
      "7",
      "\"x\"",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "工厂返回的是一个具有动态 this 的普通函数。以 o.getX 调用时 this 为 o，所以 this[name] 是 7。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this",
    "topics": [
      "this-binding",
      "functions",
      "closures"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "输出是什么？\nfunction make() { let n = 0; return { inc: () => ++n, value: () => n }; }\nconst a = make(), b = make();\na.inc();\nconsole.log([a.value(), b.value()].join(\"-\"));",
    "options": [
      "1-0",
      "1-1",
      "0-0",
      "2-0"
    ],
    "correctIndex": 0,
    "explanation": "每次调用 make 都会创建一个独立的 n 绑定。只有 a 被增加，所以 a 看到 1，b 仍是 0。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Closures",
    "topics": [
      "closures",
      "functions",
      "generators"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "输出是什么？\nfunction A() {}\nconst a = new A();\nconsole.log(a.constructor === A);",
    "options": [
      "true",
      "false",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "默认的 A.prototype 对象有一个指回 A 的 constructor 属性。实例通过原型链找到它。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain",
    "topics": [
      "prototypes",
      "objects"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "输出是什么？\nclass A { get label() { return \"A\"; } }\nclass B extends A { get label() { return super.label + \"B\"; } }\nconsole.log(new B().label);",
    "options": [
      "A",
      "AB",
      "B",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "子类的 getter 覆盖了父类的 getter，但用 super 调用了它。父类返回 A，子类再追加 B。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/super",
    "topics": [
      "classes",
      "inheritance",
      "getters-setters"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "输出是什么？\nfunction memoize(f) {\n  const cache = new Map();\n  return n => cache.has(n) ? cache.get(n) : (cache.set(n, f(n)), cache.get(n));\n}\nlet calls = 0;\nconst sq = memoize(n => { calls++; return n * n; });\nsq(4);\nsq(4);\nconsole.log(calls);",
    "options": [
      "0",
      "1",
      "2",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "返回的函数闭包捕获一个以参数为键的缓存。第二次以 4 调用时找到缓存值，不会执行 f。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map",
    "topics": [
      "closures",
      "map-set",
      "functions"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "输出是什么？\nfunction A(n) { this.n = n; }\nA.prototype.f = function () { return this.n * 2; };\nconst o = Object.create(A.prototype);\no.n = 5;\nconsole.log(o.f());",
    "options": [
      "5",
      "10",
      "NaN",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Object.create 让 o 可以访问 A.prototype 而不调用 A。委托的方法读取 o 自身的 n 属性并将其翻倍。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/create",
    "topics": [
      "prototypes",
      "objects",
      "this-binding"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "输出是什么？\n\ntry {\n  throw new TypeError(\"bad\");\n} catch (e) {\n  console.log(e.name);\n} finally {\n  console.log(\"done\");\n}",
    "options": [
      "仅 TypeError",
      "TypeError\ndone",
      "done",
      "ReferenceError\ndone"
    ],
    "correctIndex": 1,
    "explanation": "抛出的 TypeError 被捕获，因此首先输出它的 name。finally 块之后总会执行，所以接着输出 done。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/try...catch",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "输出是什么？\n\nfunction f() {\n  try {\n    return 1;\n  } finally {\n    return 2;\n  }\n}\nconsole.log(f());",
    "options": [
      "1",
      "2 然后 1",
      "undefined",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "try 块开始返回 1，但 finally 块在函数真正退出前执行。finally 中的 return 会用 2 替换待返回的值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/try...catch",
    "topics": [
      "error-handling",
      "functions"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "输出是什么？\n\ntry {\n  try {\n    throw new Error(\"x\");\n  } catch {\n    throw new RangeError(\"y\");\n  }\n} catch (e) {\n  console.log(e instanceof RangeError, e.message);\n}",
    "options": [
      "true y",
      "false y",
      "RangeError y",
      "Error x"
    ],
    "correctIndex": 0,
    "explanation": "内层 catch 捕获第一个错误并抛出一个 RangeError。外层 catch 收到这个新错误，因此 instanceof 检查为 true，消息是 y。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/throw",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "输出是什么？\n\nclass HttpError extends Error {\n  constructor(status) {\n    super(\"HTTP \" + status);\n    this.name = \"HttpError\";\n  }\n}\ntry { throw new HttpError(404); } catch (e) { console.log(e.name + \":\" + e.message); }",
    "options": [
      "Error:HTTP 404",
      "HttpError:404",
      "HttpError:HTTP 404",
      "TypeError:HTTP 404"
    ],
    "correctIndex": 2,
    "explanation": "super 将消息设为 HTTP 404。给 this.name 赋值把错误名称改为 HttpError，因此拼接后的输出是 HttpError:HTTP 404。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Error",
    "topics": [
      "error-handling",
      "classes",
      "inheritance"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "输出是什么？\n\ntry {\n  throw 0;\n} catch (e) {\n  console.log(e, typeof e);\n}",
    "options": [
      "0 object",
      "0 number",
      "undefined number",
      "0 undefined"
    ],
    "correctIndex": 1,
    "explanation": "JavaScript 可以抛出任意值，而不仅限于 Error 对象。捕获到的值是数字 0，所以 typeof e 是 number。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/throw",
    "topics": [
      "error-handling",
      "data-types"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "输出是什么？\n\nconst s = '{\"a\":1,\"b\":2}';\nconst o = JSON.parse(s, (k, v) => k === \"b\" ? v * 10 : v);\nconsole.log(o.b);",
    "options": [
      "1",
      "2",
      "10",
      "20"
    ],
    "correctIndex": 3,
    "explanation": "JSON.parse 会为每个属性调用 reviver 函数。当键是 b 时，值 2 乘以 10，得到 20。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse",
    "topics": [
      "json",
      "functions"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(JSON.stringify({\n  a: undefined,\n  b: () => 1,\n  c: null\n}));",
    "options": [
      "{\"c\":null}",
      "{\"a\":null,\"b\":null,\"c\":null}",
      "{}",
      "{\"c\":null,\"a\":undefined}"
    ],
    "correctIndex": 0,
    "explanation": "JSON.stringify 会省略值为 undefined 或函数的对象属性。null 是合法的 JSON 值，因此只剩 c。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "json",
      "data-types"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(JSON.stringify([\n  undefined,\n  function () {},\n  null,\n  NaN\n]));",
    "options": [
      "[undefined,null,null,NaN]",
      "[null,null,null,NaN]",
      "[null,null,null,null]",
      "[]"
    ],
    "correctIndex": 2,
    "explanation": "在数组中，JSON.stringify 会把 undefined、函数和 NaN 转换为 null。原有的 null 仍是 null，因此四个条目都变成 null。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "json",
      "arrays",
      "data-types"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "输出是什么？\n\ntry {\n  JSON.parse('{bad}');\n} catch (e) {\n  console.log(e.name);\n}",
    "options": [
      "TypeError",
      "SyntaxError",
      "JSONError",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "这段文本不是合法的 JSON，所以 JSON.parse 抛出 SyntaxError。catch 块输出错误名称。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse",
    "topics": [
      "json",
      "error-handling",
      "debugging"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "输出是什么？\n\nconst o = { a: 1, b: 2, c: 3 };\nconsole.log(JSON.stringify(o, [\"b\", \"c\"]));",
    "options": [
      "{\"a\":1,\"b\":2,\"c\":3}",
      "{\"a\":1}",
      "{}",
      "{\"b\":2,\"c\":3}"
    ],
    "correctIndex": 3,
    "explanation": "数组形式的 replacer 相当于属性名的白名单。结果 JSON 字符串中只包含 b 和 c。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "json",
      "arrays"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "输出是什么？\n\nconst o = {\n  t: 1,\n  toJSON() { return { t: this.t + 1 }; }\n};\nconsole.log(JSON.stringify(o));",
    "options": [
      "{\"t\":2}",
      "{\"t\":1}",
      "{\"toJSON\":2}",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "JSON.stringify 在序列化对象前会先调用它的 toJSON 方法。返回的对象中 t 为 2，因此被序列化的就是它。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "json",
      "objects",
      "this-binding"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(\n  parseInt(\"0x10\"),\n  parseInt(\"0x10\", 10),\n  parseInt(\"11\", 2)\n);",
    "options": [
      "16 16 3",
      "0 16 3",
      "16 0 3",
      "16 10 3"
    ],
    "correctIndex": 2,
    "explanation": "不指定基数时，parseInt 能识别 0x 前缀并返回 16。指定基数 10 时解析在 x 处停止，结果为 0；二进制 11 是 3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/parseInt",
    "topics": [
      "coercion",
      "strings"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(\n  Number(\"\"),\n  Number(\"   \"),\n  Number(\"12px\")\n);",
    "options": [
      "NaN NaN NaN",
      "0 0 NaN",
      "0 0 0",
      "undefined undefined NaN"
    ],
    "correctIndex": 1,
    "explanation": "Number 会把空字符串或仅含空白的字符串转换为 0。带有非数字尾随字符的字符串不是合法数字，因此变成 NaN。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Number",
    "topics": [
      "coercion",
      "strings"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(\n  Number(true),\n  Number(false),\n  Number(null),\n  Number([2])\n);",
    "options": [
      "1 0 undefined 2",
      "true false NaN 2",
      "1 0 NaN 2",
      "1 0 0 2"
    ],
    "correctIndex": 3,
    "explanation": "Number 把 true 转为 1、false 转为 0、null 转为 0。单元素数组会转换为其元素的字符串形式，所以 [2] 变成数字 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Number",
    "topics": [
      "coercion",
      "arrays"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(\"a-a-a\".replace(\"a\", \"x\"));",
    "options": [
      "x-a-a",
      "x-x-x",
      "a-a-a",
      "x"
    ],
    "correctIndex": 0,
    "explanation": "使用字符串模式时 replace 只替换第一个匹配项。第一个 a 变为 x，字符串其余部分保持不变。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/replace",
    "topics": [
      "string-methods",
      "strings"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(\"a-a-a\".replaceAll(\"a\", \"x\"));",
    "options": [
      "x-a-a",
      "a-a-a",
      "x-x-x",
      "xxx"
    ],
    "correctIndex": 2,
    "explanation": "replaceAll 会替换所有匹配的子串。三个 a 都被替换为 x，连字符保留。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/replaceAll",
    "topics": [
      "string-methods",
      "strings"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(\"a,b,c,\".split(\",\").join(\"|\"));",
    "options": [
      "a|b|c",
      "a|b|c|",
      "a,b,c,",
      "a||b||c||"
    ],
    "correctIndex": 1,
    "explanation": "split 会为末尾的逗号保留一个空的尾随字段，产生四部分。用竖线连接后得到 a|b|c|。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/split",
    "topics": [
      "string-methods",
      "strings",
      "array-methods"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(\"abcdef\".slice(-3, -1));",
    "options": [
      "cde",
      "cd",
      "def",
      "de"
    ],
    "correctIndex": 3,
    "explanation": "slice 的负数索引从末尾开始计数。范围从 d 开始，在最后一个字符之前结束，因此结果是 de。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/slice",
    "topics": [
      "string-methods",
      "strings"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "输出是什么？\n\nconst s = \"abcabc\";\nconsole.log(s.indexOf(\"bc\", 2));",
    "options": [
      "4",
      "2",
      "5",
      "-1"
    ],
    "correctIndex": 0,
    "explanation": "indexOf 从索引 2 开始搜索，因此索引 1 处较早的匹配被忽略。下一个 bc 从索引 4 开始。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/indexOf",
    "topics": [
      "string-methods",
      "strings"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(\"abcabc\".includes(\"bc\", 3));",
    "options": [
      "false",
      "undefined",
      "true",
      "0"
    ],
    "correctIndex": 2,
    "explanation": "includes 从索引 3 开始检查。子串 bc 出现在索引 4，因此方法返回 true。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/includes",
    "topics": [
      "string-methods",
      "strings"
    ]
  },
  {
    "id": 501,
    "type": "practical",
    "question": "输出是什么？\n\nconst s = \"Level\";\nconst r = s.split(\"\").reverse().join(\"\");\nconsole.log(s.toLowerCase() === r.toLowerCase());",
    "options": [
      "false",
      "true",
      "throw",
      "Level"
    ],
    "correctIndex": 1,
    "explanation": "反转后的字符串是 leveL。两边转为小写后都是 level，所以严格相等检查为 true。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/split",
    "topics": [
      "string-methods",
      "strings",
      "array-methods"
    ]
  },
  {
    "id": 502,
    "type": "practical",
    "question": "输出是什么？\n\nconst a = [3, 1, 3, 2, 1];\nconsole.log([...new Set(a)].sort((x, y) => x - y).join(\"\"));",
    "options": [
      "1323",
      "1123",
      "1233",
      "123"
    ],
    "correctIndex": 3,
    "explanation": "Set 只保留唯一值，即 3、1 和 2。数值排序将它们排列为 1、2、3，join 产生 123。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Set",
    "topics": [
      "map-set",
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 503,
    "type": "practical",
    "question": "输出是什么？\n\nconst a = [1, 2, 3, 4, 5];\nconsole.log(a.filter(n => n % 2 === 0).length);",
    "options": [
      "2",
      "3",
      "5",
      "4"
    ],
    "correctIndex": 0,
    "explanation": "filter 保留能被 2 整除的值，即 2 和 4。结果数组的长度为 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/filter",
    "topics": [
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 504,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log([1, [2, [3]]].flat(2).join(\"-\"));",
    "options": [
      "1-2",
      "1-2-3-4",
      "1-2-3",
      "4-3-2-1"
    ],
    "correctIndex": 2,
    "explanation": "深度为 2 的 flat 会展开两层嵌套数组。用连字符连接展平后的值得到 1-2-3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/flat",
    "topics": [
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 505,
    "type": "practical",
    "question": "输出是什么？\n\nconst users = [\n  { n: \"A\", active: false },\n  { n: \"B\", active: true }\n];\nconsole.log(users.find(u => u.active).n);",
    "options": [
      "A",
      "B",
      "undefined",
      "active"
    ],
    "correctIndex": 1,
    "explanation": "find 返回第一个 active 属性为 true 的对象。该对象的 n 等于 B。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/find",
    "topics": [
      "array-methods",
      "arrays",
      "objects"
    ]
  },
  {
    "id": 506,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log([].every(Boolean), [].some(Boolean));",
    "options": [
      "false false",
      "true true",
      "false true",
      "true false"
    ],
    "correctIndex": 3,
    "explanation": "对于空数组，every 返回 true，因为没有元素未通过测试。some 返回 false，因为没有元素通过测试。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/every",
    "topics": [
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 507,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log([10, 2, 1].sort().join(\",\"));",
    "options": [
      "1,10,2",
      "1,2,10",
      "10,2,1",
      "2,10,1"
    ],
    "correctIndex": 0,
    "explanation": "没有比较函数时，sort 会把元素转换为字符串并按字典序排列。按此顺序 10 排在 2 之前。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/sort",
    "topics": [
      "array-methods",
      "coercion"
    ]
  },
  {
    "id": 508,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log([10, 2, 1].sort((a, b) => a - b).join(\",\"));",
    "options": [
      "1,10,2",
      "10,2,1",
      "1,2,10",
      "2,1,10"
    ],
    "correctIndex": 2,
    "explanation": "比较函数返回数值差，因此数组按数值升序排序。连接后得到 1,2,10。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/sort",
    "topics": [
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 509,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log(Array.from(\"abc\", c => c.charCodeAt(0)).join(\"-\"));",
    "options": [
      "a-b-c",
      "97-98-99",
      "0-1-2",
      "97,98,99"
    ],
    "correctIndex": 1,
    "explanation": "Array.from 把字符串视为可迭代对象，并通过回调函数映射每个字符。字符编码分别是 97、98 和 99。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/from",
    "topics": [
      "array-methods",
      "iterators",
      "string-methods"
    ]
  },
  {
    "id": 510,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log([1, 2, 3, 4].reduce((a, b) => a + b, 0));",
    "options": [
      "0",
      "9",
      "undefined",
      "10"
    ],
    "correctIndex": 3,
    "explanation": "初始累加器为 0，每个元素依次累加到它上面。最终的累加值是 10。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce",
    "topics": [
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 511,
    "type": "practical",
    "question": "输出是什么？\n\nconst counts = [\"a\", \"b\", \"a\"].reduce(\n  (acc, x) => (acc[x] = (acc[x] || 0) + 1, acc),\n  {}\n);\nconsole.log(counts.a, counts.b);",
    "options": [
      "2 1",
      "1 2",
      "2 2",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "累加器初始为空对象，并在每次调用时被修改。逗号运算符返回 acc 使归约继续，最终得到计数 2 和 1。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce",
    "topics": [
      "array-methods",
      "objects"
    ]
  },
  {
    "id": 512,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log([\"a\", \"b\", \"c\"].reduceRight((acc, x) => acc + x));",
    "options": [
      "abc",
      "acb",
      "cba",
      "bac"
    ],
    "correctIndex": 2,
    "explanation": "reduceRight 从右到左访问元素。没有初始值时，c 作为累加器的起点，随后追加 a 和 b，得到 cba。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/reduceRight",
    "topics": [
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 513,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log([4, 9, 2].reduce(\n  (m, n) => n > m ? n : m,\n  -Infinity\n));",
    "options": [
      "2",
      "9",
      "-Infinity",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "回调函数保留累加器与当前元素中较大的一个。从负无穷开始，使 9 成为最终的最大值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce",
    "topics": [
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 514,
    "type": "practical",
    "question": "输出是什么？\n\nconsole.log([1, 2, 3].reduce((s, n) => s + \":\" + n, \"v\"));",
    "options": [
      "1:2:3",
      "v1:2:3",
      "v:1:2",
      "v:1:2:3"
    ],
    "correctIndex": 3,
    "explanation": "字符串 v 是初始累加器。每个数字都以冒号开头追加，得到 v:1:2:3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce",
    "topics": [
      "array-methods",
      "strings",
      "coercion"
    ]
  },
  {
    "id": 515,
    "type": "practical",
    "question": "输出是什么？\n\nfunction f(n) {\n  return n <= 1 ? 1 : n * f(n - 1);\n}\nconsole.log(f(5));",
    "options": [
      "120",
      "24",
      "125",
      "15"
    ],
    "correctIndex": 0,
    "explanation": "这个递归函数计算阶乘。计算链是 5 * 4 * 3 * 2 * 1，结果为 120。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Functions",
    "topics": [
      "recursion",
      "functions",
      "testing"
    ]
  },
  {
    "id": 516,
    "type": "practical",
    "question": "输出是什么？\n\nfunction fib(n) {\n  return n < 2 ? n : fib(n - 1) + fib(n - 2);\n}\nconsole.log(fib(6));",
    "options": [
      "5",
      "6",
      "8",
      "13"
    ],
    "correctIndex": 2,
    "explanation": "这个递归定义在 n 为 0 和 1 时返回 n，之后返回前两项之和。fib(6) 是 8。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Functions",
    "topics": [
      "recursion",
      "functions"
    ]
  },
  {
    "id": 517,
    "type": "practical",
    "question": "输出是什么？\n\nfunction c(n) {\n  console.log(n);\n  return n === 0 ? \"end\" : c(n - 1);\n}\nconsole.log(c(2));",
    "options": [
      "2\n1\n0",
      "2\n1\n0\nend",
      "0\n1\n2\nend",
      "end"
    ],
    "correctIndex": 1,
    "explanation": "每次递归调用在调用更小的值之前先输出 n。当 n 到达 0 时函数返回 end，外层 console.log 随后将其打印。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Functions",
    "topics": [
      "recursion",
      "functions"
    ]
  },
  {
    "id": 518,
    "type": "practical",
    "question": "输出是什么？\n\nfunction sum(a, i = 0) {\n  return i === a.length ? 0 : a[i] + sum(a, i + 1);\n}\nconsole.log(sum([1, 2, 3]));",
    "options": [
      "0",
      "3",
      "5",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "基准情况在最后一个索引之后返回 0。回溯时依次加上 3、2、1，总和为 6。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Functions",
    "topics": [
      "recursion",
      "arrays",
      "functions"
    ]
  },
  {
    "id": 519,
    "type": "practical",
    "question": "输出是什么？\n\nfunction rev(s) {\n  return s ? rev(s.slice(1)) + s[0] : \"\";\n}\nconsole.log(rev(\"abc\"));",
    "options": [
      "cba",
      "abc",
      "acb",
      "bca"
    ],
    "correctIndex": 0,
    "explanation": "该函数移除第一个字符，反转剩余部分，然后把第一个字符追加到末尾。反转 abc 得到 cba。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/slice",
    "topics": [
      "recursion",
      "string-methods",
      "strings"
    ]
  },
  {
    "id": 520,
    "type": "practical",
    "question": "输出是什么？\n\nfunction once(fn) {\n  let done = false;\n  return (...args) => done ? undefined : (done = true, fn(...args));\n}\nconst f = once(x => x * 2);\nconsole.log(f(3), f(4));",
    "options": [
      "6 8",
      "6 6",
      "6 undefined",
      "undefined undefined"
    ],
    "correctIndex": 2,
    "explanation": "闭包在多次调用之间保留 done。第一次调用运行 fn 并返回 6，第二次调用不调用 fn，直接返回 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Closures",
    "topics": [
      "closures",
      "functions"
    ]
  },
  {
    "id": 521,
    "type": "practical",
    "question": "输出是什么？\n\nfunction throttle(fn) {\n  let last = 0;\n  return x => x - last >= 2 ? (last = x, fn(x)) : undefined;\n}\nconst f = throttle(x => x * 10);\nconsole.log(f(1), f(2), f(3));",
    "options": [
      "10 20 30",
      "undefined 20 undefined",
      "10 undefined 20",
      "undefined 20 20"
    ],
    "correctIndex": 1,
    "explanation": "参数为 1 的调用离 last 的 0 太近，因此返回 undefined。参数为 2 的调用通过并更新 last 为 2，使得参数为 3 的调用又太近。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Closures",
    "topics": [
      "closures",
      "functions",
      "performance"
    ]
  },
  {
    "id": 522,
    "type": "practical",
    "question": "输出是什么？\n\nfunction debounce(fn) {\n  let timer, last;\n  return {\n    call(x) { last = x; clearTimeout(timer); timer = setTimeout(() => fn(last), 0); },\n    flush() { clearTimeout(timer); fn(last); }\n  };\n}\nlet out = \"\";\nconst d = debounce(x => out += x);\nd.call(\"a\"); d.call(\"b\"); d.flush(); console.log(out);",
    "options": [
      "ab",
      "a",
      "空字符串",
      "b"
    ],
    "correctIndex": 3,
    "explanation": "每次调用都会取消待执行的定时器并保存最新的值。flush 取消定时器，只用最新的值 b 运行 fn。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/setTimeout",
    "topics": [
      "closures",
      "timers",
      "memory-management"
    ]
  },
  {
    "id": 523,
    "type": "practical",
    "question": "输出是什么？\n\nfunction memo(fn) {\n  const cache = {};\n  return x => x in cache ? cache[x] : (cache[x] = fn(x));\n}\nconst f = memo(x => x * x);\nconsole.log(f(3), f(3));",
    "options": [
      "9 9",
      "9 undefined",
      "undefined 9",
      "3 3"
    ],
    "correctIndex": 0,
    "explanation": "第一次调用把结果以键 3 存入闭包缓存。第二次调用找到该键，直接返回缓存值 9，不再重新计算。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Closures",
    "topics": [
      "closures",
      "objects",
      "memory-management"
    ]
  },
  {
    "id": 524,
    "type": "practical",
    "question": "输出是什么？\n\nconst features = { structuredClone: undefined };\nconsole.log(\"structuredClone\" in features ? \"listed\" : \"missing\");",
    "options": [
      "missing",
      "undefined",
      "listed",
      "throw"
    ],
    "correctIndex": 2,
    "explanation": "in 运算符检查对象上是否存在某个属性键。值为 undefined 的属性仍然存在，因此结果是 listed。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/in",
    "topics": [
      "objects",
      "operators"
    ]
  },
  {
    "id": 525,
    "type": "practical",
    "question": "输出是什么？\n\ndocument.querySelector(\"#btn\").addEventListener(\"click\", e => {\n  console.log(e.target.id, e.currentTarget.id);\n});\n// click #btn",
    "options": [
      "btn undefined",
      "btn btn",
      "#btn #btn",
      "undefined btn"
    ],
    "correctIndex": 1,
    "explanation": "当按钮本身被点击时，event.target 和 event.currentTarget 都指向该按钮。它的 id 是 btn。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Event/currentTarget",
    "topics": [
      "events",
      "dom"
    ]
  },
  {
    "id": 526,
    "type": "practical",
    "question": "输出是什么？\n\ndocument.querySelector(\"#child\").addEventListener(\"click\", () => console.log(\"child\"));\ndocument.querySelector(\"#parent\").addEventListener(\"click\", () => console.log(\"parent\"));\n// click #child",
    "options": [
      "parent",
      "child",
      "parent\nchild",
      "child\nparent"
    ],
    "correctIndex": 3,
    "explanation": "子元素上的处理器在目标阶段运行。点击随后冒泡到父元素，因此 parent 第二个被输出。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Event/bubbles",
    "topics": [
      "events",
      "dom"
    ]
  },
  {
    "id": 527,
    "type": "practical",
    "question": "输出是什么？\n\nlocalStorage.setItem(\"count\", 2);\nconsole.log(localStorage.getItem(\"count\"), typeof localStorage.getItem(\"count\"));",
    "options": [
      "2 string",
      "2 number",
      "null string",
      "\"2\" object"
    ],
    "correctIndex": 0,
    "explanation": "Web Storage 以字符串形式存储值。getItem 返回字符串 2，因此 typeof 是 string。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/localStorage",
    "topics": [
      "browser-storage",
      "coercion"
    ]
  },
  {
    "id": 528,
    "type": "practical",
    "question": "输出是什么？\n\nconst response = {\n  ok: true,\n  json: () => Promise.resolve({ items: [1, 2] })\n};\nresponse.json().then(data => console.log(data.items.length));",
    "options": [
      "0",
      "undefined",
      "2",
      "1"
    ],
    "correctIndex": 2,
    "explanation": "response.json 解析为带有 items 数组的对象。该数组有两个元素，因此长度为 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Response/json",
    "topics": [
      "fetch",
      "promises",
      "async-await"
    ]
  },
  {
    "id": 529,
    "type": "practical",
    "question": "输出是什么？\n\n// lib.js\nexport const step = 2;\nexport default 10;\n// main.js\nimport base, { step as delta } from \"./lib.js\";\nconsole.log(base + delta);",
    "options": [
      "10",
      "12",
      "2",
      "102"
    ],
    "correctIndex": 1,
    "explanation": "默认导出被导入为 base，具名导出 step 被重命名为 delta。10 加 2 得到 12。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 530,
    "type": "practical",
    "question": "输出是什么？\n\nconst a = { n: 1, nested: { ok: true } };\nconst b = structuredClone(a);\nb.nested.ok = false;\nconsole.log(a.nested.ok, b.nested.ok, a === b);",
    "options": [
      "true true false",
      "false false true",
      "true false true",
      "true false false"
    ],
    "correctIndex": 3,
    "explanation": "structuredClone 会深拷贝对象，包括嵌套对象。修改 b.nested.ok 不影响 a，两个根对象也是不同的引用。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/structuredClone",
    "topics": [
      "objects",
      "memory-management"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "JavaScript 变量是动态类型的。下列哪项表述解释了这对 let 变量意味着什么？",
    "options": [
      "类型属于值，因此 let 变量之后可以保存另一种类型的值",
      "let 变量会永远保持其第一个赋值值的类型",
      "每个变量都会被偷偷转换为字符串",
      "let 在声明时同时固定了值和类型"
    ],
    "correctIndex": 0,
    "explanation": "动态类型将类型附加到运行时值，而不是变量名。在 let item = 1 之后，同一绑定可以被重新赋值为字符串，例如 item = \"ready\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Variable",
    "topics": [
      "variables",
      "data-types"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "在同一代码块内，代码在 let 或 const 变量声明之前读取它，会发生什么？",
    "options": [
      "结果为 undefined，与未初始化的 var 完全相同",
      "结果为 null",
      "它会创建隐式全局变量",
      "会抛出 ReferenceError，因为该绑定处于暂时性死区（TDZ）"
    ],
    "correctIndex": 3,
    "explanation": "let 和 const 绑定从其代码块开始就存在于暂时性死区中，直到声明被求值。在该期间访问会抛出 ReferenceError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let",
    "topics": [
      "variables"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "哪条重新声明规则是正确的？",
    "options": [
      "var 和 let 都可以在同一作用域中自由重新声明",
      "如果新值类型相同，const 可以重新声明",
      "在同一作用域中两次用相同名称声明 let 是允许的",
      "var 可以在其作用域中重新声明，但同一作用域中第二次用相同名称声明 let 或 const 会报 SyntaxError"
    ],
    "correctIndex": 3,
    "explanation": "重复的词法声明在解析阶段就会被拒绝。var 更宽松，允许在同一函数或全局作用域中用相同名称另行声明 var。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let",
    "topics": [
      "variables"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "在 JavaScript 中，赋值是表达式，而不仅是语句。这意味着什么？",
    "options": [
      "赋值表达式会产生被赋的值，因此可以嵌入到更大的表达式中",
      "赋值永远不能出现在 console.log 内部",
      "赋值始终产生 true",
      "赋值只允许出现在代码块的第一条语句"
    ],
    "correctIndex": 0,
    "explanation": "赋值会求值其右侧，执行绑定，并返回该值。因此 let y = (x = 5) 会将 5 同时赋给 x 和 y。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Assignment",
    "topics": [
      "variables",
      "operators"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "已声明的 let 或 var 变量尚未被赋值时，其值为多少？",
    "options": [
      "null",
      "0",
      "\"\"",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "没有初始化表达式的声明会将绑定初始化为 undefined。这与显式赋的 null 值不同，也与未声明标识符不同。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/var",
    "topics": [
      "variables",
      "data-types"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "哪种声明会报 SyntaxError？",
    "options": [
      "let total;",
      "var total;",
      "const total;",
      "let total = 0;"
    ],
    "correctIndex": 2,
    "explanation": "const 声明必须包含提供初始值的初始化表达式。let 和 var 声明可以省略初始化表达式，并以 undefined 开始。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/const",
    "topics": [
      "variables"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "在 let a = 1, b = a + 1; 中，为什么 b 等于 2？",
    "options": [
      "声明符从左到右求值，因此 b 可以使用刚刚初始化的 a",
      "所有初始化表达式都从 undefined 并行运行",
      "b 在 a 存在之前就已被赋值",
      "逗号运算符会丢弃第一个声明符"
    ],
    "correctIndex": 0,
    "explanation": "单个声明中的多个声明符按顺序处理。b 的初始化表达式在 a 初始化之后运行，因此 a + 1 为 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let",
    "topics": [
      "variables",
      "operators"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "哪个标识符有效？",
    "options": [
      "2score",
      "score-value",
      "$score_2",
      "score value"
    ],
    "correctIndex": 2,
    "explanation": "标识符可以以字母、下划线或美元符号开头，其后可以包含数字。标识符不能以数字开头，也不能包含连字符或空格。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Variable",
    "topics": [
      "variables"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "两个变量可以持有同一对象。对对象 item 执行 const copy = item 时，情况如何？",
    "options": [
      "copy 得到 item 的深度克隆",
      "copy 与 item 是同一绑定",
      "copy 是不同绑定，但最初与 item 引用同一对象",
      "copy 只得到对象类型名"
    ],
    "correctIndex": 2,
    "explanation": "给对象赋值复制的是引用值，而不是对象内容。copy 和 item 是指向同一对象的两个独立绑定，因此通过任一绑定修改对象，另一方都可看到。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Variable",
    "topics": [
      "variables",
      "data-types"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "严格相等（===）的决定性特征是什么？",
    "options": [
      "它会先将两个操作数都转为字符串再比较",
      "它不进行类型转换，因此不同类型的操作数永远不会严格相等",
      "它按属性值比较对象",
      "它认为 NaN 等于其自身"
    ],
    "correctIndex": 1,
    "explanation": "严格相等首先要求类型相同，然后比较原始值；对于对象则比较对象标识。没有任何隐式转换能挽救类型不匹配。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Equality_comparisons_and_sameness",
    "topics": [
      "equality",
      "data-types"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "宽松相等（==）比较不同类型的值时，其算法会做什么？",
    "options": [
      "始终返回 false",
      "按类型特定的规则转换操作数，然后重试比较",
      "比较它们的源代码文本",
      "抛出 TypeError"
    ],
    "correctIndex": 1,
    "explanation": "宽松相等是一个多步骤算法。根据操作数类型，它可能在比较前将布尔值转为数字、字符串转为数字，或对象转为原始值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Equality_comparisons_and_sameness",
    "topics": [
      "equality",
      "coercion"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "关于宽松相等中 null 与 undefined 的表述，哪项正确？",
    "options": [
      "null 宽松等于 0 和 \"\"",
      "undefined 宽松等于 false",
      "null 与 undefined 彼此宽松相等，但二者都不宽松等于 0、\"\" 或 false",
      "null 只在严格模式下才宽松等于 undefined"
    ],
    "correctIndex": 2,
    "explanation": "null 与 undefined 这一对是宽松相等的特例。该特例不扩展到其他值，尽管关系运算符会另外将 null 转为 0。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Equality_comparisons_and_sameness",
    "topics": [
      "equality",
      "coercion",
      "data-types"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "在相等比较中，NaN 有何特殊之处？",
    "options": [
      "NaN 不等于任何值，包括其自身",
      "NaN 等于每个数字值",
      "NaN 只等于字符串 \"NaN\"",
      "NaN 等于 undefined"
    ],
    "correctIndex": 0,
    "explanation": "IEEE 754 语义使所有涉及 NaN 的比较都为 false，包括 NaN === NaN 和 NaN == NaN，因此检测时用 Number.isNaN。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Equality_comparisons_and_sameness",
    "topics": [
      "equality",
      "data-types"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "与 === 相比，Object.is 有何不同？",
    "options": [
      "它会先将字符串转为数字再比较",
      "它认为 NaN 等于 NaN，并区分 +0 与 -0",
      "它按结构比较对象",
      "对于原始值它与 == 完全相同"
    ],
    "correctIndex": 1,
    "explanation": "Object.is 实现 SameValue 语义。它与严格相等仅有的区别在于：NaN 与 NaN 匹配，且 +0 与 -0 被视为不同。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/is",
    "topics": [
      "equality",
      "data-types",
      "operators"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "+0 === -0 的结果是什么？",
    "options": [
      "false",
      "0",
      "NaN",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "严格相等不区分正零与负零。Object.is 则区分，但 === 认为 +0 与 -0 相等。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Equality_comparisons_and_sameness",
    "topics": [
      "equality",
      "data-types"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "为什么 new String(\"a\") === \"a\" 为 false，而 new String(\"a\") == \"a\" 为 true？",
    "options": [
      "包装对象是对象，所以严格相等因类型不同失败，但宽松相等会将对象转为原始字符串 \"a\"",
      "String 包装对象根本不能比较",
      "宽松相等比较对象标识",
      "字面量 \"a\" 被转为对象"
    ],
    "correctIndex": 0,
    "explanation": "String 包装对象的类型为 object，与原始字符串不同。宽松相等在比较前将该对象转为原始字符串，因此宽松结果为 true。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Equality_comparisons_and_sameness",
    "topics": [
      "equality",
      "coercion",
      "data-types"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "为什么 true == \"1\" 为 true，而 true == \"true\" 为 false？",
    "options": [
      "字符串与布尔值逐字符比较",
      "宽松相等中布尔值先转为数字；\"true\" 再转为数字时得到 NaN",
      "两种情况下 true 都被转为字符串 \"true\"",
      "宽松相等从不转换布尔值"
    ],
    "correctIndex": 1,
    "explanation": "在 == 中，布尔值遇到其他类型时，布尔值变为 1 或 0。字符串 \"1\" 也变为 1，而 Number(\"true\") 为 NaN，因此两组比较的结果不同。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Equality_comparisons_and_sameness",
    "topics": [
      "equality",
      "coercion"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "空数组是 truthy，但 [] == false 为 true。两者如何同时成立？",
    "options": [
      "真值判断与宽松相等是不同操作；== 将 [] 经 \"\" 转为 0，并将 false 转为 0",
      "数组与布尔值比较时为 falsy",
      "false 被转为一个空数组",
      "== 运算符会检查数组长度"
    ],
    "correctIndex": 0,
    "explanation": "ToBoolean([]) 为 true，因为对象都是 truthy。宽松相等则先将数组转为字符串 \"\"，再转为数字 0，与转为 0 的 false 相匹配。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Equality_comparisons_and_sameness",
    "topics": [
      "equality",
      "coercion",
      "truthiness"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "对象与原始值宽松比较时，通常会对对象进行何种转换？",
    "options": [
      "序列化为 JSON",
      "使用默认提示（hint）经 ToPrimitive 转为原始值",
      "按其属性名比较",
      "变为 undefined"
    ],
    "correctIndex": 1,
    "explanation": "宽松相等在将对象与原始值比较前，会对对象操作数应用 ToPrimitive。对于普通对象，默认提示会尝试 valueOf，然后尝试 toString。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Type_coercion",
    "topics": [
      "equality",
      "coercion"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "switch 判别式在匹配 case 表达式时使用哪种相等？",
    "options": [
      "宽松相等，因此 \"1\" 能匹配 case 1",
      "与 Object.is 相同的 SameValue",
      "判别式与 case 值之间不转换的严格相等",
      "JSON 序列化后的引用相等"
    ],
    "correctIndex": 2,
    "explanation": "case 匹配使用严格相等。因此字符串判别式不会匹配数字 case 值，尽管宽松运算符会认为它们相等。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/switch",
    "topics": [
      "equality",
      "operators"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "两个分别创建、元素完全相同的数组用 === 比较，结果如何，为什么？",
    "options": [
      "true，因为它们的的元素匹配",
      "false，因为对象只有在是同一对象时才严格相等",
      "如果两个数组都为空则为 true",
      "undefined，因为数组不能使用 ==="
    ],
    "correctIndex": 1,
    "explanation": "对象的严格相等是标识比较。内容相等无济于事：只有同一个数组对象本身才与自身严格相等。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Equality_comparisons_and_sameness",
    "topics": [
      "equality",
      "data-types"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "为什么习惯用法 value == null 经常被故意使用？",
    "options": [
      "它同时匹配 null 和 undefined，而只与 null 的严格比较会漏掉 undefined",
      "它在每个引擎中都比 === 快",
      "它还将 0 和 \"\" 视为缺失值",
      "它检查变量是否从未声明过"
    ],
    "correctIndex": 0,
    "explanation": "与 null 的宽松相等恰好匹配两个 nullish 值 null 和 undefined。因此 x == null 可紧凑地测试“没有值”，当两者都应视为缺失时尤其方便。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Equality_comparisons_and_sameness",
    "topics": [
      "equality",
      "coercion",
      "truthiness"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "当 == 的两个操作数都是字符串时，会进行何种比较？",
    "options": [
      "它们被转为数字并按数值比较",
      "它们按代码单元以字符串方式比较，不进行数值转换",
      "它们被转为布尔值",
      "它们仅按长度比较"
    ],
    "correctIndex": 1,
    "explanation": "一旦两个操作数同为 string 类型，就不会发生数值转换。因此 \"10\" == \"9\" 为 false，字符串顺序遵循代码单元顺序。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Equality_comparisons_and_sameness",
    "topics": [
      "equality",
      "coercion"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "宽松相等不是传递的。哪组结果能证明这一点？",
    "options": [
      "\"0\" == false 为 true，\"\" == false 为 true，但 \"0\" == \"\" 为 false",
      "1 == 1，1 == 1，因此 1 == 1",
      "null == undefined 且 undefined == null",
      "每一组搭配中 NaN == NaN 都为 false"
    ],
    "correctIndex": 0,
    "explanation": "每次 == 比较都可能以不同方式转换其操作数。两个字符串经数值转换后都与 false 宽松相等，但作为两个字符串它们就是不相等。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Equality_comparisons_and_sameness",
    "topics": [
      "equality",
      "coercion",
      "data-types"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "BigInt 与 Number 值在相等运算符中如何比较？",
    "options": [
      "它们之间的相等比较始终抛出 TypeError",
      "1n == 1 为 true，因为相等比较其数学值，尽管 1n === 1 为 false",
      "1n == 1 为 false，因为宽松相等不能比较不同类型",
      "1n === 1 为 true，因为两者都表示一"
    ],
    "correctIndex": 1,
    "explanation": "BigInt 与 Number 的混合运算会抛错，但相等比较规范规定跨类型比较它们的数学值。严格相等仍要求类型相同，因此返回 false。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "equality",
      "data-types",
      "coercion"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "哪组列表只包含 falsy 值？",
    "options": [
      "false, 0, \"\", NaN",
      "\"0\", false, undefined, 0",
      "null, [], {}, 0n",
      "undefined, \"false\", -1, null"
    ],
    "correctIndex": 0,
    "explanation": "JavaScript 恰好有八个 falsy 值：false、0、-0、0n、\"\"、null、undefined 和 NaN。\"0\" 等字符串以及 [] 等对象都是 truthy。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Falsy",
    "topics": [
      "truthiness",
      "data-types"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "哪些值虽看起来“为空”或像 false 这个词，却全都是 truthy？",
    "options": [
      "\"\" 和 0",
      "\"0\"、\"false\"、\" \"、[] 和 {}",
      "null 和 undefined",
      "NaN 和 0n"
    ],
    "correctIndex": 1,
    "explanation": "任何非空字符串都是 truthy，包括 \"0\"、\"false\" 和单个空格。每个对象也都是 truthy，因此即使空数组和空对象也能通过布尔测试。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Truthy",
    "topics": [
      "truthiness",
      "data-types",
      "coercion"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "前缀 ! 运算符对其操作数到底做何操作？",
    "options": [
      "将操作数转成布尔值并取反",
      "将操作数转成数字",
      "删除操作数",
      "将操作数与 undefined 比较"
    ],
    "correctIndex": 0,
    "explanation": "前缀 ! 对其操作数应用 ToBoolean 并返回相反的布尔值。因此连续使用两次 !!value 是常见的显式布尔转换。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Logical_NOT",
    "topics": [
      "truthiness",
      "operators",
      "coercion"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "关于 JavaScript 中的 && 和 ||，哪项表述正确？",
    "options": [
      "它们始终返回布尔值 true 或 false",
      "它们在选择前会将两个操作数都转为数字",
      "它们利用真值测试并短路，返回其操作数之一的值",
      "即使第一项就决定了结果，它们也会求值两侧"
    ],
    "correctIndex": 2,
    "explanation": "逻辑与和逻辑或检查左操作数的真值，并原封不动地返回该操作数或右操作数。短路意味着不需要的那一侧不会被求值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Logical_AND",
    "topics": [
      "truthiness",
      "operators"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "真值在 if 语句和三元运算符中起何作用？",
    "options": [
      "条件值被替换为 Boolean(value)，只有该布尔值决定分支",
      "条件必须是布尔值 true 本身",
      "条件先被转成字符串",
      "条件会与 true 进行宽松比较"
    ],
    "correctIndex": 0,
    "explanation": "分支结构会对条件应用 ToBoolean。原值不会被该结构保留，只有得到的 true 或 false 决定要走的路径。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Truthy",
    "topics": [
      "truthiness",
      "operators",
      "coercion"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "为什么 new Boolean(false) 在 if 条件中是 truthy？",
    "options": [
      "布尔包装对象将其参数存储为 falsy 原始值",
      "条件会将包装对象转为 false",
      "它是一个对象，而每个对象都是 truthy，与被包装值无关",
      "new Boolean(false) 返回原始值 false"
    ],
    "correctIndex": 2,
    "explanation": "new 运算符产生 Boolean 包装对象。由于任何对象的 ToBoolean 都是 true，被包装的 false 不会使该对象变为 falsy。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Boolean",
    "topics": [
      "truthiness",
      "data-types"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "对于空字符串设置，|| 与 ?? 有何不同？",
    "options": [
      "它们对所有值行为相同",
      "\"\" || \"default\" 得到 \"default\"，因为 \"\" 是 falsy；而 \"\" ?? \"default\" 得到 \"\"，因为 \"\" 不为 nullish",
      "\"??\" 会将 \"\" 转为 false",
      "对 \"\" 而言两个运算符都返回 null"
    ],
    "correctIndex": 1,
    "explanation": "OR 对所有 falsy 值作出反应，因此空字符串会穿透到默认值。空值合并仅对 null 和 undefined 作出反应，因此保留空字符串。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "truthiness",
      "operators",
      "coercion"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "无论它们携带何种参数或内容，哪些值总是 truthy？",
    "options": [
      "符号（Symbol）和对象，包括函数与数组",
      "只有 true 和 1",
      "各种大小的 BigInt 值",
      "包含字母的字符串"
    ],
    "correctIndex": 0,
    "explanation": "Symbol 即使以空描述创建也是 truthy，所有对象也都是 truthy，包括数组、函数和包装对象。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Truthy",
    "topics": [
      "truthiness",
      "data-types"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "NaN 是在条件中行为出人意料的数字值。哪项表述正确？",
    "options": [
      "NaN 因为是数字所以是 truthy",
      "即使 typeof NaN 是 \"number\"，NaN 也是 falsy",
      "NaN 在布尔上下文中变为 0",
      "除非与 === 比较，否则 NaN 是 truthy"
    ],
    "correctIndex": 1,
    "explanation": "ToBoolean(NaN) 为 false，因此 NaN 属于 falsy 值。其类型仍为 number，所以真值与 typeof 回答的是不同的问题。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Falsy",
    "topics": [
      "truthiness",
      "data-types"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "为什么 Boolean([])、Number([]) 和 String([]) 会产生如此不同的结果？",
    "options": [
      "每次转换都针对不同类型，并对同一数组应用各自的规则",
      "数组在每种上下文中都转为数字 1",
      "Boolean([]) 为 false，与另两者不同",
      "数组的所有转换都产生空字符串"
    ],
    "correctIndex": 0,
    "explanation": "强制转换以目标类型为导向：布尔转换测试真值，数字转换解析原始形式，字符串转换使用文本形式。因此 [] 在这三种转换中分别得到 true、0 和 \"\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Type_coercion",
    "topics": [
      "coercion",
      "truthiness",
      "data-types"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "+ 运算符如何决定是拼接还是数值相加？",
    "options": [
      "它始终先按数值相加，再将和转成字符串",
      "对两个操作数应用 ToPrimitive 后，若任一结果是字符串则拼接，否则按数值相加",
      "仅当两个操作数都是字符串时才拼接",
      "它先用宽松相等比较操作数"
    ],
    "correctIndex": 1,
    "explanation": "加法运算符先将对象转为原始值。任一侧的字符串结果都会使运算切换到拼接；否则两个操作数都变为数字。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Addition",
    "topics": [
      "coercion",
      "operators"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "普通对象以数值提示（number hint）转换时，方法按何序尝试？",
    "options": [
      "先 toString，后 valueOf",
      "先 valueOf，后 toString",
      "先 toJSON，后 constructor",
      "两者都不用，对象变为 NaN"
    ],
    "correctIndex": 1,
    "explanation": "数值转换使用 number 提示，因此先尝试 valueOf 再尝试 toString。字符串提示会颠倒该优先级，自定义转换方法会暴露这一点。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Type_coercion",
    "topics": [
      "coercion",
      "data-types"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "关于 Symbol 的强制转换，哪项表述正确？",
    "options": [
      "\"\" + Symbol(\"x\") 这样的隐式拼接会抛出 TypeError，而显式的 String(Symbol(\"x\")) 可以工作",
      "Symbol 值在每种上下文中都会转为其描述",
      "Symbol 值在数值上下文中转为 0",
      "Symbol 在任何运算前都会先转为对象"
    ],
    "correctIndex": 0,
    "explanation": "对符号进行隐式字符串转换是禁止的，会抛错。String 函数是允许描述该符号的显式转换。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol",
    "topics": [
      "coercion",
      "data-types",
      "operators"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "逻辑赋值运算符 ||=、&&= 和 ??= 如何决定是否赋值？",
    "options": [
      "||= 在当前值为 falsy 时赋值，&&= 在 truthy 时赋值，??= 在值为 null 或 undefined 时赋值",
      "三者都只在当前值为 undefined 时赋值",
      "三者都始终赋右侧值",
      "它们使用与右侧值的宽松相等来决定"
    ],
    "correctIndex": 0,
    "explanation": "每种逻辑赋值都镜像其逻辑运算符。OR 赋值响应 falsy，AND 赋值响应 truthy，空值赋值只响应 null 或 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Logical_OR",
    "topics": [
      "truthiness",
      "operators",
      "coercion"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "表单字段中输入的单个空格是 truthy，但 Number(\" \") 为 0。差异何在？",
    "options": [
      "为保持一致，两者都应是 falsy",
      "ToBoolean 只检查字符串是否为空，而 Number 会去除空白并将空剩余解析为 0",
      "\" \" 在 Number 调用前被转为 true",
      "仅空白字符串被视为数字 1"
    ],
    "correctIndex": 1,
    "explanation": "字符串的布尔转换只取决于长度，因此 \" \" 是 truthy。数值转换先去除空白，剩下没有数字，结果为 0。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Number",
    "topics": [
      "truthiness",
      "coercion",
      "data-types"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "在三元表达式 condition ? valueIfTrue : valueIfFalse 中，未用分支何时被求值？",
    "options": [
      "两个分支总是都被求值",
      "条件转为布尔值后，只求值被选中的分支",
      "条件是对象时两个分支都不求值",
      "未用分支会被求值，但其结果被丢弃"
    ],
    "correctIndex": 1,
    "explanation": "三元运算符对条件应用 ToBoolean，并只求值被选中的分支。这种惰性使得可以用它保护另一分支易出错的表达式。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Conditional_operator",
    "topics": [
      "truthiness",
      "operators"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "以不同方式构建的两个原始字符串仍可严格相等。哪项比较证明了这一点？",
    "options": [
      "\"kiwi\" === [\"kiwi\"]",
      "String(\"kiwi\") === new String(\"kiwi\")",
      "\"kiwi\" === null",
      "\"kiwi\" === \"ki\" + \"wi\""
    ],
    "correctIndex": 3,
    "explanation": "原始字符串按其内容比较，而不是按创建地点或方式比较。拼接 \"ki\" 和 \"wi\" 产生与字面量 \"kiwi\" 相同的原始字符串值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Equality_comparisons_and_sameness",
    "topics": [
      "equality",
      "data-types"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "执行进入作用域时，提升在规范意义上指什么？",
    "options": [
      "该作用域中的声明在作用域内任何语句运行之前即被实例化，因此每个绑定从进入作用域起就以其声明种类对应的初始状态存在",
      "语句在执行前被物理移动到文件顶部",
      "引擎会重排序语句，使每个赋值都先于每次读取运行",
      "只有函数调用被移动，变量声明保持原位"
    ],
    "correctIndex": 0,
    "explanation": "提升是进入作用域时的作用域实例化，而不是文本移动。var 和函数绑定被创建为可用状态，而 let、const 与 class 绑定在声明被求值前均为未初始化状态。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Hoisting",
    "topics": [
      "hoisting",
      "scope"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "闭包之后在一个与定义处完全不同的作用域中被调用。哪一作用域决定它能访问哪些变量？",
    "options": [
      "闭包定义处的作用域，因为其环境在那里被捕获",
      "闭包恰好被调用处的作用域",
      "定义函数返回后，只有全局作用域",
      "同名变量最先定义的作用域"
    ],
    "correctIndex": 0,
    "explanation": "JavaScript 使用词法作用域：函数保留其定义处周围代码的环境。将函数移到别处不会改变那个被捕获的作用域链。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Closures",
    "topics": [
      "closures",
      "scope"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "内层函数引用同一外层函数中稍后声明的 var。它在 var 赋值运行前调用一次，之后再调用一次。它观察到什么？",
    "options": [
      "两次都得到赋值后的值，因为稍后的赋值也会被提升",
      "第一次抛 ReferenceError，第二次得到该值",
      "第一次得到 undefined，第二次得到赋值后的值",
      "什么也得不到，因为闭包不能引用其定义之下的声明"
    ],
    "correctIndex": 2,
    "explanation": "var 绑定被提升到外层函数顶部，并初始化为 undefined。闭包在被调用时查找该绑定，因此赋值前看到 undefined，赋值后看到新值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/var",
    "topics": [
      "hoisting",
      "closures"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "某个 var 在函数内的 if 块中声明，同一函数中该块之后的代码读取它。该 var 的作用域是什么？",
    "options": [
      "仅限 if 块，块后读取它会抛 ReferenceError",
      "仅限 if 条件为 true 的那个分支",
      "每个代码块都有新作用域，由块之后创建的每个闭包共享",
      "整个外层函数，因为 var 声明被提升到最近的函数或全局作用域，而不是代码块"
    ],
    "correctIndex": 3,
    "explanation": "代码块边界不限定 var。当外层函数作用域实例化时，var 绑定在那里创建，因此声明在块中的位置不会限制它。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/var",
    "topics": [
      "hoisting",
      "scope"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "闭包捕获外层变量时，到底保留了什么？",
    "options": [
      "对外层绑定及其环境的引用，因此通过该绑定的后续赋值对闭包可见",
      "内层函数创建时对该变量值的快照副本",
      "仅在外层函数再次运行时才刷新的副本",
      "只有变量名，在调用时按全局作用域重新解析"
    ],
    "correctIndex": 0,
    "explanation": "闭包捕获的是绑定，而不是值。如果闭包创建后外层变量被重新赋值，调用闭包会读取同一绑定中存的当前值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Closures",
    "topics": [
      "closures",
      "scope"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "闭包引用同一外层作用域中稍后声明的 let 变量，并在该声明执行前被调用。会发生什么？之后在声明后再次调用又会如何？",
    "options": [
      "先返回 undefined，然后返回初始化后的值",
      "在解析阶段抛 SyntaxError，因此外层函数永远无法运行",
      "第一次调用会读取同名的外层或全局变量",
      "第一次因 let 绑定仍在暂时性死区而抛出 ReferenceError，初始化后则返回该值"
    ],
    "correctIndex": 3,
    "explanation": "let 绑定从作用域开始就存在，但直到声明被求值前一直未初始化。此窗口期内的闭包调用会碰上暂时性死区；之后的调用则正常读取已初始化绑定。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let",
    "topics": [
      "hoisting",
      "closures"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "var 声明被提升到最近的函数作用域。当 let 和 const 出现在代码块内时，它们被提升到哪里？",
    "options": [
      "它们被提升到该代码块顶部，绑定存在但未初始化，直到声明运行",
      "像 var 一样提升到最近的函数作用域",
      "像隐式全局一样提升到全局作用域",
      "不存在此说：let/const 绑定在它们所在行之前根本不存在"
    ],
    "correctIndex": 0,
    "explanation": "进入代码块会将块的词法声明实例化到块顶部。因此在到达声明行之前，内层 let 已在整个块内遮蔽外层同名绑定。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let",
    "topics": [
      "hoisting",
      "scope"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "两个内层函数在同一外层函数调用期间被创建并一起返回。它们对外层函数局部变量的关系如何？",
    "options": [
      "各自在创建时得到一份私有副本",
      "外层函数返回后两者都看不到该变量",
      "两者都闭合于同一次调用的同一环境，因此一个作出的赋值对另一个可见",
      "只有在同一作用域被调用时才共享"
    ],
    "correctIndex": 2,
    "explanation": "在同一次外层调用中创建的闭包捕获同一环境记录。因此一个闭包的写入会更新兄弟闭包读取的绑定。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Closures",
    "topics": [
      "closures",
      "scope"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "闭包定义在同一外层作用域中嵌套函数声明之前，并在该声明的文本行之前被调用。它能否调用被声明函数？",
    "options": [
      "能，因为函数声明在其作用域实例化时就已完全初始化，在该作用域任何语句运行之前",
      "不能，因为执行到达该行之前内层函数不存在",
      "只有在闭包于外层函数返回后被调用时才行",
      "只有在非严格模式才行；严格模式下提升的函数不可用"
    ],
    "correctIndex": 0,
    "explanation": "与赋给 var 的函数表达式不同，函数声明在作用域实例化期间创建并初始化其绑定。因此该作用域中更早定义的闭包即使在声明行之前也能调用它。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/function",
    "topics": [
      "hoisting",
      "closures"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "外层有一个 x，但内层代码块更下方声明了自己的 let x。在内层代码块顶部读取 x 指的是什么？",
    "options": [
      "外层 x，因为遮蔽只从 let 语句开始",
      "新建的全局 x，初始化为 undefined",
      "什么也不是：代码块尚未开始，读取被跳过",
      "内层 let x，仍处于暂时性死区，因为整个代码块在任何语句运行前就已用其自身绑定实例化"
    ],
    "correctIndex": 3,
    "explanation": "词法声明在进入代码块时就为整个代码块实例化。因此内层绑定从代码块第一行起就遮蔽外层 x，在其声明之前读取会抛错。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Scope",
    "topics": [
      "hoisting",
      "scope"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "返回计数器闭包的工厂函数被调用两次，产生两个计数器。它们独立性如何？",
    "options": [
      "完全独立：每次调用都创建带自身捕获变量的新环境",
      "它们共享一个计数器，因为同一工厂的闭包共享作用域",
      "第二个计数器复制第一个计数器达到的值",
      "两个计数器都读取工厂第一次调用时的参数"
    ],
    "correctIndex": 0,
    "explanation": "工厂的每次调用都创建新的执行上下文和环境。更新一个计数器的绑定不会影响不同调用所捕获的计数器绑定。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Closures",
    "topics": [
      "closures",
      "scope"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "闭包引用同一作用域中稍后声明的 const 赋值函数表达式。该 const 声明运行前闭包被调用。会发生什么？",
    "options": [
      "调用成功，因为函数表达式像函数声明一样被提升",
      "调用返回 undefined，因为 const 绑定像 var 一样被提升",
      "调用抛出 ReferenceError，因为 const 绑定处于暂时性死区，尽管只是创建闭包本身没问题",
      "整个脚本解析失败，因此该作用域中任何语句都不能运行"
    ],
    "correctIndex": 2,
    "explanation": "只有闭包定义提前执行，const 函数表达式尚未赋值。调用闭包会触及未初始化的词法绑定，在声明行运行前都会抛错。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/const",
    "topics": [
      "hoisting",
      "closures"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "对于带初始化的 var 声明，作用域顶部提升的是哪部分，哪部分留原位？",
    "options": [
      "声明和初始化值都移到作用域顶部",
      "两部分都不提升；var 像 let 一样纯顺序",
      "只有初始化表达式提升，绑定在它的行上创建",
      "只有声明被提升（初始化为 undefined）；初始化值的赋值仍在其自身行"
    ],
    "correctIndex": 3,
    "explanation": "提升在进入作用域时以 undefined 创建 var 绑定。初始化表达式部分是普通赋值语句，因此在该行之前的读取看到的是 undefined，而不是最终的值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/var",
    "topics": [
      "hoisting",
      "scope"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "内层函数读取其本地未声明的变量时，名称按何序解析？",
    "options": [
      "先调用方作用域，再定义处作用域，最后全局作用域",
      "只在全局作用域，因为本地捕获在返回时过期",
      "从最内层捕获环境开始，沿定义作用域向外到全局作用域",
      "在任意处最近用该名称赋值变量的作用域"
    ],
    "correctIndex": 2,
    "explanation": "名称解析沿词法作用域链进行：函数自身作用域、然后它定义处的每个外层作用域，最后全局作用域。调用方作用域从不属于该链。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Scope",
    "topics": [
      "closures",
      "scope"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "外层 var 从 1 开始，创建了返回它的闭包，然后在闭包从未调用前该 var 被重新赋为 2。闭包返回什么？",
    "options": [
      "1，因为闭包冻结了其创建时作用域中的值",
      "2，因为闭包在调用时读取共享的提升绑定，而不是创建时的快照",
      "undefined，因为闭包创建后不允许重新赋值",
      "同名全局作用域中的值"
    ],
    "correctIndex": 1,
    "explanation": "闭包与外层代码引用同一次声明。重新赋值提升的 var 会更新该单一绑定，因此闭包稍后的查找返回新值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/var",
    "topics": [
      "hoisting",
      "closures"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "函数内既有名为 f 的函数声明，又有同一作用域稍后声明的 var f。在任何赋值行运行前，函数内 typeof f 为何？",
    "options": [
      "\"undefined\"，因为 var 声明胜过函数声明",
      "\"function\"，因为函数声明在进入作用域时就以其值实例化，提升的 var 尚未覆盖它",
      "\"object\"，因为函数在作用域链中表示为对象",
      "抛 SyntaxError，因为两声明冲突"
    ],
    "correctIndex": 1,
    "explanation": "作用域实例化在执行语句前安装函数声明及其函数值。var 绑定在进入时就以 undefined 存在，但函数声明初始化同名绑定，因此在赋值替换它之前读取为函数。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/function",
    "topics": [
      "hoisting",
      "scope"
    ]
  },
  {
    "id": 589,
    "type": "theoretical",
    "question": "用 let 声明的 for 循环中，为什么不同迭代创建的闭包即使循环变量不断变化也能保留不同值？",
    "options": [
      "let 变量在创建闭包时按值复制到每个闭包",
      "循环中创建的闭包总是读取全局作用域",
      "闭包创建后循环变量停止变化",
      "每次迭代都在新的单迭代环境中得到新绑定，每个闭包捕获其自身迭代的绑定"
    ],
    "correctIndex": 3,
    "explanation": "使用 let 时，循环头为每次迭代创建新绑定并将先前值复制进去。每个闭包闭合于其迭代环境，因此后续迭代不会改动早期闭包读取的绑定。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let",
    "topics": [
      "closures",
      "scope"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "闭包在函数体开始创建并捕获函数的某参数。该参数随后在返回闭包前被重新赋值。返回的闭包读取什么？",
    "options": [
      "原始参数值，因为创建闭包时参数被复制",
      "重新赋值后的值，因为参数是函数进入时实例化的绑定，闭包捕获了同一参数绑定",
      "undefined，因为创建闭包的语句完成时参数已出作用域",
      "同名全局变量的值"
    ],
    "correctIndex": 1,
    "explanation": "参数在任何函数体语句运行前就成为函数作用域中的绑定。因此对参数的闭包能观察到该参数的后续赋值，如同本地 var 一样。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/function",
    "topics": [
      "hoisting",
      "closures"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "函数在其自身稍后的同名 var 声明前读取该名称，且同名全局变量也存在。函数内的读取产生什么？",
    "options": [
      "全局值，因为本地 var 在其行之前不存在",
      "undefined，因为提升的本地 var 绑定在函数进入时实例化，遮蔽整个函数的全局绑定",
      "ReferenceError，因为在 var 声明前读取被禁止",
      "最近运行的函数所赋的值"
    ],
    "correctIndex": 1,
    "explanation": "提升 var 会在进入函数时以 undefined 初始化在函数作用域中创建绑定。作用域解析先找到该本地绑定，因此即使在声明行上方同名全局也被遮蔽。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Hoisting",
    "topics": [
      "hoisting",
      "scope"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "外层函数已经返回，但它产生的闭包仍存在变量中。垃圾回收器何时能回收外层捕获变量？",
    "options": [
      "外层函数返回时立即回收，无论闭包如何",
      "只有闭包本身变为不可达时，因为闭包使捕获环境保持存活",
      "永不：捕获环境被引擎永久保留",
      "脚本结束全局作用域被清除时"
    ],
    "correctIndex": 1,
    "explanation": "可达闭包引用其捕获环境，该环境引用其绑定。一旦无人能触及闭包，整条链都变为可回收的垃圾。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Closures",
    "topics": [
      "closures",
      "scope"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "两个辅助函数定义在试图调用它们的闭包之后。一个是函数声明，一个是赋给 var 的函数表达式。任一定行运行前闭包被调用并调用两者。结果如何？",
    "options": [
      "两调用都成功，因为所有函数都连值一起提升",
      "两调用都抛 ReferenceError，因为两个辅助函数尚不存在",
      "表达式调用成功，但声明调用抛错，因为声明未被提升",
      "声明调用成功，但调用赋给 var 的表达式抛 TypeError，因为该绑定仍为 undefined"
    ],
    "correctIndex": 3,
    "explanation": "函数声明在作用域实例化时初始化，而 var 函数表达式只在其行运行时赋值。在该行之前绑定持有 undefined，试图调用 undefined 抛 TypeError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/function",
    "topics": [
      "hoisting",
      "closures"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "外层函数内，某 var 在嵌套代码块中声明，该块后同一函数内的内层闭包读取它。闭包为何能看到该变量？",
    "options": [
      "因为 var 声明被提升到外层函数作用域，因此块内声明创建正是闭包所捕获的绑定",
      "因为代码块将其 let 与 var 声明导出到文件中的每个闭包",
      "因为闭包能读取任何已执行代码块中的变量",
      "因为该块声明在全局对象上创建了属性"
    ],
    "correctIndex": 0,
    "explanation": "嵌套代码块不限定 var：实例化已将绑定置于外层函数作用域。在该函数作用域中创建的闭包捕获该函数环境，块之后可读取该绑定。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/var",
    "topics": [
      "hoisting",
      "closures",
      "scope"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "返回访问私有状态的访问函数的工厂闭包主要服务于何种设计目标？",
    "options": [
      "通过将状态提升到全局作用域使状态加载更快",
      "将可变状态隐藏在作用域内，同时暴露仍能读写它的受控函数",
      "按提升顺序排列返回的函数",
      "每次工厂调用共享同一可变状态对象"
    ],
    "correctIndex": 1,
    "explanation": "被捕获变量从外部代码无法作为属性或外层绑定触及。只有返回的闭包能访问它，这正是用闭包作用域实现封装的经典私有状态模式。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Closures",
    "topics": [
      "closures"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "哪个描述区分直接递归与间接（互）递归？",
    "options": [
      "直接递归重复循环，间接递归使用回调",
      "间接递归从不需要基例",
      "直接递归只能用箭头函数",
      "直接递归中函数调用自身，间接递归中函数循环互调直到基例停止它们"
    ],
    "correctIndex": 3,
    "explanation": "直接递归是函数调用自身。间接递归的例子是 isEven 调用 isOdd、isOdd 又调用 isEven；循环仍需要基例终止。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Recursion",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "除有基例外，每次递归步骤还必须保证什么递归才终止？",
    "options": [
      "每次调用都让问题严格变小或更接近基例",
      "必须始终恰传两个实参",
      "递归前必须打印一个值",
      "必须将每个实参转成字符串"
    ],
    "correctIndex": 0,
    "explanation": "终止需要进展：每次递归调用都朝基例前进，如减小 n、缩短字符串或缩小子树。若递归步骤重复同一问题，永远不会结束。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Functions",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "调用待完成时，引擎为每次嵌套递归调用分配什么？",
    "options": [
      "整个递归共享一套本地变量",
      "什么都不分配，因为递归复用第一次调用的帧",
      "带自身参数与本地绑定的新执行上下文（栈帧）",
      "每个实参一个全局变量"
    ],
    "correctIndex": 2,
    "explanation": "每次调用都压入新帧，含其自身参数、本地变量和返回地址。因此 f(3) 可以挂起，而 f(2) 与 f(1) 运行，随后以原值完整恢复。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Recursion",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "朴素递归斐波那契函数重复多次计算 fib(2)。该重复工作问题叫什么？",
    "options": [
      "尾调用消除",
      "间接递归",
      "重叠子问题，同一较小调用被反复求解",
      "栈展开"
    ],
    "correctIndex": 2,
    "explanation": "fib(n) 的调用树包含 fib(n-2)、fib(n-3) 等一次又一次。这些重叠子问题使朴素版本为指数级；备忘录或迭代可避免重复。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Recursion",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "哪个函数采用尾位置递归？",
    "options": [
      "function f(n) { return n + f(n - 1); }",
      "function f(n) { return f(n - 1) + 1; }",
      "function f(n) { return n <= 0 ? 0 : f(n - 1); }",
      "function f(n) { const r = f(n - 1); return r + 1; }"
    ],
    "correctIndex": 2,
    "explanation": "当调用结果即外层调用结果、其后没有待完成运算时，该调用处于尾位置。在 n + f(n - 1) 与 f(n - 1) + 1 中，递归调用返回后仍有工作要做。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Functions",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "开发者假定 JavaScript 引擎会优化掉深层尾递归调用，使栈不再增长。假设为何不安全？",
    "options": [
      "JavaScript 禁止尾调用",
      "JavaScript 不要求正确的尾调用优化，因此深层尾递归实际上仍可能溢出栈",
      "只有箭头函数能溢出栈",
      "尾递归恒为常数时间"
    ],
    "correctIndex": 1,
    "explanation": "虽然规范描述了正确的尾调用，但主流引擎没有对普通代码实现该优化。因此尾递归函数仍可能每次调用消耗一栈帧。深度无界时不要依赖它。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Functions",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "树、链表等天然递归数据结构为何常诱发递归算法？",
    "options": [
      "其节点包含同类更小的子结构，因此同一操作可用于节点及其子节点或余部",
      "它们只能用递归遍历",
      "递归会自动排序其元素",
      "它们将值存到调用栈上"
    ],
    "correctIndex": 0,
    "explanation": "树节点的子节点本身就是树，链表的尾部本身就是列表。处理节点加递归处理子结构直接镜像了这种形状。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Recursion",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "分治模式中，拆分问题后的递归步骤是什么？",
    "options": [
      "打印问题然后退出",
      "丢弃最大子问题",
      "将每个子问题转回原大小",
      "递归求解更小的子问题，并把结果合并成整个问题的答案"
    ],
    "correctIndex": 3,
    "explanation": "分治拆分输入、递归求解各部分，然后合并部分结果，如归并排序合并已排序的半区。合并步骤把子解变成完整解。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Recursion",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "递归辅助计算出部分结果，但调用方得到 undefined。最常见缺失的是什么？",
    "options": [
      "辅助函数没有基例",
      "递归调用的结果没有返回，算出的值被丢弃",
      "辅助函数参数太多",
      "实参求值顺序错误"
    ],
    "correctIndex": 1,
    "explanation": "无 return 地调用 f(n - 1); 会算出嵌套结果又将其抛弃；外层调用接着返回 undefined。每次调用方都必须返回（通常并合并）递归结果。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Functions",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "与 const f = function (n) { ... f(n - 1) ... } 相比，具名函数表达式为何对自递归更稳健？",
    "options": [
      "内层名称在其函数体内绑定到函数本身，因此重新赋值外层变量不会破坏自引用",
      "具名表达式像声明一样被提升",
      "内层名称成为全局属性",
      "只有具名表达式能调用自身"
    ],
    "correctIndex": 0,
    "explanation": "在 const fact = function factorial(n) { ... factorial(n - 1) ... } 中，名称 factorial 只在函数内可见且总是引用该函数。引用外层变量 fact 会在 fact 后来被重赋值时失效。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Functions",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "关于递归与显式循环，哪项表述准确？",
    "options": [
      "递归总是比循环快",
      "循环总是需要基例",
      "递归能自然表达嵌套或树形处理，而循环栈空间恒定，但对这类形状可能更难读",
      "循环不能处理树"
    ],
    "correctIndex": 2,
    "explanation": "两种形式都不普遍优越。每次循环迭代复用一帧（必要时用显式栈），而递归调用增长调用栈；对树和分治递归常更清晰，深层线性遍历则可能循环更合适。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Recursion",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "function g(n) { return n === 0 ? 0 : g(n - 1) + 1; } 运行时调用与展开顺序如何？",
    "options": [
      "先运行 g(0)，再逐个调用方",
      "调用沿 g(n)、g(n-1)…下行至 g(0)，然后栈展开依次向每层调用方返回 1",
      "所有调用同时运行",
      "最深调用直接返回顶层调用方"
    ],
    "correctIndex": 1,
    "explanation": "每个调用方还有待完成的 \"+ 1\" 操作，因此调用先下行至基例。结果再展开：g(0) 返回 0，其调用方返回 1，依此直至原调用。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Recursion",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "深层递归上下文中，蹦床（trampoline）是什么？",
    "options": [
      "尾调用抛出的语法错误",
      "增调用栈大小的方法",
      "二叉树数据结构",
      "循环反复调用函数，每步返回表示下一步的 thunk 而不是直接调用自身，使栈深度保持恒定"
    ],
    "correctIndex": 3,
    "explanation": "蹦床以返回的零参函数（thunk）替代直接递归调用。外层循环不断调用 thunk，每步在下一步开始前返回，栈不会按步增长。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Recursion",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "哪项改动能把对 1,000,000 节点链表的深度冒险线性递归遍历改成不用蹦床的栈安全版？",
    "options": [
      "把函数改成箭头函数",
      "增加更多基例",
      "改为推进游标变量的循环",
      "以两倍频率调用递归函数"
    ],
    "correctIndex": 2,
    "explanation": "循环保持一帧并将游标从节点到节点移动，因此栈占用与链表长度无关地保持恒定。被去除的是与深度成比例的栈增长；改函数语法无济于事。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Functions",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "二分查找式递归每次通过内移低界或高界缩小范围。为何即使不检查每个元素也能保证搜索终止？",
    "options": [
      "下传的范围每次严格缩小直至为空或只剩单个候选，基例处理该情况",
      "递归自动按排序顺序访问元素",
      "引擎在十次调用后停止递归",
      "每次调用范围翻倍"
    ],
    "correctIndex": 0,
    "explanation": "向基例推进保证终止：每步都把区间减半（或以别的方式减小）。一旦区间为空或找到匹配，基例返回而不再递归。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Recursion",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "递归树遍历访问节点、递归遍历左子树、然后右子树。这是什么遍历顺序？",
    "options": [
      "广度优先顺序",
      "先序（节点先于后代）遍历",
      "后序遍历",
      "层序遍历"
    ],
    "correctIndex": 1,
    "explanation": "在递归子节点前先处理当前节点是先序。后序会先处理子节点，广度优先/层序使用队列而非这种递归下行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Recursion",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "旧的递归辅助因匿名而通过 arguments.callee 递归。该辅助在严格模式运行时会怎样？",
    "options": [
      "继续工作，因为严格模式优化 arguments.callee",
      "访问 arguments.callee 抛出 TypeError，因此严格模式下此递归技巧不可用",
      "自动成为具名函数表达式",
      "少递归一次"
    ],
    "correctIndex": 1,
    "explanation": "严格模式会毒化 arguments.callee（及 arguments.caller）：读取或写入它们都抛 TypeError。递归的匿名函数必须改用具名函数表达式或具名变量引用。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Strict_mode",
    "topics": [
      "recursion",
      "strict-mode"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "递归倒计时递减 arguments[0]，然后测试参数 n 决定是否再递归。为什么严格模式会挂起、宽松模式似乎能工作？",
    "options": [
      "严格模式复制 arguments 而不是将其映射到参数，所以改 arguments[0] 不再改变 n",
      "严格模式禁止倒计时循环",
      "严格模式禁用递归",
      "严格模式重命名参数"
    ],
    "correctIndex": 0,
    "explanation": "宽松模式下参数简单时，arguments 对象与参数绑定相连。严格模式解除了这种关联，所以 arguments[0]-- 不动 n，测试永远达不到基例。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/arguments",
    "topics": [
      "recursion",
      "strict-mode"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "在函数顶部 console.log 语句之后出现指令 \"use strict\"; 效果如何？",
    "options": [
      "整个函数变为严格",
      "无效，因为严格指令只有在脚本或函数体最开始的指令序言中才算数",
      "只有其后语句变严格",
      "抛 SyntaxError"
    ],
    "correctIndex": 1,
    "explanation": "use strict 指令必须是脚本或函数的首条语句（或初始指令序言的一部分）。放在其它语句之后它只是普通字符串表达式，没有严格模式效果。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Strict_mode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "严格模式对 with 语句做什么？",
    "options": [
      "允许 with，但要求严格对象",
      "严格模式使用 with 是 SyntaxError",
      "使 with 回退到全局对象",
      "静默忽略 with 代码块"
    ],
    "correctIndex": 1,
    "explanation": "严格模式禁用 with，因为其动态作用域赋值易错且难优化。解析器直接拒绝它；代码必须改用显式属性访问。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Strict_mode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "哪一个删除在严格模式是 SyntaxError，而另一形式仍合法？",
    "options": [
      "delete config.debug 是 SyntaxError；delete missing 合法",
      "delete missing 在解析时抛错（删除未限定标识符）；delete config.debug 允许",
      "两形式都是 SyntaxError",
      "两形式都与严格模式无关"
    ],
    "correctIndex": 1,
    "explanation": "严格模式禁止对裸标识符如 delete x 进行 delete（SyntaxError），因为那几乎总是拼写错误。删除属性如 delete obj.prop 仍合法。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Strict_mode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "严格模式中哪条标识符声明因是未来保留字被拒绝？",
    "options": [
      "let implements = 1;",
      "let total = 1;",
      "let countItems = 1;",
      "let result = 1;"
    ],
    "correctIndex": 0,
    "explanation": "严格模式将 implements、interface、package、private、protected、public、static、let、yield 等未来词保留为绑定名。严格代码声明 implements 会报 SyntaxError，尽管宽松模式历史上允许。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Strict_mode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "传统八进制字面量 0755（及八进制字符串转义）在严格模式中如何？",
    "options": [
      "0755 静默表示 755",
      "0755 在两种模式都表示 493",
      "八进制字面量与八进制转义在严格模式都是 SyntaxError",
      "严格模式将它们转为十六进制"
    ],
    "correctIndex": 2,
    "explanation": "形如 0755（= 十进制 493）的前导零八进制字面量在严格模式被拒绝，字符串中的传统八进制转义亦然。请使用显式 0o755 形式，两种模式都有效。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Strict_mode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "严格模式为何拒绝简单参数的 function f(a, a) { return a; }？",
    "options": [
      "重复参数名含糊且历史上常是错误来源，所以严格模式使其为 SyntaxError",
      "严格模式函数只能有一个参数",
      "重复名称允许，但第二个被改名",
      "严格模式要求重复参数有默认值"
    ],
    "correctIndex": 0,
    "explanation": "宽松模式容忍了重复参数名，后面的绑定胜出。严格模式在解析时拒绝它们，因为预期值含糊且该写法隐藏错误。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Strict_mode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "关于被求值代码中的 var 声明，直接 eval 在严格模式与宽松模式有何不同？",
    "options": [
      "严格模式完全禁止 eval",
      "严格模式 eval 有其自身变量作用域，所以 eval 创建的 var 不会泄漏到调用函数",
      "严格模式 eval 只声明全局变量",
      "没有区别"
    ],
    "correctIndex": 1,
    "explanation": "严格模式 eval 代码在自身声明环境中运行。内部声明的 var 或函数留在 eval 内，不会为调用方所见，与宽松模式 eval 将绑定注入调用方不同。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Strict_mode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "严格模式函数中代码运行 fn.call(null)。fn 内 this 是什么，与宽松模式有何不同？",
    "options": [
      "两种模式下都成为全局对象",
      "严格模式成为 undefined；宽松模式保持 null",
      "严格模式在 fn 运行前抛错",
      "严格模式保持 null（不替换）；宽松模式 null/undefined 的 this 被替换为全局对象"
    ],
    "correctIndex": 3,
    "explanation": "严格模式下用 call/apply 显式绑定会保留传入的 thisArg，包括 null。非严格模式做 this 替换，将 null 或 undefined 转为全局对象（模块/浏览器术语中为 globalThis）。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this",
    "topics": [
      "strict-mode",
      "this-binding"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "类设计中，继承表达了组合所不能表达的什么？",
    "options": [
      "继承仅关乎互不相关对象间共享私有数据",
      "子类将父类源码复制进自己的文件",
      "子类将父类作为可变字段持有",
      "子类复用并扩展父类接口，因此子类实例可用在期望父类处"
    ],
    "correctIndex": 3,
    "explanation": "继承建模“是一个”的特化：子类定义上扩展父类契约，其实例能通过对父类的 instanceof 检查。组合则是给对象一个受委托的协作者。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/extends",
    "topics": [
      "inheritance",
      "classes"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "类语法之下，子类定义的方法与父类定义的方法关系如何？",
    "options": [
      "类语法去掉原型，把方法存入每个实例",
      "构造时父类方法被复制进每个子类实例",
      "子类原型链到父类原型，所以查找穿透至继承方法",
      "子类实例只能调用其类体声明的方法"
    ],
    "correctIndex": 2,
    "explanation": "类构建在原型链上。子类原型对象的原型是父类原型，所以子类上未命中的属性查找会继续入父类。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain",
    "topics": [
      "inheritance",
      "prototypes",
      "classes"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "JavaScript 类可直接继承多少个父类？",
    "options": [
      "恰两个，一个给数据，一个给行为",
      "任意多个，在 extends 子句中用逗号隔开",
      "只有一个父类（或 null）；多来源行为需改用 mixin 或委托",
      "与父类方法数一样多"
    ],
    "correctIndex": 2,
    "explanation": "extends 子句接受单个继承表达式。多来源特质的合并靠包装类的方法函数（mixin）或持有协作者完成，而不是列出多个父类。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/extends",
    "topics": [
      "inheritance",
      "classes"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "class Fashion extends null {} 有何特殊？",
    "options": [
      "null 不可调用，因而是语法错误",
      "其实例仍通过类继承 Object.prototype 方法如 toString",
      "extends null 使类抽象、无法实例化",
      "实例链中没有 Object.prototype，所以继承的 Object 方法如 toString 不可用"
    ],
    "correctIndex": 3,
    "explanation": "extends null 将父类原型链接设为 null 而非构造器。因此实例不继承 Object.prototype 工具，该类须自行提供所需一切。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/extends",
    "topics": [
      "inheritance",
      "classes"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "子类声明与父类方法同名方法时，两者关系如何？",
    "options": [
      "因查找从链顶开始，父类版覆盖子类版",
      "两方法都运行，先父类后子类版",
      "类声明因方法重复被拒绝",
      "子类版覆盖，普通查找先找到它，父类版仍可通过 super 触及"
    ],
    "correctIndex": 3,
    "explanation": "原型查找从实例开始向上走，所以先找到子类方法并遮蔽父类方法。super.methodName(...) 明确地在父类实现处恢复搜索。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/super",
    "topics": [
      "inheritance",
      "classes"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "静态方法在类层次中如何表现？",
    "options": [
      "类定义时静态方法被复制为每个子类的自身属性",
      "静态成员经子类永不可见",
      "静态方法存在于构造器函数上，且子类构造器继承自父类构造器，所以 Sub.method 可解析 Base 上定义的静态",
      "静态方法只能在实例上调用，类本身不可用"
    ],
    "correctIndex": 2,
    "explanation": "静态方法是构造器函数的属性。子类构造器的原型链上有父类构造器，所以 Base 的静态经 Sub 可触及，super.staticName(...) 可调用父版。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/static",
    "topics": [
      "inheritance",
      "classes"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "派生构造器中 super(...) 调用超出满足一条规则之外还达成了什么？",
    "options": [
      "它以相同 new.target 调用父类构造器，从而创建并初始化 this 值，派生构造器随后在此之上增强",
      "它将父类每个字段复制到派生类对象自身",
      "它删除派生原型使实例直接用父类原型",
      "它把派生类变为父类的别名"
    ],
    "correctIndex": 0,
    "explanation": "对派生构造器，super(...) 运行基类构造并产出绑定到 this 的对象。只有在那之后派生构造器才添加自身字段并完成初始化。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/super",
    "topics": [
      "inheritance",
      "classes"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "方法内部 super.someMethod 引用什么？",
    "options": [
      "父类构造器函数本身",
      "从方法 home 对象之上的原型开始的查找，无论最终接收者是什么",
      "接收者实例上定义的方法，不管其类别",
      "全局 Object.prototype"
    ],
    "correctIndex": 1,
    "explanation": "super 相对于方法定义所在 home 对象解析，而不是相对于运行时 this 的类。因此同一方法被更深子类继承时仍委托给自身定义父类。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/super",
    "topics": [
      "inheritance",
      "prototypes"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "原型继承与经典类继承在概念上有何区别？",
    "options": [
      "对象直接继承自其他对象，新实例通过委托所选原型创建，而非实例化类蓝图",
      "原型继承从不允许覆盖方法",
      "每个对象必须用构造器函数创建，不能用 Object.create",
      "原型继承只对内置对象可用"
    ],
    "correctIndex": 0,
    "explanation": "基于原型的继承中，链接是实例到对象的委托。Object.create(someObject) 使 someObject 成为原型，所以查找以及该原型之后的变化对新对象可见。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain",
    "topics": [
      "inheritance",
      "prototypes"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "类语法出现之前，常见的构造器继承模式 function Sub() { Base.call(this); } Sub.prototype = Object.create(Base.prototype); 还需要一步。哪一步？",
    "options": [
      "把 Sub.prototype.constructor 改回 Sub，因为 Object.create 不会自动做",
      "彻底删除 Base.prototype",
      "使 Sub 成为 Base 的实例",
      "冻结 Sub.prototype 使 Base 方法停止变化"
    ],
    "correctIndex": 0,
    "explanation": "Object.create(Base.prototype) 新建的原型对象的 constructor 属性从 Base.prototype 继承，指向 Base。恢复 Sub.prototype.constructor = Sub 可使反射与 instanceof 记录准确。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain",
    "topics": [
      "inheritance",
      "prototypes"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "普通原型链在某处都找不到属性时终止在哪里？",
    "options": [
      "在 Object.prototype，然后它再委托回实例",
      "在最具体类的构造器函数处",
      "在自身原型为 null 的原型处，之后查找结果为 undefined",
      "循环直至引擎超时停止"
    ],
    "correctIndex": 2,
    "explanation": "每次查找都沿链走到找到属性，或到达原型为 null 的对象（普通链中为 Object.prototype）。到达链尾无匹配时读取结果为 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain",
    "topics": [
      "inheritance",
      "prototypes"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "class C extends Expression {} 中的继承表达式不限于标识符。它可以是什么样的值？",
    "options": [
      "求值为构造器函数或 null 的任意表达式，在类定义被求值时求值",
      "同一文件中先前定义的类声明名",
      "给先前注册类命名的字符串",
      "仅 Array、Error 之类内置构造器"
    ],
    "correctIndex": 0,
    "explanation": "extends 子句是表达式。它在类定义时求值，必须产出构造器（或 null）。这使得 class C extends withLogging(Base) {} 之类的 mixin 工厂成为可能。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/extends",
    "topics": [
      "inheritance",
      "classes"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "层次 Animal 与子类 Dog 中，对 const rex = new Dog() 哪些 instanceof 语句成立？",
    "options": [
      "rex instanceof Dog 为 true，但 rex instanceof Animal 为 false",
      "rex instanceof Animal 为 true，因为 Dog 实例也是 Animal 实例，而普通 Animal 不是 Dog 的 instanceof",
      "两侧除类相同外恒为 false",
      "instanceof 只检查直接创建该对象的构造器"
    ],
    "correctIndex": 1,
    "explanation": "instanceof 沿实例原型链寻找类原型。Dog 实例的链上更上有 Animal.prototype，所以 Animal 检查成功；反之不成立。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain",
    "topics": [
      "inheritance",
      "prototypes"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "父类声明私有字段 #token。子类代码如何获得该 token？",
    "options": [
      "子类写 this.#token，因为私有字段像 protected 成员一样被继承",
      "私有字段按声明类安装，所以子类代码不能直接访问 #token，必须用父类提供的方法",
      "枚举实例的自身属性名",
      "私有字段成为子类实例上的普通属性"
    ],
    "correctIndex": 1,
    "explanation": "私有名称限定在声明它的类内。子类可以声明 own 的 #token，但那是与父类 #token 不同的字段，所以访问须经父类方法。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Using_classes",
    "topics": [
      "inheritance",
      "classes"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "若派生类未声明自身构造器，会得到什么样的构造行为？",
    "options": [
      "添加构造器前无法构造",
      "跳过父类构造器，字段留为 undefined",
      "只接受以名称恰为父类字段的构造器",
      "默认派生构造器把全部实参转发给 super(...args)"
    ],
    "correctIndex": 3,
    "explanation": "没有显式构造器的派生类得到等价于 constructor(...args) { super(...args); } 的默认构造器。因此 new Sub(...) 的实参原封不动到达父类构造器。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/extends",
    "topics": [
      "inheritance",
      "classes"
    ]
  },
  {
    "id": 637,
    "type": "theoretical",
    "question": "类只继承一个父类。如何用 mixin 组合行为？",
    "options": [
      "mixin 是接收类并返回继承它且添加方法的全新类的函数，一次一层 extends",
      "mixin 让类在一个 extends 子句里列几个父类",
      "mixin 在构造时把其方法复制为每个实例的自身属性",
      "mixin 只对内置构造器有效"
    ],
    "correctIndex": 0,
    "explanation": "mixin 包装其参数：const Audited = (Base) => class extends Base { audit() {} }。应用多个 mixin 嵌套单继承类，这就是组合多来源行为的方法。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/extends",
    "topics": [
      "inheritance",
      "classes"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "用 Object.create(proto) 创建的对象之后看到 proto 得到新方法。对象观察到什么？",
    "options": [
      "什么也看不到，因为 create 在创建时复制了原型属性",
      "TypeError，因为原型链接创建后不可变",
      "新方法，因为继承是到 proto 的活委托链接，不是快照副本",
      "只有对象用 new 运算创建时才看得到"
    ],
    "correctIndex": 2,
    "explanation": "原型继承在访问时才把查找委托给已链对象。之后修改原型对每个委托它的对象可见，因为没有发生复制。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain",
    "topics": [
      "inheritance",
      "prototypes"
    ]
  },
  {
    "id": 639,
    "type": "theoretical",
    "question": "某祖先已有一个可写数据属性 x 时赋值 obj.x = 1 对祖先有什么影响？",
    "options": [
      "它就地重写祖先属性，供所有后代共见",
      "它在 obj 上创建 own 属性 x 遮蔽继承来的，祖先不变",
      "始终抛错，因为继承的数据属性只读",
      "它删除继承来的属性"
    ],
    "correctIndex": 1,
    "explanation": "对可写继承数据属性赋值会在接收者上创建（或更新）own 属性。原型值不动，这就是为何继承同一原型的兄弟仍看到原值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain",
    "topics": [
      "inheritance",
      "prototypes"
    ]
  },
  {
    "id": 640,
    "type": "theoretical",
    "question": "访问器属性与数据属性根本区别何在？",
    "options": [
      "访问器属性把值存入引擎维护的隐藏变量",
      "访问器属性总是私有的",
      "数据属性直接持有值，而访问器属性持有读取与写入时运行的 get/set 函数",
      "数据属性可读但永不可写"
    ],
    "correctIndex": 2,
    "explanation": "数据描述符有 value 与 writable；访问器描述符有 get 与 set。读取或写入访问器属性会调用这些函数而不是触及对象上存储的槽。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/get",
    "topics": [
      "getters-setters",
      "property-descriptors"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "为 getter/setter 属性返回的访问器描述符包含哪些字段？",
    "options": [
      "value 与 writable，加 enumerable 与 configurable",
      "get 与 set 函数，加 enumerable 与 configurable 标志",
      "prototype 与 constructor",
      "length 与 name，像函数描述符"
    ],
    "correctIndex": 1,
    "explanation": "访问器描述符携带 get、set、enumerable 与 configurable。get/set 条目为函数，当访问器只定义一侧时为 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty",
    "topics": [
      "getters-setters",
      "property-descriptors"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "Object.defineProperty 新建访问器属性且省略 enumerable/configurable 时，默认值是什么？",
    "options": [
      "两者都默认 true，与普通赋值一致",
      "enumerable 默认 false，configurable 默认 false",
      "enumerable 默认 true，configurable 默认 false",
      "两者都只在严格模式默认 true"
    ],
    "correctIndex": 1,
    "explanation": "defineProperty 很保守：省略的布尔描述符字段默认 false。因此新定义的访问器不可枚举，且除非显式设 configurable，否则不能被重新定义或删除。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty",
    "topics": [
      "getters-setters",
      "property-descriptors"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "类体内 get fullName() { ... } 定义了什么，存在哪里？",
    "options": [
      "构造时初始化的实例字段",
      "类原型上的访问器属性，每次在实例上读取 fullName 时被调用",
      "名为 get 的静态方法",
      "只有类体可读的私有字段"
    ],
    "correctIndex": 1,
    "explanation": "类 getter 作为访问器属性安装在原型上，与其它类方法一样不可枚举。读取 instance.fullName 时以实例为 this 调用 getter，而不是返回存储值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/get",
    "topics": [
      "getters-setters",
      "classes"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "让写入经类 setter 而不是公开字段的主要设计理由是什么？",
    "options": [
      "setter 自动使属性可枚举",
      "setter 在构造器前运行，与字段不同",
      "setter 是单一关口，可在任何东西存储前校验、归一化或派生状态",
      "setter 阻止属性被读取"
    ],
    "correctIndex": 2,
    "explanation": "因为给访问器赋值会调用 setter，所以范围检查、裁剪、单位换算之类不变量能在每次写入（包括类外写入）时强制执行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/set",
    "topics": [
      "getters-setters",
      "classes"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "类声明 static get instanceCount() { ... }。该访问器在哪里可触及？",
    "options": [
      "在每个实例上，以 this.instanceCount",
      "只在构造器内",
      "在类构造器自身，以 ClassName.instanceCount，不在实例上",
      "无处可触，因为不允许静态 getter"
    ],
    "correctIndex": 2,
    "explanation": "静态访问器是构造器函数的属性。实例不会通过实例原型链继承它，所以经类名读取。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/get",
    "topics": [
      "getters-setters",
      "classes"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "引擎会不会在同一属性连续读取之间缓存 getter 结果？",
    "options": [
      "会，第一次结果被存储复用",
      "不会，getter 函数在每次访问时运行，除非用户代码自身备忘录化结果",
      "只在 getter 由类声明时才缓存",
      "只缓存原始返回值"
    ],
    "correctIndex": 1,
    "explanation": "访问器属性没有可存储结果的槽。每次读取都是一次新的 Get，所以派生状态的 getter 每次都会重算（或返回其后端数据当前所持）。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/get",
    "topics": [
      "getters-setters"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "若原型为 name 定义 setter，code assigns instance.name = value 时，会怎样而不是创建遮蔽 own 数据属性？",
    "options": [
      "继承的 setter 被以实例为 this 调用，因为赋值时的访问器查找先于创建 own 属性找到 setter",
      "创建 own 数据属性且 setter 被跳过",
      "所有模式赋值都抛错",
      "原型属性转为数据属性"
    ],
    "correctIndex": 0,
    "explanation": "赋值先查找链中的访问器。找到 setter 意味着写入委托给它；own 属性遮蔽创建发生在可写数据属性时，而不是 setter 拦截赋值时。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/set",
    "topics": [
      "getters-setters",
      "prototypes"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "源属性是访问器时，对象展开做什么？",
    "options": [
      "它把 getter 函数复制到新对象",
      "它调用 getter 一次，并在新对象上定义持有返回值的普通数据属性",
      "它整体跳过访问器属性",
      "它在新对象上定义 get/set 借此保留访问器"
    ],
    "correctIndex": 1,
    "explanation": "展开对源做 Get、对目标做 CreateDataProperty。访问器被压平：结果以普通数据持有 getter 算得的值，不再与源访问器保持活链接。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Spread_syntax",
    "topics": [
      "getters-setters"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "哪种对象字面量形式定义键在运行时计算的 getter？",
    "options": [
      "{ get [key]() { return this[key]; } }",
      "{ getter() { return key; } }",
      "{ [get key]() { return 1; } }",
      "{ key.get() { return 1; } }"
    ],
    "correctIndex": 0,
    "explanation": "get 关键字置于计算属性名前，如同置于字面名称前。方括表达式求值出键，所得访问器属性就应答该键。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/get",
    "topics": [
      "getters-setters"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": "类内 get #secret() { ... } 声明了什么？",
    "options": [
      "私有访问器，getter 只能由声明类内代码调用",
      "名为 secret 的带 # 前缀公开方法",
      "由 getter 初始化的私有字段简写",
      "静态私有字段"
    ],
    "correctIndex": 0,
    "explanation": "私有访问器配对 #name 与 get 和/或 set，形成只有类体内代码可见的访问器。外部代码无法读取甚至命名该属性。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Using_classes",
    "topics": [
      "getters-setters",
      "classes"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "为何 set name(v) { this.name = v; } 之类 setter 永不终止？",
    "options": [
      "setter 限于原始值",
      "name 在 setter 中为保留字",
      "类体禁止 setter 内赋值",
      "赋值递归地再调同一 setter，而不是存进另一后端字段"
    ],
    "correctIndex": 3,
    "explanation": "写 this.name 再次触发访问器，setter 无限自调。惯用解法是存进不同名的后端字段如 #name 或 _name，再通过访问器暴露。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/set",
    "topics": [
      "getters-setters"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "const read = obj.label; read(); 提取了类 getter。调用为何可能不同于 obj.label？",
    "options": [
      "getter 根本不能提取，绑定报 SyntaxError",
      "提取属性值会立即运行 getter 一次并存结果",
      "取出的函数是无绑定的 getter，失去以接收者为 this，通常失败或读到错的对象",
      "提取的 getter 自动绑到 obj"
    ],
    "correctIndex": 2,
    "explanation": "读取 obj.label 以 obj 为 this 调用 getter 并得到其返回值。若从描述符或原型取出 getter 函数本身裸调用，则没有接收者，依赖 this 的代码失效。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/get",
    "topics": [
      "getters-setters"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "setter 从赋值收到实参。关于其签名与结果哪项准确？",
    "options": [
      "setter 恒收一个实参即被赋的值，赋值忽略其返回值",
      "setter 收旧值与新值两个实参",
      "赋值表达式求值为 setter 返回之物",
      "setter 必须返回被赋的值否则写入回滚"
    ],
    "correctIndex": 0,
    "explanation": "与方法不同，访问器 setter 形状固定为单参。无论 setter 函数返回什么（若返回），赋值表达式都得右侧值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/set",
    "topics": [
      "getters-setters"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "JSON.stringify 如何处置可枚举访问器属性？",
    "options": [
      "它序列化 getter 函数源码",
      "它跳过访问器属性及其键",
      "它经 getter 读取属性并序列化返回的值",
      "它把访问器描述符存在输出对象中"
    ],
    "correctIndex": 2,
    "explanation": "序列化执行普通属性读取，所以 getter 运行，只有其返回的值进 JSON 文本。访问器自身不存续到解析结果，后者只有普通数据。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "getters-setters"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "访问器属性 configurable: true。与 configurable: false 相比，它允许哪些操作？",
    "options": [
      "删除属性并重新定义其 get/set 函数",
      "使属性可枚举",
      "以不同接收者调用 getter",
      "严格模式给仅 getter 访问器赋值"
    ],
    "correctIndex": 0,
    "explanation": "configurable 管结构性变更：删除与重定义描述符。不可配置访问器保留其 get/set，不能删除或转换，但其行为仍可正常触发。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty",
    "topics": [
      "getters-setters",
      "property-descriptors"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "对象上的可枚举访问器属性出现在哪里？",
    "options": [
      "只在直接调用其 getter 时",
      "无处，因为枚举只列数据属性",
      "在 Object.keys 及类似枚举中，像任何可枚举 own 字符串属性一样给出其键",
      "只在 Object.getOwnPropertyNames 中"
    ],
    "correctIndex": 2,
    "explanation": "可枚举性是独立于访问器/数据种类的描述符标志。可枚举访问器的键会被 Object.keys 列出并在枚举中访问，读取时调用 getter。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty",
    "topics": [
      "getters-setters",
      "property-descriptors"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "对只在原型上有的键调用 Object.getOwnPropertyDescriptor(obj, key)。返回什么？",
    "options": [
      "继承来的描述符",
      "undefined，因为它只报告 own 属性",
      "原型描述符副本标为继承",
      "null，与无 own 属性不同"
    ],
    "correctIndex": 1,
    "explanation": "getOwnPropertyDescriptor 只检查 own 属性。仅继承的键得 undefined，所以要检查原型访问器须对原型对象本身调用它。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyDescriptor",
    "topics": [
      "property-descriptors",
      "getters-setters"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "代码修改 getOwnPropertyDescriptor 返回的描述符对象。对属性有何影响？",
    "options": [
      "无，因为返回的描述符是描述该属性的新副本，不是活视图",
      "属性标志立即改变",
      "翻转 configurable 时属性被删除",
      "getter 被修改后的 get 值替换"
    ],
    "correctIndex": 0,
    "explanation": "描述符取回把属性快照进全新普通对象。编辑该快照不会改对象本身；只有把描述符传回 defineProperty/defineProperties 才改。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyDescriptor",
    "topics": [
      "property-descriptors"
    ]
  },
  {
    "id": 659,
    "type": "theoretical",
    "question": "defineProperty 创建的属性为何让期望赋值样行为的代码意外？",
    "options": [
      "defineProperty 恒创建 configurable、enumerable、writable 属性",
      "省略的描述符布尔默认 false，而赋值创建的属性 writable、enumerable、configurable 全为 true",
      "defineProperty 属性无法读回",
      "赋值创建属性默认不可配置"
    ],
    "correctIndex": 1,
    "explanation": "两种创建路径默认相反。赋值产生完全开放的数据属性，而 defineProperty 把每个省略的 writable/enumerable/configurable 视为 false，除非另行说明。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty",
    "topics": [
      "property-descriptors"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "访问器属性不可配置。哪次后续尝试必失败？",
    "options": [
      "经继承它的实例读取它",
      "再调用 defineProperty 换入不同 getter 函数",
      "经赋值调用其既有 setter",
      "可枚举时枚举它"
    ],
    "correctIndex": 1,
    "explanation": "不可配置锁定描述符结构：get/set 不能被替换、转换或删除。经链正常使用既有访问器不受影响。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty",
    "topics": [
      "property-descriptors",
      "getters-setters"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "基类希望子类提供它无法实现的行为。适合的继承惯用法是什么？",
    "options": [
      "在基类声明该方法，在被覆盖前抛错，依靠子类定义在查找时遮蔽它",
      "用 extends null 使子类根本不继承方法",
      "声明为 private 以便子类自由覆盖",
      "把基类方法改静态使实例调子类版本"
    ],
    "correctIndex": 0,
    "explanation": "继承结合共享契约与延迟细节：基类定义接口（常以抛错作占位），每个子类覆盖该方法，查找先找到它而非基类版。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/extends",
    "topics": [
      "inheritance",
      "classes"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "关于 ES 模块中的严格模式哪项正确？",
    "options": [
      "模块默认宽松，除非含 use strict 指令",
      "模块中的严格模式只适用于类体",
      "模块可用 pragma 注释退出严格模式",
      "模块默认严格，无需指令代码就在严格模式运行"
    ],
    "correctIndex": 3,
    "explanation": "模块代码恒为严格模式代码。声明不在全局对象上创建，宽松专用语法如未声明赋值被拒绝。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "模块脚本执行时机与页面内经典脚本有何不同？",
    "options": [
      "模块须在解析完成前执行，如经典脚本",
      "两者都恰以同样方式被源码序阻塞",
      "模块默认延迟到文档解析完成",
      "延迟执行只适用于从 CDN 加载的模块"
    ],
    "correctIndex": 2,
    "explanation": "type 为 module 的脚本默认延迟：获取与求值发生在文档解析后，所以模块代码不能依赖出现在脚本元素之后的 DOM 元素。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "modules",
      "event-loop"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "ES 模块导入中的活绑定（live binding）是什么？",
    "options": [
      "导入语句运行那刻一次性复制值的绑定",
      "对导出变量的只读视图，反映导出模块中的后续更新",
      "网络故障时能自动重连的绑定",
      "导出模块加载完时兑现的 Promise"
    ],
    "correctIndex": 1,
    "explanation": "导入是活绑定而非快照。导出模块更新导出 let/var 时，读取该绑定的导入者观察到现值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/import",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "两个不同模块都导入同一模块 URL，该模块被求值多少次？",
    "options": [
      "每次页面加载、每个不同已解析 URL 一次，所以导入者共享一个模块实例",
      "每导入者一次，所以每导入者状态独立",
      "只有打包器把文件合成一个 chunk 时",
      "从不，除非导入者调 reload 函数"
    ],
    "correctIndex": 0,
    "explanation": "模块图按已解析 URL 去复。给定模块实例化并求值一次，所有导入者共享其顶层状态。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "两模块循环导入为何仍可能工作？",
    "options": [
      "运行时在任何绑定可被读取前完整求值两模块体",
      "循环导入静默丢弃两模块之一",
      "循环中的导入转成 Promise",
      "function 语法声明的函数被提升，绑定在求值前实例化"
    ],
    "correctIndex": 3,
    "explanation": "图中所有模块先实例化，创建绑定并提升函数声明。求值随后深度优先，所以循环模块可能读未求值模块的绑定，对 let/const 撞暂时性死区。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "自定义可迭代对象为何能被 for...of 循环分别消费两次，而其迭代器不能？",
    "options": [
      "for...of 在第二次循环前自动重置耗尽迭代器",
      "迭代器缓存其最后值并按需重放",
      "可迭代对象在每次循环从 Symbol.iterator 返回新鲜迭代器，迭代器却是一次性游标",
      "可迭代对象把循环变量存在共享全局"
    ],
    "correctIndex": 2,
    "explanation": "可迭代对象每次调用 Symbol.iterator 产生新迭代器，所以每循环从头开始。迭代器对象本身推进内部状态，done 为 true 后保持耗尽。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Iterators_and_generators",
    "topics": [
      "iterators"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "for...of 以 break 提前退出时，迭代器会怎样？",
    "options": [
      "没什么特别；生成器内清理代码永不运行",
      "for...of 若存在则调用迭代器 return 方法，使生成器运行 finally 代码块",
      "循环在后台继续消费迭代器直至 done",
      "解释器因提前离开循环抛 TypeError"
    ],
    "correctIndex": 1,
    "explanation": "突发循环完成如 break、return 或抛出的异常触发迭代器关闭。若迭代器有 return 方法，for...of 调用它，以 return 完成恢复生成器并运行其 finally 代码块。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Iterators_and_generators",
    "topics": [
      "iterators",
      "generators"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "生成器中，yield 后的第一次 next(value) 调用实参提供什么值？",
    "options": [
      "它成为挂起 yield 表达式的结果",
      "它被丢弃，yield 表达式恒求值为 undefined",
      "它替换已 yield 给调用方的值",
      "只有生成器返回后它才被接受"
    ],
    "correctIndex": 0,
    "explanation": "执行恢复时，yield 表达式求值为传给 next 的实参。传给最开始 next 调用的任意实参被忽略，因为那时还没有挂起 yield。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator/next",
    "topics": [
      "generators",
      "iterators"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "function* g(step = computeStep()) { yield step; } 中 computeStep() 何时真正被调用？",
    "options": [
      "g 被调用时立即，在任何 next 前",
      "只有调用方在后来 next 调用传值时",
      "从不，因为生成器整体跳过参数默认值",
      "生成器首次以 next 推进时，因为参数初始化是延迟函数体的一部分"
    ],
    "correctIndex": 3,
    "explanation": "创建生成器对象不运行任何函数机制，包括参数绑定与默认初始化。默认值在首次 next 调用执行开始时求值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator",
    "topics": [
      "generators"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "对挂起生成器调用 return(value) 做什么？",
    "options": [
      "直跳结束，不执行任何 finally 代码块",
      "以提供值从头重启生成器",
      "在挂起点如出现 return 语句般恢复生成器，运行 finally 代码块",
      "排队微任务，稍后把值送给调用方"
    ],
    "correctIndex": 2,
    "explanation": "return 方法在当前挂起点注入 return 完成。finally 代码块执行，生成器完成后调用报告 done 为 true 加上提供的值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator/return",
    "topics": [
      "generators",
      "iterators"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "async 函数被调用时有多少部分同步运行？",
    "options": [
      "一部分都不运行；全体推迟到微任务",
      "到第一个 await 为止同步运行，然后函数挂起",
      "只有 return 语句同步运行",
      "全体同步运行，await 只影响调用方"
    ],
    "correctIndex": 1,
    "explanation": "async 函数体在当前调用栈上同步开始。到第一个 await 时挂起并返回 pending Promise；被 await 值确定时恢复调度为微任务。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "microtasks"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "async 函数无显式返回值而完成时返回什么？",
    "options": [
      "以 undefined 兑现的 Promise",
      "直接 undefined，不是 Promise",
      "类 Promise 的空数组",
      "最近外层函数返回之物"
    ],
    "correctIndex": 0,
    "explanation": "async 函数恒返回 Promise。跑到函数尾使该 Promise 以 undefined 兑现，返回普通值则以该值兑现。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "async 函数中 await 后代码为何从不同步运行，哪怕是已兑现 Promise？",
    "options": [
      "因为已兑现 Promise 被当作零毫秒延迟定时器处理",
      "因为函数剩余部分被移到独立线程",
      "因为 await 阻塞事件循环直至 Promise 确定",
      "因为 await 恒以微任务重排续体，所以当前栈先结束"
    ],
    "correctIndex": 3,
    "explanation": "Await 挂起 async 函数并将其恢复调度为 Promise 反应微任务。哪怕 Promise 已兑现，恢复也异步，在当前同步执行完成后进行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "microtasks",
      "event-loop"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "事件循环何时执行微任务检查点？",
    "options": [
      "持续进行，包括长同步函数中途",
      "只在页面于一帧结束变空闲时",
      "当前任务或回调返回且调用栈为空后",
      "不管任务完成每秒一次"
    ],
    "correctIndex": 2,
    "explanation": "微任务不能打断运行的 JavaScript。检查点在栈于某任务或回调后清空时进行，取下一任务前排空整个微任务队列。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Execution_model",
    "topics": [
      "event-loop",
      "microtasks"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "哪个内置浏览器机制把其回调投送为微任务而非任务？",
    "options": [
      "延迟零毫秒的 setTimeout 回调",
      "观察 DOM 变更的 MutationObserver 回调",
      "点击与 keydown 事件处理器回调",
      "requestAnimationFrame 回调"
    ],
    "correctIndex": 1,
    "explanation": "MutationObserver 在微任务检查点调度通知。Promise 反应、queueMicrotask 回调、await 续体和 MutationObserver 回调共用微任务队列。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/HTML_DOM_API/Microtask_guide",
    "topics": [
      "microtasks",
      "event-loop"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "用 export { thing } from \"./thing.js\" 的 barrel 模块做什么？",
    "options": [
      "在 barrel 模块中不建本地绑定地再导出该绑定",
      "载入时把 thing 值复制进 barrel 模块",
      "阻止 thing.js 求值直至 thing 被读取",
      "把 thing 变成 barrel 的默认导出"
    ],
    "correctIndex": 0,
    "explanation": "重导出把绑定从源模块转发给 barrel 的导入者。barrel 本身不得到名为 thing 的本地变量，源模块仍在图中。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/export",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "默认导入为何可使用任何导入者选择的本地名？",
    "options": [
      "因为运行时导入者名须与文件名匹配",
      "因为默认导入执行前被打包器改名",
      "因为模块可按名称区别几个默认导出",
      "因为默认导出不带名称，所以导入者为它挑本地标识符"
    ],
    "correctIndex": 3,
    "explanation": "模块至多一个默认导出且其无名。导入标识纯局部，这就是 import Editor 与 import TextEditor 都能导入同一默认的由来。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/import",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "ES 模块内做的顶层声明会怎样？",
    "options": [
      "作为属性附到全局对象",
      "在浏览器中成为 window 属性",
      "限定在模块内，非导出不为其它模块所见",
      "提升进最近经典脚本"
    ],
    "correctIndex": 2,
    "explanation": "每模块有自身顶层作用域。未导出声明属于该模块私有，不创建全局，与经典脚本中的 var 声明不同。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "导入模块为何在导入者模块体运行前求值完毕？",
    "options": [
      "因为浏览器在导入者执行直前重新获取每依赖",
      "因为 import 声明被提升，依赖在模块图中先被求值",
      "因为 import 语句被解析器移位到文件末尾",
      "因为模块按文件名的严格倒字母序求值"
    ],
    "correctIndex": 1,
    "explanation": "实例化后求值深度优先遍历图：每依赖在导入者前求值。这就是依赖顶层副作用在导入者代码前发生的原因，不管导入声明写在哪。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/import",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "对挂起生成器调用 throw(error) 会怎样？",
    "options": [
      "在挂起的 yield 点抛出 error 以恢复生成器，内部 try/catch 可处理",
      "恒销毁生成器，不运行内部任何代码",
      "把 error 排为给调用方的未处理 rejection",
      "从第一行重启生成器并抛错"
    ],
    "correctIndex": 0,
    "explanation": "throw 方法在执行挂起处注入异常。生成器内代码可在 yield 周围捕获它；若未捕获，它从 throw 调用传播而出，生成器结束。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator/throw",
    "topics": [
      "generators",
      "iterators"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "生成器对象为何可直接传给 for...of？",
    "options": [
      "因为 for...of 按内部类型特判生成器对象",
      "因为 for...of 先把任何有 next 方法的对象转成数组",
      "因为生成器在全局可迭代注册表自我登记",
      "因为生成器对象是迭代器，其 Symbol.iterator 返回自身，使其可迭代"
    ],
    "correctIndex": 3,
    "explanation": "生成器对象实现双协议：有 next、return 与 throw，其 Symbol.iterator 方法返回同一对象。因此凡期望可迭代对象处可直接用它。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator",
    "topics": [
      "generators",
      "iterators"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "生成器为何适配自然数等无限序列？",
    "options": [
      "因为它在工作线程后台预计算值",
      "因为无限生成器被引擎在固定个数后自动截断",
      "因为它按需产出每值，只保留继续所需状态",
      "因为调用方得到以全部值数组兑现的 Promise"
    ],
    "correctIndex": 2,
    "explanation": "生成器在每次 yield 后暂停，在下次请求时恢复，所以无界序列占用恒定内存。消费者决定要拉多少值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Iterators_and_generators",
    "topics": [
      "generators",
      "iterators"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "生成器用 yield* 委托时，yield* 表达式求值为何值？",
    "options": [
      "被委托生成器最后 yield 的值",
      "被委托生成器完成时的 return 值",
      "收集每委托值的数组",
      "undefined，因为委托从不产生值"
    ],
    "correctIndex": 1,
    "explanation": "yield* 把每个 yield 的值转发给调用方，但表达式自身求值为被委托生成器的 return 值。这让组合能把结果沿委托链传回。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator",
    "topics": [
      "generators",
      "iterators"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "为何把 { length: 2, 0: \"a\", 1: \"b\" } 这类类数组对象展开进数组失败？",
    "options": [
      "展开需要带 Symbol.iterator 的可迭代对象，普通类数组对象没有",
      "展开只对 new Array 创建的对象有效",
      "展开要工作 length 属性必须是方法",
      "展开出于安全规则拒绝带数字键的对象"
    ],
    "correctIndex": 0,
    "explanation": "展开语法使用迭代协议，不使用旧的类数组协议。Array.from(arrayLike) 接受 length 形式，但 [...arrayLike] 需要 Symbol.iterator。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Iterators_and_generators",
    "topics": [
      "iterators"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "用 for...of 迭代字符串，对基本多文种平面之外的字符 yield 什么？",
    "options": [
      "每 UTF-16 代码单元一项，拆散代理对",
      "每个字符的数字码点",
      "只取 ASCII 字符，跳过其它",
      "每 Unicode 码点一字符串，代理对保持成对"
    ],
    "correctIndex": 3,
    "explanation": "字符串迭代器产出整个 Unicode 码点。UTF-16 中以代理对储存的字符产生为单个双代码单元字符串，而非两个孤立半片。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String",
    "topics": [
      "iterators"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "为何 try/catch 包裹调用不能捕获调用方未 await 的 async 函数 rejection？",
    "options": [
      "因为 try/catch 只在 async 函数内有效",
      "因为 catch 代码块无法引用 Promise rejection",
      "因为 rejection 后来发生，在同步 try 代码块已经退出之后",
      "因为 async 函数未经 await 调用时从不 rejection"
    ],
    "correctIndex": 2,
    "explanation": "try 代码块在 async 操作确定前就完成了。rejection 经返回 Promise 送达，所以调用方必须 await 它或附 catch 处理器才能观察。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "try 代码块中 return await 何时改变可观察行为？",
    "options": [
      "使返回延迟至少一宏任务以便定时器先触发",
      "把 rejection 留在 try 内，catch 与 finally 在外层 Promise 确定前运行",
      "同步把返回 Promise 转成普通值",
      "在任何 JavaScript 引擎版本都无效果"
    ],
    "correctIndex": 1,
    "explanation": "用 return await 时，被 await Promise 的 rejection 在 try 内抛出，可在外层 Promise 确定前捕获或清理。普通 return 把确定直接转发到外层 Promise。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "microtasks"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "在 try/finally 包裹 await 的 async 函数中，finally 代码块相对调用方续体何时运行？",
    "options": [
      "在外层 Promise 为调用方确定之前，因为 finally 是 async 函数执行的一部分",
      "在调用方续体后，事件循环下次处理结果时",
      "只有被 await Promise 兑现才运行；rejection 跳过 finally",
      "在源码到 finally 关键字这一刻同步运行"
    ],
    "correctIndex": 0,
    "explanation": "async 函数把 finally 作为自身完成一部分执行，包括被 await rejection 之后。只有在那之后外层 Promise 才确定并把调用方续体调度为微任务。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "长同步循环为何可延迟已经到期的定时器？",
    "options": [
      "因为到期定时器被移到循环后的微任务队列",
      "因为循环暂时禁用事件循环时钟",
      "因为定时器每动画帧只检查一次流逝时间",
      "因为定时器只在任务间调用栈清空时触发"
    ],
    "correctIndex": 3,
    "explanation": "JavaScript 跑到完成：没有定时器、事件处理器或微任务能抢占忙碌栈。到期定时器须等当前任务结束且循环能取下一任务。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Execution_model",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "同一同步代码排队的 queueMicrotask 回调与 Promise.then 回调如何排序？",
    "options": [
      "Promise 回调恒先运行，因为 Promise 优先级更高",
      "queueMicrotask 回调恒先运行，因为它们是原生的",
      "它们共享一个 FIFO 队列，所以入队序决定",
      "引擎随机选取以防饥饿"
    ],
    "correctIndex": 2,
    "explanation": "两种机制在同一微任务队列上入队作业。排序严格先入先出，不管哪种 API 入队该回调。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/queueMicrotask",
    "topics": [
      "microtasks",
      "event-loop"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "运行中生成器内代码对该同生成器调用 next 会怎样？",
    "options": [
      "内层调用排队至当前 next 调用 yield 后",
      "抛 TypeError，因为生成器已在执行",
      "生成器自首个 yield 点重启",
      "内层调用得到最近 yield 的值"
    ],
    "correctIndex": 1,
    "explanation": "生成器执行时调用 next、return 或 throw 属重入，以 TypeError 拒绝。生成器必须挂在 yield 处，下一步才合法。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator/next",
    "topics": [
      "generators"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "生成器已完成后 next 返回什么？",
    "options": [
      "每次都带 done true 与值 undefined 的对象",
      "再次第一 yield 值，重启序列",
      "null，提示调用方停止迭代",
      "带 StopIteration 错误的被拒 Promise"
    ],
    "correctIndex": 0,
    "explanation": "已完成生成器保持完成。后续 next 返回全新结果对象，done 为 true 且无值，既不重启也不抛错。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator/next",
    "topics": [
      "generators",
      "iterators"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "生成器如何记得 yield 间的局部变量？",
    "options": [
      "调用方须每次 next 调用把状态传回",
      "局部变量自动序列化到 yield 的值上",
      "只有 var 声明的变量能穿过 yield",
      "执行上下文在挂起期间被保留，包括局部变量与指令位置"
    ],
    "correctIndex": 3,
    "explanation": "挂起冻结帧而非丢弃它。生成器对象保留本地绑定与程序计数器，下次调用恢复。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Iterators_and_generators",
    "topics": [
      "generators"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "对已创建但从未以 next 启动的生成器调用 return 会怎样？",
    "options": [
      "函数体运行到第一个 finally 代码块然后完成",
      "生成器启动、yield 一次、然后 return",
      "函数体完全不执行，包括 try 与 finally 代码块，生成器完成",
      "抛 TypeError，因为没有挂起的 yield"
    ],
    "correctIndex": 2,
    "explanation": "未启动生成器尚未进入任何 try 代码块，所以无需展开。调用 return 只是完成它，不执行函数体。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator/return",
    "topics": [
      "generators"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "循环内逐个 await 每操作有何时间效果？",
    "options": [
      "全部操作一起启动，循环只等最慢",
      "每操作只在先前 await 确定后启动，所以延迟顺序累加",
      "循环体被重写为微任务并行运行",
      "引擎把循环内 await 优化为一个 Promise.all"
    ],
    "correctIndex": 1,
    "explanation": "在循环内放 await 把工作串行化：第 n+1 迭代不开始于第 n 迭代确定之后。先启动 Promise 再之后 await 才启用并发。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "async 函数的 rejection 何时被报告为未处理 rejection？",
    "options": [
      "返回 Promise 兑现为 rejection 且到该 turn 结束无人以 catch 或 await 处理",
      "函数抛出时立即，在任何调用方代码运行前",
      "页面以 Promise 仍 pending 被关时才报告",
      "从不，因为 async 函数 Promise 恒被视为已处理"
    ],
    "correctIndex": 0,
    "explanation": "调用方经返回的 Promise 观察 async 失败。若无人 await 或 catch，该 rejection 没有处理器，微任务队列确认无处理器到达后报为未处理。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "microtasks"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "for await...of 如何为 async 可迭代定速？",
    "options": [
      "预先请求每值并像数组一样缓冲",
      "对全部值并发运行循环体",
      "先把 async 可迭代转为数组 Promise",
      "仅在循环体完成前一值后才拉下一值"
    ],
    "correctIndex": 3,
    "explanation": "Async 迭代为拉模式：每步在运行循环体前 await 迭代器 next 结果，循环体完成后才请求下一值。这种定速自然实现背压。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for-await...of",
    "topics": [
      "async-await",
      "iterators"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "await 应用于 thenable 对象而非原生 Promise 时发生什么？",
    "options": [
      "抛 TypeError，因为只能 await 原生 Promise",
      "忽略 thenable，同步以该对象本身恢复",
      "调用其 then 方法经 Promise 兑现规程同化 thenable",
      "把 thenable 转成定时器回调"
    ],
    "correctIndex": 2,
    "explanation": "Await 把操作数包装为 Promise。有可调用 then 方法的对象会被像 Promise 一样接纳，then 方法从微任务调起而非同步。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "microtasks"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "模块顶层 await 如何影响导入它的模块？",
    "options": [
      "导入者照样求值，未完成绑定读到 undefined",
      "全导入图的求值等待 await 工作确定",
      "模块被导入而非直接加载时顶层 await 被忽略",
      "只延迟被 await 模块，导入者立即运行"
    ],
    "correctIndex": 1,
    "explanation": "用顶层 await 的模块在其 pending await 确定前未求值完毕，所以依赖模块尚未求值。其代码看到完全初始化的绑定而非部分状态。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "modules",
      "async-await"
    ]
  },
  {
    "id": 701,
    "type": "theoretical",
    "question": "浏览器相对任务与微任务何时能做渲染工作？",
    "options": [
      "只在任务后微任务队列被排空后",
      "在微任务检查点中途，抢占排队的微任务",
      "任何时刻，因为渲染在能中断 JavaScript 的单独线程",
      "只有用户关闭全部定时器时"
    ],
    "correctIndex": 0,
    "explanation": "渲染帧产生于任务间、在微任务检查点后。帧更新不中断运行中脚本，也不排空部分处理的微任务队列。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Execution_model",
    "topics": [
      "event-loop",
      "microtasks"
    ]
  },
  {
    "id": 702,
    "type": "theoretical",
    "question": "事件循环如何看待两次点击的独立事件处理器回调？",
    "options": [
      "作为共享单个微任务检查点的合并任务",
      "作为微任务，所以在任何定时器回调前运行",
      "作为共享内存分离线程上的并行工作",
      "作为分离任务，每任务后有自身微任务检查点"
    ],
    "correctIndex": 3,
    "explanation": "每个被分派事件是自有任务。首处理器排队的微任务在从任务队列取第二处理器任务前排空。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Execution_model",
    "topics": [
      "event-loop",
      "microtasks"
    ]
  },
  {
    "id": 703,
    "type": "theoretical",
    "question": "窗口间 postMessage 哪项在事件循环术语中正确？",
    "options": [
      "消息处理器在接收侧以微任务运行",
      "递送在发送方 postMessage 调用内同步发生",
      "消息在接收侧事件循环上以任务递送",
      "消息共享发送方微任务队列"
    ],
    "correctIndex": 2,
    "explanation": "跨窗口 postMessage 在接收代理事件循环中入队任务。它不能中断运行代码，也不能插到接收侧已排队微任务之前。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Execution_model",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 704,
    "type": "theoretical",
    "question": "0 毫秒延迟的深层嵌套 setTimeout 回调为何仍可能明显延迟？",
    "options": [
      "因为每层嵌套定时器须等一个完整动画帧",
      "因为五层嵌套后浏览器把定时器钳制到至少约 4 毫秒",
      "因为浏览器计数定时器回调每秒五个后停止",
      "因为嵌套超时转成微任务"
    ],
    "correctIndex": 1,
    "explanation": "浏览器把高度嵌套定时器的有效延迟钳制到至少 4 毫秒。因此 0 定时器意为尽早而非立即，更非恰零毫秒后。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/setTimeout",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 705,
    "type": "theoretical",
    "question": "微任务不断排另一微任务到永远会怎样？",
    "options": [
      "定时器、渲染与更多事件饥饿，因为微任务检查点永不清空",
      "浏览器最终把工作提升为定时器任务",
      "事件循环在固定微任务数后打断队列",
      "页面自动切换到新事件循环"
    ],
    "correctIndex": 0,
    "explanation": "检查点排空检查点期间所排微任务，所以自我延续的微任务循环永不让出任务队列。到期定时器与绘制工作无限等待。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/HTML_DOM_API/Microtask_guide",
    "topics": [
      "microtasks",
      "event-loop"
    ]
  },
  {
    "id": 706,
    "type": "theoretical",
    "question": "给已兑现 Promise 附 then 回调时，回调何时被调用？",
    "options": [
      "同步，在 then 调用下一语句前",
      "下次绘制后的零延迟定时器任务",
      "只有 async 函数 await 该 Promise 时",
      "附着时入队微任务，在当前栈清空后"
    ],
    "correctIndex": 3,
    "explanation": "给已确定 Promise 附反应立即入队 Promise 反应作业，但作业只在微任务检查点运行。因此值虽已在，回调仍异步。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/HTML_DOM_API/Microtask_guide",
    "topics": [
      "microtasks",
      "async-await"
    ]
  },
  {
    "id": 707,
    "type": "theoretical",
    "question": "以未知、已触发或已清除 id 调用 clearTimeout 会怎样？",
    "options": [
      "静默无操作",
      "抛 TypeError",
      "改为清除下一个调度定时器",
      "调度无延迟回调"
    ],
    "correctIndex": 0,
    "explanation": "以未知或已过期 id 调用 clearTimeout 是无操作。它不抛错也不影响其它定时器。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/clearTimeout",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 708,
    "type": "theoretical",
    "question": "setTimeout(fn, 10, \"a\", \"b\") 中 fn 运行时收到什么？",
    "options": [
      "无参数；多余的值被丢弃",
      "回调参数之后的 \"a\" 与 \"b\"",
      "首参为延迟值 10",
      "含 \"a\" 与 \"b\" 的数组"
    ],
    "correctIndex": 1,
    "explanation": "延迟之后的任何参数都会传给回调。此处 fn 以 \"a\" 与 \"b\" 被调用。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/setTimeout",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 709,
    "type": "theoretical",
    "question": "浏览器对深层嵌套（五层后）setTimeout 调用应用的最小延迟是多少？",
    "options": [
      "0 ms",
      "1 ms",
      "4 ms",
      "16 ms"
    ],
    "correctIndex": 2,
    "explanation": "五次嵌套 setTimeout 后，浏览器把有效延迟钳制到至少 4 ms，哪怕请求了更小延迟。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/setTimeout",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 710,
    "type": "theoretical",
    "question": "关于 setInterval 计时精确性哪项正确？",
    "options": [
      "保证回调恰每延迟毫秒运行一次",
      "错过的 tick 被排队、之后逐个重放",
      "首回调超时后间隔永久暂停",
      "忙碌主线程可延迟回调，所以有效速率会漂移"
    ],
    "correctIndex": 3,
    "explanation": "定时器按事件循环调度而非精确时钟。忙主线程延迟间隔回调，间隔不会重放每错过的 tick。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/setInterval",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 711,
    "type": "theoretical",
    "question": "AbortSignal.timeout(ms) 如何帮 fetch 调用实现超时？",
    "options": [
      "它创建在 ms 后自动中止的信号，可传给 fetch",
      "它按延迟派生 Content-Type 头",
      "它重试请求直至 ms 流逝",
      "它在发送前令 fetch Promise 睡 ms"
    ],
    "correctIndex": 0,
    "explanation": "AbortSignal.timeout(ms) 返回在给定时间后变已中止的信号。将其作 fetch 信号选项传时，截止过后取消请求。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortSignal/timeout",
    "topics": [
      "timers",
      "abort-controller",
      "fetch"
    ]
  },
  {
    "id": 712,
    "type": "theoretical",
    "question": "因 AbortSignal.timeout 信号触发而 fetch 被取消时，信号原因的通常名是什么？",
    "options": [
      "AbortError",
      "TimeoutError",
      "NetworkError",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "AbortSignal.timeout 创建的信号以名为 \"TimeoutError\" 的 DOMException 中止，与无原因手工 controller.abort() 产生的 \"AbortError\" 不同。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortSignal/timeout",
    "topics": [
      "timers",
      "abort-controller"
    ]
  },
  {
    "id": 713,
    "type": "theoretical",
    "question": "fetch 周用 setTimeout(() => controller.abort(), 5000) 的手动超时模式中，fetch 确定时为何清除该超时？",
    "options": [
      "因为 clearTimeout 让 fetch 响应更快",
      "因为未清定时器会把请求发送两次",
      "阻止定时器之后中止控制器，并释放 pending 定时器",
      "因为 fetch 要求每个定时器在兑现前被清除"
    ],
    "correctIndex": 2,
    "explanation": "在确定时清除定时器防止无用的迟到中止并释放 pending 定时器。AbortSignal.timeout 无需手动清理地提供该截止。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/setTimeout",
    "topics": [
      "timers",
      "abort-controller",
      "fetch"
    ]
  },
  {
    "id": 714,
    "type": "theoretical",
    "question": "两 fetch 调用以同一 AbortSignal 启动。控制器中止时怎样？",
    "options": [
      "只有第一 fetch 被取消",
      "两 fetch 都不受影响，因为信号为每次调用副本",
      "第二 fetch 自动重启",
      "用该信号的在飞 fetch 都被取消"
    ],
    "correctIndex": 3,
    "explanation": "信号可由多个操作共享。中止控制器中止等待该信号的每在飞操作。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortSignal",
    "topics": [
      "abort-controller",
      "fetch"
    ]
  },
  {
    "id": 715,
    "type": "theoretical",
    "question": "以已中止信号调用 fetch 会怎样？",
    "options": [
      "不等网络立即以 AbortError 被拒",
      "请求被发送且忽略中止",
      "同步抛错且不返回 Promise",
      "已中止信号静默换成活信号"
    ],
    "correctIndex": 0,
    "explanation": "已中止信号使 fetch 立即以 AbortError 被拒。无需网请求完成 rejection 即发生。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortController",
    "topics": [
      "abort-controller",
      "fetch"
    ]
  },
  {
    "id": 716,
    "type": "theoretical",
    "question": "第一次之后第二次调用 controller.abort() 怎样？",
    "options": [
      "信号上派发第二次 abort 事件",
      "无操作：信号保持中止，abort 事件只触发一次",
      "信号再次变未中止",
      "最初中止原因被新 AbortError 替换"
    ],
    "correctIndex": 1,
    "explanation": "中止一次且幂等。已中止后进一步 abort 调用不会再触事件，也不改第一次调用记录的原因。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortController",
    "topics": [
      "abort-controller"
    ]
  },
  {
    "id": 717,
    "type": "theoretical",
    "question": "重试已中止 fetch 为何须建新 AbortController？",
    "options": [
      "控制器不论是否中止都不可在 fetch 后复用",
      "浏览器中止后删掉旧控制器",
      "已中止信号无法复位为活状态，所以重试需新信号",
      "只有 URL 变，且每 URL 需自己的控制器"
    ],
    "correctIndex": 2,
    "explanation": "信号用完即弃：已中止后永远中止。因此重试传全新 AbortController 的信号。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortSignal",
    "topics": [
      "abort-controller",
      "fetch"
    ]
  },
  {
    "id": 718,
    "type": "theoretical",
    "question": "controller.abort(customReason) 后代码在哪里读 customReason？",
    "options": [
      "controller.reason",
      "abort() 的返回值",
      "只能从 fetch TypeError 的错误信息字符串",
      "signal.reason"
    ],
    "correctIndex": 3,
    "explanation": "传给 abort() 的原因暴露为 signal.reason。无自定义原因时，该属性持默认 AbortError DOMException。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortSignal/reason",
    "topics": [
      "abort-controller"
    ]
  },
  {
    "id": 719,
    "type": "theoretical",
    "question": "信号已被中止时 signal.throwIfAborted() 做什么？",
    "options": [
      "抛出中止原因",
      "返回信号本身",
      "中止相连控制器",
      "静默返回 false"
    ],
    "correctIndex": 0,
    "explanation": "已中止时 throwIfAborted 抛信号原因（默认 AbortError），信号仍活则正常返回，所以它便于作 fetch 前工作的取消检查点。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortSignal/throwIfAborted",
    "topics": [
      "abort-controller",
      "fetch"
    ]
  },
  {
    "id": 720,
    "type": "theoretical",
    "question": "AbortSignal.any([signalA, signalB]) 返回什么？",
    "options": [
      "只在两输入都中止才中止的信号",
      "任一输入信号中止即中止的依赖信号",
      "任一输入中止时兑现的 Promise",
      "与两信号相连的控制器"
    ],
    "correctIndex": 1,
    "explanation": "AbortSignal.any 创建跟随首个中止输入的依赖信号，如手工控制器结合 AbortSignal.timeout 信号。",
    "mdnUrl": "https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/any",
    "topics": [
      "timers",
      "abort-controller"
    ]
  },
  {
    "id": 721,
    "type": "theoretical",
    "question": "fetch 成功但 response.json() 仍在读体时控制器中止，会怎样？",
    "options": [
      "解析值照样正常送达",
      "体从头重启",
      "读体以 AbortError 被拒，解析值不送达",
      "json() 自动切到 text()"
    ],
    "correctIndex": 2,
    "explanation": "信号管 fetch 全程包括体消费。中途读时中止让 pending 体 Promise 以 AbortError 被拒。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortController",
    "topics": [
      "abort-controller",
      "fetch"
    ]
  },
  {
    "id": 722,
    "type": "theoretical",
    "question": "控制器中止时在 AbortSignal 本身上派发哪个事件？",
    "options": [
      "名为 \"cancel\" 的事件",
      "名为 \"signal-aborted\" 的事件",
      "无事件；只有 Promise 被拒",
      "名为 \"abort\" 的事件"
    ],
    "correctIndex": 3,
    "explanation": "AbortSignal 是 EventTarget，被中止时在自身派发 \"abort\" 事件，代码可用 signal.addEventListener(\"abort\", ...) 观察。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortSignal",
    "topics": [
      "abort-controller"
    ]
  },
  {
    "id": 723,
    "type": "theoretical",
    "question": "中止信号上的监听器如何停 pending 定时器？",
    "options": [
      "处理 \"abort\" 事件并在其中以存的定时器 id 调用 clearTimeout",
      "把信号给 clearTimeout",
      "任一信号中止时定时器自动停",
      "调用 signal.clearTimeout()"
    ],
    "correctIndex": 0,
    "explanation": "中止监听器是天然清理钩：信号触发时运行正常完成本会运行的 clearTimeout 或 clearInterval 调用。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortSignal",
    "topics": [
      "timers",
      "abort-controller"
    ]
  },
  {
    "id": 724,
    "type": "theoretical",
    "question": "以 new Request(url, { signal }) 建 Request 并传给 fetch(request)。信号还适用吗？",
    "options": [
      "不适用，fetch 忽略 Request 对象上存的信号",
      "适用，请求把其信号带入 fetch，中止取消该 fetch",
      "只有 URL 同源时才适用",
      "只有方法 GET 时才适用"
    ],
    "correctIndex": 1,
    "explanation": "信号是 init 字典创建的 Request 的一部分。传该 Request 给 fetch 保留信号，中止它取消请求。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Request",
    "topics": [
      "abort-controller",
      "fetch"
    ]
  },
  {
    "id": 725,
    "type": "theoretical",
    "question": "对 async 生成器未 await 在调用间多次调用 next() 会怎样？",
    "options": [
      "后续调用抛 TypeError",
      "只保留末一次，其余被丢弃",
      "调用被排队，生成器 yield 时按序兑现",
      "生成器从头重启"
    ],
    "correctIndex": 2,
    "explanation": "Async 生成器排队 pending next 请求。生成器产出下一值时每排队调用按序兑现。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function*",
    "topics": [
      "async-iteration"
    ]
  },
  {
    "id": 726,
    "type": "theoretical",
    "question": "for await...of 循环以 break 提前退出 async 生成器时生成器怎样？",
    "options": [
      "在后台继续运行",
      "循环中抛 TypeError",
      "在下次迭代重启",
      "其 return() 方法被调用，所以 finally 代码块能运行"
    ],
    "correctIndex": 3,
    "explanation": "for await...of 提前退出做迭代器关闭：await async 迭代器 return() 方法，给生成器内 finally 代码块清理机会。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for-await...of",
    "topics": [
      "async-iteration"
    ]
  },
  {
    "id": 727,
    "type": "theoretical",
    "question": "async 可迭代对象与 async 迭代器有何区别？",
    "options": [
      "async 可迭代对象提供返回 async 迭代器的 [Symbol.asyncIterator]()；迭代器本身经 next() 产值",
      "两者同名一物",
      "async 迭代器用 Symbol.iterator 而 async 可迭代对象直接用 next()",
      "async 可迭代对象必须是类，async 迭代器必须是对象字面量"
    ],
    "correctIndex": 0,
    "explanation": "遵循同步协议，可迭代对象是工厂，迭代器是游标。for await...of 通过 Symbol.asyncIterator 向可迭代对象索要其 async 迭代器。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Iteration_protocols",
    "topics": [
      "async-iteration"
    ]
  },
  {
    "id": 728,
    "type": "theoretical",
    "question": "async 生成器内 yield* 在给定另一 async 可迭代对象时做什么？",
    "options": [
      "把可迭代对象自身作为单值 yield",
      "委托，yield 内层 async 可迭代对象产出的每值",
      "先把内层可迭代对象转成数组",
      "除非内层是生成器否则抛错"
    ],
    "correctIndex": 1,
    "explanation": "yield* 把迭代委托给内层 async 可迭代对象，把产出的每值像 async 生成器直接 yield 一样转发。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function*",
    "topics": [
      "async-iteration"
    ]
  },
  {
    "id": 729,
    "type": "theoretical",
    "question": "对暂停在 yield 点的 async 生成器迭代器调用 throw(err) 引起什么？",
    "options": [
      "err 被存并作下一 yield 值送达",
      "生成器跳到结束，不运行 catch 代码块",
      "err 在生成器内 yield 表达式处被抛出，try/catch 可处理",
      "恒同步在调用方抛 TypeError"
    ],
    "correctIndex": 2,
    "explanation": "throw 方法在挂起 yield 处抛错恢复生成器，所以生成器内周围的 try/catch 或 finally 代码块正常运行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function*",
    "topics": [
      "async-iteration"
    ]
  },
  {
    "id": 730,
    "type": "theoretical",
    "question": "Await async 生成器的 iterator.return() 在其 finally 代码块方面保证什么？",
    "options": [
      "async 生成器跳过 finally 代码块",
      "finally 代码块运行但其 Promise 从不被 await",
      "生成器从头重启 finally",
      "返回 Promise 只在 finally 代码块（包括其 await）完成后才兑现"
    ],
    "correctIndex": 3,
    "explanation": "return() 把 return 完成排在任何 pending 工作之后。其返回 Promise 在 finally 代码块完成后才确定，包括内含的异步清理 await。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function*",
    "topics": [
      "async-iteration"
    ]
  },
  {
    "id": 731,
    "type": "theoretical",
    "question": "for await...of 如何对待数组这类普通同步可迭代对象？",
    "options": [
      "它回退到同步迭代器并 await 每产出值",
      "因条目同步而抛 TypeError",
      "先把整个数组包装成一个 Promise",
      "把数组按文本块读取"
    ],
    "correctIndex": 0,
    "explanation": "无 async 迭代器时 for await...of 用 Symbol.iterator 接受同步可迭代对象，仍在把每产出值交循环体前 await 它。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for-await...of",
    "topics": [
      "async-iteration"
    ]
  },
  {
    "id": 732,
    "type": "theoretical",
    "question": "async 生成器写 \"const x = await work(); yield x;\"。work() 相对 yield 何时 await？",
    "options": [
      "所有 await 在首次 next() 调用前运行",
      "await 在 next() 调用间运行，在该 yield 送达前暂停生成器",
      "work() 在调用方收到 x 后运行",
      "async 生成器内 await 被忽略"
    ],
    "correctIndex": 1,
    "explanation": "async 生成器内执行只随 next() 调用推进。await 使生成器挂起直至 work 确定，然后 x 才 yield 给等待的调用方。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function*",
    "topics": [
      "async-iteration"
    ]
  },
  {
    "id": 733,
    "type": "theoretical",
    "question": "也是 async 可迭代的 async 迭代器对 [Symbol.asyncIterator]() 能做什么？",
    "options": [
      "什么都不能，迭代器不可迭代",
      "必须每次返回全新生成器",
      "可返回自身，所以无需包装即可直接用在 for await...of",
      "可直接返回其 next() 方法"
    ],
    "correctIndex": 2,
    "explanation": "许多迭代器对象自迭代：其 [Symbol.asyncIterator]() 方法返回 this。这正是生成器对象能直接用于 for await...of 的原因。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/asyncIterator",
    "topics": [
      "async-iteration"
    ]
  },
  {
    "id": 734,
    "type": "theoretical",
    "question": "for await...of 期间 async 迭代器 next() Promise 被拒会怎样？",
    "options": [
      "rejection 被吞没，迭代继续",
      "循环以新迭代器重启",
      "被拒值被 yield 为数据",
      "错误传播出循环到周围 try/catch"
    ],
    "correctIndex": 3,
    "explanation": "被拒的 next() 行为如同在循环头抛出错误。它传播到周围错误处理，迭代器被关闭。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for-await...of",
    "topics": [
      "async-iteration"
    ]
  },
  {
    "id": 735,
    "type": "theoretical",
    "question": "流式 fetch 的 response.body 为何在现代浏览器可用 for await...of？",
    "options": [
      "因为体是 ReadableStream，作为 async 可迭代产出 Uint8Array 块",
      "因为 fetch 把体缓冲为一个字符串",
      "因为 for await...of 特判 Response 对象",
      "因为体自动含解析好的 JSON 对象"
    ],
    "correctIndex": 0,
    "explanation": "ReadableStream 实现 async 迭代器，所以对 response.body 使用 for await...of 会在网络数据到达时产出每个 Uint8Array 块。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/ReadableStream",
    "topics": [
      "async-iteration",
      "fetch"
    ]
  },
  {
    "id": 736,
    "type": "theoretical",
    "question": "跳出流式 fetch 响应体的 for await...of 循环本身对底层请求做什么？",
    "options": [
      "自动中止 fetch 请求",
      "本身对请求什么都不做；取消需由清理代码（例如 finally 块）中止 AbortSignal",
      "暂停请求日后可恢复",
      "把剩余体转成文本"
    ],
    "correctIndex": 1,
    "explanation": "迭代器关闭运行生成器清理代码，但触不到 fetch。要取消网络操作，清理代码应中止传给 fetch 的信号所属控制器。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortController",
    "topics": [
      "async-iteration",
      "abort-controller",
      "fetch"
    ]
  },
  {
    "id": 737,
    "type": "theoretical",
    "question": "轮询的 async 生成器中，为何在 yield 间放 await 的定时器延迟而非忙循环？",
    "options": [
      "使值变字符串而非数字",
      "因为没有定时器 yield 非法",
      "在不阻塞主线程情况下挂起生成器，使其它工作能在轮询间隙运行",
      "迫使调用方用 setInterval"
    ],
    "correctIndex": 2,
    "explanation": "Await 基于 setTimeout 的 Promise 把生成器停到事件循环上。其它任务同时运行，不同于同步忙循环会阻塞一切。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/setTimeout",
    "topics": [
      "timers",
      "async-iteration"
    ]
  },
  {
    "id": 738,
    "type": "theoretical",
    "question": "体须读两次时，何时应调用 response.clone()？",
    "options": [
      "第一次读之后，克隆解析结果",
      "只在响应不 ok 时",
      "从不需要 clone()，因为体总能重读",
      "在消费体前，因为已被扰动的体无法再克隆"
    ],
    "correctIndex": 3,
    "explanation": "响应体是一次性流。任何消耗前克隆用 tee 方式把流分成两路，使两独立读取者各得全体。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Response/clone",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 739,
    "type": "theoretical",
    "question": "跨源 fetch 的 credentials: \"include\" 改变什么？",
    "options": [
      "请求中发送 cookies 与 authorization 头，且 CORS 允许时暴露携信凭据的响应",
      "移除请求中一切头",
      "使请求完全绕 CORS",
      "只影响 GET 请求"
    ],
    "correctIndex": 0,
    "explanation": "credentials 选项控制 cookies 与其它凭据跨源是否同行。\"include\" 即便到其它源也发送，受服务器 CORS 响应制约。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API/Using_Fetch",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 740,
    "type": "theoretical",
    "question": "mode: \"no-cors\" 的跨源 fetch 返回什么？",
    "options": [
      "如普通 fetch 完全可读 Response",
      "不透明响应，状态与体不可检视",
      "发送前保证的 TypeError",
      "原始服务器头但无体"
    ],
    "correctIndex": 1,
    "explanation": "no-cors 把请求限于简单头并返回不透明响应。脚本无法读其状态、头或体。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API/Using_Fetch",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 741,
    "type": "theoretical",
    "question": "fetch 以无显式头的 JSON.stringify(data) 为体发送。服务器收到什么 Content-Type？",
    "options": [
      "application/json，从字符串自动探测",
      "无任何 Content-Type 头",
      "text/plain;charset=UTF-8，字符串体的默认",
      "application/x-www-form-urlencoded"
    ],
    "correctIndex": 2,
    "explanation": "Fetch 不嗅普通字符串体中的 JSON。字符串体默认 text/plain，所以 JSON API 需显式加 Content-Type: application/json 头。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API/Using_Fetch",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 742,
    "type": "theoretical",
    "question": "每轮应在启动下一轮前等待的重复工作中，递递归 setTimeout 为何常胜 setInterval？",
    "options": [
      "setTimeout 恒更毫秒精确",
      "setInterval 不能被清除",
      "递递归 setTimeout 在单独线程运行",
      "下一轮只在前轮完成后调度，避免重叠及长回调引起的漂移"
    ],
    "correctIndex": 3,
    "explanation": "在回调末调度下一次超时保证轮次永不重叠，长回调也不会累积排队间隔 tick。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/setTimeout",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 743,
    "type": "theoretical",
    "question": "for await...of 循环体逐项做 fetch 工作时，循环如何项间遵循 AbortSignal？",
    "options": [
      "在每次迭代顶部调用 signal.throwIfAborted()",
      "等信号变成 Promise",
      "for await...of 无法观察信号",
      "把信号传给循环关键字本身"
    ],
    "correctIndex": 0,
    "explanation": "在项间用 throwIfAborted（或 signal.aborted）检查信号可合作地停迭代。break 然后正常关闭 async 迭代器。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortSignal/throwIfAborted",
    "topics": [
      "async-iteration",
      "abort-controller"
    ]
  },
  {
    "id": 744,
    "type": "theoretical",
    "question": "for await...of 循环体抛出时 async 迭代器怎样？",
    "options": [
      "什么都不做，保持挂起待后续循环",
      "迭代器关闭运行：return() 被 await 使生成器 finally 代码块执行",
      "迭代器在下一 tick 再次抛出同错",
      "其 finally 代码块仅在循环遍历数组时运行"
    ],
    "correctIndex": 1,
    "explanation": "循环体的突发完成如 break 一样关闭迭代器，await return() 让 async 生成器清理在错误传播前完成。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for-await...of",
    "topics": [
      "async-iteration"
    ]
  },
  {
    "id": 745,
    "type": "theoretical",
    "question": "延迟参数完全省略时 setTimeout 用什么延迟？",
    "options": [
      "抛 TypeError",
      "1000 ms",
      "0 ms，当前任务后尽早运行",
      "无延迟从不运行"
    ],
    "correctIndex": 2,
    "explanation": "延迟参数可选、默认 0，所以回调被排为当前任务完成后运行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/setTimeout",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 746,
    "type": "theoretical",
    "question": "AbortController 的每引用都被丢弃但信号仍传给 fetch 时，用户代码还不能做什么？",
    "options": [
      "读最终响应体",
      "收到 AbortError rejection",
      "对信号调 throwIfAborted",
      "中止该 fetch，因为中止须调控制器 abort()"
    ],
    "correctIndex": 3,
    "explanation": "只有控制器能中止其信号。丢掉控制器最后一个引用意味着用户代码没有办法取消在飞 fetch。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortController",
    "topics": [
      "abort-controller",
      "fetch"
    ]
  },
  {
    "id": 747,
    "type": "theoretical",
    "question": "为何给字符串变量某索引赋值不改原字符串？",
    "options": [
      "字符串是不可变原始值，故索引赋值不能就地变异它",
      "字符串索引为宽松模式抛错的只读属性",
      "变量首次索引赋值后变对象",
      "该操作把字符串颠倒再恢复"
    ],
    "correctIndex": 0,
    "explanation": "JavaScript 字符串是不可变原始值。s[0] = \"x\" 试图变异原始值，对字符串值无效果；须造新字符串来改变。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Numbers_and_strings",
    "topics": [
      "strings"
    ]
  },
  {
    "id": 748,
    "type": "theoretical",
    "question": "typeof \"abc\" 与 typeof new String(\"abc\") 有何区别？",
    "options": [
      "两者都是 \"string\"，因为构造器返回原始值",
      "第一个是 \"string\"，第二个是 \"object\"，因为 new String 创建包装对象",
      "第一个是 \"object\"，第二个是 \"string\"",
      "两者在被比较前都是 \"object\""
    ],
    "correctIndex": 1,
    "explanation": "字符串字面量是原始值，typeof 为 \"string\"。new String(\"abc\") 显式创建 String 包装对象，其 typeof 为 \"object\"，这正是一般避免包装对象的原因。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/String",
    "topics": [
      "strings",
      "string-methods"
    ]
  },
  {
    "id": 749,
    "type": "theoretical",
    "question": "slice(begin, end) 怎样对待字符串负实参？",
    "options": [
      "负值按零计",
      "负值绕回并抛 RangeError",
      "负值从字符串末端计数",
      "负值仅 padStart 才从末端计数"
    ],
    "correctIndex": 2,
    "explanation": "String.prototype.slice 中，负 begin 或 end 从字符串末端回数，所以 slice(-3) 返回最后三字符。这区别于把负值当零的 substring。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/slice",
    "topics": [
      "string-methods",
      "strings"
    ]
  },
  {
    "id": 750,
    "type": "theoretical",
    "question": "\"7\".padStart(3, \"0\") 返回什么，为何便于格式化？",
    "options": [
      "\"700\"，因为 padStart 默认填充末端",
      "\"7\"，因为数字字符串不能填充",
      "报错，因为 padStart 只接受长度 2",
      "\"007\"，因为 padStart 把字符串开头填充到目标长度"
    ],
    "correctIndex": 3,
    "explanation": "padStart(targetLength, padString) 填充字符串开头直至达到 targetLength，常用于数字补零以便编码、日期与定宽输出。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/padStart",
    "topics": [
      "string-methods"
    ]
  },
  {
    "id": 751,
    "type": "theoretical",
    "question": "原始字符串非对象，为何能读 \"abc\".length？",
    "options": [
      "属性访问暂时把原始值装箱成包装对象，而后丢弃它",
      "每字符串字面量暗含带 length 字段的对象",
      "length 是复制到每个字面量的全局变量",
      "引擎只允许 new String 创建的值有 length"
    ],
    "correctIndex": 0,
    "explanation": "原始值在需要对象处（如属性访问）被 JavaScript 临时包装为对象（自动装箱），读取 length 或调方法，随后丢弃包装。所以 \"abc\".toUpperCase() 有效。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Numbers_and_strings",
    "topics": [
      "strings",
      "string-methods"
    ]
  },
  {
    "id": 752,
    "type": "theoretical",
    "question": "JavaScript 数组何为“稀疏”，缺失索引处存什么？",
    "options": [
      "length 以下所有索引都显式持 undefined",
      "稀疏数组有洞：无 own 属性的索引，经原型链读回为 undefined",
      "稀疏数组被冻结使缺失索引无法填充",
      "稀疏指每个元素都是 null"
    ],
    "correctIndex": 1,
    "explanation": "如 [1, , 3] 的数组 length 为 3，但索引 1 无 own 属性——洞。读取经原型链得 undefined，与显式 undefined 元素在 hasOwnProperty 或 in 操作符下不同。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Indexed_collections",
    "topics": [
      "arrays"
    ]
  },
  {
    "id": 753,
    "type": "theoretical",
    "question": "赋超出当前末端（如 const a = [1, 2]; a[5] = 9）时 length 怎样？",
    "options": [
      "length 保持 2，值被拒",
      "length 恰变 5，无洞",
      "在 length 处或之后赋索引自动把 length 增长到索引 + 1，留洞",
      "除非先抬 length 否则抛 RangeError"
    ],
    "correctIndex": 2,
    "explanation": "数组自动更新 length：赋 a[5] 设 length 为 6，索引 2 到 4 缺位建稀疏数组。length 非固定容量，而是追踪最高存在索引之后的数。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/length",
    "topics": [
      "arrays",
      "array-methods"
    ]
  },
  {
    "id": 754,
    "type": "theoretical",
    "question": "forEach 回调为何不能像 for 循环 break 那样早停迭代？",
    "options": [
      "forEach 返回 false 后停",
      "forEach 回调不能含 return 语句",
      "任一回调返回 undefined 会抛错",
      "forEach 无早停机制；return 只跳到下一回调调用"
    ],
    "correctIndex": 3,
    "explanation": "Array.prototype.forEach 恒访问每（存在）元素。回调内 return 只是转到下一元素，没有 break。需早停时用 for...of、some 或 every。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach",
    "topics": [
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 755,
    "type": "theoretical",
    "question": "数组上 slice 与 splice 的关键区别？",
    "options": [
      "splice 就地增删元素并返回删掉元素，slice 返回浅副本不变异",
      "slice 就地变异；splice 返回副本",
      "两者都变异，但 splice 只对字符串有效",
      "slice 与 splice 只拼写不同"
    ],
    "correctIndex": 0,
    "explanation": "slice(start, end) 返回新浅拷贝数组，原数组不变。splice(start, deleteCount, ...items) 通过增删元素变异原数组，并返回删掉的元素。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/splice",
    "topics": [
      "arrays",
      "array-methods"
    ]
  },
  {
    "id": 756,
    "type": "theoretical",
    "question": "搜子字符串时 String.prototype.includes 与 indexOf 大小写敏感吗？",
    "options": [
      "不，两者自动折叠大小写",
      "是，两者都搜精确字符，所以 \"ABC\".includes(\"a\") 为 false",
      "includes 不敏感而 indexOf 敏感",
      "只有超一字符的搜索敏感"
    ],
    "correctIndex": 1,
    "explanation": "字符串搜索方法比较精确 UTF-16 代码单元。从不自动折叠大小写，想不敏感匹配须自己归一化（例如对两字符串 toLowerCase）。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/includes",
    "topics": [
      "string-methods",
      "strings"
    ]
  },
  {
    "id": 757,
    "type": "theoretical",
    "question": "\"a-b-c\".split(\"-\", 2) 的可选 limit 参做什么？",
    "options": [
      "把每片限到 2 字符",
      "至多拆 2 次，余部不拆保存在末片，像其它语言一样",
      "返回至多 2 片，截断余下拆分结果",
      "每超 2 分隔符时抛错"
    ],
    "correctIndex": 2,
    "explanation": "split(separator, limit) 返回至多 limit 片；其余片被丢弃而非合并入末片。这不同于某些语言末片保留未拆余部。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/split",
    "topics": [
      "string-methods"
    ]
  },
  {
    "id": 758,
    "type": "theoretical",
    "question": "\"a\\nb\" 中转义序列产出什么，字符串有几字符？",
    "options": [
      "三字符：a、反斜杠与 b",
      "含引号四字符",
      "语法错，因为转义需模板字面量",
      "两字符：a 后跟换行字符；转义是一个字符"
    ],
    "correctIndex": 3,
    "explanation": "带引号字符串中，\\n 是表示一个换行字符的转义序列。所以 \"a\\nb\" length 为 2，尽管写像三可见符号。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String",
    "topics": [
      "strings"
    ]
  },
  {
    "id": 759,
    "type": "theoretical",
    "question": "键必须区分数字 1 与字符串 \"1\" 时，Map 为何胜普通对象？",
    "options": [
      "对象每键转成字符串（或 Symbol），故 1 与 \"1\" 撞键；Map 以 SameValueZero 保键连类型一起",
      "Map 把键存另一数据库文件",
      "对象键恒按数字排序",
      "Map 自动把字符串键转数字"
    ],
    "correctIndex": 0,
    "explanation": "普通对象属性键是字符串（或 Symbol），所以数字 1 与字符串 \"1\" 成同属性。Map 键保留原值与类型，1 与 \"1\" 是不同条目。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Keyed_collections",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 760,
    "type": "theoretical",
    "question": "概念上 Set.prototype.has(target) 讲成员性什么？",
    "options": [
      "target 是否为任一成员字符串的子字符串",
      "相等值（SameValueZero）是否已在集合中，不暴露序或重复",
      "集合是否被冻结",
      "target 是否最近加入"
    ],
    "correctIndex": 1,
    "explanation": "Set.has 用 SameValueZero 相等查成员：答相等值是否已在集合中。不同于自写数组扫描，这正是集合核心用途——O(1) 式成员测试。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Set/has",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 761,
    "type": "theoretical",
    "question": "String.prototype.trim 移除什么空白？",
    "options": [
      "只移除 ASCII 空格 U+0020",
      "字符串任意处全部空白",
      "首尾空白，包括制表、换行与 Unicode 空格分隔符——不移除内部空白",
      "仅字符串开头换行"
    ],
    "correctIndex": 2,
    "explanation": "trim() 从两端移除 WhiteSpace 与行终止符，包括 Unicode 空格，但从不触字符间的空白。trimStart 与 trimEnd 一次处理一端。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/trim",
    "topics": [
      "string-methods",
      "strings"
    ]
  },
  {
    "id": 762,
    "type": "theoretical",
    "question": "String.prototype.charAt(index) 对越界索引返回什么，与括号访问有何不同？",
    "options": [
      "undefined",
      "字符串最后字符",
      "抛 RangeError",
      "空字符串"
    ],
    "correctIndex": 3,
    "explanation": "越界时 charAt 返回空字符串，而 s[s.length] 的括号访问得 undefined。两者都按 UTF-16 代码单元索引。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/charAt",
    "topics": [
      "string-methods",
      "strings"
    ]
  },
  {
    "id": 763,
    "type": "theoretical",
    "question": "关于 UTF-16，字符串 length 为何对 emoji 有欺骗？",
    "options": [
      "length 数 UTF-16 代码单元，所以基本多文种平面外字符占两单元（代理对）",
      "length 数 UTF-8 字节",
      "length 恰数字形簇",
      "length 排除一切非 ASCII 字符"
    ],
    "correctIndex": 0,
    "explanation": "JavaScript 字符串 length 是 UTF-16 代码单元数。许多 emoji 之类星平面字符存作代理对，所以对 length 贡献 2，尽管对用户知觉是一个字符。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/length",
    "topics": [
      "strings",
      "string-methods"
    ]
  },
  {
    "id": 764,
    "type": "theoretical",
    "question": "\"ab\".repeat(3) 做什么，计数负时概念上怎样？",
    "options": [
      "计数超 1 时恒抛 TypeError",
      "把字符串自拼计数次；现代引擎在范围检查前负计数在整数转换时当 0",
      "对字符串无作用，只对数组",
      "重复到字符串达 length 3"
    ],
    "correctIndex": 1,
    "explanation": "repeat(count) 建由 count 份拷贝组成的新字符串。count 转为整数；概念上它是重复计数，不是目标长度（那是 padStart/padEnd）。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/repeat",
    "topics": [
      "string-methods"
    ]
  },
  {
    "id": 765,
    "type": "theoretical",
    "question": "start 大于 end 时 substring(start, end) 与 slice 如何异？",
    "options": [
      "substring 抛错，slice 交换",
      "两者都交换参数",
      "substring 交换两参并在二者间提取；slice 返回空字符串",
      "substring 把负值当从末端计，slice 交换"
    ],
    "correctIndex": 2,
    "explanation": "start 超 end 时 substring 交换参数并把负值当 0，而 slice 保持顺序（start > end 时为空）并把负值从末端计。这些怪癖使 slice 更可预测。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/substring",
    "topics": [
      "string-methods",
      "strings"
    ]
  },
  {
    "id": 766,
    "type": "theoretical",
    "question": "比较用户文本时 String.prototype.normalize() 助于什么？",
    "options": [
      "把字符串转小写",
      "永久移除全部重音符号",
      "把字符串编码为 UTF-8 字节",
      "把视觉相同文本放入规范 Unicode 形式，使等价序列比较相等"
    ],
    "correctIndex": 3,
    "explanation": "不同 Unicode 序列可渲染相同（例如组合重音字母对基字母加组合标记）。normalize() 默认归一化为 NFC，所以相等检查符合用户预期。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/normalize",
    "topics": [
      "string-methods",
      "strings"
    ]
  },
  {
    "id": 767,
    "type": "theoretical",
    "question": "检查值是否为数组时，Array.isArray 为何优 instanceof Array？",
    "options": [
      "Array.isArray 跨域/iframe 有效，那里另有全局 Array 构造器",
      "instanceof 对数组从不可用",
      "instanceof 只对空数组有效",
      "Array.isArray 还检查每元素已定义"
    ],
    "correctIndex": 0,
    "explanation": "别框或别域创建的数组用该域的 Array 构造器，所以 instanceof Array 可失败。Array.isArray 做内部检查，与域无关。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray",
    "topics": [
      "arrays",
      "array-methods"
    ]
  },
  {
    "id": 768,
    "type": "theoretical",
    "question": "设 smaller 值 length（如 a.length = 1）对其他元素做什么？",
    "options": [
      "隐藏它们但仍可按索引访问",
      "截断数组：新 length 处或之外的元素被删除",
      "除非先冻结否则抛错",
      "把它们复制进隐藏后端存储"
    ],
    "correctIndex": 1,
    "explanation": "赋较小 length 从该索引起删除元素。这是免 splice 清空或截断数组的经典快法。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/length",
    "topics": [
      "arrays"
    ]
  },
  {
    "id": 769,
    "type": "theoretical",
    "question": "sort 比较器须满足何概念契约才得良定义排序？",
    "options": [
      "必须只返回 true 或 false",
      "必须返回较大值",
      "返回负数意味着第一参排在第二参前，零意味着就序言相等，正数意味着在其后；应一致地、传递地表现",
      "可返回字符串，随后解析作数字"
    ],
    "correctIndex": 2,
    "explanation": "sort(compareFn) 解读返回数的符号：负把 a 放 b 前，正相反，零于本次比较保持相对顺序。不一致比较器可产引擎依赖结果。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/sort",
    "topics": [
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 770,
    "type": "theoretical",
    "question": "every 与 some 概念上于何时短路？",
    "options": [
      "两者恒访问每元素",
      "every 在首个 truthy 结果停",
      "some 从不短路，因为必须计数匹配",
      "every 在首个 falsy 谓词结果（返 false）停；some 在首个 truthy 结果（返 true）停"
    ],
    "correctIndex": 3,
    "explanation": "every 在某元素谓词失败那刻返 false，some 在某元素成功那刻返 true。空数组上 every 空真为 true，some 为 false。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/every",
    "topics": [
      "array-methods"
    ]
  },
  {
    "id": 771,
    "type": "theoretical",
    "question": "fill 变异共享对象引用为何让开发者意外？",
    "options": [
      "fill 把同一引用各槽都赋，所以一个对象值最终出现在几个槽意味着变异共享",
      "fill 每索引深克隆该值",
      "fill 写入后冻结每元素",
      "fill 只对原始值有效，对对象抛错"
    ],
    "correctIndex": 0,
    "explanation": "Array.prototype.fill 把给定值写入每索引。若该值是对象，每填槽引用同一对象，所以某槽改属性对全部槽可见。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/fill",
    "topics": [
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 772,
    "type": "theoretical",
    "question": "如何区分值确为 undefined 的 Map 条目与缺失键？",
    "options": [
      "Map.get 缺键返 null",
      "用 Map.has(key)：get 两例都返 undefined，但 has 告诉键是否存在",
      "带 undefined 值的条目从不储存",
      "只有 size 可区分，因为迭代跳过 undefined 值"
    ],
    "correctIndex": 1,
    "explanation": "get 对缺键与显式设 undefined 的键都返 undefined。has(key) 报告存在性独立于所存值，消解含糊。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map/get",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 773,
    "type": "theoretical",
    "question": "重复原始值的数组建 Set 时重复值怎样？",
    "options": [
      "只有头两出现被保留",
      "重复引 TypeError",
      "重复在 SameValueZero 下合并，所以每不同值只出现一次",
      "集合保留重复但 has() 只报告一次"
    ],
    "correctIndex": 2,
    "explanation": "Set 每值至多存一次。因此 new Set([1, 1, 2]) 得只含 1 与 2 的集合，是标准去复惯用法。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Set",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 774,
    "type": "theoretical",
    "question": "copyWithin(target, start, end) 概念上做什么，不改 length？",
    "options": [
      "对全数组做深拷贝",
      "删除拷贝范围并左移其余",
      "是 slice 同义词",
      "把数组一部分拷贝到同数组另一位置上，覆盖槽，不改 length"
    ],
    "correctIndex": 3,
    "explanation": "copyWithin 把源范围元素拷贝到同数组内目标索引，覆盖之。Length 不变，不增删元素。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/copyWithin",
    "topics": [
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 775,
    "type": "theoretical",
    "question": "String.prototype.at(-1) 与 charAt 对负位置有何异？",
    "options": [
      "at 接受从末端计的负索引；charAt 不接受",
      "charAt 接受负数，at 不接受",
      "两者负索引都抛错",
      "at 返回一基位置"
    ],
    "correctIndex": 0,
    "explanation": "String.prototype.at 支持从末端回数的负索引，如 Array.prototype.at。charAt 把负索引当越界返空字符串。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/at",
    "topics": [
      "string-methods",
      "strings"
    ]
  },
  {
    "id": 776,
    "type": "theoretical",
    "question": "字符串 concat 对变异何为？",
    "options": [
      "就地附加到原字符串",
      "返回连接接收者与参数的新字符串，原字符串不变",
      "多参时抛错",
      "把拼合片按字母排序"
    ],
    "correctIndex": 1,
    "explanation": "String.prototype.concat 返回由接收者后接其参数（转字符串）组成的新字符串。如所有字符串操作，原字符串不被变异。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/concat",
    "topics": [
      "string-methods",
      "strings"
    ]
  },
  {
    "id": 777,
    "type": "theoretical",
    "question": "Map.prototype.set 返回什么，如何启用常见惯用法？",
    "options": [
      "所存值，所以调用不能链式",
      "键是否为新的布尔",
      "Map 本身，使调用如 map.set(a, 1).set(b, 2) 可链式",
      "恒 undefined"
    ],
    "correctIndex": 2,
    "explanation": "set 返回 Map 实例（this），不是值或布尔。这正是 m.set(a, 1).set(b, 2) 之类链调用可能的原因。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map/set",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 778,
    "type": "theoretical",
    "question": "Map.prototype.delete(key) 返回什么？",
    "options": [
      "被删值",
      "Map 新 size",
      "恒 undefined，如 Set 对值删除",
      "键存在并被移除返 true，不在返 false"
    ],
    "correctIndex": 3,
    "explanation": "delete 若在则删条目，并报告是否删到东西：键存在返 true，否则 false。被删值本身不返。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map/delete",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 779,
    "type": "theoretical",
    "question": "试把 42 之类原始值加 WeakSet 时怎样？",
    "options": [
      "抛 TypeError，因为 WeakSet 成员须是对象（或未注册 Symbol）",
      "像任其它 Set 成员一样存",
      "先转成 String 对象",
      "只在严格模式静默忽略"
    ],
    "correctIndex": 0,
    "explanation": "WeakSet（如 WeakMap 键）只能持对象，因为条目弱持并随键可回收。加原始值在 set/add 时抛 TypeError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/WeakSet/add",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 780,
    "type": "theoretical",
    "question": "Map keys()、values()、entries() 迭代器是快照还是活视图？",
    "options": [
      "调用时取的冻结快照",
      "活视图：迭代完成前添加的条目仍可访问，未访问已删条目被跳过",
      "只产首条目",
      "它们是数组，不是迭代器"
    ],
    "correctIndex": 1,
    "explanation": "keys/values/entries 返回的迭代器反映迭代期间 map 的状态。迭代器创建后但耗尽前添加的条目可能被访问；到达前删除的条目被跳过。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map/entries",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 781,
    "type": "theoretical",
    "question": "Set 中 keys() 与 values() 迭代器关系如何？",
    "options": [
      "keys() 像数组一样产出索引",
      "values() 恒产出 undefined",
      "它们别名：两者都按插入序产出成员值，因为集合无独立键",
      "keys() 抛错，因为集合无键"
    ],
    "correctIndex": 2,
    "explanation": "为与 Map 的 API 统一，Set.prototype.keys 字面上就是 values 同函数：集合没有相异键，两者按插入序迭代成员。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Set/values",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 782,
    "type": "theoretical",
    "question": "对 Map 或 Set 调 clear() 对集合对象本身有什么作用？",
    "options": [
      "销毁对象使其不可再用",
      "冻结集合",
      "把它转成普通对象",
      "移除全部条目/成员，留下空但完全可用的集合"
    ],
    "correctIndex": 3,
    "explanation": "clear() 就地清空集合。同一 Map 或 Set 对象仍有效，其后可再加新条目。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Set/clear",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 783,
    "type": "theoretical",
    "question": "Symbol 作 Map 键为何比字符串键有用？",
    "options": [
      "Symbol 自动唯一，所以其它代码不会误撞该键",
      "Symbol 键排最前",
      "Map 字符串键其后查不到",
      "Symbol 按其描述文本存储"
    ],
    "correctIndex": 0,
    "explanation": "每次 Symbol() 调用即使描述相同也造相异身份。Map（或对象）中的 Symbol 键因此防撞于用同一描述字符串的无关代码。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 784,
    "type": "theoretical",
    "question": "WeakMap get、has 与 delete 在传原始键时做什么？",
    "options": [
      "三者如 set 一样抛 TypeError",
      "get 返 undefined，has 返 false，delete 返 false；只有 set 对非对象键抛错",
      "三者都返 true",
      "它们装箱原始值并永久存"
    ],
    "correctIndex": 1,
    "explanation": "WeakMap 读取操作容忍非对象键，报告缺席（undefined/false），但 set 要求对象键且原始值抛错，因为原始值无法弱持。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/WeakMap/get",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 785,
    "type": "theoretical",
    "question": "String.fromCodePoint 与 String.fromCharCode 并存为何？",
    "options": [
      "fromCharCode 处理 U+FFFF 之上码点；fromCodePoint 只为 UTF-8",
      "fromCharCode 已弃用且恒抛错",
      "fromCodePoint 接受完整码点（星平面字符一个实参即可），fromCharCode 取 UTF-16 代码单元",
      "fromCodePoint 返回字节数组而非字符串"
    ],
    "correctIndex": 2,
    "explanation": "fromCharCode 把每实参解读为 UTF-16 代码单元，所以星平面字符需两个代理实参。fromCodePoint 取单个码点数正确编码，需要时含代理对。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/fromCodePoint",
    "topics": [
      "strings",
      "string-methods"
    ]
  },
  {
    "id": 786,
    "type": "theoretical",
    "question": "\"hello\".endsWith(\"lo\", 5) 中可选 position 参的效果？",
    "options": [
      "数匹配，5 次后抛错",
      "起始于索引 5 搜索",
      "endsWith 忽略 position",
      "endsWith 从 position 向后搜：把字符串当裁到头 position 代码单元，然后检查后缀是否结束于彼处"
    ],
    "correctIndex": 3,
    "explanation": "endsWith(search, position) 把 position 当假想子串 s.slice(0, position) 的结束索引，测其是否以 search 结尾，不是从该索引开始搜。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/endsWith",
    "topics": [
      "string-methods",
      "strings"
    ]
  },
  {
    "id": 787,
    "type": "theoretical",
    "question": "localeCompare(other) 与对两字符串用 < 有何异？",
    "options": [
      "localeCompare 用语言环境敏感的排序规则（默认运行时默认语言环境），重音字母与大小写顺序可异于原始代码单元序",
      "localeCompare 如 < 恰按 UTF-16 代码单元比较",
      "localeCompare 返回布尔值",
      "localeCompare 更快但语义等同"
    ],
    "correctIndex": 0,
    "explanation": "< 运算符比较 UTF-16 代码单元，按代码值排序。localeCompare 用语言环境的排序规则——例如把重音变体置近其基字母——并返回负、零或正数。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/localeCompare",
    "topics": [
      "strings",
      "string-methods"
    ]
  },
  {
    "id": 788,
    "type": "theoretical",
    "question": "String.prototype.search(pattern) 在无匹配时返回什么，若 pattern 是普通字符串则怎样？",
    "options": [
      "返回 undefined；字符串 pattern 按字面用",
      "未找到返 -1；非 RegExp pattern 先转成 RegExp 再搜",
      "缺 pattern 抛 TypeError",
      "返回 null 且要求 RegExp"
    ],
    "correctIndex": 1,
    "explanation": "search 返回首匹配索引或 -1。若实参非正则，它被转为正则（经 new RegExp(argument)），普通字符串中正则元字符起模式语法作用。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/search",
    "topics": [
      "string-methods",
      "strings"
    ]
  },
  {
    "id": 789,
    "type": "theoretical",
    "question": "Array.prototype.map 回调收到什么参数，对稀疏数组的洞怎样？",
    "options": [
      "只值，洞在结果中变 undefined 条目",
      "仅值与索引，洞抛错",
      "值、索引与数组；跳过洞，结果中洞仍为洞",
      "{value, index} 对象，洞填 null"
    ],
    "correctIndex": 2,
    "explanation": "map 传 (element, index, array) 给回调。它跳过缺失索引，结果在同处稀疏：输入洞保持洞，而非变为显式 undefined 元素。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/map",
    "topics": [
      "arrays",
      "array-methods"
    ]
  },
  {
    "id": 790,
    "type": "theoretical",
    "question": "push 与 pop 概念上返回什么？",
    "options": [
      "push 返回数组；pop 返回新 length",
      "两者返回删元素",
      "push 恒返 undefined",
      "pop 返回删的末元素（空则 undefined）；push 返回新 length"
    ],
    "correctIndex": 3,
    "explanation": "变异末端操作报告有用值：pop 删除并返回末元素（空数组为 undefined），push 附加并返回结果 length——不是数组本身。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/push",
    "topics": [
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 791,
    "type": "theoretical",
    "question": "reduce 给初始值时累加器与索引怎样？",
    "options": [
      "初始值成起始累加器，迭代从索引 0 开始，回调还收到当前值、索引与数组",
      "首次回调以索引 0 收该初始值与首元素",
      "初始值先附加到数组",
      "迭代自索引 1 开始，初始值为当前元素"
    ],
    "correctIndex": 0,
    "explanation": "有初始值时 reduce 从 accumulator = initialValue 开始，自索引 0 向后以 (accumulator, currentValue, index, array) 调回调。无初始值时首元素成累加器，迭代自索引 1 开始。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce",
    "topics": [
      "array-methods"
    ]
  },
  {
    "id": 792,
    "type": "theoretical",
    "question": "charCodeAt 只部分描述的星平面字符，codePointAt 返回什么？",
    "options": [
      "两者都是同一 UTF-16 代码单元",
      "codePointAt 返回完整 Unicode 码点（星平面时 > U+FFFF），charCodeAt 只返回首 UTF-16 代码单元（代理）",
      "codePointAt 返回两字符字符串",
      "charCodeAt 返回码点，codePointAt 返回 UTF-8 字节"
    ],
    "correctIndex": 1,
    "explanation": "charCodeAt 暴露原始 UTF-16 代码单元，星平面字符看起来像高位代理。codePointAt 合并代理对并返回真正 Unicode 码点数。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/codePointAt",
    "topics": [
      "strings",
      "string-methods"
    ]
  },
  {
    "id": 793,
    "type": "theoretical",
    "question": "str.match(/pattern/g) 返回了非全局匹配没有的东西？",
    "options": [
      "全匹配迭代器",
      "只首匹配作字符串",
      "全部完整匹配字符串的数组，不附捕获组详情或索引",
      "只含 index 与 input 的对象"
    ],
    "correctIndex": 2,
    "explanation": "带全局标志时 match 返回含每完整匹配的数组并丢弃捕获组信息。不带 /g 时返回单个匹配数组，带 groups、index 与 input 属性。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/match",
    "topics": [
      "string-methods",
      "strings"
    ]
  },
  {
    "id": 794,
    "type": "theoretical",
    "question": "< 运算符概念上如何比较两字符串？",
    "options": [
      "不敏感大小写比较",
      "先比长度",
      "归一化 Unicode 后比较",
      "不带语言环境与大小写折叠，按字典序逐左到右比较 UTF-16 代码单元"
    ],
    "correctIndex": 3,
    "explanation": "字符串关系比较是逐代码单元的字典序。这就是大写（代码单元较小）排小写前的原因，也是有人排序存在 localeCompare 的原因。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Numbers_and_strings",
    "topics": [
      "strings"
    ]
  },
  {
    "id": 795,
    "type": "theoretical",
    "question": "大数组前端反复 unshift 为何被认为代价高？",
    "options": [
      "前插需把每存在元素移到高一索引，故工作随当前 length 增长",
      "unshift 对超固定限数组被禁",
      "unshift 每次深克隆数组",
      "unshift 把数组转成对象"
    ],
    "correctIndex": 0,
    "explanation": "unshift 在索引 0 插入，需把所有已有元素上移一槽。循环中做整体为平方级，不同于末端 push 的均摊常数时间。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/unshift",
    "topics": [
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 796,
    "type": "theoretical",
    "question": "[NaN].indexOf(NaN) 为何返 -1 而 includes 能找到 NaN？",
    "options": [
      "indexOf 在首元素停搜",
      "indexOf 用严格相等（===），NaN !== NaN；includes 用 SameValueZero，把 NaN 当等于 NaN",
      "NaN 不能存数组",
      "indexOf 比较前把 NaN 转字符串 \"NaN\""
    ],
    "correctIndex": 1,
    "explanation": "indexOf（如 ===）用严格相等，NaN 从不与自身匹配。includes 用 SameValueZero 比较，恰是 NaN 等于 NaN 的那条比较规则——也是 Map 与 Set 键所用的规则。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/indexOf",
    "topics": [
      "array-methods",
      "arrays"
    ]
  },
  {
    "id": 797,
    "type": "theoretical",
    "question": "arr.filter(callback) 中回调返回值如何解读？",
    "options": [
      "保留元素须字面布尔 true",
      "返回值存作新元素",
      "任 truthy 返回保留元素，任 falsy 返回丢弃它；回调无需返真布尔",
      "返非布尔抛 TypeError"
    ],
    "correctIndex": 2,
    "explanation": "filter 测回调结果真值，不测 === true。返真值如找到的对象或非零数，就保留该元素。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/filter",
    "topics": [
      "array-methods"
    ]
  },
  {
    "id": 798,
    "type": "theoretical",
    "question": "删除 Map 键后又再 set，它在迭代序中出现在哪？",
    "options": [
      "原位置",
      "排序于字符串键间",
      "紧接原首键之后",
      "末端，因为在重插使它成最近插入条目"
    ],
    "correctIndex": 3,
    "explanation": "Map（及 Set）迭代遵循插入序。删彻底移除条目，所以再设同键是末端新插，而非旧槽复活。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 799,
    "type": "theoretical",
    "question": "单引号字符串字面量含真实换行为何语法错？",
    "options": [
      "行终止符不允在普通字面量内；须转义（\\n）、反斜杠续行或模板字面量",
      "单引号不能含空格",
      "须双引号包才可跨行",
      "只解析首行，其余是注释"
    ],
    "correctIndex": 0,
    "explanation": "'...' 与 \"...\" 字面量中原始行终止符非法。多行文本须显式转义序列、行尾反斜杠，或允原始换行的模板字面量（反引号）。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "strings"
    ]
  },
  {
    "id": 800,
    "type": "theoretical",
    "question": "传给 replaceAll 的 RegExp 有何要求？",
    "options": [
      "须带粘性（y）标志",
      "须带全局（g）标志，否则抛 TypeError",
      "replaceAll 禁 RegExp 模式",
      "不能含捕获组"
    ],
    "correctIndex": 1,
    "explanation": "replaceAll 用正则要求全局标志——非全局正则抛 TypeError——因为其契约是替换每出现。普通字符串模式不需标志。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/replaceAll",
    "topics": [
      "string-methods",
      "strings"
    ]
  },
  {
    "id": 801,
    "type": "theoretical",
    "question": "给数组赋自定义字符串属性（如 arr.meta = 1）会怎样？",
    "options": [
      "因数组只允数字索引抛错",
      "替换索引 0 元素",
      "给数组对象加普通具名属性；length 与数字索引不受影响",
      "把数组转普通对象并丢元素"
    ],
    "correctIndex": 2,
    "explanation": "数组是对象，整数索引属性加 special length 获得集合数组行为。meta 之类额外具名属性可共存，不影响 length 或索引元素迭代。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Indexed_collections",
    "topics": [
      "arrays"
    ]
  },
  {
    "id": 802,
    "type": "theoretical",
    "question": "解构概念上做什么？",
    "options": [
      "按镜像源结构的模式把数组或对象值拆进独立变量",
      "造浅拷贝并自动冻结源",
      "读前把对象转 JSON 字符串",
      "不从源读任何属性地声明变量"
    ],
    "correctIndex": 0,
    "explanation": "解构模式描述如何提取源片：左侧名称绑定到匹配元素或属性。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring"
    ]
  },
  {
    "id": 803,
    "type": "theoretical",
    "question": "解构模式中默认值何时求值？",
    "options": [
      "恒在读源之前",
      "只在提取值是 undefined 时",
      "只在提取值是 null 时",
      "只在源本身缺失时"
    ],
    "correctIndex": 1,
    "explanation": "默认值只于 undefined 触发，默认表达式仅在该例惰求值，所以存在值不会跑其中副作用。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring"
    ]
  },
  {
    "id": 804,
    "type": "theoretical",
    "question": "const { color: shade } = { color: 'red' }; 后哪变量绑定？",
    "options": [
      "color，值为 'red'",
      "color 与 shade 都为 'red'",
      "shade，值为 'red'",
      "都不是因为改名只是标签"
    ],
    "correctIndex": 2,
    "explanation": "{ color: shade } 中冒号前部分是要读的属性键，之后部分是新变量名；color 本身不绑。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring"
    ]
  },
  {
    "id": 805,
    "type": "theoretical",
    "question": "数组解构中逗号间空槽（如 const [a, , c] = [1, 2, 3];）作何？",
    "options": [
      "把跳元素绑到逗号建变量",
      "抛 SyntaxError",
      "把前元素复制进空槽",
      "跳该位置而不为其绑变量"
    ],
    "correctIndex": 3,
    "explanation": "省略号项（连续逗号）跳过元素并不建绑定，这正是跳不需要位置的方法。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring"
    ]
  },
  {
    "id": 806,
    "type": "theoretical",
    "question": "对象模式起头的赋值解构语句（如 ({ a, b } = source);）为何须括号包？",
    "options": [
      "无括号时首 { 会被解析作代码块而非对象模式",
      "括号在解构前把对象转数组",
      "无括号须先克隆源再赋值",
      "对象模式根本不能出现于赋值"
    ],
    "correctIndex": 0,
    "explanation": "语句不起以 { 而被读作代码块，所以向已有变量赋值解构需括号围模式。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring"
    ]
  },
  {
    "id": 807,
    "type": "theoretical",
    "question": "数组解构模式可从哪些源读？",
    "options": [
      "只有真 Array 实例",
      "任何可迭代对象，如 Set、字符串或生成器，不限数组",
      "只有带 length 属性对象",
      "只有函数返回的值"
    ],
    "correctIndex": 1,
    "explanation": "数组模式用迭代协议，所以任何可迭代都有效；读超出末端为剩余绑定产 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring"
    ]
  },
  {
    "id": 808,
    "type": "theoretical",
    "question": "变量如何作对象模式属性键，如 const { [key]: value } = data;？",
    "options": [
      "恒读字面名为 'key' 的属性",
      "方括号声明名为 key 的新变量",
      "方括号把 key 求为计算属性名",
      "计算键允在对象字面量但永不允模式"
    ],
    "correctIndex": 2,
    "explanation": "模式中计算键像对象字面量中一样求值，模式读 data[key] 而不是字面名 'key' 的属性。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring"
    ]
  },
  {
    "id": 809,
    "type": "theoretical",
    "question": "const { user: { name } } = {}; 无嵌套模式默认值时怎样？",
    "options": [
      "name 绑定 undefined 不报错",
      "整句被跳，name 保持未声明",
      "name 默认空字符串",
      "因试从 undefined 读 name 抛 TypeError"
    ],
    "correctIndex": 3,
    "explanation": "嵌套模式递归进提取值；此处 user 是 undefined，所以读其 name 抛错，除非嵌套模式给如 = {} 的默认值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring"
    ]
  },
  {
    "id": 810,
    "type": "theoretical",
    "question": "对象解构提取嵌套对象时，该值与源关系如何？",
    "options": [
      "同一对象引用，经任一路径变异两处可见",
      "解构自动做的深克隆",
      "先转原始字符串",
      "被冻结，使两路都不可变异"
    ],
    "correctIndex": 0,
    "explanation": "解构绑定所读值；对对象即原引用，所以提取的嵌套对象与源浅层共享状态。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring"
    ]
  },
  {
    "id": 811,
    "type": "theoretical",
    "question": "spread 与 rest 都三点，它们如何相关？",
    "options": [
      "各处可互换同名",
      "位置与上下文定：spread 把可迭代展开到目标，rest 把余项收集进新数组或对象",
      "spread 恒收集而 rest 恒展开，不论位置",
      "区别只在严格模式开否"
    ],
    "correctIndex": 1,
    "explanation": "同语法依位置反向工作：spread 把源展开到目标，rest 把余项聚进新集合。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Spread_syntax",
    "topics": [
      "spread-rest"
    ]
  },
  {
    "id": 812,
    "type": "theoretical",
    "question": "哪表达式抛 spread 相关 TypeError？",
    "options": [
      "{ ...null, ok: true }",
      "{ ...undefined, ok: true }",
      "[...null]",
      "Math.max(...[])"
    ],
    "correctIndex": 2,
    "explanation": "数组展开需要可迭代对象，null 不可迭代故抛错；对象展开对 null 或 undefined 源只是贡献无属性。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Spread_syntax",
    "topics": [
      "spread-rest"
    ]
  },
  {
    "id": 813,
    "type": "theoretical",
    "question": "const [head, ...tail] = [1, 2, 3]; 中 ...tail 为何须排 head 后而非前？",
    "options": [
      "tail 若在前会覆盖 head",
      "rest 项只能收集数字值",
      "模式被当函数调用",
      "rest 项须为模式之末项，所以收集所有前绑定之后的"
    ],
    "correctIndex": 3,
    "explanation": "rest 在数组模式恒在最后；它之后的任何东西不可达，因为 rest 消费全部余元素。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring",
      "spread-rest"
    ]
  },
  {
    "id": 814,
    "type": "theoretical",
    "question": "const { a, ...rest } = source; 中对象 rest 收集哪些属性？",
    "options": [
      "源全部剩余 own 可枚举属性（含符号键），除 a 外",
      "只有键排序于 'a' 后的属性",
      "只有源上不存在的继承属性",
      "含已提取 a 一切属性"
    ],
    "correctIndex": 0,
    "explanation": "对象 rest 聚集源 own 可枚举字符串键与符号键属性，那些未被具名模式属性消耗者。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring",
      "spread-rest"
    ]
  },
  {
    "id": 815,
    "type": "theoretical",
    "question": "rest 参数与内置 arguments 对象有何异？",
    "options": [
      "rest 类数组而 arguments 是真 Array",
      "rest 是由尾部实参造成的真 Array，arguments 是类数组对象",
      "rest 只在非严模式存在",
      "arguments 自动把其尾部实参集成 Array"
    ],
    "correctIndex": 1,
    "explanation": "rest 参数把余实参打包成真 Array，所以数组方法可直接作用它；arguments 仅类数组。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/rest_parameters",
    "topics": [
      "destructuring",
      "spread-rest"
    ]
  },
  {
    "id": 816,
    "type": "theoretical",
    "question": "function register({ name, ...details }) {} 中 register({ name: 'Ana', age: 30, plan: 'pro' }); 给 details 什么？",
    "options": [
      "含 name 全部对象",
      "仅 age 值",
      "新对象 { age: 30, plan: 'pro' }，余下属性",
      "余值的数组"
    ],
    "correctIndex": 2,
    "explanation": "参数解构从实参绑定 name，同模式内对象 rest 把其余 own 可枚举属性集为新对象。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/rest_parameters",
    "topics": [
      "destructuring",
      "spread-rest"
    ]
  },
  {
    "id": 817,
    "type": "theoretical",
    "question": "const [first, ...rest] = source; 中 rest 绑定恒持何种集合？",
    "options": [
      "源变时变异的活视图",
      "删去首元素的源数组本身",
      "余元素迭代器",
      "含余元素的新数组"
    ],
    "correctIndex": 3,
    "explanation": "数组 rest 把余元素复制进全新数组；该数组在顶层独立于源，尽管其元素是共享引用。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring",
      "spread-rest"
    ]
  },
  {
    "id": 818,
    "type": "theoretical",
    "question": "因 rest 位置无效的模式是哪？",
    "options": [
      "const { ...rest, a } = source;",
      "const { a, ...rest } = source;",
      "const [a, ...rest] = source;",
      "function f(a, ...rest) {}"
    ],
    "correctIndex": 0,
    "explanation": "数组与对象 rest 都须是其模式末项，所以 ...rest 后再置属性为 SyntaxError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring",
      "spread-rest"
    ]
  },
  {
    "id": 819,
    "type": "theoretical",
    "question": "哪些值触发可选链短路？",
    "options": [
      "任 falsy 值，含 0、'' 与 false",
      "只有 null 与 undefined",
      "只有非对象值",
      "存在对象上缺失属性"
    ],
    "correctIndex": 1,
    "explanation": "?. 专门防 nullish 基底；0、'' 与 false 是已定义值，所以访问继续，只是缺属性时简单产 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining"
    ]
  },
  {
    "id": 820,
    "type": "theoretical",
    "question": "const result = maybe?.[computeKey()]; 中 maybe 是 null 时怎样？",
    "options": [
      "computeKey() 运行一次，结果丢弃",
      "computeKey 内抛异常",
      "computeKey() 不被求值，result 是 undefined",
      "result 变 null"
    ],
    "correctIndex": 2,
    "explanation": "可选链基底为 nullish 时整链短路，包括其括号表达式与调用实参。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining"
    ]
  },
  {
    "id": 821,
    "type": "theoretical",
    "question": "obj.method?.() 在 obj 上存在 method 时保留了什么？",
    "options": [
      "可选调用恒 undefined 作 this",
      "method 调用前被复制，失去接收者",
      "this 成 method 本身",
      "调用仍以 obj 为 this 值运行"
    ],
    "correctIndex": 3,
    "explanation": "可选调用仍是 obj 上方法调用，所以 method 内 this 指 obj，如同 obj.method()。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining"
    ]
  },
  {
    "id": 822,
    "type": "theoretical",
    "question": "user?.profile.name 中 user 在但 user.profile 是 null 时怎样？",
    "options": [
      "读 null 上 name 抛 TypeError",
      "整表达式安全产 undefined",
      "name 被读为 undefined，因为 ?. 保护链余部分",
      "返回 null"
    ],
    "correctIndex": 0,
    "explanation": "?. 只防其直接基底；链一旦以普通 . 继续，null 的中介就抛错。每个可空层级须各加 ?.。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining"
    ]
  },
  {
    "id": 823,
    "type": "theoretical",
    "question": "maybe?.profile 安全，为何 (maybe?.profile).name 还可能抛？",
    "options": [
      "括号把 ?. 变普通访问",
      "括号结束可选链，maybe 为 null 时 .name 施于 undefined",
      "name 在 maybe 前求值",
      "可选链永不会在括号里工作"
    ],
    "correctIndex": 1,
    "explanation": "分组打破链：(maybe?.profile) 是独立表达式，其 undefined 结果再被普通点解引用。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining"
    ]
  },
  {
    "id": 824,
    "type": "theoretical",
    "question": "可选链与构造器哪项正确？",
    "options": [
      "new obj?.Fn() 只在 obj.Fn 存在时构造",
      "method 存在时可选调用可用 new",
      "new obj?.Fn() 是 SyntaxError；可选链不能如此构造",
      "?.() 与 new ?.() 等价"
    ],
    "correctIndex": 2,
    "explanation": "语法禁止该位置用 new 配可选链，所以构造器须别样显式守护。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining"
    ]
  },
  {
    "id": 825,
    "type": "theoretical",
    "question": "哪赋值涉可选链是 SyntaxError？",
    "options": [
      "obj.count = 5;",
      "const copy = obj?.count;",
      "obj.count += 1;",
      "obj?.count = 5;"
    ],
    "correctIndex": 3,
    "explanation": "可选链是读取、非有效赋值目标，所以 ?. 不能出现在赋值左侧。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining"
    ]
  },
  {
    "id": 826,
    "type": "theoretical",
    "question": "user?.address?.city 在 user 在而 address 是 undefined 时如何？",
    "options": [
      "产 undefined，因为第二个 ?. 在 address 处短路",
      "因 address 缺失抛错",
      "直接从 user 读 city",
      "产 null"
    ],
    "correctIndex": 0,
    "explanation": "每个 ?. 独立防各自基底，缺失中介会安全停该访问，链产 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining"
    ]
  },
  {
    "id": 827,
    "type": "theoretical",
    "question": "哪值使 ?? 左侧穿透到右侧？",
    "options": [
      "一切 falsy 值（含 0 和 ''）",
      "只有 null 与 undefined",
      "只有 NaN",
      "任何类型非 number 的值"
    ],
    "correctIndex": 1,
    "explanation": "空值合并只测是否 nullish；已定义的 falsy 值如 0、''、false 与 NaN 保留不动。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "nullish-coalescing"
    ]
  },
  {
    "id": 828,
    "type": "theoretical",
    "question": "const value = present ?? computeFallback(); 中 computeFallback 何时运行？",
    "options": [
      "恒在比较前",
      "只在 present 任因 falsy 时",
      "只在 present 是 null 或 undefined 时",
      "从不，因为 ?? 纯声明"
    ],
    "correctIndex": 2,
    "explanation": "?? 短路：只有左为 nullish 右操作数才求值，如 && 与 || 条件性跳右一样。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "nullish-coalescing"
    ]
  },
  {
    "id": 829,
    "type": "theoretical",
    "question": "哪表达式与 a ?? fallback 等价？",
    "options": [
      "a ? a : fallback",
      "a || fallback",
      "typeof a === 'undefined' ? a : fallback",
      "a !== null && a !== undefined ? a : fallback"
    ],
    "correctIndex": 3,
    "explanation": "?? 保留已定 falsy 值，所以手动等价须显式测 null 与 undefined 两者而非真值性。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "nullish-coalescing"
    ]
  },
  {
    "id": 830,
    "type": "theoretical",
    "question": "false ?? true 结果为何？",
    "options": [
      "false",
      "true",
      "undefined",
      "null"
    ],
    "correctIndex": 0,
    "explanation": "false 已定义，所以 ?? 原样返它；只有 null 与 undefined 穿透到右侧。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "nullish-coalescing"
    ]
  },
  {
    "id": 831,
    "type": "theoretical",
    "question": "a ?? b ?? c 之类链如何求值？",
    "options": [
      "自右到左，c 优先",
      "自左到右：首非 nullish 操作数胜，后续被跳",
      "全操作数求值，末非 nullish 胜",
      "除非加括号否则抛错"
    ],
    "correctIndex": 1,
    "explanation": "?? 链自左结合且短路，所以在首既非 null 又非 undefined 之值处停。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "nullish-coalescing"
    ]
  },
  {
    "id": 832,
    "type": "theoretical",
    "question": "传入值是 null 时 ?? 与默认参数有何异？",
    "options": [
      "默认参数 null 也适用但 undefined 不适用",
      "处处行为等同",
      "?? 于 null 穿透，默认参数只于 undefined 适用",
      "?? 仅严格模式于 null 适用"
    ],
    "correctIndex": 2,
    "explanation": "两者都响应 undefined，但只有 ?? 响应 null；显式传 null 废掉默认参数却仍触发 ?? 穿透。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/Default_parameters",
    "topics": [
      "nullish-coalescing"
    ]
  },
  {
    "id": 833,
    "type": "theoretical",
    "question": "x ??= fallback 做什么？",
    "options": [
      "x falsy 时任赋值 fallback",
      "首次用无条件总赋 fallback",
      "先把 x 转布尔",
      "只在 x 现为 null 或 undefined 时把 fallback 赋给 x"
    ],
    "correctIndex": 3,
    "explanation": "??= 是逻辑空值赋值：如 ?? 一样只替换 nullish 值，已定 falsy 值如 0 不动。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "nullish-coalescing"
    ]
  },
  {
    "id": 834,
    "type": "theoretical",
    "question": "哪表达式合法混 ?? 与 ||？",
    "options": [
      "(fallback ?? 0) || 10",
      "fallback ?? 0 || 10",
      "fallback || 10 ?? 0",
      "fallback ?? 0 && 10"
    ],
    "correctIndex": 0,
    "explanation": "?? 直接与 || 或 && 混是 SyntaxError；括号标优先级明晰，如 (fallback ?? 0) || 10。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "nullish-coalescing"
    ]
  },
  {
    "id": 835,
    "type": "theoretical",
    "question": "a 已定义时 a ?? b 返回什么？",
    "options": [
      "true，因为 ?? 是比较",
      "a 本身，原样，不管类型",
      "由 a 导出的布尔值",
      "恒右操作数类型"
    ],
    "correctIndex": 1,
    "explanation": "?? 直接返回其操作数之一而非被强制布尔，所以已定值带原类型与身份穿过。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "nullish-coalescing"
    ]
  },
  {
    "id": 836,
    "type": "theoretical",
    "question": "settings?.theme ?? 'light' 中 settings 是 null，结果为何？",
    "options": [
      "undefined",
      "null",
      "'light'，因为 ?. 产 undefined，?? 替换 undefined",
      "抛 TypeError"
    ],
    "correctIndex": 2,
    "explanation": "可选链把 nullish 基底成 undefined，空值合并其后以 fallback 替代该 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining",
      "nullish-coalescing"
    ]
  },
  {
    "id": 837,
    "type": "theoretical",
    "question": "cart?.total ?? 99 中 cart 在且 cart.total 是 0，结果为何？",
    "options": [
      "99，因 0 是 falsy",
      "undefined",
      "抛错",
      "0"
    ],
    "correctIndex": 3,
    "explanation": "?. 放过 0 因 cart 在，?? 保留 0 因为只替换 null 或 undefined；|| 会代入 99。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "optional-chaining",
      "nullish-coalescing"
    ]
  },
  {
    "id": 838,
    "type": "theoretical",
    "question": "profile?.avatar ?? '/default.png' 中 profile 在但无 avatar 属性，结果为何？",
    "options": [
      "'/default.png'",
      "undefined",
      "因 avatar 缺失抛错",
      "null"
    ],
    "correctIndex": 0,
    "explanation": "缺失属性读为 undefined，?. 链因此产 undefined，?? 提供 fallback。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining",
      "nullish-coalescing"
    ]
  },
  {
    "id": 839,
    "type": "theoretical",
    "question": "const label = user?.name ?? 'Guest'; 中 user?.name 是 ''，label 为何？",
    "options": [
      "'Guest'",
      "''（空字符串被保留）",
      "undefined",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "空字符串 falsy 但非 nullish，所以 ?? 原样返回它而非 fallback。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "optional-chaining",
      "nullish-coalescing"
    ]
  },
  {
    "id": 840,
    "type": "theoretical",
    "question": "user 本身为 null 时 user?.address?.city ?? 'Unknown' 为何安全？",
    "options": [
      "?. 抛错，?? 捕获错误",
      "?? 阻止 ?. 短路",
      "第一 ?. 为全链产 undefined，?? 再把该 undefined 替换为 'Unknown'",
      "city 从自动建空对象读"
    ],
    "correctIndex": 2,
    "explanation": "短路产 undefined 不抛错，尾随 ?? 恰将该 undefined 转为 fallback 字符串。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining",
      "nullish-coalescing"
    ]
  },
  {
    "id": 841,
    "type": "theoretical",
    "question": "api?.timeout ?? 3000 中 api 在且 api.timeout 是 undefined 时怎样？",
    "options": [
      "用 undefined",
      "表达式抛错",
      "用 0",
      "用 3000"
    ],
    "correctIndex": 3,
    "explanation": "在但 undefined 的属性是 nullish，所以 ?? 穿透之，如整体缺失基底对象一样。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "optional-chaining",
      "nullish-coalescing"
    ]
  },
  {
    "id": 842,
    "type": "theoretical",
    "question": "const v = config?.retries ?? makeDefault(); 中 config.retries 是 2。makeDefault() 被调吗？",
    "options": [
      "不会，2 非 nullish 故跳右",
      "会，恒调",
      "会，因 ?. 强制求值",
      "只有 retries truthy 才调"
    ],
    "correctIndex": 0,
    "explanation": "2 穿过 ?. 且非 nullish，所以 ?? 短路，makeDefault() 从不运行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "optional-chaining",
      "nullish-coalescing"
    ]
  },
  {
    "id": 843,
    "type": "theoretical",
    "question": "data 在、user 在、role 是 'admin' 时 ?. 与 ?? 于 data?.user?.role ?? 'viewer' 如何组合？",
    "options": [
      "'viewer'，因 data 存在",
      "'admin'，两运算符都不替代",
      "undefined",
      "抛错"
    ],
    "correctIndex": 1,
    "explanation": "两访问都成功，已定的字符串 'admin' 非 nullish，所以跳过 fallback。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining",
      "nullish-coalescing"
    ]
  },
  {
    "id": 844,
    "type": "theoretical",
    "question": "JavaScript 中模板字面量与单引号字符串有何语法区别？",
    "options": [
      "模板字面量用反引号，可跨多行而不为换行转义",
      "模板字面量创建时自动作代码求值",
      "模板字面量只能含数字与标识符",
      "模板字面量恒转为字符数组"
    ],
    "correctIndex": 0,
    "explanation": "反引号分隔的模板字面量可含字面换行与 ${} 插值，不同于须转义换行的单/双引号字符串。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "strings"
    ]
  },
  {
    "id": 845,
    "type": "theoretical",
    "question": "模板字面量中反引号内字面换行怎样？",
    "options": [
      "成单个空格",
      "在所得字符串中保留为换行字符",
      "终结字符串并抛 SyntaxError",
      "除非反斜杠转义否则移除"
    ],
    "correctIndex": 1,
    "explanation": "直接写在模板字面量内的换行属字符串值一部分，所以多行文本是该语法的头牌特性。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals"
    ]
  },
  {
    "id": 846,
    "type": "theoretical",
    "question": "若想要字面文本 ${ 时，模板字面量中转义插值如何写？",
    "options": [
      "关再开模板字面量围该符号",
      "模板字面量中不可表示",
      "写 \\${，渲为两字符 ${",
      "用空标签的标签模板"
    ],
    "correctIndex": 2,
    "explanation": "加反斜杠前缀（\\${）关闭插值，该序列在所得字符串中字面上出现。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "strings"
    ]
  },
  {
    "id": 847,
    "type": "theoretical",
    "question": "模板字面量中插值求值为对象时它如何转文本？",
    "options": [
      "抛 TypeError，除非对象是字符串",
      "自动 JSON 字符串化",
      "不管方法如何，都打印对象键逗号连接",
      "对象 toString 转换适用，所以自定义 toString 或 Symbol.toPrimitive 决定文本"
    ],
    "correctIndex": 3,
    "explanation": "代入经 ToString 转换，所以对象贡献其 toString（或带字符串提示的 toPrimitive）所返之物，而非 JSON 序列化。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "coercion"
    ]
  },
  {
    "id": 848,
    "type": "theoretical",
    "question": "无标签模板字面表达式结果为何种类型？",
    "options": [
      "原始字符串",
      "恒 String 对象包装",
      "字面部分数组",
      "全代入为 BigInt 时 BigInt"
    ],
    "correctIndex": 0,
    "explanation": "普通模板字面量每代入转字符串后求值为原始字符串；String 对象只经 new String() 所造。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "data-types"
    ]
  },
  {
    "id": 849,
    "type": "theoretical",
    "question": "标签模板中 tag 函数第二及之后参数为何？",
    "options": [
      "含全部代入值的单数组",
      "每代入值作独立参数，按序",
      "只首代入值，其余丢弃",
      "代入已合为一个字符串"
    ],
    "correctIndex": 1,
    "explanation": "tag 先收 strings 数组，再每代入值自成参数，让 tag 自行决定如何处理，不预拼合。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "functions"
    ]
  },
  {
    "id": 850,
    "type": "theoretical",
    "question": "传给 tag 函数的 strings 数组还额外承载什么？",
    "options": [
      "每代入已求值类型",
      "tag 函数自身的冻结副本",
      "raw 属性，条目为未转义字面部分",
      "终字符串的字符数"
    ],
    "correctIndex": 2,
    "explanation": "模板对象数组有 raw 属性持有原始字面段（转义序列完好），这就是 String.raw 使用的。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "strings"
    ]
  },
  {
    "id": 851,
    "type": "theoretical",
    "question": "标签模板为何便于构建安全转义 HTML？",
    "options": [
      "标签自动消毒任意收到的代入",
      "反引号防浏览器解析 HTML",
      "标签内代入被解析器当纯文本",
      "tag 函数可每动态值别处理后再决定如何纳入，如转义它"
    ],
    "correctIndex": 3,
    "explanation": "因 tag 分别收代入，lit-html 之类库可在把不受信值插到标记之前转义或校验它。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "security"
    ]
  },
  {
    "id": 852,
    "type": "theoretical",
    "question": "模板字面量含无效转义（如孤立 unicode 转义）时怎样？",
    "options": [
      "无标签中是 SyntaxError，标签模板代偿 raw 段收 undefined 而非失败",
      "两例都默成问号",
      "只标签模板才错",
      "全字面量空字符串"
    ],
    "correctIndex": 0,
    "explanation": "无标签模板解析时拒非法转义；标签模板推迟处理，在熟段（cooked）给 undefined 以便 tag 检视 raw 文本。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "error-handling"
    ]
  },
  {
    "id": 853,
    "type": "theoretical",
    "question": "Symbol 可否作对象属性键，如何在对象字面量中声明？",
    "options": [
      "不可，Symbol 只是值不能作键",
      "可以，用方括号如 { [sym]: value }",
      "可以，但只能经 Object.defineProperty，永不用字面量",
      "须 symbol 描述等于键名"
    ],
    "correctIndex": 1,
    "explanation": "计算属性名接受任意表达式，含 Symbol，所以 { [sym]: value } 建以 Symbol 为键的属性。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol",
    "topics": [
      "symbols",
      "objects"
    ]
  },
  {
    "id": 854,
    "type": "theoretical",
    "question": "以 Symbol 为键的属性与 JSON.stringify 及普通枚举如何交互？",
    "options": [
      "以其描述为键名序列化",
      "出现在 Object.keys 但不在 Object.getOwnPropertySymbols",
      "被 JSON.stringify 略过，不被 Object.keys 返回",
      "默认在 for...in 循环可枚举出现"
    ],
    "correctIndex": 2,
    "explanation": "Object.keys 只返回字符串键，JSON 无 symbol 键概念，所以 JSON.stringify 完整跳过以 Symbol 为键的属性。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol",
    "topics": [
      "symbols",
      "json",
      "objects"
    ]
  },
  {
    "id": 855,
    "type": "theoretical",
    "question": "Symbol.for(key) 与 Symbol.keyFor(sym) 配对目的何在？",
    "options": [
      "把 Symbol 转描述字符串显示",
      "从全局注册表删 Symbol",
      "检查 Symbol 是否可枚举",
      "为字符串键在全局注册表建 Symbol，并从注册表 Symbol 取回该键"
    ],
    "correctIndex": 3,
    "explanation": "Symbol.for 跨域对同字符串键返同一 Symbol，Symbol.keyFor 对注册表 Symbol 返回键（否则 undefined）。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/for",
    "topics": [
      "symbols"
    ]
  },
  {
    "id": 856,
    "type": "theoretical",
    "question": "Symbol 隐式转字符串哪项正确？",
    "options": [
      "String(sym) 有效，但以 + 拼接 Symbol 抛 TypeError",
      "String(sym) 与 \"x\" + sym 同样工作",
      "隐式转换抛错，显式 String(sym) 也抛错",
      "模板字面量插值 Symbol 抛 TypeError"
    ],
    "correctIndex": 0,
    "explanation": "Symbol 无隐式字符串转换：\"x\" + sym 抛错，显式 String(sym) 调用允许并产生如 \"Symbol(id)\" 的描述。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol",
    "topics": [
      "symbols",
      "coercion",
      "data-types"
    ]
  },
  {
    "id": 857,
    "type": "theoretical",
    "question": "键为 Symbol 时，何决定该属性在 Object.keys、for...in 或展开中显现？",
    "options": [
      "Symbol 永不被展开复制",
      "可枚举性：可枚举 Symbol 键被展开与 Object.assign 复制，但 Object.keys 只取字符串键，for...in 从不访问 Symbol 键",
      "Symbol 键恒不可枚举",
      "只有 Symbol.for 的 Symbol 才可枚举"
    ],
    "correctIndex": 1,
    "explanation": "可枚举性仍适用于含 Symbol 的操作（展开、Object.assign）；Object.keys 与 for...in 只返字符串键，所以 Symbol 键从不出现在彼。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol",
    "topics": [
      "symbols",
      "objects",
      "property-descriptors"
    ]
  },
  {
    "id": 858,
    "type": "theoretical",
    "question": "在 Symbol.toPrimitive 下定义对象方法有何用？",
    "options": [
      "使对象可迭代",
      "使 JSON.stringify 含该对象",
      "控制对象以数字、字符串或默认提示转换时产生的原始值",
      "阻止对象作键使用"
    ],
    "correctIndex": 2,
    "explanation": "ToPrimitive 转换先咨询 Symbol.toPrimitive(hint)，让对象决定其数字或字符串形式，与上下文相关。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/toPrimitive",
    "topics": [
      "symbols",
      "coercion",
      "objects"
    ]
  },
  {
    "id": 859,
    "type": "theoretical",
    "question": "JavaScript 为何在 Number 之外需要 BigInt？",
    "options": [
      "数字根本不能表分数",
      "BigInt 一切运算比 Number 快",
      "Number 不能存负值",
      "Number 值是 IEEE-754 双精度，整数精度限 53 位，而 BigInt 任意长度整数精确表"
    ],
    "correctIndex": 3,
    "explanation": "超 Number.MAX_SAFE_INTEGER 双精度丢整数精度；BigInt 精确存任意长度整数，代价是单独语法与规则。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "data-types"
    ]
  },
  {
    "id": 860,
    "type": "theoretical",
    "question": "BigInt 与 Number 哪比较不抛而允许？",
    "options": [
      "1n < 2 之类关系比较与 1n == 1 之类相等比较",
      "只有两 BigInt 间比较允许",
      "涉 BigInt 任何比较抛 TypeError",
      "比较须先显转字符串才允许"
    ],
    "correctIndex": 0,
    "explanation": "BigInt 与 Number 在算术中混合禁止，但关系与宽松相等比较定义跨两类，比较数学值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "equality"
    ]
  },
  {
    "id": 861,
    "type": "theoretical",
    "question": "一元加作用于 BigInt（如 +1n）如何？",
    "options": [
      "原样返 BigInt",
      "抛 TypeError",
      "转成 Number",
      "仅严模式返 1n"
    ],
    "correctIndex": 1,
    "explanation": "一元加只为 Number 转换而定义，作用 BigInt 显式抛错；该运算符无隐式 BigInt 到 Number 的强制转换。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "operators"
    ]
  },
  {
    "id": 862,
    "type": "theoretical",
    "question": "哪项不是有效 BigInt 字面量形式？",
    "options": [
      "十进制 10n",
      "十六进制 0x10n",
      "分数 1.5n",
      "二进制 0b1010n"
    ],
    "correctIndex": 2,
    "explanation": "BigInt 字面量须整数：十进制、十六进制、八进制、二进制整数加 n 后缀有效，但 1.5n 之类分数部分是 SyntaxError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint"
    ]
  },
  {
    "id": 863,
    "type": "theoretical",
    "question": "负操作数时 BigInt 除法与数学预期有何异？",
    "options": [
      "向负无穷舍入，像 Math.floor 一样",
      "除不尽抛错",
      "返浮点商",
      "向零截断，丢弃小数部分"
    ],
    "correctIndex": 3,
    "explanation": "BigInt 除法向零截断（所以 -7n / 2n 为 -3n），对应余数运算符带被除数符号。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "operators"
    ]
  },
  {
    "id": 864,
    "type": "theoretical",
    "question": "typeof 对 BigInt 值返什么？",
    "options": [
      "\"bigint\"",
      "\"number\"",
      "\"object\"",
      "\"integer\""
    ],
    "correctIndex": 0,
    "explanation": "BigInt 是相异原始类型，typeof 报字符串 \"bigint\"，与双精度的 \"number\" 分开。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "data-types"
    ]
  },
  {
    "id": 865,
    "type": "theoretical",
    "question": "为何 BigInt(1.5) 不能用来转换非整数？",
    "options": [
      "BigInt() 只接受字符串",
      "因该数不是整数抛 RangeError",
      "默截断为 1n",
      "返 NaN"
    ],
    "correctIndex": 1,
    "explanation": "把分数 Number 转 BigInt 抛错，因为无精确整数值；整数值数字与整数字符串转换没问题。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt/BigInt",
    "topics": [
      "bigint",
      "error-handling"
    ]
  },
  {
    "id": 866,
    "type": "theoretical",
    "question": "BigInt.asIntN 与 BigInt.asUintN 角色何在？",
    "options": [
      "把 BigInt 转 Number",
      "以给定进制解析字符串",
      "把值包成给定比特宽度的有或无符号整数，模 2^width",
      "测值是否合 53 位"
    ],
    "correctIndex": 2,
    "explanation": "asIntN/asUintN 把 BigInt 归减模 2^width 并解读为有或无符号，模拟定宽整数溢出。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt/asIntN",
    "topics": [
      "bigint"
    ]
  },
  {
    "id": 867,
    "type": "theoretical",
    "question": "BigInt 幂运算与按位运算哪项正确？",
    "options": [
      "** 与按位运算都不接受 BigInt 操作数",
      "** 只有两操作数都是 Number 时有效",
      "按位运算先把 BigInt 操作数转 Number",
      "** 可用 BigInt 操作数，且指数须非负整数；按位运算也可作用 BigInt"
    ],
    "correctIndex": 3,
    "explanation": "BigInt 支持 **（非负指数）、%、以及按位运算符 &、|、^、~、<<、>>，全留在 BigInt 算术中。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "operators"
    ]
  },
  {
    "id": 868,
    "type": "theoretical",
    "question": "就 JavaScript 值而言，JSON 能原生表何种数据？",
    "options": [
      "仅 null、布尔、数字、字符串、数组与字符串键普通对象",
      "任何 JavaScript 值含函数与 Symbol",
      "只对象，如 JavaScript 对象字面量",
      "字符串编的函数解析时复活"
    ],
    "correctIndex": 0,
    "explanation": "JSON 是子集数据交换格式：其值映射到 null、布尔、数字、字符串、数组与对象，不含函数、Symbol、Date 或 BigInt。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json",
      "data-types"
    ]
  },
  {
    "id": 869,
    "type": "theoretical",
    "question": "对象文本中重复键时 JSON.parse 默认做什么？",
    "options": [
      "保留首次出现",
      "保留末次出现，后覆盖先者",
      "抛 SyntaxError",
      "把重复收进数组"
    ],
    "correctIndex": 1,
    "explanation": "JSON.parse 按文本序赋值建普通对象，所以后重复键替换先前值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse",
    "topics": [
      "json",
      "objects"
    ]
  },
  {
    "id": 870,
    "type": "theoretical",
    "question": "JSON.stringify 如何对待值上 toJSON 方法？",
    "options": [
      "完全忽略 toJSON",
      "有 toJSON 时抛错",
      "调用 toJSON(key) 并序列化其返回值，而非对象本身",
      "把函数源码当字符串序列化"
    ],
    "correctIndex": 2,
    "explanation": "序列化前 stringify 找可调用 toJSON 属性（Date 如何产其 ISO 字符串）并序列化其返回物。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "json",
      "objects"
    ]
  },
  {
    "id": 871,
    "type": "theoretical",
    "question": "JSON.stringify 的 replacer 实参为函数时何用？",
    "options": [
      "stringification 前解析文本",
      "按字母排键",
      "校验输出是严格 JSON",
      "序列化期间过滤或转换每键/值对，自根向下被调"
    ],
    "correctIndex": 3,
    "explanation": "replacer 函数为根（键 \"\"）再每属性被调，返回待序列化的值，从而启用过滤与变换。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "json",
      "functions"
    ]
  },
  {
    "id": 872,
    "type": "theoretical",
    "question": "当 JSON.stringify 在结构中的任意位置遇到 BigInt 值时会发生什么？",
    "options": [
      "抛出 TypeError",
      "自动将其转换为 JSON 数字",
      "将其序列化为带引号的字符串",
      "静默跳过该属性"
    ],
    "correctIndex": 0,
    "explanation": "JSON 没有 BigInt 的表示形式，因此 stringify 会抛出 TypeError，而不是猜测某种转换方式；必须由 toJSON 或 replacer 显式处理 BigInt。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "json",
      "bigint"
    ]
  },
  {
    "id": 873,
    "type": "theoretical",
    "question": "为什么 JSON 对象的键在文本形式中必须始终是带引号的字符串？",
    "options": [
      "因为未加引号的键会被解析为变量",
      "因为 JSON 语法要求成员名称是字符串，这与 JavaScript 标识符不同",
      "这只是一种风格约定，未加引号的键也能解析",
      "因为只允许数字作为键类型"
    ],
    "correctIndex": 1,
    "explanation": "JSON 语法要求成员名称必须是字符串，因此文本中键要使用双引号，即使 JSON.parse 生成的是普通的、类似标识符的属性名。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json",
      "strings"
    ]
  },
  {
    "id": 874,
    "type": "theoretical",
    "question": "模板字符串可以嵌套在另一个模板字符串的插值表达式中吗？",
    "options": [
      "不能，`${}` 表达式中不能出现反引号",
      "语法只允许嵌套一层",
      "可以，嵌套的模板字符串是一个完整表达式，本身也可以包含插值",
      "嵌套要求外层字面量是标签模板"
    ],
    "correctIndex": 2,
    "explanation": "任何表达式都可以出现在 `${}` 中，包括另一个模板字符串，因此嵌套可以自然地组合，无需额外引用。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals"
    ]
  },
  {
    "id": 875,
    "type": "theoretical",
    "question": "在构建字符串时，用 `+` 拼接与模板字符串插值在实际效果上有什么区别？",
    "options": [
      "拼接从不转换值，插值遇到对象时总是抛出错误",
      "模板字符串用逗号连接各个值",
      "`+` 已被弃用，应改用模板字符串",
      "当操作数中包含字符串时，插值会像 `+` 一样通过 ToString 转换被替换的值，但模板形式对于嵌入表达式通常更易读"
    ],
    "correctIndex": 3,
    "explanation": "两种方式在涉及字符串时都会进行字符串转换；模板字符串的主要优势是让多部分字符串更易读。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "strings",
      "coercion"
    ]
  },
  {
    "id": 876,
    "type": "theoretical",
    "question": "模板字符串会保留其中字面写出的回车符和制表符吗？",
    "options": [
      "所有字面字符，包括换行、回车和制表符，都会被保留（行终止符规范化为 LF）",
      "制表符会保留，但回车符会被规范化掉",
      "每行开头和结尾的空白会被裁剪",
      "只保留空格，其他空白会被折叠"
    ],
    "correctIndex": 0,
    "explanation": "模板字符串保留字面空白；唯一的规范化是 CRLF 和 CR 行终止符在值中表示为单个 LF。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "strings"
    ]
  },
  {
    "id": 877,
    "type": "theoretical",
    "question": "相对于计算其插值表达式，标签模板何时被调用？",
    "options": [
      "先调用标签函数，由它返回要计算的表达式",
      "先计算插值表达式，然后用字面部分和插值值调用标签函数",
      "除非标签函数要求，否则插值表达式永远不会被计算",
      "标签函数在整个程序结束后运行"
    ],
    "correctIndex": 1,
    "explanation": "计算顺序类似函数调用：先准备字面部分，并从左到右计算插值表达式，然后才调用标签函数。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "functions"
    ]
  },
  {
    "id": 878,
    "type": "theoretical",
    "question": "String.raw 对收到的模板字符串做了什么？",
    "options": [
      "转义 HTML 特殊字符",
      "将字面部分转为大写",
      "根据原始字面片段构建字符串，使反斜杠序列保持原样",
      "删除所有插值"
    ],
    "correctIndex": 2,
    "explanation": "String.raw 使用模板字符串的 raw 属性，因此像 \\n 这样的序列仍是两个字符，而不会变成换行符。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/raw",
    "topics": [
      "template-literals",
      "strings"
    ]
  },
  {
    "id": 879,
    "type": "theoretical",
    "question": "关于网页中的模板字符串与 XSS，哪项说法是准确的？",
    "options": [
      "模板字符串会自动转义插值的 HTML",
      "反引号字符串不能包含尖括号",
      "只有标签模板才可能产生 XSS 风险",
      "字符串本身会把插值值作为普通文本插入，所以用不可信数据构建 HTML 时仍需转义"
    ],
    "correctIndex": 3,
    "explanation": "模板字符串只是一个字符串；如果把不可信数据插值到标记中并通过 innerHTML 赋值，转义仍是代码（或消毒标签函数）的责任。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "security",
      "strings"
    ]
  },
  {
    "id": 880,
    "type": "theoretical",
    "question": "冻结对同一标签模板调用点重复传入的 strings 数组意味着什么？",
    "options": [
      "模板对象按调用点冻结并缓存，因此跨多次计算身份稳定",
      "每次计算都得到一个新的可变数组",
      "该数组在不同模板之间全局共享",
      "仅在严格模式下才冻结"
    ],
    "correctIndex": 0,
    "explanation": "对于给定的模板字面量位置，引擎会复用同一个冻结的模板对象（及其 raw 数组），标签函数可依赖这一点进行记忆化。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "objects"
    ]
  },
  {
    "id": 881,
    "type": "theoretical",
    "question": "模板字符串可以出现在期望数字的位置，并自动进行数值转换吗？",
    "options": [
      "可以，模板字符串像其他字符串一样，只在使用算术运算符时才转换为数字",
      "从不进行转换；算术运算始终对字符串（包括模板结果）应用 ToNumber",
      "如果所有部分都是数字，模板字符串本身就是数字",
      "只有标签模板才返回数字"
    ],
    "correctIndex": 1,
    "explanation": "无标签模板生成的是字符串；数值运算符随后对该字符串应用通常的 ToNumber 转换，无论它是否来自模板。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "coercion",
      "strings"
    ]
  },
  {
    "id": 882,
    "type": "theoretical",
    "question": "Symbol.iterator 用于什么？",
    "options": [
      "将一个值标记为众所周知的 Symbol",
      "使 Symbol 可枚举",
      "定义默认迭代器方法，供 for...of 和展开语法消费以获取迭代器",
      "将 Symbol 注册到全局注册表中"
    ],
    "correctIndex": 2,
    "explanation": "对象通过公开返回迭代器的 `[Symbol.iterator]()` 方法变得可迭代；引擎查找的正是这个众所周知的 Symbol。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/iterator",
    "topics": [
      "symbols",
      "iterators"
    ]
  },
  {
    "id": 883,
    "type": "theoretical",
    "question": "Symbol.toStringTag 控制什么？",
    "options": [
      "Symbol 的描述",
      "对象是否可迭代",
      "JSON.stringify 使用的键",
      "Object.prototype.toString 为对象报告的 `[object X]` 标签"
    ],
    "correctIndex": 3,
    "explanation": "如果对象定义了 Symbol.toStringTag，Object.prototype.toString 会使用该字符串，内置对象正是靠此呈现如 `[object Array]` 这样的标签。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/toStringTag",
    "topics": [
      "symbols",
      "objects"
    ]
  },
  {
    "id": 884,
    "type": "theoretical",
    "question": "为什么库会在对象上用近似私有的 Symbol 键来存放内部槽位？",
    "options": [
      "Symbol 键不会与用户字符串键碰撞，且在大多数普通枚举中会被跳过，因此不可见",
      "Symbols 会对属性值加密",
      "Symbol 键的值无法被任何代码读取",
      "Symbols 会使属性不可写"
    ],
    "correctIndex": 0,
    "explanation": "新建的 `Symbol()` 是唯一的，用它作键可避免与用户属性冲突，且不会出现在 Object.keys 和 JSON 输出中。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol",
    "topics": [
      "symbols",
      "objects",
      "memory-management"
    ]
  },
  {
    "id": 885,
    "type": "theoretical",
    "question": "尝试用 new Symbol() 创建 Symbol 时会发生什么？",
    "options": [
      "像 Symbol() 一样工作，并创建包装对象",
      "抛出 TypeError：Symbol is not a constructor",
      "返回原始字符串",
      "在全局注册表中创建 Symbol"
    ],
    "correctIndex": 1,
    "explanation": "Symbol 必须作为函数调用；用 new 会抛出错误，这强化了 Symbol 是原始值而非包装对象的事实。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol",
    "topics": [
      "symbols",
      "error-handling"
    ]
  },
  {
    "id": 886,
    "type": "theoretical",
    "question": "哪个众所周知的 Symbol 让对象能自定义 `+` 运算符以及其他带提示的 ToPrimitive 转换的行为？",
    "options": [
      "Symbol.toStringTag",
      "Symbol.hasInstance",
      "Symbol.toPrimitive",
      "Symbol.species"
    ],
    "correctIndex": 2,
    "explanation": "Symbol.toPrimitive 会收到 \"number\"、\"string\" 或 \"default\" 的提示，并返回适用于该上下文的原始值表示。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/toPrimitive",
    "topics": [
      "symbols",
      "operators"
    ]
  },
  {
    "id": 887,
    "type": "theoretical",
    "question": "用 Symbol(desc) 与 Symbol.for(desc) 创建的 Symbol 在后续查找上有何区别？",
    "options": [
      "Symbol(desc) 对同一描述总是返回同一个 Symbol",
      "Symbol.for 的结果是原始值，而 Symbol(desc) 的结果是对象",
      "没有区别",
      "Symbol.for 返回共享的注册表 Symbol，而 Symbol(desc) 每次调用都创建新的唯一 Symbol"
    ],
    "correctIndex": 3,
    "explanation": "Symbol(desc) 默认每次调用都返回唯一值；Symbol.for 则按描述字符串查询全局注册表。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/for",
    "topics": [
      "symbols"
    ]
  },
  {
    "id": 888,
    "type": "theoretical",
    "question": "如何安全地把以文本形式收到的整数转换成 BigInt？",
    "options": [
      "把整数字符串传给 BigInt() 函数，它能精确解析任意长度",
      "对字符串加上 0n",
      "先用 Number()，再转换",
      "在运行时给字符串值加上后缀 n"
    ],
    "correctIndex": 0,
    "explanation": "BigInt(string) 能精确解析完整的十进制文本；经由 Number 转换会对超过 2^53 的值丢失精度。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt/BigInt",
    "topics": [
      "bigint",
      "strings"
    ]
  },
  {
    "id": 889,
    "type": "theoretical",
    "question": "Number.MAX_SAFE_INTEGER 与 BigInt 是什么关系？",
    "options": [
      "它是最大的 BigInt 值",
      "它是 double 能精确表示的最大整数；更大的整数需要 BigInt 才能精确",
      "它是一个 BigInt 字面量",
      "在此范围内的所有整数在 BigInt 中精确，但在 Number 中不精确"
    ],
    "correctIndex": 1,
    "explanation": "IEEE-754 double 只在 2^53 - 1 以内精确表示整数；超过该范围，不同整数会塌缩为同一个 double，这正是引入 BigInt 的原因。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "data-types"
    ]
  },
  {
    "id": 890,
    "type": "theoretical",
    "question": "BigInt 值是根据其大小为真值还是假值？",
    "options": [
      "所有 BigInt 都是真值",
      "只有正的 BigInt 才是真值",
      "0n 为假；其他所有 BigInt（包括负数）都是真值",
      "BigInt 的真值取决于严格模式"
    ],
    "correctIndex": 2,
    "explanation": "与 Number 一样，BigInt 仅在为零（0n）时为假；-1n 和所有非零值都是真值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "truthiness"
    ]
  },
  {
    "id": 891,
    "type": "theoretical",
    "question": "把 BigInt 传给 Math.max 等 Math 函数时会发生什么？",
    "options": [
      "它们会自动将其转换为 Number",
      "它们返回 BigInt 结果",
      "它们返回 NaN",
      "它们抛出 TypeError，因为 Math 只对 Number 运算"
    ],
    "correctIndex": 3,
    "explanation": "Math 对象只处理 Number：传入 BigInt 会抛出 TypeError，而不是静默转换并丢失精度。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "error-handling"
    ]
  },
  {
    "id": 892,
    "type": "theoretical",
    "question": "操作数是 BigInt 时，`%` 余数运算符如何表现？",
    "options": [
      "结果取被除数的符号，与向零截断的除法一致",
      "它总是返回正数",
      "被除数为负时它会抛出错误",
      "它返回 Number 类型的余数"
    ],
    "correctIndex": 0,
    "explanation": "BigInt 余数遵循向零截断除法：-7n % 2n 得到 -1n，与恒等式 a == (a / b) * b + a % b 一致。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "operators"
    ]
  },
  {
    "id": 893,
    "type": "theoretical",
    "question": "调用 BigInt(value) 能否从布尔值或 null 创建 BigInt？",
    "options": [
      "不允许任何强制转换",
      "BigInt(true) 是 1n，而 BigInt(null) 抛出 TypeError",
      "BigInt(null) 是 0n",
      "只有字符串和 Number 才能被转换"
    ],
    "correctIndex": 1,
    "explanation": "BigInt() 对原始值遵循 ToBigInt：布尔值转换为 1n/0n，整数值和整数字符串可转换，而 null 和 undefined 会抛出错误。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt/BigInt",
    "topics": [
      "bigint",
      "coercion"
    ]
  },
  {
    "id": 894,
    "type": "theoretical",
    "question": "用 String(big) 或模板插值转换 BigInt 会产生什么？",
    "options": [
      "Number",
      "JSON 表示",
      "不带任何 n 后缀的十进制数字原始字符串",
      "在模板字符串中抛出 TypeError"
    ],
    "correctIndex": 2,
    "explanation": "BigInt 的字符串转换结果是其十进制数字（无后缀），模板插值也应用同样的转换。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt/toString",
    "topics": [
      "bigint",
      "strings",
      "template-literals"
    ]
  },
  {
    "id": 895,
    "type": "theoretical",
    "question": "为什么 JSON.parse 对文本中非常大的整数会丢失精度？",
    "options": [
      "解析器把它们当作字符串截断",
      "大整数会自动变成 BigInt",
      "精度丢失只在有重复键时发生",
      "JSON 数字按 double 解析，因此超过 2^53 的整数会像普通 Number 一样被四舍五入"
    ],
    "correctIndex": 3,
    "explanation": "JSON.parse 生成普通 Number，因此 30 位整数文本会被四舍五入到最接近的 double；要保持精确，需要用 reviver 转换为 BigInt。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse",
    "topics": [
      "json",
      "bigint"
    ]
  },
  {
    "id": 896,
    "type": "theoretical",
    "question": "JSON.parse 的 reviver 参数为函数时起什么作用？",
    "options": [
      "自底向上地对各属性再到根节点运行，并返回每个键要存储的值",
      "解析后仅对整个文本运行一次",
      "在解析开始前过滤键",
      "完全替换 JSON.parse"
    ],
    "correctIndex": 0,
    "explanation": "reviver 会按从内到外的顺序对每个键调用，this 绑定到持有对象，其返回值替换该属性——这非常适合复原 Date。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse",
    "topics": [
      "json",
      "functions"
    ]
  },
  {
    "id": 897,
    "type": "theoretical",
    "question": "JSON.stringify 如何处理数组中的 undefined、函数和 Symbol？",
    "options": [
      "抛出错误",
      "把它们都转换为数组位置上的 null",
      "省略这些元素，使数组变短",
      "把它们转换为空字符串"
    ],
    "correctIndex": 1,
    "explanation": "在数组中，JSON 无法表示的值会变成 null 占位符，以保留长度和位置；而在对象中则会被省略。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "json",
      "arrays"
    ]
  },
  {
    "id": 898,
    "type": "theoretical",
    "question": "JSON.stringify 如何处理作为对象属性值的 undefined、函数和 Symbol？",
    "options": [
      "把它们转换为 null",
      "抛出 TypeError",
      "从输出对象中省略这些属性",
      "序列化它们的描述"
    ],
    "correctIndex": 2,
    "explanation": "值是 undefined、函数或 Symbol 的对象成员在序列化时会被完全跳过。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "json",
      "objects"
    ]
  },
  {
    "id": 899,
    "type": "theoretical",
    "question": "JSON.stringify 对 NaN、Infinity 和 -Infinity 这些数值做了什么？",
    "options": [
      "抛出 RangeError",
      "把 NaN 和 Infinity 字面写入文本",
      "把它们转换为 0",
      "把它们序列化为 null"
    ],
    "correctIndex": 3,
    "explanation": "JSON 没有非有限数字的字面量，因此 stringify 对 NaN 和两个无穷大都输出 null，与数组位置的回退一致。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "json",
      "data-types"
    ]
  },
  {
    "id": 900,
    "type": "theoretical",
    "question": "JSON.stringify 的 space 参数有什么作用？",
    "options": [
      "插入缩进（给定空格数或字符串）以提高可读性，不改变数据",
      "在键之间加填充并排序键",
      "校验输入中的空白",
      "去除字符串值开头的空格"
    ],
    "correctIndex": 0,
    "explanation": "space 参数通过缩进嵌套层级进行美化输出；数字会被限制在最多 10 个空格，字符串则原样用作缩进单位。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "json",
      "strings"
    ]
  },
  {
    "id": 901,
    "type": "theoretical",
    "question": "JSON.stringify 默认如何处理循环对象引用？",
    "options": [
      "首次之后将重复引用替换为 null",
      "抛出关于循环结构的 TypeError",
      "无限复制该结构",
      "静默省略循环属性"
    ],
    "correctIndex": 1,
    "explanation": "如果没有 replacer 处理，再次遇到祖先对象时会抛出 TypeError，因为 JSON 文本是一棵树，没有引用共享。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "json",
      "error-handling",
      "objects"
    ]
  },
  {
    "id": 902,
    "type": "theoretical",
    "question": "JSON.parse 对语法无效的 JSON 文本抛出什么错误？",
    "options": [
      "TypeError",
      "RangeError",
      "SyntaxError",
      "返回 null 而不抛错"
    ],
    "correctIndex": 2,
    "explanation": "格式错误的 JSON 文本会使 JSON.parse 抛出 SyntaxError，因此解析不可信文本的调用方通常用 try/catch 包裹。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse",
    "topics": [
      "json",
      "error-handling"
    ]
  },
  {
    "id": 903,
    "type": "theoretical",
    "question": "没有 reviver 时，Date 对象经过 JSON.stringify 和 JSON.parse 后会怎样？",
    "options": [
      "仍是 Date 实例",
      "变成时间戳数字",
      "因为 Date 不可序列化而抛出错误",
      "stringify 时变成 ISO 字符串，parse 后仍是普通字符串"
    ],
    "correctIndex": 3,
    "explanation": "Date.prototype.toJSON 输出 ISO 字符串，而 JSON.parse 不了解日期，因此复原值只是该字符串，除非 reviver 把它转换回去。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "json",
      "data-types"
    ]
  },
  {
    "id": 904,
    "type": "theoretical",
    "question": "向 JSON.stringify 传入数组作为 replacer 参数会导致什么？",
    "options": [
      "仅包含列出的属性名，并按列出顺序，在每一层对象中都如此",
      "值按这些键排序",
      "把每个列出的键解析回对象",
      "用这些字符串连接数组元素"
    ],
    "correctIndex": 0,
    "explanation": "数组 replacer 充当属性白名单：stringify 只保留这些命名的属性（按数组顺序），无论对象出现在顶层还是嵌套层级。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "json",
      "arrays",
      "objects"
    ]
  },
  {
    "id": 905,
    "type": "theoretical",
    "question": "为什么 JSON.parse 不适合用来从不可信输入计算任意 JavaScript 表达式？",
    "options": [
      "它只接受数字",
      "它只解析数据，并拒绝函数、注释和未加引号的键等 JavaScript 语法，因此不能执行代码",
      "它会执行文本，但仅限严格模式",
      "它能安全地把函数转换为字符串"
    ],
    "correctIndex": 1,
    "explanation": "JSON.parse 实现的是 JSON 数据语法，从不进行 JavaScript 求值，正因如此，与 eval 不同，它是处理不可信结构化数据的安全选择。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse",
    "topics": [
      "json",
      "security"
    ]
  },
  {
    "id": 906,
    "type": "theoretical",
    "question": "Symbol.prototype.description 对以描述创建的 Symbol 返回什么？",
    "options": [
      "总是空字符串",
      "字符串 \"Symbol(desc)\"，包括圆括号",
      "创建时传入的描述字符串；无参数创建的 Symbol 则返回 undefined",
      "一个具有相同描述的新 Symbol"
    ],
    "correctIndex": 2,
    "explanation": "description 属性公开了传给 Symbol(desc) 的文本；无参数创建的 Symbol 的描述为 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/description",
    "topics": [
      "symbols",
      "strings"
    ]
  },
  {
    "id": 907,
    "type": "theoretical",
    "question": "为什么给处理滚动的元素绑定的 touchstart 或 wheel 监听器要传 { passive: true }？",
    "options": [
      "监听器承诺永不调用 preventDefault()，因此浏览器无需等待监听器就能开始滚动",
      "监听器会在第一次触摸后自动被移除",
      "preventDefault() 会变得更强并阻止所有滚动",
      "事件不再冒泡到祖先元素"
    ],
    "correctIndex": 0,
    "explanation": "被动监听器不能取消默认行为。因此浏览器可以优化滚动，不必等待处理函数执行完毕。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/EventTarget/addEventListener",
    "topics": [
      "dom",
      "events"
    ]
  },
  {
    "id": 908,
    "type": "theoretical",
    "question": "在分发期间的事件处理函数中，event.composedPath() 返回什么？",
    "options": [
      "仅返回已注册监听器的元素",
      "事件传播路径数组，从目标向上经其祖先直至 window",
      "浏览器将执行的默认动作列表",
      "以目标为根的 DOM 树副本"
    ],
    "correctIndex": 1,
    "explanation": "composedPath() 公开事件经过的完整路径（适用时包括影子树中的节点），其第一项通常是事件目标。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Event/composedPath",
    "topics": [
      "dom",
      "events"
    ]
  },
  {
    "id": 909,
    "type": "theoretical",
    "question": "容器需要响应其中任意输入获得或失去焦点。哪对事件会冒泡，从而可以在容器上做事件委托？",
    "options": [
      "focus 和 blur",
      "仅 mouseover 和 mouseout",
      "focusin 和 focusout",
      "仅 keydown 和 keyup"
    ],
    "correctIndex": 2,
    "explanation": "focus 和 blur 不冒泡，而 focusin 和 focusout 会冒泡。因此在父元素上委托 focusin/focusout 就能收到后代的焦点变化。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Element/focusin_event",
    "topics": [
      "dom",
      "events"
    ]
  },
  {
    "id": 910,
    "type": "theoretical",
    "question": "AbortController 如何在不调用 removeEventListener 的情况下移除 DOM 事件监听器？",
    "options": [
      "把 ac.signal 设为 null，监听器就会自行注销",
      "改为对元素调用 ac.abort()",
      "用 signal 添加的监听器在页面隐藏时被移除",
      "向 addEventListener 传 { signal: ac.signal }，然后调用 ac.abort() 将其注销"
    ],
    "correctIndex": 3,
    "explanation": "signal 选项把监听器生命周期与 AbortController 绑定。终止控制器会移除所有用该 signal 注册的监听器。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortController",
    "topics": [
      "dom",
      "events"
    ]
  },
  {
    "id": 911,
    "type": "theoretical",
    "question": "stopImmediatePropagation() 与点击处理函数中的 stopPropagation() 有何区别？",
    "options": [
      "它还会阻止同一元素上的其他监听器，并阻止事件继续向祖先传播",
      "它只阻止默认行为，别无其他",
      "它把元素从文档中移除",
      "它按捕获顺序立即运行剩余监听器"
    ],
    "correctIndex": 0,
    "explanation": "stopPropagation() 仍允许当前元素上的其他监听器运行。stopImmediatePropagation() 会连这些也阻止，并停止事件继续传播。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Event/stopImmediatePropagation",
    "topics": [
      "dom",
      "events"
    ]
  },
  {
    "id": 912,
    "type": "theoretical",
    "question": "链接点击处理函数中的 event.preventDefault() 实际阻止了什么？",
    "options": [
      "所有祖先处理函数运行",
      "默认行为（例如按 href 导航），而事件仍正常继续传播",
      "处理函数本身运行",
      "元素被绘制"
    ],
    "correctIndex": 1,
    "explanation": "preventDefault() 取消该事件的浏览器默认行为，如导航或表单提交。停止传播是另一独立机制。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Event/preventDefault",
    "topics": [
      "dom",
      "events"
    ]
  },
  {
    "id": 913,
    "type": "theoretical",
    "question": "页面加载后向列表追加行。列表自身的单个点击监听器仍能处理这些新行的点击。为什么？",
    "options": [
      "addEventListener 会自动把它复制到每个新后代上",
      "新行通过原型链继承监听器",
      "新行上的点击会冒泡到列表，在那里运行委托监听器",
      "浏览器会对每一新行重放 addEventListener 调用"
    ],
    "correctIndex": 2,
    "explanation": "事件委托之所以有效，是因为冒泡把后代事件送达祖先监听器，即使元素在监听器绑定之后才创建亦然。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/EventTarget/addEventListener",
    "topics": [
      "dom",
      "events"
    ]
  },
  {
    "id": 914,
    "type": "theoretical",
    "question": "拖拽交互期间 element.setPointerCapture(pointerId) 做了什么？",
    "options": [
      "在按下指针时截取元素截图",
      "永久禁用其他所有元素的指针事件",
      "把指针坐标存入 dataset 属性",
      "把该指针后续的指针事件重定向到该元素（即使在边界之外），直到释放捕获"
    ],
    "correctIndex": 3,
    "explanation": "指针捕获让拖拽期间事件持续流向捕获元素，因此快速移出元素外也不会丢失交互。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Element/setPointerCapture",
    "topics": [
      "dom",
      "events"
    ]
  },
  {
    "id": 915,
    "type": "theoretical",
    "question": "页面中运行的任何脚本都能读取 localStorage 中保存的登录令牌。出现 XSS 漏洞后这为什么是安全隐患？",
    "options": [
      "注入的同源脚本可以读取令牌并发给攻击者，从而获得持久的账户访问权",
      "localStorage 令牌已加密，注入脚本无法使用",
      "只有服务器能读取 localStorage 值",
      "localStorage 中的令牌被脚本读取时就会过期"
    ],
    "correctIndex": 0,
    "explanation": "Web Storage 可被源内任何脚本读取。若攻击者脚本在页面中运行，它能像应用本身一样外泄已存储的令牌。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/localStorage",
    "topics": [
      "browser-storage",
      "security"
    ]
  },
  {
    "id": 916,
    "type": "theoretical",
    "question": "为什么对会话令牌而言，httpOnly Cookie 往往优于 localStorage？",
    "options": [
      "Cookie 存储在服务器上，永不离开浏览器",
      "JavaScript 无法读取 httpOnly Cookie，因此注入脚本不能直接外泄令牌值",
      "httpOnly Cookie 默认端到端加密",
      "localStorage 总是随每个请求发送令牌"
    ],
    "correctIndex": 1,
    "explanation": "httpOnly 把 Cookie 值对 document.cookie 和其他脚本 API 隐藏。浏览器仍会自动把 Cookie 附到匹配的请求上。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Document/cookie",
    "topics": [
      "browser-storage",
      "security"
    ]
  },
  {
    "id": 917,
    "type": "theoretical",
    "question": "https://evil.example 上的脚本试图为 https://app.example 调用 localStorage.getItem(\"token\")。会得到什么？",
    "options": [
      "app.example 的令牌，因为两个站点都在互联网上",
      "包含令牌的空字符串",
      "null，因为存储区按源隔离，其他源拥有自己的存储",
      "设备上存储的每个键"
    ],
    "correctIndex": 2,
    "explanation": "存储以源为作用域。在某源下写入的数据对另一源不可见，这是同源保护的一层。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/Security/Same-origin_policy",
    "topics": [
      "browser-storage",
      "security"
    ]
  },
  {
    "id": 918,
    "type": "theoretical",
    "question": "页面包含第三方分析脚本，应用把 API 令牌存放在 localStorage 中。安全风险是什么？",
    "options": [
      "第三方脚本自动得到独立的存储源",
      "令牌由一方代码设置，因此受到保护",
      "第三方脚本无法访问任何页面的存储",
      "第三方脚本以页面源权限运行，可以读取和覆盖该令牌"
    ],
    "correctIndex": 3,
    "explanation": "被包含的脚本在页面源中执行。应用存放在该源的任何存储（包括令牌和用户数据）对它们都可访问。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Storage_API",
    "topics": [
      "browser-storage",
      "security"
    ]
  },
  {
    "id": 919,
    "type": "theoretical",
    "question": "攻击者把恶意字符串存入受害者资料字段，管理员页面渲染另一用户资料时它被执行。这是什么攻击？",
    "options": [
      "存储型（二次）XSS，因为载荷持久保存在存储或数据中，并在后续渲染上下文中执行",
      "CSRF，因为存储区改变了源",
      "点击劫持，因为资料页被嵌入框架",
      "CORS 预检失败"
    ],
    "correctIndex": 0,
    "explanation": "载荷先被保存，后在为他人渲染 HTML 时执行。持久化不可信数据使最终的渲染接收端成为安全边界。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Storage/setItem",
    "topics": [
      "browser-storage",
      "security"
    ]
  },
  {
    "id": 920,
    "type": "theoretical",
    "question": "为什么在共享或借用的电脑上，localStorage 对机密而言有风险？",
    "options": [
      "浏览器关闭时值就消失，因此没有风险",
      "值未加密，且在关闭标签页后仍留在浏览器资料中，有资料或设备访问权的人可读取",
      "操作系统默认用用户密码加密 localStorage",
      "只有站点所有者能打开浏览器资料存储"
    ],
    "correctIndex": 1,
    "explanation": "localStorage 是磁盘上按源隔离的普通存储。它可能比会话存活更久，能访问同一浏览器资料的人可以查看。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/localStorage",
    "topics": [
      "browser-storage",
      "security"
    ]
  },
  {
    "id": 921,
    "type": "theoretical",
    "question": "标签页打开时，sessionStorage 能保护令牌免受 XSS 吗？",
    "options": [
      "能，sessionStorage 对页面脚本是加密的",
      "能，只有服务器能读 sessionStorage 值",
      "不能。页面脚本仍可读取 sessionStorage；在标签关闭时清除只限制暴露值的存活时间",
      "不能，主要是因为 sessionStorage 与所有源共享"
    ],
    "correctIndex": 2,
    "explanation": "在该标签页内，sessionStorage 与 localStorage 对脚本的可达性相同。它的存活期更短只降低持久化风险，不降低标签页内脚本的访问。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/sessionStorage",
    "topics": [
      "browser-storage",
      "security"
    ]
  },
  {
    "id": 922,
    "type": "theoretical",
    "question": "键从未设置时，localStorage.getItem(key) 返回什么？",
    "options": [
      "undefined",
      "空字符串",
      "抛出 ReferenceError",
      "null"
    ],
    "correctIndex": 3,
    "explanation": "getItem 对不存在的键返回 null。这与在某些 API 中读取普通对象上不存在的属性时得到的 undefined 不同。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Storage/getItem",
    "topics": [
      "browser-storage"
    ]
  },
  {
    "id": 923,
    "type": "theoretical",
    "question": "调用 localStorage.removeItem(\"theme\") 后，该源下已存储的其他键会怎样？",
    "options": [
      "保持不变；仅移除指定键",
      "该源的所有键都被清除",
      "整个存储区被重置为空",
      "仅移除排序在 \"theme\" 之后键"
    ],
    "correctIndex": 0,
    "explanation": "removeItem 存在时恰好删除一个键。clear() 才是清空该源整个存储区操作。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Storage/removeItem",
    "topics": [
      "browser-storage"
    ]
  },
  {
    "id": 924,
    "type": "theoretical",
    "question": "localStorage.clear() 移除了什么？",
    "options": [
      "localStorage 和 sessionStorage 中的每个键",
      "当前源本地存储区中的每个键，不影响 sessionStorage",
      "仅当前页面加载期间添加的键",
      "浏览器中每个源的键"
    ],
    "correctIndex": 1,
    "explanation": "clear() 清空它被调用的那个存储区。该源另一个 Web Storage 区自己的键保留不变。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Storage/clear",
    "topics": [
      "browser-storage"
    ]
  },
  {
    "id": 925,
    "type": "theoretical",
    "question": "脚本设置 localStorage 键 \"a\" 和 \"b\"，再用新值设置 \"a\"。此时的 localStorage.length 是多少？",
    "options": [
      "3，因为每次 setItem 调用都新增一个条目",
      "1，因为只有最后一个键留存",
      "2，因为覆盖已有键不会新增条目",
      "0，因为重复键会清空存储"
    ],
    "correctIndex": 2,
    "explanation": "length 统计不同键的数量。重新设置已有键会替换其值，但不会增加计数。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Storage/length",
    "topics": [
      "browser-storage"
    ]
  },
  {
    "id": 926,
    "type": "theoretical",
    "question": "关于 localStorage 生命周期，哪项说法正确？",
    "options": [
      "标签页失去焦点时数据被删除",
      "数据只存活到下一次导航",
      "数据保存在内存中，重启即丢失",
      "数据在浏览器关闭重开后仍保留，直到被删除或存储被清除"
    ],
    "correctIndex": 3,
    "explanation": "localStorage 是持久的 Web Storage 区。删除键、清除站点数据或驱逐可删掉条目，但关闭浏览器不会。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/localStorage",
    "topics": [
      "browser-storage"
    ]
  },
  {
    "id": 927,
    "type": "theoretical",
    "question": "浏览器中复制一个带有 sessionStorage 数据的标签页时，副本会怎样？",
    "options": [
      "新标签页以复制时刻的 sessionStorage 值副本起始，随后各自独立变化",
      "新标签页永远共享同一个 sessionStorage 对象",
      "复制会删除两个标签页中的 sessionStorage",
      "副本以空开始，因为 sessionStorage 从不复制"
    ],
    "correctIndex": 0,
    "explanation": "复制的标签页会以源标签页 session 存储的快照为起点。之后每个标签页各有独立存储区。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/sessionStorage",
    "topics": [
      "browser-storage"
    ]
  },
  {
    "id": 928,
    "type": "theoretical",
    "question": "在后续请求中，Cookie 与 localStorage 值的发送方式有何不同？",
    "options": [
      "localStorage 值会自动附加到每个请求上",
      "匹配的 Cookie 由浏览器自动发送，而 localStorage 值仅在脚本读取并附加时才发送",
      "Cookie 只供脚本使用，从不发送",
      "两者都附加到所有请求、所有源上"
    ],
    "correctIndex": 1,
    "explanation": "Cookie 的存在是为了随请求发送到匹配域名和路径。Web Storage 是由脚本管理的存储，除非代码发送，否则不会被发送。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Document/cookie",
    "topics": [
      "browser-storage"
    ]
  },
  {
    "id": 929,
    "type": "theoretical",
    "question": "什么时候 IndexedDB 比 Web Storage 更合适？",
    "options": [
      "只要值包含逗号",
      "任何短于十个字符的值",
      "对超出简单字符串键值存储的大量结构化数据进行异步事务访问时",
      "字符串总是需要 IndexedDB"
    ],
    "correctIndex": 2,
    "explanation": "IndexedDB 异步存储结构化记录并支持索引和事务。Web Storage 适合小字符串值，且是同步的。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/IndexedDB_API",
    "topics": [
      "browser-storage"
    ]
  },
  {
    "id": 930,
    "type": "theoretical",
    "question": "因该源存储配额超出导致 setItem 失败时会发生什么？",
    "options": [
      "它静默截断值以适应配额",
      "它删除最旧键并自动重试",
      "它自动把该区转成 IndexedDB",
      "它抛出 QuotaExceededError，该失败写入不会存下新值"
    ],
    "correctIndex": 3,
    "explanation": "Web Storage 写入可能因配额异常失败，常见是名为 QuotaExceededError 的 DOMException。代码应处理它，而不要假设写入成功。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Storage/setItem",
    "topics": [
      "browser-storage"
    ]
  },
  {
    "id": 931,
    "type": "theoretical",
    "question": "两个页面分别来自 http://shop.example 和 https://shop.example。为什么它们不共享 localStorage？",
    "options": [
      "存储按源隔离，而协议+主机+端口使它们是不同源",
      "它们共享，因为主机名相同",
      "HTTP 页面完全不能用 localStorage",
      "localStorage 按可注册域名共享"
    ],
    "correctIndex": 0,
    "explanation": "同源比较包括协议、主机和端口。不同源即使同主机名也各有独立存储区。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/Security/Same-origin_policy",
    "topics": [
      "browser-storage"
    ]
  },
  {
    "id": 932,
    "type": "theoretical",
    "question": "宽松的 CORS 策略能认证或授权跨源调用者吗？",
    "options": [
      "能，允许的 Origin 头证明调用者身份",
      "不能。CORS 仅控制浏览器脚本是否能读取响应；服务器仍须对每个请求认证和授权",
      "能，CORS 免去了会话检查的需要",
      "仅凭据型 CORS 请求才被认证"
    ],
    "correctIndex": 1,
    "explanation": "CORS 是浏览器读取策略，不是身份系统。非浏览器客户端可忽略它，因此真正的保护必须在服务端完成。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Guides/CORS",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 933,
    "type": "theoretical",
    "question": "跨源简单 POST（text/plain，无自定义头）到达不发送任何 CORS 头的服务器时会发生什么？",
    "options": [
      "浏览器像预检一样在发送前阻止该请求",
      "服务器只在预检成功后收到它",
      "请求被发送并处理，但浏览器脚本无法读取响应",
      "因为内容类型简单，所以响应体可读"
    ],
    "correctIndex": 2,
    "explanation": "简单请求跳过预检，因此即使响应不可读也可能产生副作用。防 CSRF 是另一独立关注点。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Guides/CORS",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 934,
    "type": "theoretical",
    "question": "服务器把任意请求的 Origin 反射到 Access-Control-Allow-Origin，同时发送 Access-Control-Allow-Credentials: true。为什么危险？",
    "options": [
      "源被反射时浏览器会忽略凭据",
      "反射让 Cookie 不再需要",
      "它只影响非浏览器客户端",
      "任何网站都可借受害者浏览器发起带凭据跨源请求并读取响应"
    ],
    "correctIndex": 3,
    "explanation": "对任意源回显并允许凭据，实际上让每个站点都能读取已认证响应。信任的源必须明确校验并列出。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Access-Control-Allow-Credentials",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 935,
    "type": "theoretical",
    "question": "跨源 JavaScript 能 fetch 到响应，但即便标头存在，response.headers.get(\"X-Request-Id\") 返回 null。为什么？",
    "options": [
      "除非服务器在 Access-Control-Expose-Headers 中列出 X-Request-Id，否则仅 CORS 安全列表响应头可读",
      "跨源响应头永不可读",
      "标头名必须小写才能暴露",
      "fetch() 会删除未知响应头"
    ],
    "correctIndex": 0,
    "explanation": "跨源脚本默认只能看到受限的标头集合。Access-Control-Expose-Headers 才把额外标头置为可读。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Access-Control-Expose-Headers",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 936,
    "type": "theoretical",
    "question": "共享缓存为某一个允许的源存了 CORS 响应。为什么应发送 Vary: Origin？",
    "options": [
      "Vary 让该响应完全绕过 CORS",
      "使缓存响应按 Origin 变化，不会向 CORS 策略会拒绝的不同源分发",
      "Vary 对 Access-Control-Allow-Origin 值加密",
      "Vary 只需要用于 Cookie，从不需要于 CORS"
    ],
    "correctIndex": 1,
    "explanation": "没有 Vary: Origin，缓存可能把授予某源的 Access-Control-Allow-Origin 重放给另一源。Vary 能让缓存变体键正确。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Vary",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 937,
    "type": "theoretical",
    "question": "预检响应中的 Access-Control-Max-Age 控制什么？",
    "options": [
      "Cookie 存储时长",
      "响应体最大尺寸",
      "浏览器可缓存预检结果的时长，在此期间对该源和这组 URL 跳过重复预检",
      "TLS 证书有效期"
    ],
    "correctIndex": 2,
    "explanation": "Max-Age 缓存预检结果。在有效期内，匹配请求可不经另一 OPTIONS 预检直接进行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Access-Control-Max-Age",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 938,
    "type": "theoretical",
    "question": "服务器到服务器 curl 调用能读到浏览器 fetch 读不到的 API 响应。这说明了 CORS 的什么？",
    "options": [
      "curl 绕过了认证，所以 CORS 不必要",
      "该 API 只能在无浏览器环境工作",
      "CORS 头由 curl 自动添加",
      "CORS 由浏览器为脚本读取执行，而非服务器或网络对每个 HTTP 客户端执行"
    ],
    "correctIndex": 3,
    "explanation": "非浏览器客户端不在同源策略之内。不得把 CORS 当作资源本身的保密或授权。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Guides/CORS",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 939,
    "type": "theoretical",
    "question": "https://example.com 和 https://api.example.com 是同源吗？",
    "options": [
      "否。同一可注册域名下不同主机名也是不同源",
      "是，子域名与顶级域名共享源",
      "是，只要双方用 443 端口就是同源",
      "源只看可注册域名"
    ],
    "correctIndex": 0,
    "explanation": "源精确比较协议、主机和端口。子域名是不同主机，因此跨源。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/Security/Same-origin_policy",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 940,
    "type": "theoretical",
    "question": "哪些条件使跨源请求成为“简单”请求从而可跳过预检？",
    "options": [
      "任何带 Authorization 头的 JSON 请求",
      "方法为 GET/HEAD/POST、仅安全列表头，以及 text/plain、form-urlencoded 或 multipart/form-data 之类的简单 Content-Type",
      "仅带 Content-Type 头的 PUT",
      "带自定义 X-Api-Key 头的 POST"
    ],
    "correctIndex": 1,
    "explanation": "简单请求限于安全方法与安全列表头和内容类型。超出任何一项都会触发预检处理。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Guides/CORS",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 941,
    "type": "theoretical",
    "question": "预检后，响应中的 Access-Control-Allow-Methods 告诉浏览器什么？",
    "options": [
      "服务器内部用于日志的方法",
      "需要 Cookie 的方法",
      "允许对该资源跨源请求的方法，浏览器将与预期方法比较",
      "跳过 CORS 检查的方法列表"
    ],
    "correctIndex": 2,
    "explanation": "浏览器把实际方法与预检允许方法列表比较。不在列表中的方法会通不过 CORS 检查。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Access-Control-Allow-Methods",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 942,
    "type": "theoretical",
    "question": "请求跨源需要 X-Api-Version 头。预检后必须由哪个响应头允许它？",
    "options": [
      "Access-Control-Allow-Origin 列出该头名",
      "仅 Access-Control-Expose-Headers",
      "Vary 列出 X-Api-Version",
      "Access-Control-Allow-Headers 列出 X-Api-Version"
    ],
    "correctIndex": 3,
    "explanation": "非安全列表请求头必须在预检响应 Access-Control-Allow-Headers 中命名，真实请求才能进行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Access-Control-Allow-Headers",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 943,
    "type": "theoretical",
    "question": "带凭据请求用 Authorization，预检响应发送 Access-Control-Allow-Headers: *。Authorization 被覆盖了吗？",
    "options": [
      "没有。通配符不覆盖 Authorization 头，必须显式命名",
      "覆盖了，* 在所有模式下都覆盖每个头包括 Authorization",
      "Authorization 总是安全列表头",
      "覆盖了，因为凭据模式禁用了标头检查"
    ],
    "correctIndex": 0,
    "explanation": "通配符对 Authorization 有例外。带凭据请求需要显式允许该头。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Access-Control-Allow-Headers",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 944,
    "type": "theoretical",
    "question": "来自 https://app.example.com 的无凭据跨源 fetch 要可读，Access-Control-Allow-Origin 必须包含什么？",
    "options": [
      "仅服务器主机名，不带协议",
      "* 或精确序列化源 https://app.example.com",
      "逗号分隔的每个匹配源列表",
      "页面 URL 路径附加到源上"
    ],
    "correctIndex": 1,
    "explanation": "该值是单个源匹配或无凭据读取用的通配符。序列化源包含协议、主机、端口，无尾随斜杠或路径。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Access-Control-Allow-Origin",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 945,
    "type": "theoretical",
    "question": "浏览器生成的预检 OPTIONS 请求包含什么？",
    "options": [
      "浏览器加密的实际请求体",
      "目标 API 的用户密码",
      "Origin 头加 Access-Control-Request-Method 和任何 Access-Control-Request-Headers，无请求体、无凭据",
      "目标域名的所有 Cookie"
    ],
    "correctIndex": 2,
    "explanation": "预检是浏览器检查请求。它描述预期方法和头，但不发送请求体或凭据。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Guides/CORS",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 946,
    "type": "theoretical",
    "question": "CORS 检查失败、fetch 被拒绝。JavaScript 能从该拒绝得知什么？",
    "options": [
      "服务器返回的精确 HTTP 状态",
      "服务器发送的响应体",
      "服务器是否可达",
      "仅知道发生了 TypeError；无法读取状态、正文，也不知服务器是否处理了请求"
    ],
    "correctIndex": 3,
    "explanation": "CORS 失败向脚本表现为不透明 TypeError。网络交换仍可能发生过，尤其对简单请求。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API/Using_Fetch",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 947,
    "type": "theoretical",
    "question": "程序中设断点的主要目的是什么？",
    "options": [
      "在选定行暂停执行，以便检查本地状态",
      "永久停止程序，使其再不运行",
      "自动用修复重写该源代码行",
      "把该行的变量送到生产服务器记录日志"
    ],
    "correctIndex": 0,
    "explanation": "断点暂停执行，以便在确切时刻检查变量、调用栈和控制流。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 948,
    "type": "theoretical",
    "question": "代码中有 `debugger;` 语句，但浏览器开发者工具已关闭。执行到达它时会怎样？",
    "options": [
      "程序总会以 SyntaxError 崩溃",
      "没什么特殊情况；执行正常继续",
      "执行暂停直至工具被重新打开",
      "浏览器从页面中删除该语句"
    ],
    "correctIndex": 1,
    "explanation": "没有调试器附着时，debugger 语句实际为空操作；仅当存在监听工具时才暂停。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 949,
    "type": "theoretical",
    "question": "读取堆栈跟踪时，哪一端描述最近（最深）的调用？",
    "options": [
      "底部帧，总为错误本身",
      "中间帧，由引擎随机挑选",
      "顶部帧，即错误被抛出的位置",
      "堆栈跟踪按函数名字母顺序列出"
    ],
    "correctIndex": 2,
    "explanation": "最新调用在顶部；向下读可看到哪些函数导致了抛出。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Error/stack",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 950,
    "type": "theoretical",
    "question": "你还无法复现 bug 报告后，通常最好的第一步调试是什么？",
    "options": [
      "从零重写整个模块",
      "同时添加多个推测性修复",
      "不断改变量名直到报告消失",
      "建立对该失败的最小、可靠复现"
    ],
    "correctIndex": 3,
    "explanation": "最小复现把模糊报告变成可重复的失败，可用它验证修复。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 951,
    "type": "theoretical",
    "question": "条件断点相比每次循环迭代都加日志有什么优势？",
    "options": [
      "仅当所选表达式为真时暂停，减少噪音",
      "跳过迭代加速循环执行",
      "永久移除有问题的那次迭代",
      "记录到服务器而不是浏览器"
    ],
    "correctIndex": 0,
    "explanation": "条件筛选只在有趣的那次迭代暂停，而非每次穿过循环都停。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 952,
    "type": "theoretical",
    "question": "调试器中在暂停断点处查看 Scope 面板会显示什么？",
    "options": [
      "项目的完整文件历史",
      "该位置可见的局部变量和闭包变量",
      "仅 localStorage 中存储的变量",
      "其他标签页中定义的每个函数名"
    ],
    "correctIndex": 1,
    "explanation": "作用域视图显示局部变量，以及暂停行处从外层函数作用域捕获的变量。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 953,
    "type": "theoretical",
    "question": "步过函数调用与步入函数调用有何区别？",
    "options": [
      "步过在其首行暂停；步入完全跳过它",
      "两者总在同一位置暂停",
      "步过执行整个调用并在其后暂停；步入在首行暂停",
      "在模块内部两者都不工作"
    ],
    "correctIndex": 2,
    "explanation": "步过把被调函数执行完；步入停在它的第一条语句。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 954,
    "type": "theoretical",
    "question": "排查 bug 时，在捕获的异常处暂停为什么有用？",
    "options": [
      "它使任何断点都不再需要",
      "它把每个异常转换为返回值",
      "它阻止异常被抛出",
      "它在抛出位置停下，即使有 catch 块本会隐藏该失败"
    ],
    "correctIndex": 3,
    "explanation": "在抛出处暂停可揭示导致错误的状态，然后才由 catch 块处理并隐藏它。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 955,
    "type": "theoretical",
    "question": "调试打包或转译后的代码时，source map 解决了什么问题？",
    "options": [
      "把生成代码中的位置映射回原始源码",
      "压缩页面使用的图片",
      "保存时自动运行测试",
      "免去构建步骤的需要"
    ],
    "correctIndex": 0,
    "explanation": "Source map 把生成代码位置翻译回原始文件和行，用于单步调试和堆栈跟踪。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 956,
    "type": "theoretical",
    "question": "Network 面板如何帮助调试失败的 fetch 请求？",
    "options": [
      "用修正后的请求头重写请求",
      "显示请求 URL、状态、请求头，以及响应时序和正文",
      "显示服务器的 JavaScript 调用栈",
      "自动把响应编译成 JavaScript"
    ],
    "correctIndex": 1,
    "explanation": "Network 面板记录每个请求的状态码、请求头、时序和载荷。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API/Using_Fetch",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 957,
    "type": "theoretical",
    "question": "“二分查找”调试技术是什么？",
    "options": [
      "在文件中搜索错误代码的二进制数字",
      "以两倍速度运行程序以更早触发 bug",
      "暂时禁用一半可疑代码，缩小到包含故障的那一半",
      "把每个值对半切分直至为零"
    ],
    "correctIndex": 2,
    "explanation": "每次禁用一半可疑代码把搜查空间减半，直至只剩故障部分。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 958,
    "type": "theoretical",
    "question": "日志显示值正确，但最终结果仍错。接下来应怀疑什么？",
    "options": [
      "日志总能证明整个程序正确",
      "变量在每个浏览器都静默变成不同类型",
      "只有日志的说明文本才重要",
      "日志点与最终使用之间状态被改变，或走了另一代码路径"
    ],
    "correctIndex": 3,
    "explanation": "可疑的后续修改、不同分支、不同变量都可使先前正确的日志失去意义。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/console/log",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 959,
    "type": "theoretical",
    "question": "`error.name` 通常告诉你而 `error.message` 不告诉你什么？",
    "options": [
      "错误类别，如 'TypeError' 或 'ReferenceError'",
      "面向用户的报告全文",
      "文件保存时的行号",
      "该错误已发生多少次"
    ],
    "correctIndex": 0,
    "explanation": "name 标识错误类（如 TypeError），而 message 描述此次具体失败。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Error",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 960,
    "type": "theoretical",
    "question": "你怀疑 bug 只对一个输入出现。先为该输入写会失败的自动化测试为何有利于调试，因为它：",
    "options": [
      "自动修复有故障的代码",
      "给出在排查期间保持稳定的可重复复现",
      "使阅读任何堆栈跟踪都不必要",
      "在更快的机器上运行代码"
    ],
    "correctIndex": 1,
    "explanation": "回归测试是永久、可重复的复现，可验证修复。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "debugging",
      "testing"
    ]
  },
  {
    "id": 961,
    "type": "theoretical",
    "question": "为什么加 console 输出会改变异步 bug 的时序到足以隐藏它？",
    "options": [
      "Console 输出会删除待定计时器",
      "日志会强制所有 Promise 同步 resolves",
      "日志本身耗时，可改变回调之间的竞态",
      "浏览器打开控制台时忽略计时器"
    ],
    "correctIndex": 2,
    "explanation": "日志使代码变慢并改变回调顺序，所以你在观察竞态时它可能消失。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/console",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 962,
    "type": "theoretical",
    "question": "事件处理函数内断点从不触发。可能的原因是什么？",
    "options": [
      "不能在事件处理函数内设断点",
      "处理函数在页面加载 HTML 之前已触发",
      "事件处理函数总在 Web Worker 中运行",
      "处理函数从未注册，或事件路径从未到达该元素"
    ],
    "correctIndex": 3,
    "explanation": "处理函数未被附加，或事件未到达它，它的断点就无法触发。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 963,
    "type": "theoretical",
    "question": "页面显示空白屏幕且无可见样式时，有用的首查是什么？",
    "options": [
      "打开控制台与网络信息查看错误与失败资源",
      "假设 CSS 文件完美并重写全部标记",
      "随机删除页面上的每个脚本",
      "先重启电脑再检查任何东西"
    ],
    "correctIndex": 0,
    "explanation": "控制台错误与失败网络请求是定位空白页面最快的证据。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 964,
    "type": "theoretical",
    "question": "LCP（Largest Contentful Paint，最大内容绘制）度量什么？",
    "options": [
      "所有网络请求总大小",
      "最大的可见内容元素渲染需要多久",
      "页面上的事件监听器数量",
      "浏览器已打开多久"
    ],
    "correctIndex": 1,
    "explanation": "LCP 计时最大可见内容绘制的速度，这是用户感知的关键加载指标。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/Performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 965,
    "type": "theoretical",
    "question": "CLS（Cumulative Layout Shift，累积布局偏移）度量什么？",
    "options": [
      "JavaScript 累计 CPU 时间",
      "复用的缓存图片数量",
      "加载期间可见内容意外的移动",
      "最大 DOM 节点的布局尺寸"
    ],
    "correctIndex": 2,
    "explanation": "CLS 累积页面会话期间可见元素意外跃动的距离。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/Performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 966,
    "type": "theoretical",
    "question": "回流（reflow）与重绘（repaint）的关键区别是什么？",
    "options": [
      "回流只在 Web Worker 中发生",
      "重绘总会改变 DOM 结构",
      "它们是同一确切步骤的两个名字",
      "回流重算布局几何；重绘重绘像素而未必重算布局"
    ],
    "correctIndex": 3,
    "explanation": "布局计算盒子的几何；绘制绘制像素，可在几何不变时发生。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 967,
    "type": "theoretical",
    "question": "为什么在循环中交错读取与写入 DOM 会导致布局颠簸（layout thrashing）？",
    "options": [
      "每次写入都可使布局失效，迫使下一次读取同步重算",
      "读取会删除被写入的元素",
      "写入总是免费，单独循环读取才是唯一成本",
      "浏览器无论顺序都完美批处理所有读写"
    ],
    "correctIndex": 0,
    "explanation": "写入使布局失效，因此下一次几何读取迫使同步回流，并如此重复。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 968,
    "type": "theoretical",
    "question": "对事件处理函数防抖（debounce）与节流（throttle）的主要区别是什么？",
    "options": [
      "防抖运行比事件本身更频繁",
      "防抖在事件停止一段时间后运行；节流每间隔最多运行一次",
      "节流一直等到用户永远停止滚动",
      "它们是没有行为差异的可互换名称"
    ],
    "correctIndex": 1,
    "explanation": "防抖延迟至输入稳定；节流在持续输入期间限制执行频率。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/setTimeout",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 969,
    "type": "theoretical",
    "question": "为什么懒加载很少用的功能能提升页面初始性能？",
    "options": [
      "让初始代码刻意更大更慢",
      "它免除了缓存的需要",
      "其代码在真正需要之前不会被下载或解析",
      "它保证功能在首次绘制前运行"
    ],
    "correctIndex": 2,
    "explanation": "延迟代码避免在功能被用前付出初始下载、解析、编译和执行成本。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/Performance",
    "topics": [
      "performance",
      "bundlers"
    ]
  },
  {
    "id": 970,
    "type": "theoretical",
    "question": "为什么长同步任务应拆成更小块？",
    "options": [
      "块总会在不同核上并行执行",
      "拆分免去任何测量需要",
      "浏览器拒绝运行长于一毫秒的任务",
      "任务长期阻塞主线程会延迟渲染和输入"
    ],
    "correctIndex": 3,
    "explanation": "长任务垄断主线程，延迟帧和输入；分块让浏览器在小片之间喘息。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/Performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 971,
    "type": "theoretical",
    "question": "为什么仅观察滚动的触摸与滚轮处理函数推荐用被动监听器？",
    "options": [
      "浏览器无需在滚动前等待处理函数",
      "被动监听器会收到两次事件",
      "它们会完全阻止页面滚动",
      "它们自动把处理函数节流为每秒一次"
    ],
    "correctIndex": 0,
    "explanation": "用被动监听器时，浏览器无需在你的处理函数返回前阻塞滚动。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/EventTarget/addEventListener",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 972,
    "type": "theoretical",
    "question": "为什么把重计算移到 Web Worker 有利于响应性？",
    "options": [
      "它让计算改为在服务器运行",
      "它在主线程之外运行，所以绘制和输入不受阻塞",
      "它完全免去了对结果的需求",
      "Worker 总在主线程开始前结束"
    ],
    "correctIndex": 1,
    "explanation": "主线程外工作让 UI 线程空闲，可绘制并响应输入。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Workers_API",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 973,
    "type": "theoretical",
    "question": "为什么哈希命名的静态资源常与长效缓存头一起使用？",
    "options": [
      "哈希让文件在网络上更小",
      "浏览器对哈希文件忽略缓存头",
      "内容变化时名字变化，因此缓存可安全复用旧文件",
      "它让每个资源在更新后仍可永久缓存"
    ],
    "correctIndex": 2,
    "explanation": "哈希名按内容给资源版本化，使不可变缓存在多次部署中安全。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/Performance",
    "topics": [
      "performance",
      "bundlers"
    ]
  },
  {
    "id": 974,
    "type": "theoretical",
    "question": "`performance.mark()` 和 `performance.measure()` 相比 `Date.now()` 计时有什么优势？",
    "options": [
      "它们在计时时停止事件循环",
      "它们只在 Web Worker 中工作，主线程不可用",
      "它们只返回整秒结果",
      "标记与 Performance 时间线集成，时间戳分辨率更高"
    ],
    "correctIndex": 3,
    "explanation": "Performance 标记位于高分辨率时间线上，观察者和开发者工具都可见。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Performance/mark",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 975,
    "type": "theoretical",
    "question": "用 `requestIdleCallback` 推迟非关键工作为何有用？",
    "options": [
      "它在空闲期运行工作，而不是与渲染和输入竞争",
      "它保证工作在下次绘制前运行",
      "它在解析期间同步执行工作",
      "它禁用整页的计时器"
    ],
    "correctIndex": 0,
    "explanation": "空闲回调把可选工作安排在有余力时，而不是繁忙时。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/requestIdleCallback",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 976,
    "type": "theoretical",
    "question": "不断增长的内存缓存如何同时损害性能和内存占用？",
    "options": [
      "缓存越大越快，无上限",
      "无界增长增加内存压力，并使查找和垃圾回收变慢",
      "内存压力从不影响帧率",
      "缓存持有一项以上就不再有效果"
    ],
    "correctIndex": 1,
    "explanation": "无界缓存增加内存压力，随时间减慢回收和查找。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/Performance",
    "topics": [
      "performance",
      "memory-management"
    ]
  },
  {
    "id": 977,
    "type": "theoretical",
    "question": "在 JavaScript 垃圾回收中，对象何时可被回收？",
    "options": [
      "创建后一毫秒",
      "仅页面关闭时",
      "当再无可达的根引用能到达它时",
      "每当函数返回时，即使对象仍被引用"
    ],
    "correctIndex": 2,
    "explanation": "从全局、栈变量、DOM 节点等根的可达性决定存活。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Memory_management",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 978,
    "type": "theoretical",
    "question": "标记-清除收集器首先做什么？",
    "options": [
      "删除内存中最旧的对象",
      "把每个对象复制到磁盘",
      "只标记过去一秒创建的对象",
      "标记从根可达的每个对象，再清除未标记者"
    ],
    "correctIndex": 3,
    "explanation": "标记从根追踪存活对象；清除回收所有未标记者。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Memory_management",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 979,
    "type": "theoretical",
    "question": "为什么现代引擎使用分代垃圾回收器？",
    "options": [
      "大多数对象短命，所以频繁回收年轻代廉价且幸存对象被晋升",
      "老对象每毫秒回收",
      "它免去永远回收老代的需要",
      "它只适用于数组，不适用于对象"
    ],
    "correctIndex": 0,
    "explanation": "年轻对象被频繁廉价回收；幸存者晋升到更老的代。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Memory_management",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 980,
    "type": "theoretical",
    "question": "两个对象互相循环引用，别无他物引用它们。在现代引擎中会怎样？",
    "options": [
      "因循环不可回收而永久泄漏",
      "两者同时不可达，可被回收",
      "循环总会让其中一个保持存活",
      "引擎看到循环时抛出 TypeError"
    ],
    "correctIndex": 1,
    "explanation": "不可达循环会被一并回收；已死对象间的引用不能让任何东西存活。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Memory_management",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 981,
    "type": "theoretical",
    "question": "引用对象确实被回收后，`WeakRef.prototype.deref()` 返回什么？",
    "options": [
      "字符串 'collected'",
      "对象的副本",
      "`undefined`",
      "改为抛出 ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "回收后 deref() 无可返回，得到 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/WeakRef",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 982,
    "type": "theoretical",
    "question": "`FinalizationRegistry` 主要用于什么？",
    "options": [
      "阻止对象永远被回收",
      "统计某一时刻有多少对象存在",
      "在已知时间精确同步安排清理",
      "注册在选定对象被垃圾回收时运行的清理回调"
    ],
    "correctIndex": 3,
    "explanation": "终结回调是回收后清理的提示，而非确定性生命周期钩子。",
    "mdnUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/FinalizationRegistry",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 983,
    "type": "theoretical",
    "question": "为什么 `FinalizationRegistry` 回调的时机不适合释放必须及时关闭的文件句柄？",
    "options": [
      "回收时机由引擎决定且异步，回调可能晚得多才运行或在页面生命周期内从不运行",
      "引用一放掉回调总会立即运行",
      "终结回调在对象创建前运行",
      "它们只在浏览器标签页关闭时运行"
    ],
    "correctIndex": 0,
    "explanation": "GC 时机未定，所以及时释放资源需要显式释放代码。",
    "mdnUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/FinalizationRegistry",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 984,
    "type": "theoretical",
    "question": "DOM 元素已从文档移除，但 JavaScript 变量仍引用它。内存状态如何？",
    "options": [
      "离开文档便立刻被回收",
      "在该引用仍可达时，作为游离节点保留",
      "自动再成为文档一部分",
      "移除元素总会清除对它的所有 JavaScript 引用"
    ],
    "correctIndex": 1,
    "explanation": "被移除节点只要有可达 JavaScript 引用指着它就存活。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Memory_management",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 985,
    "type": "theoretical",
    "question": "长存的单页应用中，遗忘的事件监听器如何泄漏内存？",
    "options": [
      "视图变化时监听器总被移除",
      "监听器永远无法保留任何东西",
      "处理函数的闭包只要监听器目标存活，就保持其捕获对象存活",
      "只有计时器能保留对象"
    ],
    "correctIndex": 2,
    "explanation": "已注册闭包永久保留其捕获作用域引用的内容。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Memory_management",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 986,
    "type": "theoretical",
    "question": "浏览器标签页中缓慢内存泄漏的典型症状是什么？",
    "options": [
      "堆大小瞬间降为零",
      "页面运行越久越快",
      "每次快照内存占用完全相同",
      "堆大小随时间稳步爬升，工作完成后也不趋平"
    ],
    "correctIndex": 3,
    "explanation": "在重复等价工作后堆仍稳步爬升、从不趋平，表明有垃圾被保留。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Memory_management",
    "topics": [
      "memory-management",
      "performance"
    ]
  },
  {
    "id": 987,
    "type": "theoretical",
    "question": "仅读取大数组一个元素的闭包为何仍可能保留整个数组？",
    "options": [
      "捕获变量保持其整体引用对象存活，包括整个数组",
      "闭包只复制被读的那个元素",
      "数组被捕获时隐式复制",
      "数组只保留第一个元素"
    ],
    "correctIndex": 0,
    "explanation": "捕获绑定引用整个对象，因此保留一个元素就保留其容器。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Memory_management",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 988,
    "type": "theoretical",
    "question": "把无界 `Map` 当缓存为何是内存风险？",
    "options": [
      "Map 会自动删除最旧条目",
      "条目永不被逐出，内存随每个不同键增长",
      "Map 键默认总是弱引用",
      "Map 最多只能持一个条目"
    ],
    "correctIndex": 1,
    "explanation": "强 Map 条目不会自发消失，不同于与键生命周期绑定的 WeakMap 条目。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map",
    "topics": [
      "memory-management",
      "performance"
    ]
  },
  {
    "id": 989,
    "type": "theoretical",
    "question": "把每对象元数据存入 `WeakMap` 而非普通属性，主要内存收益是什么？",
    "options": [
      "WeakMap 条目存在磁盘而非内存",
      "它允许对象不能用的原始值作键",
      "元数据可与它的对象键一同回收",
      "它让元数据可枚举以便调试"
    ],
    "correctIndex": 2,
    "explanation": "短命（ephemeron）语义让 WeakMap 值随键一同消失，防止元数据泄漏。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/WeakMap",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 990,
    "type": "theoretical",
    "question": "模块打包器为组合项目首先构建什么？",
    "options": [
      "开发者磁盘上每个文件列表",
      "生产数据库模式的副本",
      "每条页面路由的截图",
      "从入口点出发的依赖图"
    ],
    "correctIndex": 3,
    "explanation": "从每个入口递归跟随 import，构建打包器输出的完整模块图。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Client-side_tools/Overview",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 991,
    "type": "theoretical",
    "question": "打包器术语中什么是入口点？",
    "options": [
      "打包从此模块开始，其 import 被传递跟随",
      "仅生成 bundle 的第一行",
      "绕过打包器的 URL",
      "输出文件夹名称"
    ],
    "correctIndex": 0,
    "explanation": "打包从入口开始，包含从它们可达的一切。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Client-side_tools/Overview",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 992,
    "type": "theoretical",
    "question": "为何树摇（tree-shaking）对 ES 模块比转译后的 CommonJS 效果好？",
    "options": [
      "CommonJS 文件打包器无法读取",
      "静态 ES 模块导出让打包器能证明哪些导出未使用",
      "ES 模块总会被自动压缩",
      "树摇只删除 CSS 文件"
    ],
    "correctIndex": 1,
    "explanation": "ESM 实时绑定与静态导出使删除未使用导出可被证明安全。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 993,
    "type": "theoretical",
    "question": "死代码消除与树摇有何区别？",
    "options": [
      "它们是不同名称的同一操作",
      "死代码消除只在开发时运行",
      "树摇移除未使用的模块导出；死代码消除移除保留代码内部不可达的代码",
      "树摇会加入无人 import 的代码"
    ],
    "correctIndex": 2,
    "explanation": "树摇在模块之间工作；死代码消除在函数或模块体内部工作。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 994,
    "type": "theoretical",
    "question": "为何用树摇移除未用代码能提高网页性能？",
    "options": [
      "它让网络连接更快",
      "它免去了 HTTP 缓存的需要",
      "未用代码被移至服务器运行",
      "客户端下载、解析、执行更少的 JavaScript"
    ],
    "correctIndex": 3,
    "explanation": "更小的 bundle 下载解析更快，直接提升加载性能。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "bundlers",
      "performance"
    ]
  },
  {
    "id": 995,
    "type": "theoretical",
    "question": "压缩（minification）对 JavaScript 输出做了什么？",
    "options": [
      "安全缩短代码，如删除注释和多余空白",
      "加密代码使浏览器不能运行",
      "删除最难测的功能",
      "把 JavaScript 转成 HTML"
    ],
    "correctIndex": 0,
    "explanation": "压缩器删除注释和空白，并可缩短标识符而不改语义。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Client-side_tools/Overview",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 996,
    "type": "theoretical",
    "question": "为什么 source map 对生产 bundle 有价值？",
    "options": [
      "它让 bundle 下载更小",
      "开发者工具可在原始源码中单步，而非压缩代码",
      "它保证代码没有 bug",
      "它替代测试的需要"
    ],
    "correctIndex": 1,
    "explanation": "映射后的原始位置让生产堆栈跟踪和断点指向可读源码。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Client-side_tools/Overview",
    "topics": [
      "bundlers",
      "debugging"
    ]
  },
  {
    "id": 997,
    "type": "theoretical",
    "question": "为什么打包器输出如 `app.a1b2c3.js` 这类内容哈希文件名？",
    "options": [
      "哈希让文件执行更快",
      "浏览器要求哈希名才能运行脚本",
      "变化的文件得到新 URL，可激进缓存又能可靠更新",
      "它防止任何人读取文件"
    ],
    "correctIndex": 2,
    "explanation": "内容变化产生新 URL，因此长缓存期不会让用户困在旧代码上。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Client-side_tools/Overview",
    "topics": [
      "bundlers",
      "performance"
    ]
  },
  {
    "id": 998,
    "type": "theoretical",
    "question": "代码拆分（code splitting）做了什么？",
    "options": [
      "把每个函数拆成磁盘上自有文件",
      "把源码拆给几位开发者",
      "移除模块间 import",
      "将 bundle 分成可按需加载的独立块"
    ],
    "correctIndex": 3,
    "explanation": "拆分的块懒加载，让很少用的代码不进初始载荷。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Client-side_tools/Overview",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 999,
    "type": "theoretical",
    "question": "许多打包器配置中，loader 或 transform 的职责是什么？",
    "options": [
      "把非 JavaScript 资源或更新语法转换为 bundle 可包含的形式",
      "决定开发者工具主题",
      "向打包器供应商发送指标",
      "选择生产域名"
    ],
    "correctIndex": 0,
    "explanation": "Loader 把 CSS、图片或更新语法等资源转成可打包模块。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Client-side_tools/Overview",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 1000,
    "type": "theoretical",
    "question": "bundle 分析报告帮助团队决定什么？",
    "options": [
      "操作系统应使用何种字体",
      "哪些依赖和块对下载大小贡献最大",
      "加载指示器的确切颜色",
      "有多少开发者改过每文件"
    ],
    "correctIndex": 1,
    "explanation": "分析器图表把字节归因到包和块，便于以最大贡献者为裁剪目标。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Client-side_tools/Overview",
    "topics": [
      "bundlers",
      "performance"
    ]
  },
  {
    "id": 1001,
    "type": "theoretical",
    "question": "开发服务器中什么是热模块替换（HMR）？",
    "options": [
      "生产服务器无停机替换",
      "模块加热直到错误消失",
      "更新模块被替换进运行中的页面而不是整页重载，尽量保留状态",
      "每次变更都重启浏览器整个"
    ],
    "correctIndex": 2,
    "explanation": "HMR 把变更模块换入存活页面，尽量保留运行时状态。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Client-side_tools/Overview",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 1002,
    "type": "theoretical",
    "question": "动态 `import()` 的块通常何时被拉取？",
    "options": [
      "总在第一字节 HTML 到达前",
      "仅用户关闭标签页时",
      "从不被拉取；它嵌入首块中",
      "动态 import 实际执行时，而非初始加载期间"
    ],
    "correctIndex": 3,
    "explanation": "动态 import 执行时请求其块，实现按需加载。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/import",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 1003,
    "type": "theoretical",
    "question": "模块的顶层副作用为何限制树摇？",
    "options": [
      "打包器无法证明未用，必须保留可能改变可观测行为的代码",
      "副作用让导出更大",
      "有副作用的模块不能被 import",
      "树摇只作用于空文件"
    ],
    "correctIndex": 0,
    "explanation": "未知副作用可能可观测，保守打包器必须保留该模块。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 1004,
    "type": "theoretical",
    "question": "package.json 的 `sideEffects` 声明告诉打包器什么？",
    "options": [
      "该包无依赖",
      "当其导出都不被使用时，是否可安全删除 import 该模块",
      "每个导出须保留两份",
      "该包只能开发时用"
    ],
    "correctIndex": 1,
    "explanation": "sideEffects 声明断言无导出使用时删除 import 是安全的。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 1005,
    "type": "theoretical",
    "question": "配置打包器 `externals` 条目通常达成什么？",
    "options": [
      "依赖为安全下载两份",
      "该包的所有 import 成错误",
      "依赖不进 bundle 并在运行时提供，如全局变量或 URL",
      "该包被逐行树摇"
    ],
    "correctIndex": 2,
    "explanation": "externals 由页面或 CDN 在运行时提供，而非打包。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Client-side_tools/Overview",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 1006,
    "type": "theoretical",
    "question": "打包器以语法转译为主，为何可能仍包含 polyfill？",
    "options": [
      "Polyfill 是所有转译的替代",
      "语法转译会自动创建缺失内置",
      "打包器只在 HTML 文件加 polyfill",
      "转译后语法仍调用如 `Promise` 或 `Array.prototype.includes` 这类旧引擎没有的内置"
    ],
    "correctIndex": 3,
    "explanation": "转译后语法仍引用目标旧引擎可能没有的运行时内置。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Client-side_tools/Overview",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 1007,
    "type": "theoretical",
    "question": "打包器中作用域提升（scope hoisting）是什么？",
    "options": [
      "模块被合并到一作用域以便内联导入绑定，减少包装开销",
      "变量移至全局对象",
      "每个模块保留其他每模块的私有副本",
      "函数文本上提升到入口点之上"
    ],
    "correctIndex": 0,
    "explanation": "串联让打包器把模块作用域内联成一个，减少包装开销。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 1008,
    "type": "theoretical",
    "question": "团队为何在持续集成中设 bundle 大小预算？",
    "options": [
      "刻意让构建更慢",
      "让会把意外大的 JavaScript 发给用户的构建失败",
      "统计文档注释行数",
      "保证特定托管供应商"
    ],
    "correctIndex": 1,
    "explanation": "大小预算把静默膨胀变为审查员必须处理的构建失败。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Client-side_tools/Overview",
    "topics": [
      "bundlers",
      "performance"
    ]
  },
  {
    "id": 1009,
    "type": "theoretical",
    "question": "单元测试与端到端测试的主要区别是什么？",
    "options": [
      "单元测试总在真实浏览器跑，端到端从不",
      "端到端测试只查单个函数",
      "单元测试隔离地测一小片；端到端以用户方式驱动整个应用",
      "它们是同一种测试在不同时间运行"
    ],
    "correctIndex": 2,
    "explanation": "单元测试隔离一种行为；端到端像用户一样驱动组装好的应用。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1010,
    "type": "theoretical",
    "question": "测试金字塔表达什么思想？",
    "options": [
      "测试应在上线后才写",
      "端到端测试应占套件多数",
      "每种测试必须访问网络",
      "许多快速底层测试、较少集成测试、只有少数慢端到端测试"
    ],
    "correctIndex": 3,
    "explanation": "金字塔让大多数测试快速廉价，只保留少数慢测试给出全路径信心。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1011,
    "type": "theoretical",
    "question": "arrange-act-assert 模式中，“act”步骤发生什么？",
    "options": [
      "执行被测的单个动作",
      "打印所有期望值供复制",
      "删除测试数据库",
      "从生产日志收集断言"
    ],
    "correctIndex": 0,
    "explanation": "arrange 准备状态，act 执行一个动作，assert 检查结果。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1012,
    "type": "theoretical",
    "question": "为什么测试应与运行顺序无关？",
    "options": [
      "使测试能安全共享全局变量",
      "使失败指向坏掉的行为而非另一测试的残留状态",
      "顺序无关意测无需 setup",
      "它让套件可跳过断言"
    ],
    "correctIndex": 1,
    "explanation": "顺序无关意指任一失败可归因于自身测试而非共享残留。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1013,
    "type": "theoretical",
    "question": "哪种做法最直接减少由时间造成的 flaky 测试？",
    "options": [
      "不断调用真实时钟直至一致",
      "让断言更宽松",
      "注入或伪造时钟，让测试控制当前时间",
      "多跑几次直到一次通过"
    ],
    "correctIndex": 2,
    "explanation": "可控时钟把挂钟时序从被测系统行为中移除。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1014,
    "type": "theoretical",
    "question": "间谍（spy/mock）让测试能对协作者验证什么？",
    "options": [
      "其源文件的确切字节",
      "协作者哪都不 bug",
      "开发者编写时的意图",
      "它如何被调用：参数、调用次数和时机"
    ],
    "correctIndex": 3,
    "explanation": "间谍记录调用，测试可断言交互而不仅结果。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1015,
    "type": "theoretical",
    "question": "分支覆盖度量了行覆盖未度量的什么？",
    "options": [
      "条件每个路径（如 `if` 两侧）是否被执行",
      "有多少行是注释",
      "每行执行耗时",
      "覆盖行高亮的颜色"
    ],
    "correctIndex": 0,
    "explanation": "分支覆盖单独追踪条件中已取与未取的路径。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1016,
    "type": "theoretical",
    "question": "回归测试用于什么？",
    "options": [
      "仅测从未失败的代码",
      "证明先前修复的 bug 保持已修复",
      "重跑测试直到靠运气通过",
      "度量负载下网络速度"
    ],
    "correctIndex": 1,
    "explanation": "回归测试重放原始失败输入，防修复复发。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing",
      "debugging"
    ]
  },
  {
    "id": 1017,
    "type": "theoretical",
    "question": "红-绿-重构中，“红”步骤要求什么？",
    "options": [
      "测试前删除实现",
      "编辑器主题变红的测试报告",
      "描述期望行为的失败测试",
      "任何测试不存在时重构"
    ],
    "correctIndex": 2,
    "explanation": "先写失败测试，再以最少代码使其通过，再安全重构。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1018,
    "type": "theoretical",
    "question": "期望非空字符串的函数，哪种输入是经典边界情形？",
    "options": [
      "非常普通短字符串",
      "重复两遍的字符串",
      "仅从文件读到的字符串",
      "空字符串 `''`"
    ],
    "correctIndex": 3,
    "explanation": "空输入是长度检查与 null 处理最易坏处。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1019,
    "type": "theoretical",
    "question": "为什么 100% 行覆盖仍可让套件薄弱？",
    "options": [
      "行虽被执行，但无断言检查结果",
      "覆盖率只在生产统计",
      "覆盖率要求每测试都是端到端",
      "被覆盖代码永不需维护"
    ],
    "correctIndex": 0,
    "explanation": "无断言执行对所产值证明不了任何事。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1020,
    "type": "theoretical",
    "question": "什么是基于属性的测试？",
    "options": [
      "只测 CSS 文件列出的属性",
      "测试者声明一般属性，框架生成许多输入含边界情形",
      "检查对象每个属性是否可枚举",
      "把一个手写例子跑很多遍"
    ],
    "correctIndex": 1,
    "explanation": "属性推广了例子：框架搜索使所声明不变量失效的输入。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1021,
    "type": "theoretical",
    "question": "变异测试检查什么？",
    "options": [
      "代码是否会变异其输入",
      "字符串变异多快",
      "套件是否能捕获代码小人为变化如翻转比较",
      "每个变量是否用 `let` 声明"
    ],
    "correctIndex": 2,
    "explanation": "变异测试度量断言能否检测人为注入的故障。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1022,
    "type": "theoretical",
    "question": "为什么在单元测试中对缓慢或不可靠的外部服务使用测试替身？",
    "options": [
      "保证真实服务无 bug",
      "永远不用测试集成",
      "让该单元原样在生产运行",
      "隔离该单元，让测试快速、确定且聚焦其自身逻辑"
    ],
    "correctIndex": 3,
    "explanation": "替身取代缓慢或不确定的协作者，让单元测试保持隔离和稳定。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1023,
    "type": "theoretical",
    "question": "对很大的渲染输出重度依赖快照测试的主要风险是什么？",
    "options": [
      "未经审查地更新快照会放行坏输出，平凡变化也会产生巨大嘈杂差异",
      "快照比被捕获代码运行更快",
      "快照永不会变",
      "每次运行都需要真实设备"
    ],
    "correctIndex": 0,
    "explanation": "大快照在噪音中隐藏真实回归，并招致走形式的更新。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1024,
    "type": "theoretical",
    "question": "为什么测试应断言其名称所指的具体行为，而不仅仅是“不抛出”？",
    "options": [
      "具体断言使每种情况都更慢写",
      "弱断言即使返回值错误也能通过",
      "“不抛出”总是最强断言",
      "具体断言只适用于数字"
    ],
    "correctIndex": 1,
    "explanation": "断言确切期望行为能抓返回错误值，而仅不抛检查会放行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1025,
    "type": "theoretical",
    "question": "某测试连重跑几次才通过。正确应对是什么？",
    "options": [
      "不调查直接删掉测试",
      "提高重试次数直到可靠通过",
      "把不稳定性当作要诊断修复的缺陷，而不是通过结果",
      "把被测代码标为正确"
    ],
    "correctIndex": 2,
    "explanation": "不稳定性是测试或代码中的 bug；用重试掩盖只会延后失败。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing",
      "debugging"
    ]
  },
  {
    "id": 1026,
    "type": "theoretical",
    "question": "每次拉取请求都在持续集成中运行套件主要保护什么？",
    "options": [
      "它免去代码审查需要",
      "它无构建步骤部署",
      "它保证生产零 bug",
      "它在坏代码到达主分支前抓回归"
    ],
    "correctIndex": 3,
    "explanation": "CI 以全套件为门禁，在到达 main 前抓崩坏。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1027,
    "type": "theoretical",
    "question": "重构后预期行为不变、测试却失败，最可能表明什么？",
    "options": [
      "重构改了行为，或测试耦合于实现细节而非行为",
      "重构总要删除所有测试",
      "测试应自动匹配任何新输出",
      "失败证明重构被禁止"
    ],
    "correctIndex": 0,
    "explanation": "保持行为的重构应让行为测试保持绿；与内部耦合的失败需降低耦合。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1028,
    "type": "practical",
    "question": "以下代码打印什么？\n\nlet label = 42;\nlabel = \"ready\";\nconsole.log(label, typeof label);",
    "options": [
      "42 number",
      "ready string",
      "undefined undefined",
      "42 string"
    ],
    "correctIndex": 1,
    "explanation": "`let` 允许重新赋值为不同类型的值。最终值是字符串 \"ready\"，所以 typeof 报告 \"string\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let",
    "topics": [
      "variables",
      "data-types"
    ]
  },
  {
    "id": 1029,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconst settings = { retries: 1 };\nsettings.retries = 3;\nconsole.log(settings.retries, typeof settings);",
    "options": [
      "1 object",
      "TypeError",
      "3 object",
      "3 undefined"
    ],
    "correctIndex": 2,
    "explanation": "`const` 阻止重绑定 settings，而不是改变它引用的对象。retries 属性变成 3，对象类型仍为 \"object\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/const",
    "topics": [
      "variables",
      "data-types"
    ]
  },
  {
    "id": 1030,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconst limit = 3;\ntry {\n  limit = 4;\n} catch (e) {\n  console.log(e.name);\n}\nconsole.log(limit);",
    "options": [
      "TypeError then 3",
      "TypeError then 4",
      "SyntaxError then 4",
      "无输出；脚本解析失败"
    ],
    "correctIndex": 0,
    "explanation": "对 const 绑定赋值在运行时抛出 TypeError，由 catch 块报告。由于赋值失败，limit 仍为 3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/const",
    "topics": [
      "variables"
    ]
  },
  {
    "id": 1031,
    "type": "practical",
    "question": "以下代码打印什么？\n\nvar count = 1;\nvar count = 2;\nconsole.log(count);",
    "options": [
      "1",
      "SyntaxError",
      "undefined",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "同一作用域可重复 var 声明。第二条声明也赋 2，所以最终打印 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/var",
    "topics": [
      "variables"
    ]
  },
  {
    "id": 1032,
    "type": "practical",
    "question": "运行此脚本会发生什么？\n\nlet score = 1;\nlet score = 2;\nconsole.log(score);",
    "options": [
      "打印 2",
      "在任何语句执行前抛出 SyntaxError",
      "打印 1",
      "打印 undefined"
    ],
    "correctIndex": 1,
    "explanation": "同一作用域重复 let 声明是解析期 SyntaxError。解析失败时无语句运行，什么都不打印。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let",
    "topics": [
      "variables"
    ]
  },
  {
    "id": 1033,
    "type": "practical",
    "question": "运行此脚本会发生什么？\n\nconsole.log(score);\nlet score = 10;",
    "options": [
      "打印 undefined，再打印 10",
      "两次打印 10",
      "不打印任何内容，执行以 ReferenceError 停止",
      "打印 null"
    ],
    "correctIndex": 2,
    "explanation": "在 let 声明前读取 score 进入暂时性死区，求值立即抛 ReferenceError，声明行永不抵达。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let",
    "topics": [
      "variables"
    ]
  },
  {
    "id": 1034,
    "type": "practical",
    "question": "以下代码打印什么？\n\nlet mode = \"outer\";\n{\n  let mode = \"inner\";\n  console.log(mode);\n}\nconsole.log(mode);",
    "options": [
      "inner inner",
      "outer outer",
      "inner outer",
      "undefined outer"
    ],
    "correctIndex": 2,
    "explanation": "块内声明自己的 let mode，在块内遮蔽外层。块结束后外层绑定仍为 \"outer\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let",
    "topics": [
      "variables"
    ]
  },
  {
    "id": 1035,
    "type": "practical",
    "question": "以下代码打印什么？\n\nlet a = 1;\nlet b = 2;\n[a, b] = [b, a];\nconsole.log(a, b);",
    "options": [
      "1 2",
      "2 2",
      "undefined undefined",
      "2 1"
    ],
    "correctIndex": 3,
    "explanation": "解构赋值先计算右侧数组，再把元素绑定到 a 和 b。因此值互换，得到的 2 和 1。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment",
    "topics": [
      "variables"
    ]
  },
  {
    "id": 1036,
    "type": "practical",
    "question": "以下代码打印什么？\n\nlet total = 5;\ntotal += 3;\ntotal *= 2;\nconsole.log(total);",
    "options": [
      "11",
      "13",
      "16",
      "20"
    ],
    "correctIndex": 2,
    "explanation": "复合赋值顺序执行：5 += 3 得 8，再 8 *= 2 得 16。total 最终 16。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Addition_assignment",
    "topics": [
      "variables",
      "operators"
    ]
  },
  {
    "id": 1037,
    "type": "practical",
    "question": "以下代码打印什么？\n\nlet first = 2, second = first * 4, third = second + 1;\nconsole.log(first, second, third);",
    "options": [
      "2 8 9",
      "2 undefined undefined",
      "2 6 3",
      "9 9 9"
    ],
    "correctIndex": 0,
    "explanation": "声明器从左到右初始化。second 使用 first（2 * 4 = 8），third 使用 second（8 + 1 = 9）。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let",
    "topics": [
      "variables",
      "operators"
    ]
  },
  {
    "id": 1038,
    "type": "practical",
    "question": "以下代码打印什么？\n\nlet message;\nconsole.log(message, typeof message);",
    "options": [
      "null object",
      "\"\" string",
      "undefined undefined",
      "undefined string"
    ],
    "correctIndex": 2,
    "explanation": "无初始化的 let 声明把绑定初始化为 undefined。typeof undefined 是字符串 \"undefined\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let",
    "topics": [
      "variables",
      "data-types"
    ]
  },
  {
    "id": 1039,
    "type": "practical",
    "question": "以下代码打印什么？\n\nlet fruit = \"kiwi\";\nlet snack = fruit;\nsnack += \"s\";\nconsole.log(fruit, snack, fruit === snack);",
    "options": [
      "kiwis kiwis true",
      "kiwi kiwi false",
      "kiwi kiwis false",
      "undefined kiwis false"
    ],
    "correctIndex": 2,
    "explanation": "字符串是按值复制的原始值，所以给 snack 追加不会改变 fruit。两个不同字符串不严格相等。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Data_structures",
    "topics": [
      "variables",
      "data-types",
      "equality"
    ]
  },
  {
    "id": 1040,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconst left = { n: 1 };\nconst right = left;\nright.n = 9;\nconsole.log(left.n, left === right);",
    "options": [
      "1 false",
      "9 true",
      "9 false",
      "1 true"
    ],
    "correctIndex": 1,
    "explanation": "right 起初与 left 引用同一对象。通过 right 改 n 再通过 left 也可见，两绑定按身份严格相等。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Data_structures",
    "topics": [
      "variables",
      "data-types",
      "equality"
    ]
  },
  {
    "id": 1041,
    "type": "practical",
    "question": "以下代码打印什么？\n\nlet x;\nlet y = (x = 7);\nconsole.log(x, y, x === y);",
    "options": [
      "7 7 true",
      "undefined 7 false",
      "7 undefined false",
      "0 0 true"
    ],
    "correctIndex": 0,
    "explanation": "赋值是表达式，产出被赋的值。x = 7 设置 x 并产生 7，初始化 y，二者都为 7。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Assignment",
    "topics": [
      "variables",
      "operators",
      "equality"
    ]
  },
  {
    "id": 1042,
    "type": "practical",
    "question": "以下代码打印什么？\n\nlet label = \"\";\nconsole.log(label || \"untitled\", Boolean(label));",
    "options": [
      "\"\" false",
      "untitled true",
      "undefined false",
      "untitled false"
    ],
    "correctIndex": 3,
    "explanation": "空字符串为假，所以 || 选择右操作数 \"untitled\"。Boolean(\"\") 同理为 false。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Logical_OR",
    "topics": [
      "variables",
      "truthiness"
    ]
  },
  {
    "id": 1043,
    "type": "practical",
    "question": "以下代码打印什么？\n\nlet attempts = 0;\nconsole.log(attempts || \"none\", attempts ?? \"none\");",
    "options": [
      "none none",
      "0 0",
      "none 0",
      "0 none"
    ],
    "correctIndex": 2,
    "explanation": "0 为假，所以 || 落到 \"none\"，但 0 不是 nullish，所以 ?? 留下 0。打印对因此是 \"none\" 和 0。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "variables",
      "truthiness",
      "operators"
    ]
  },
  {
    "id": 1044,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconsole.log(Boolean(\"0\"), Boolean(\"false\"), Boolean(\"\"), Boolean(0n));",
    "options": [
      "true true false false",
      "false false false false",
      "true false false true",
      "true true true false"
    ],
    "correctIndex": 0,
    "explanation": "非空字符串为真，包括 \"0\" 和 \"false\"。空字符串和 BigInt 零 0n 都为假。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Truthy",
    "topics": [
      "truthiness",
      "data-types"
    ]
  },
  {
    "id": 1045,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconsole.log(!\"ready\", !\"\", !!42, !!null);",
    "options": [
      "true false false true",
      "false true true false",
      "false false true false",
      "true true false false"
    ],
    "correctIndex": 1,
    "explanation": "逻辑非对每个操作数求布尔转换的否定。\"ready\" 为真、\"\" 为假、42 为真、null 为假。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Logical_NOT",
    "topics": [
      "truthiness",
      "operators"
    ]
  },
  {
    "id": 1046,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconsole.log(Boolean([]), Boolean({}), Boolean(function () {}), Boolean(NaN));",
    "options": [
      "false false false false",
      "true true true false",
      "true true false true",
      "false true true NaN"
    ],
    "correctIndex": 1,
    "explanation": "数组、对象和函数就真值而言都是对象，即使为空也为真。NaN 是假原始值之一。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Truthy",
    "topics": [
      "truthiness",
      "data-types"
    ]
  },
  {
    "id": 1047,
    "type": "practical",
    "question": "以下代码打印什么？\n\nif (\"0\") { console.log(\"zero-string\"); } else { console.log(\"other\"); }\nif (\"\") { console.log(\"empty\"); } else { console.log(\"empty-case\"); }",
    "options": [
      "other empty",
      "zero-string empty",
      "zero-string empty-case",
      "other empty-case"
    ],
    "correctIndex": 2,
    "explanation": "字符串 \"0\" 非空因此为真，而 \"\" 为假。取走两分支是 \"zero-string\" 和 \"empty-case\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Truthy",
    "topics": [
      "truthiness",
      "coercion"
    ]
  },
  {
    "id": 1048,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconsole.log(\"\" || \"empty\", \"ready\" && \"go\", null ?? \"fallback\", 0 ?? \"fallback\");",
    "options": [
      "empty go fallback fallback",
      "\"\" ready fallback 0",
      "empty go fallback 0",
      "empty \"\" fallback fallback"
    ],
    "correctIndex": 2,
    "explanation": "|| 跳过假值 \"\"，&& 在第一操作数为真时返回第二操作数，?? 只替换 null，0 不是 nullish 所以在 ?? 下保留。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Logical_OR",
    "topics": [
      "truthiness",
      "operators"
    ]
  },
  {
    "id": 1049,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconsole.log(Number(\" \"), Boolean(\" \"), Boolean(Number(\" \")));",
    "options": [
      "0 true false",
      "NaN false false",
      "0 false false",
      "1 true true"
    ],
    "correctIndex": 0,
    "explanation": "数值转换修剪空格得 0，为假。原始单个空格字符串非空，布尔转换为 true。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Number",
    "topics": [
      "truthiness",
      "coercion",
      "data-types"
    ]
  },
  {
    "id": 1050,
    "type": "practical",
    "question": "以下代码打印什么？\n\nlet user = null;\nconsole.log(user && user.name, user || \"guest\");",
    "options": [
      "TypeError",
      "undefined guest",
      "null guest",
      "null undefined"
    ],
    "correctIndex": 2,
    "explanation": "&& 在假值 null 上短路返回 null，不计算 user.name。|| 再选真值回退字符串 \"guest\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Logical_AND",
    "topics": [
      "truthiness",
      "operators"
    ]
  },
  {
    "id": 1051,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconsole.log(Boolean(0n), Boolean(1n), Boolean(Symbol(\"x\")));",
    "options": [
      "true true true",
      "false true true",
      "false false false",
      "true false true"
    ],
    "correctIndex": 1,
    "explanation": "BigInt 零为假，任何非零 BigInt 为真。每个 Symbol 值都是真值，与描述无关。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "truthiness",
      "data-types",
      "coercion"
    ]
  },
  {
    "id": 1052,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconsole.log(1n == 1, 1n === 1, typeof 1n);",
    "options": [
      "true true number",
      "false false bigint",
      "TypeError",
      "true false bigint"
    ],
    "correctIndex": 3,
    "explanation": "松散相等按数学值比较 BigInt 与 Number，所以 1n == 1 为 true。严格相等还需要类型匹配，typeof 1n 是 \"bigint\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "equality",
      "data-types"
    ]
  },
  {
    "id": 1053,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconsole.log([5] == 5, [] == \"\", [] == 0);",
    "options": [
      "true true true",
      "true false false",
      "false true true",
      "true true false"
    ],
    "correctIndex": 0,
    "explanation": "松散相等中数组转换为字符串：[5] 变 \"5\" 再变 5，[] 变 \"\" 再变 0。因此三比较都相等。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Equality_comparisons_and_sameness",
    "topics": [
      "equality",
      "coercion",
      "data-types"
    ]
  },
  {
    "id": 1054,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconsole.log(true == \"1\", true == \"true\", false == \"0\");",
    "options": [
      "true true true",
      "false false false",
      "true false true",
      "true true false"
    ],
    "correctIndex": 2,
    "explanation": "松散相等先把布尔转换为数字。\"1\" 变 1 与 true 匹配，\"true\" 变 NaN 与任何不匹配，\"0\" 变 0 与 false 匹配。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Equality_comparisons_and_sameness",
    "topics": [
      "equality",
      "coercion"
    ]
  },
  {
    "id": 1055,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconsole.log(Object.is(+0, -0), +0 === -0, Object.is(NaN, NaN));",
    "options": [
      "false true true",
      "true true false",
      "false false true",
      "true false false"
    ],
    "correctIndex": 0,
    "explanation": "Object.is 区分 +0 与 -0，并把 NaN 视为与其自身相等。严格相等在这两操作数上刚好相反。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/is",
    "topics": [
      "equality",
      "data-types"
    ]
  },
  {
    "id": 1056,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconsole.log(\"10\" == 10, \"10\" === 10, \"10\" < 9);",
    "options": [
      "true true false",
      "false true true",
      "true false false",
      "true false true"
    ],
    "correctIndex": 2,
    "explanation": "松散相等把 \"10\" 转为数字 10，但严格相等拒绝类型不合。关系运算 < 也数值转换，10 不小于 9。",
    "mdnUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Comparison_Operators",
    "topics": [
      "equality",
      "coercion",
      "operators"
    ]
  },
  {
    "id": 1057,
    "type": "practical",
    "question": "以下代码打印什么？\n\nlet mode = \"\";\nif (!mode) { mode = \"auto\"; }\nconsole.log(mode, mode === \"\", Boolean(mode));",
    "options": [
      "\"\" true false",
      "auto false true",
      "auto true false",
      "undefined false true"
    ],
    "correctIndex": 1,
    "explanation": "空字符串为假，所以 !mode 为真赋值运行。事后 mode 为 \"auto\"，不是空字符串且为真。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Logical_NOT",
    "topics": [
      "variables",
      "truthiness",
      "equality"
    ]
  },
  {
    "id": 1058,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction f() {\n  if (true) { var msg = 'hi'; }\n  return msg;\n}\nconsole.log(f());",
    "options": [
      "ReferenceError",
      "undefined",
      "hi",
      "false"
    ],
    "correctIndex": 2,
    "explanation": "`var` 不是块作用域：声明被提升到外层函数，块内赋值，所以块后返回 msg 得到 \"hi\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/var",
    "topics": [
      "hoisting",
      "scope"
    ]
  },
  {
    "id": 1059,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction f() {\n  console.log(count);\n  var count = 7;\n  console.log(count);\n}\nf();",
    "options": [
      "undefined\\n7",
      "7\\n7",
      "ReferenceError",
      "7\\nundefined"
    ],
    "correctIndex": 0,
    "explanation": "var 绑定在函数入口创建并初始化为 undefined，赋值 7 在其单独行发生。因此首读打印 undefined，第二次打印 7。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/var",
    "topics": [
      "hoisting",
      "scope"
    ]
  },
  {
    "id": 1060,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction f() {\n  try {\n    console.log(x);\n    let x = 3;\n  } catch (e) {\n    console.log(e.name);\n  }\n}\nf();",
    "options": [
      "undefined",
      "3",
      "ReferenceError",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "let 绑定对整个函数作用域存在，但在声明执行前未初始化。更早读取是暂时性死区访问，抛 ReferenceError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let",
    "topics": [
      "hoisting",
      "scope"
    ]
  },
  {
    "id": 1061,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction f() {\n  let x = 10;\n  if (true) {\n    let x = 20;\n    console.log(x);\n  }\n  console.log(x);\n}\nf();",
    "options": [
      "10\\n20",
      "20\\n20",
      "20\\n10",
      "10\\n10"
    ],
    "correctIndex": 2,
    "explanation": "内层 let x 是独立块作用域绑定，在块内遮蔽外层 x。块后外层 let x 仍为 10。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let",
    "topics": [
      "hoisting",
      "scope"
    ]
  },
  {
    "id": 1062,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction outer() {\n  const r = helper();\n  function helper() { return 42; }\n  return r;\n}\nconsole.log(outer());",
    "options": [
      "ReferenceError",
      "undefined",
      "42",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "函数声明在外层作用域实例化时初始化，在任何语句运行之前。因此理解可在其文本行上方被调用。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/function",
    "topics": [
      "hoisting",
      "scope"
    ]
  },
  {
    "id": 1063,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction f(show) {\n  if (show) { var note = 'yes'; }\n  return note;\n}\nconsole.log(f(false));",
    "options": [
      "yes",
      "undefined",
      "ReferenceError",
      "false"
    ],
    "correctIndex": 1,
    "explanation": "var 绑定提升到函数作用域，但只有 show 为真时才赋值。show 为假时绑定保留初始 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/var",
    "topics": [
      "hoisting",
      "scope"
    ]
  },
  {
    "id": 1064,
    "type": "practical",
    "question": "以下代码打印什么？\n\ntry {\n  console.log(z);\n  const z = 5;\n} catch (e) {\n  console.log(e.name);\n}",
    "options": [
      "undefined",
      "5",
      "SyntaxError",
      "ReferenceError"
    ],
    "correctIndex": 3,
    "explanation": "const 绑定在未初始化的暂时性死区中提升到其作用域顶部。在声明行前读取它抛 ReferenceError，不同于未初始化的 var。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/const",
    "topics": [
      "hoisting",
      "scope"
    ]
  },
  {
    "id": 1065,
    "type": "practical",
    "question": "以下代码打印什么？\n\nlet label = 'outer';\nfunction f() {\n  try {\n    console.log(label);\n    let label = 'inner';\n  } catch (e) {\n    console.log(e.name);\n  }\n}\nf();\nconsole.log(label);",
    "options": [
      "inner\\ninner",
      "ReferenceError\\nouter",
      "outer\\nouter",
      "undefined\\nouter"
    ],
    "correctIndex": 1,
    "explanation": "函数自身的 let label 对整个函数作用域遮蔽外层 label，包括声明上方的读取。那次读取撞上暂时性死区，而外层 label 事后不变。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Scope",
    "topics": [
      "hoisting",
      "scope"
    ]
  },
  {
    "id": 1066,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction outer() {\n  const get = () => n;\n  const before = get();\n  var n = 5;\n  return [before, get()];\n}\nconsole.log(outer());",
    "options": [
      "[ 5, 5 ]",
      "[ undefined, undefined ]",
      "ReferenceError",
      "[ undefined, 5 ]"
    ],
    "correctIndex": 3,
    "explanation": "闭包捕获被提升的 var 绑定，起始为 undefined。赋值前调用读到 undefined，赋值后调用从同一绑定读到 5。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/var",
    "topics": [
      "hoisting",
      "closures"
    ]
  },
  {
    "id": 1067,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction outer() {\n  const get = () => x;\n  try { get(); } catch (e) { console.log(e.name); }\n  let x = 9;\n  console.log(get());\n}\nouter();",
    "options": [
      "ReferenceError\\n9",
      "undefined\\n9",
      "9\\n9",
      "ReferenceError\\nundefined"
    ],
    "correctIndex": 0,
    "explanation": "创建闭包不触碰 x，但声明执行前调用它会读取未初始化绑定并抛错。声明执行后同一闭包返回 9。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let",
    "topics": [
      "hoisting",
      "closures"
    ]
  },
  {
    "id": 1068,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction outer() {\n  const run = () => helper();\n  const early = run();\n  function helper() { return 3; }\n  return [early, run()];\n}\nconsole.log(outer());",
    "options": [
      "ReferenceError",
      "[ 3, 3 ]",
      "[ undefined, 3 ]",
      "[ 3, undefined ]"
    ],
    "correctIndex": 1,
    "explanation": "嵌套函数声明在 outer 作用域实例化时初始化，在 const run 行执行前。因此经闭包的早期调用和后续调用都抵达 helper 并返回 3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/function",
    "topics": [
      "hoisting",
      "closures"
    ]
  },
  {
    "id": 1069,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction outer() {\n  let seen;\n  const get = () => n;\n  var n = 1;\n  seen = get();\n  n = 99;\n  return [seen, get()];\n}\nconsole.log(outer());",
    "options": [
      "[ 1, 1 ]",
      "[ 99, 99 ]",
      "[ 1, 99 ]",
      "[ undefined, 99 ]"
    ],
    "correctIndex": 2,
    "explanation": "闭包在调用时读取单个被提升 var 绑定。首次调用看到 1，重新赋值后看到 99，证明它捕获的是绑定而非创建时的值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/var",
    "topics": [
      "hoisting",
      "closures"
    ]
  },
  {
    "id": 1070,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction make(v) { return () => v; }\nconst a = make('first');\nconst b = make('second');\nconsole.log(a(), b());",
    "options": [
      "second first",
      "second second",
      "first first",
      "first second"
    ],
    "correctIndex": 3,
    "explanation": "每次 make 调用创建自己的环境与参数绑定。两闭包因此在各自定义作用域保留独立的 v 值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Closures",
    "topics": [
      "closures",
      "scope"
    ]
  },
  {
    "id": 1071,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction make() {\n  let who = 'made';\n  return () => who;\n}\nconst get = make();\nfunction call(f) {\n  let who = 'called';\n  return f();\n}\nconsole.log(call(get));",
    "options": [
      "called",
      "ReferenceError",
      "made",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "闭包在 make 内定义的作用域解析 who，而非调用处作用域。尽管调用方自身有 who 变量，词法作用域仍得到 \"made\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Closures",
    "topics": [
      "closures",
      "scope"
    ]
  },
  {
    "id": 1072,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction pick() { return 'early'; }\nfunction pick() { return 'late'; }\nconsole.log(pick());",
    "options": [
      "early",
      "late",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "同一作用域的重复函数声明在实例化时被提升，后面的声明提供初始化值。因此调用 pick 运行第二个定义。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/function",
    "topics": [
      "hoisting"
    ]
  },
  {
    "id": 1073,
    "type": "practical",
    "question": "以下代码打印什么？\n\ntry {\n  console.log(typeof Widget);\n  class Widget {}\n} catch (e) {\n  console.log(e.name);\n}",
    "options": [
      "ReferenceError",
      "undefined",
      "function",
      "SyntaxError"
    ],
    "correctIndex": 0,
    "explanation": "类声明是块作用域的，像 let 一样被提升到未初始化的暂时性死区。即使 typeof 在声明求值前对这种绑定也会抛 ReferenceError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/class",
    "topics": [
      "hoisting"
    ]
  },
  {
    "id": 1074,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction sumNested(items) {\n  let total = 0;\n  for (const item of items) {\n    total += Array.isArray(item) ? sumNested(item) : item;\n  }\n  return total;\n}\nconsole.log(sumNested([1, [2, [3]], 4]));",
    "options": [
      "6",
      "10",
      "1",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "每个嵌套数组都由递归调用求和：[2, [3]] 贡献 2 + 3，加上顶层 1 和 4，共 10。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Recursion",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 1075,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction gcd(a, b) {\n  return b === 0 ? a : gcd(b, a % b);\n}\nconsole.log(gcd(48, 18));",
    "options": [
      "6",
      "3",
      "18",
      "2"
    ],
    "correctIndex": 0,
    "explanation": "欧几里得算法：gcd(48,18) -> gcd(18,12) -> gcd(12,6) -> gcd(6,0)，基情形返回 6。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Functions",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 1076,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction pow(base, exp) {\n  return exp === 0 ? 1 : base * pow(base, exp - 1);\n}\nconsole.log(pow(2, 4));",
    "options": [
      "8",
      "16",
      "4",
      "2"
    ],
    "correctIndex": 1,
    "explanation": "pow(2,4) = 2 * pow(2,3) = 2 * 2 * pow(2,2) = 2 * 2 * 2 * pow(2,1) = 16 * pow(2,0)，而 pow(2,0) 是基情形 1。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Recursion",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 1077,
    "type": "practical",
    "question": "按顺序记录了什么？\n\nfunction down(n) {\n  console.log(n);\n  if (n > 0) down(n - 1);\n}\ndown(3);",
    "options": [
      "0, 1, 2, 3",
      "3, 2, 1",
      "仅 3（然后 RangeError）",
      "3, 2, 1, 0"
    ],
    "correctIndex": 3,
    "explanation": "日志在递归调用前运行，所以值沿下行打印：3、2、1、0，此时调用停止。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Functions",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 1078,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction sumTo(n, acc = 0) {\n  return n === 0 ? acc : sumTo(n - 1, acc + n);\n}\nconsole.log(sumTo(4));",
    "options": [
      "4",
      "10",
      "24",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "累加器在各递归调用中累积 4、3、2、1：0+4+3+2+1 = 10，基情形返回它。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Recursion",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 1079,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction repeat(ch, n) {\n  return n === 0 ? \"\" : ch + repeat(ch, n - 1);\n}\nconsole.log(repeat(\"*\", 3));",
    "options": [
      "***",
      "**",
      "*",
      "3"
    ],
    "correctIndex": 0,
    "explanation": "每次调用前缀一个 \"*\" 并向 n=0 递归，结果 \"*\" + \"*\" + \"*\" + \"\" = \"***\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Recursion",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 1080,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction depth(value) {\n  if (!Array.isArray(value)) return 0;\n  return 1 + Math.max(0, ...value.map(depth));\n}\nconsole.log(depth([1, [2, [3]]]));",
    "options": [
      "2",
      "3",
      "1",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "非数组深度为 0。最内层 [3] 深度 1，[2, [3]] 为 2，外层数组为 3；Math.max 在每层选取最深分支。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Functions",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 1081,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction isPal(s) {\n  if (s.length <= 1) return true;\n  if (s[0] !== s[s.length - 1]) return false;\n  return isPal(s.slice(1, -1));\n}\nconsole.log(isPal(\"level\"), isPal(\"abc\"));",
    "options": [
      "true true",
      "true false",
      "false true",
      "false false"
    ],
    "correctIndex": 1,
    "explanation": "\"level\" 剥至 \"eve\" 再至 \"v\"，全部匹配，所以 true。\"abc\" 首步失配（a 对 c），所以 false。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Recursion",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 1082,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction find(arr, target, lo = 0, hi = arr.length - 1) {\n  if (lo > hi) return -1;\n  const mid = Math.floor((lo + hi) / 2);\n  if (arr[mid] === target) return mid;\n  return target < arr[mid]\n    ? find(arr, target, lo, mid - 1)\n    : find(arr, target, mid + 1, hi);\n}\nconsole.log(find([1, 3, 5, 7, 9], 7));",
    "options": [
      "2",
      "3",
      "4",
      "-1"
    ],
    "correctIndex": 1,
    "explanation": "第一次探测索引 2（值 5）；因 7 更大，递归在右半继续，在索引 3 找到 7。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Functions",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 1083,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction isEven(n) { return n === 0 ? true : isOdd(n - 1); }\nfunction isOdd(n) { return n === 0 ? false : isEven(n - 1); }\nconsole.log(isEven(10));",
    "options": [
      "false",
      "true",
      "undefined",
      "RangeError"
    ],
    "correctIndex": 1,
    "explanation": "两函数交替递减至 isEven(0)，其基情形为 true；每个调用方原样返回裁决，所以 isEven(10) 为 true。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Recursion",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 1084,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconst tree = {\n  value: 1,\n  children: [\n    { value: 2, children: [] },\n    { value: 3, children: [{ value: 4, children: [] }] },\n  ],\n};\nfunction sumTree(node) {\n  return node.value + node.children.reduce((sum, child) => sum + sumTree(child), 0);\n}\nconsole.log(sumTree(tree));",
    "options": [
      "10",
      "6",
      "4",
      "9"
    ],
    "correctIndex": 0,
    "explanation": "根贡献 1，左叶 2，右子树 3 + 4 = 7，共 10。每个子节点都由同一递归函数处理。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Recursion",
    "topics": [
      "recursion"
    ]
  },
  {
    "id": 1085,
    "type": "practical",
    "question": "会发生什么？\n\n\"use strict\";\nconst count = function (n) {\n  return n === 0 ? 0 : arguments.callee(n - 1);\n};\nconsole.log(count(2));",
    "options": [
      "打印 0",
      "打印 2",
      "访问 arguments.callee 时抛出 TypeError",
      "打印 undefined"
    ],
    "correctIndex": 2,
    "explanation": "严格模式下 arguments.callee 被毒化：读取它抛出 TypeError。\"use strict\" 下 via arguments.callee 的匿名函数递归技巧不可用。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Strict_mode",
    "topics": [
      "recursion",
      "strict-mode"
    ]
  },
  {
    "id": 1086,
    "type": "practical",
    "question": "会发生什么？\n\n\"use strict\";\nfunction down(n) {\n  if (n === 0) return \"stop\";\n  total = n;\n  return down(n - 1);\n}\nconsole.log(down(1));",
    "options": [
      "打印 \"stop\"",
      "打印 1",
      "对未声明 total 赋值抛出 ReferenceError",
      "打印 undefined"
    ],
    "correctIndex": 2,
    "explanation": "严格模式下第一步递归即给未声明标识符赋值会抛 ReferenceError，远在基情形前。非严格模式会静默创建全局变量。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Strict_mode",
    "topics": [
      "recursion",
      "strict-mode"
    ]
  },
  {
    "id": 1087,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction measure() {\n  \"use strict\";\n  return typeof notDeclared;\n}\nconsole.log(measure());",
    "options": [
      "\"undefined\"",
      "\"function\"",
      "Throws a ReferenceError",
      "\"object\""
    ],
    "correctIndex": 0,
    "explanation": "严格模式下对未声明标识符 typeof 仍得到 \"undefined\"，函数级指令使函数体严格，但不改变未声明名称的 typeof 行为。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Strict_mode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 1088,
    "type": "practical",
    "question": "以下代码打印什么？\n\n\"use strict\";\nconst obj = { a: 1, b: 2 };\nconsole.log(delete obj.a, delete obj.b, obj);",
    "options": [
      "true true { a: 1, b: 2 }",
      "true true {}",
      "false false {}",
      "Throws a SyntaxError"
    ],
    "correctIndex": 1,
    "explanation": "严格模式下 delete 属性是合法的，删除可配置属性时返回 true，留下空对象。（删除裸标识符则是 SyntaxError。）",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Strict_mode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 1089,
    "type": "practical",
    "question": "会发生什么？\n\n\"use strict\";\nconsole.log(0755);",
    "options": [
      "因旧八进制字面量抛出 SyntaxError",
      "打印 755",
      "打印 493",
      "以八进制转十进制形式打印 755"
    ],
    "correctIndex": 0,
    "explanation": "前导零八进制字面量在严格模式下是 SyntaxError，脚本解析失败。现代显式形式 0o755 会打印 493。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Strict_mode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 1090,
    "type": "practical",
    "question": "会发生什么？\n\n\"use strict\";\nfunction pick(a, a) { return a; }\nconsole.log(pick(1, 2));",
    "options": [
      "打印 2",
      "打印 1",
      "因参数名重复抛出 SyntaxError",
      "打印 undefined"
    ],
    "correctIndex": 2,
    "explanation": "严格模式在解析期拒绝重复参数名。非严格模式下后一参数会胜出，调用打印 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Strict_mode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 1091,
    "type": "practical",
    "question": "会发生什么？\n\n\"use strict\";\nconst config = { retries: 3 };\nwith (config) { console.log(retries); }",
    "options": [
      "打印 3",
      "打印 \"undefined\"",
      "打印 config 对象",
      "因严格模式禁止 with 而抛出 SyntaxError"
    ],
    "correctIndex": 3,
    "explanation": "with 语句在严格模式下是 SyntaxError，什么都不运行。严格模式替代是显式访问如 config.retries。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Strict_mode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 1092,
    "type": "practical",
    "question": "会发生什么？\n\n\"use strict\";\nlet implements = 5;\nconsole.log(implements);",
    "options": [
      "打印 5",
      "打印 undefined",
      "因 implements 在严格模式下是保留字而抛出 SyntaxError",
      "把变量重命名为 _implements"
    ],
    "correctIndex": 2,
    "explanation": "严格模式保留包括 implements、interface 和 package 的未来字，作绑定名使用。声明 let implements 是 SyntaxError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Strict_mode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 1093,
    "type": "practical",
    "question": "会发生什么？\n\n\"use strict\";\nlet level = 1;\nconsole.log(delete level);",
    "options": [
      "打印 true",
      "因严格模式禁止删除未限定的标识符而抛出 SyntaxError",
      "打印 false",
      "打印 1"
    ],
    "correctIndex": 1,
    "explanation": "严格模式下 delete 需要属性引用；delete level（裸标识符）在解析期是 SyntaxError，不同于合法的 delete obj.level。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Strict_mode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 1094,
    "type": "practical",
    "question": "会发生什么？\n\n\"use strict\";\nNaN = 5;\nconsole.log(NaN);",
    "options": [
      "因 NaN 是不可写全局属性在严格模式下赋值大声失败而抛出 TypeError",
      "打印 5",
      "打印 NaN",
      "以字符串打印 \"NaN\""
    ],
    "correctIndex": 0,
    "explanation": "NaN 是不可写、不可配置全局属性。非严格赋值静默无事，严格模式抛 TypeError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Strict_mode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 1095,
    "type": "practical",
    "question": "以下代码打印什么？\n\n\"use strict\";\neval(\"var hidden = 5;\");\nconsole.log(typeof hidden);",
    "options": [
      "\"number\"",
      "\"undefined\"",
      "\"object\"",
      "Throws a ReferenceError"
    ],
    "correctIndex": 1,
    "explanation": "严格 eval 在自有作用域运行，所以 var hidden 留在 eval 内，不泄漏到调用作用域。对不存在名称的 typeof 得 \"undefined\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Strict_mode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 1096,
    "type": "practical",
    "question": "以下代码打印什么？\n\n\"use strict\";\nfunction rewrite(n) {\n  arguments[0] = 99;\n  return n;\n}\nconsole.log(rewrite(1));",
    "options": [
      "99",
      "1",
      "undefined",
      "Throws a TypeError"
    ],
    "correctIndex": 1,
    "explanation": "严格模式下 arguments 与形参脱钩，所以写 arguments[0] 不改变 n。函数返回原始参数 1（非严格会返回 99）。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/arguments",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 1097,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction announce() {\n  console.log(\"start\");\n  \"use strict\";\n  ghost = 7;\n  return ghost;\n}\nconsole.log(announce());",
    "options": [
      "对 ghost 抛出 ReferenceError",
      "打印 \"start\" 再打印 7，因为迟到的指令被忽略",
      "只打印 7",
      "抛出 SyntaxError"
    ],
    "correctIndex": 1,
    "explanation": "\"use strict\" 字符串不在指令位置（其前有一语句），所以函数保持非严格。因此给 ghost 赋值会创建全局并返回 7 而不抛错。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Strict_mode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 1098,
    "type": "practical",
    "question": "会发生什么？\n\n\"use strict\";\nconst frozen = Object.freeze({ x: 1 });\nfrozen.x = 2;",
    "options": [
      "frozen.x 变为 2",
      "静默无事",
      "抛出 ReferenceError",
      "因严格模式下属性只读而抛出 TypeError"
    ],
    "correctIndex": 3,
    "explanation": "Object.freeze 让属性不可写。严格模式下对它赋值抛 TypeError，而非严格下静默失败。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Strict_mode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 1099,
    "type": "practical",
    "question": "以下代码打印什么？\n\n\"use strict\";\nfunction probe() { return this; }\nconsole.log(probe.call(null) === null);",
    "options": [
      "false",
      "true",
      "Throws a TypeError",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "严格模式下 call 精确保留所给 thisArg，所以 probe 内 this 为 null。非严格模式会把 null thisArg 替换为全局对象。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this",
    "topics": [
      "strict-mode",
      "this-binding"
    ]
  },
  {
    "id": 1100,
    "type": "practical",
    "question": "以下代码打印什么？\n\n\"use strict\";\nconst counter = {\n  n: 8,\n  make() { return () => this.n; },\n};\nconst read = counter.make();\nconsole.log(read());",
    "options": [
      "8",
      "undefined",
      "Throws a TypeError",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "箭头函数从 make() 词法捕获 this，该处 this 是 counter。即便分离后调用，仍读取 counter.n，严格模式下也打印 8。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this",
    "topics": [
      "strict-mode",
      "this-binding"
    ]
  },
  {
    "id": 1101,
    "type": "practical",
    "question": "以下代码打印什么？\nconst grand = { kind: \"grand\", greet() { return \"G:\" + this.kind; } };\nconst parent = Object.create(grand);\nparent.kind = \"parent\";\nconst child = Object.create(parent);\nconsole.log([child.greet(), Object.getPrototypeOf(child) === parent, parent.hasOwnProperty(\"kind\")].join(\"|\"));",
    "options": [
      "G:grand|true|false",
      "G:parent|true|true",
      "G:parent|false|true",
      "G:grand|false|false"
    ],
    "correctIndex": 1,
    "explanation": "child 没有 own kind，所以 greet 通过链读到 parent.kind。getPrototypeOf(child) 是 parent，kind 作为 parent 的 own 属性被赋值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain",
    "topics": [
      "prototypes",
      "inheritance"
    ]
  },
  {
    "id": 1102,
    "type": "practical",
    "question": "以下代码打印什么？\nconst grand = { v: 1 };\nconst parent = Object.create(grand);\nparent.v = 2;\nconst child = Object.create(parent);\nchild.v = 3;\ndelete child.v;\nconsole.log(child.v);",
    "options": [
      "3",
      "undefined",
      "1",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "删除 child 的 own v 露出继承自 parent 的 v（2），它遮蔽 grand.v（1）。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain",
    "topics": [
      "prototypes",
      "inheritance"
    ]
  },
  {
    "id": 1103,
    "type": "practical",
    "question": "以下代码打印什么？\nclass Animal {}\nclass Dog extends Animal {}\nclass Puppy extends Dog {}\nconst p = new Puppy();\nconsole.log([p instanceof Dog, p instanceof Animal, p instanceof Puppy].join(\",\"));",
    "options": [
      "true,true,true",
      "false,true,true",
      "true,false,true",
      "true,true,false"
    ],
    "correctIndex": 0,
    "explanation": "Puppy.prototype 经 Dog.prototype 链到 Animal.prototype，所以 Puppy 实例是三构造函数的 instanceof。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/extends",
    "topics": [
      "inheritance",
      "classes",
      "prototypes"
    ]
  },
  {
    "id": 1104,
    "type": "practical",
    "question": "以下代码打印什么？\nclass A { constructor() { this.x = 1; } }\nclass B extends A { constructor() { this.y = 2; super(); } }\ntry { new B(); } catch (e) { console.log(e.constructor.name); }",
    "options": [
      "A",
      "TypeError",
      "ReferenceError",
      "nothing"
    ],
    "correctIndex": 2,
    "explanation": "派生类中 super() 返回前不可用 this。先触碰 this.y 会抛 ReferenceError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/extends",
    "topics": [
      "inheritance",
      "classes"
    ]
  },
  {
    "id": 1105,
    "type": "practical",
    "question": "以下代码打印什么？\nclass A { greet() { return \"A\" + this.name; } }\nclass B extends A {\n  constructor(n) { super(); this.name = n; }\n  greet() { return super.greet() + \"-B\"; }\n}\nconsole.log(new B(\"rex\").greet());",
    "options": [
      "Arex",
      "Aundefined-B",
      "ReferenceError",
      "Arex-B"
    ],
    "correctIndex": 3,
    "explanation": "super.greet() 仍与 B 实例绑定的 this 运行，所以读到 this.name = \"rex\"，再追加 \"-B\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/extends",
    "topics": [
      "inheritance",
      "classes"
    ]
  },
  {
    "id": 1106,
    "type": "practical",
    "question": "以下代码打印什么？\nclass A { static who() { return \"A\"; } }\nclass B extends A {}\nconsole.log(B.hasOwnProperty(\"who\"));",
    "options": [
      "false",
      "true",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "B 不拥有 who；它因构造器继承的 B.__proto__ 为 A 而找到 who。B.who() 仍可工作。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/extends",
    "topics": [
      "inheritance",
      "classes",
      "prototypes"
    ]
  },
  {
    "id": 1107,
    "type": "practical",
    "question": "以下代码打印什么？\nclass Vault {\n  #code = 7;\n  reveal(other) { return this.#code + other.#code; }\n}\nconsole.log(new Vault().reveal(new Vault()));",
    "options": [
      "7",
      "TypeError",
      "undefined",
      "14"
    ],
    "correctIndex": 3,
    "explanation": "同一类任意实例允许用 # 访问私有字段，所以两个 #code 值（7 + 7）相加。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Using_classes",
    "topics": [
      "classes"
    ]
  },
  {
    "id": 1108,
    "type": "practical",
    "question": "以下代码打印什么？\nclass A { constructor() { this.x = 1; } run() { return this.x; } }\nconsole.log(Object.keys(new A()).join(\",\"));",
    "options": [
      "x,run",
      "run",
      "x",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "类方法以不可枚举存在于 A.prototype，而 this.x 是可枚举 own 属性，所以 Object.keys 仅 \"x\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Using_classes",
    "topics": [
      "classes",
      "prototypes"
    ]
  },
  {
    "id": 1109,
    "type": "practical",
    "question": "以下代码打印什么？\nconst o = {};\nObject.defineProperty(o, \"id\", { value: 42 });\nconsole.log(JSON.stringify(Object.getOwnPropertyDescriptor(o, \"id\")));",
    "options": [
      "{\"value\":42,\"writable\":true,\"enumerable\":true,\"configurable\":true}",
      "{\"value\":42,\"writable\":false,\"enumerable\":false,\"configurable\":false}",
      "{\"value\":42,\"enumerable\":true}",
      "{\"writable\":false}"
    ],
    "correctIndex": 1,
    "explanation": "defineProperty 省略时 writable、enumerable、configurable 默认 false，不同于普通属性赋值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty",
    "topics": [
      "property-descriptors"
    ]
  },
  {
    "id": 1110,
    "type": "practical",
    "question": "以下代码打印什么？\nconst o = { visible: 1 };\nObject.defineProperty(o, \"hidden\", { value: 2, enumerable: false });\nconsole.log([o.hidden, Object.keys(o).join(\",\")].join(\"|\"));",
    "options": [
      "2|visible",
      "undefined|visible,hidden",
      "2|visible,hidden",
      "undefined|visible"
    ],
    "correctIndex": 0,
    "explanation": "不可枚举属性仍可读 o.hidden，但 Object.keys 只列可枚举 own 键。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty",
    "topics": [
      "property-descriptors"
    ]
  },
  {
    "id": 1111,
    "type": "practical",
    "question": "以下代码打印什么？\nconst o = {};\nObject.defineProperty(o, \"x\", { value: 5, configurable: false });\ntry { Object.defineProperty(o, \"x\", { value: 6 }); } catch (e) { console.log(e.constructor.name); }\nconsole.log(o.x);",
    "options": [
      "6",
      "TypeError then 5",
      "nothing then 6",
      "SyntaxError then 5"
    ],
    "correctIndex": 1,
    "explanation": "不可配置、不可写的数据属性不能重定义为新值，所以 defineProperty 抛 TypeError，x 保持 5。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty",
    "topics": [
      "property-descriptors"
    ]
  },
  {
    "id": 1112,
    "type": "practical",
    "question": "以下代码打印什么？\nconst o = { _n: 3 };\nObject.defineProperty(o, \"double\", { get() { return this._n * 2; }, enumerable: true, configurable: true });\no._n = 4;\nconsole.log(o.double + \"|\" + Object.keys(o).includes(\"double\"));",
    "options": [
      "6|false",
      "6|true",
      "8|false",
      "8|true"
    ],
    "correctIndex": 3,
    "explanation": "getter 从当前 _n 重算（4 * 2 = 8），enumerable:true 让 \"double\" 出现在 Object.keys 中。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty",
    "topics": [
      "property-descriptors",
      "getters-setters"
    ]
  },
  {
    "id": 1113,
    "type": "practical",
    "question": "以下代码打印什么？\nconst t = {\n  _c: 0,\n  get c() { return this._c; },\n  set c(v) { this._c = v * 2; },\n  get f() { return this._c * 9 / 5 + 32; },\n};\nt.c = 10;\nconsole.log([t.c, t.f].join(\"|\"));",
    "options": [
      "10|50",
      "20|50",
      "10|68",
      "20|68"
    ],
    "correctIndex": 3,
    "explanation": "setter 把输入翻倍，所以 _c 变 20；c 读到 20，f 计算 20 * 9 / 5 + 32 = 68。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/get",
    "topics": [
      "getters-setters"
    ]
  },
  {
    "id": 1114,
    "type": "practical",
    "question": "以下代码打印什么？\nconst base = { set score(v) { this._score = v + 5; }, get score() { return this._score; } };\nconst child = Object.create(base);\nchild.score = 10;\nconsole.log(String(child._score), String(base._score), child.score);",
    "options": [
      "15 15 15",
      "undefined 15 15",
      "15 undefined 15",
      "15 undefined undefined"
    ],
    "correctIndex": 2,
    "explanation": "继承 setter 以 this === child 运行，所以 _score 建在 child 上而非 base；base._score 保持 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/set",
    "topics": [
      "getters-setters",
      "prototypes"
    ]
  },
  {
    "id": 1115,
    "type": "practical",
    "question": "以下代码打印什么？\n\"use strict\";\nconst o = { _v: 1 };\nObject.defineProperty(o, \"v\", { get() { return this._v; }, configurable: true });\ntry { o.v = 9; } catch (e) { console.log(e.constructor.name); }\nconsole.log(o.v);",
    "options": [
      "9",
      "TypeError then 1",
      "nothing then 9",
      "1"
    ],
    "correctIndex": 1,
    "explanation": "只有 getter 的访问器没有 setter，严格/模块代码下赋值抛 TypeError，存值不变。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/get",
    "topics": [
      "property-descriptors",
      "getters-setters"
    ]
  },
  {
    "id": 1116,
    "type": "practical",
    "question": "以下代码打印什么？\nclass Rect { get w() { return 4; } get area() { return this.w * 3; } }\nclass Sq extends Rect { get w() { return 10; } }\nconsole.log(new Sq().area);",
    "options": [
      "12",
      "30",
      "40",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "继承的 area getter 用 this.w，它分发到覆写的 Sq getter（10），所以 area 为 10 * 3 = 30。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/extends",
    "topics": [
      "inheritance",
      "classes",
      "getters-setters"
    ]
  },
  {
    "id": 1117,
    "type": "practical",
    "question": "以下代码打印什么？\nclass A { constructor(v) { this.v = v * 2; } }\nclass B extends A { constructor(v) { super(v + 1); } }\nconsole.log(new B(4).v);",
    "options": [
      "4",
      "8",
      "10",
      "5"
    ],
    "correctIndex": 2,
    "explanation": "B 把 v + 1 = 5 传给 super，A 构造器将其翻倍，所以 v 为 10。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/extends",
    "topics": [
      "inheritance",
      "classes"
    ]
  },
  {
    "id": 1118,
    "type": "practical",
    "question": "以下代码打印什么？\nfunction Animal(name) { this.name = name; }\nfunction Dog(name) { Animal.call(this, name); this.barks = true; }\nDog.prototype = Object.create(Animal.prototype);\nDog.prototype.constructor = Dog;\nconst d = new Dog(\"fido\");\nconsole.log([d.name, d instanceof Animal, d instanceof Dog, d.constructor === Dog].join(\"|\"));",
    "options": [
      "fido|true|false|Animal",
      "fido|false|true|Dog",
      "fido|true|true|Dog",
      "undefined|true|true|Dog"
    ],
    "correctIndex": 2,
    "explanation": "把 Dog.prototype 链到 Animal.prototype 使 Dog 实例使两种 instanceof 都通过，恢复 .constructor 使其指向 Dog。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain",
    "topics": [
      "inheritance",
      "prototypes"
    ]
  },
  {
    "id": 1119,
    "type": "practical",
    "question": "以下代码打印什么？\nclass A {}\nclass B extends A {}\nconsole.log([Object.getPrototypeOf(B.prototype) === A.prototype, Object.getPrototypeOf(B) === A].join(\"|\"));",
    "options": [
      "false|false",
      "true|false",
      "false|true",
      "true|true"
    ],
    "correctIndex": 3,
    "explanation": "类继承链接两条链：B.prototype 继承自 A.prototype，构造器 B 本身继承自 A。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/extends",
    "topics": [
      "inheritance",
      "classes",
      "prototypes"
    ]
  },
  {
    "id": 1120,
    "type": "practical",
    "question": "以下代码打印什么？\nclass A { constructor() { this.kind = \"A-kind\"; } describe() { return \"A:\" + this.kind; } }\nclass B extends A { describe() { return \"B-only\"; } }\nconsole.log(new B().describe());",
    "options": [
      "B-only",
      "A:A-kind",
      "B:A-kind",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "B 覆写 describe 不调用 super，所以仅返回 \"B-only\"，即使基类构造器仍设置 kind。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/extends",
    "topics": [
      "inheritance",
      "classes"
    ]
  },
  {
    "id": 1121,
    "type": "practical",
    "question": "以下代码打印什么？\nclass A { get val() { return 3; } }\nconst d = Object.getOwnPropertyDescriptor(A.prototype, \"val\");\nconsole.log([typeof d.get, d.enumerable, d.configurable].join(\"|\"));",
    "options": [
      "function|false|true",
      "undefined|false|true",
      "function|true|true",
      "object|false|false"
    ],
    "correctIndex": 0,
    "explanation": "类 getter 是 prototype 上的访问器描述符：get 是函数，类成员不可枚举但可配置。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyDescriptor",
    "topics": [
      "getters-setters",
      "property-descriptors",
      "classes"
    ]
  },
  {
    "id": 1122,
    "type": "practical",
    "question": "以下代码打印什么？\nconst o = {};\nObject.defineProperties(o, {\n  a: { value: 1, enumerable: true },\n  b: { value: 2, enumerable: false },\n  c: { value: 3, writable: false, enumerable: true, configurable: true },\n});\nconsole.log([o.a, o.b, o.c, Object.keys(o).join(\",\")].join(\"|\"));",
    "options": [
      "1|2|3|a,b,c",
      "1|2|3|a,c",
      "1|undefined|3|a,c",
      "1|2|3|c"
    ],
    "correctIndex": 1,
    "explanation": "三值都可读，但 b 不可枚举，所以 Object.keys 只列 a 和 c。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperties",
    "topics": [
      "property-descriptors"
    ]
  },
  {
    "id": 1123,
    "type": "practical",
    "question": "以下代码打印什么？\nlet stored = 0;\nconst o = {};\nObject.defineProperty(o, \"v\", { set(x) { stored = x + 1; }, configurable: true });\no.v = 5;\nconsole.log(stored + \"|\" + String(o.v));",
    "options": [
      "5|5",
      "5|undefined",
      "6|undefined",
      "6|6"
    ],
    "correctIndex": 2,
    "explanation": "仅 setter 的访问器把 x + 1 = 6 存入闭包变量；无 getter 定义，读 o.v 得到 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/set",
    "topics": [
      "property-descriptors",
      "getters-setters"
    ]
  },
  {
    "id": 1124,
    "type": "practical",
    "question": "以下代码打印什么？\nconst o = { n: 0, get next() { return ++this.n; }, get peek() { return this.n; } };\nconsole.log([o.next, o.next, o.peek].join(\",\"));",
    "options": [
      "0,0,0",
      "1,1,1",
      "1,2,2",
      "2,2,2"
    ],
    "correctIndex": 2,
    "explanation": "每次访问 next 都重跑 getter 并递增 n（先 1 后 2）；peek 随后读当前 n，为 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/get",
    "topics": [
      "getters-setters"
    ]
  },
  {
    "id": 1125,
    "type": "practical",
    "question": "以下代码打印什么？\nclass A { get msg() { return \"A \" + this.who; } }\nclass B extends A { get who() { return \"bee\"; } }\nconsole.log(new B().msg);",
    "options": [
      "A undefined",
      "A bee",
      "bee",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "基类 msg getter 读 this.who， 解析到 B 的覆写，返回 \"bee\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/extends",
    "topics": [
      "getters-setters",
      "inheritance",
      "classes"
    ]
  },
  {
    "id": 1126,
    "type": "practical",
    "question": "以下代码打印什么？\nconst o = { a: 1 };\nObject.preventExtensions(o);\ntry { Object.defineProperty(o, \"b\", { value: 2 }); } catch (e) { console.log(e.constructor.name); }\nconsole.log([o.b === undefined, Object.isExtensible(o)].join(\"|\"));",
    "options": [
      "TypeError then true|false",
      "nothing then false|true",
      "TypeError then false|true",
      "SyntaxError then true|false"
    ],
    "correctIndex": 0,
    "explanation": "preventExtensions 禁止新增属性，所以为 \"b\" 定义属性抛 TypeError；b 不存在，isExtensible 为 false。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/preventExtensions",
    "topics": [
      "property-descriptors"
    ]
  },
  {
    "id": 1127,
    "type": "practical",
    "question": "以下代码打印什么？\nconst o = { _v: 1, get v() { return this._v; } };\ndelete o.v;\nObject.defineProperty(o, \"v\", { value: 9, configurable: true });\nconsole.log(o.v);",
    "options": [
      "1",
      "undefined",
      "9",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "字面 getter 是可配置的，所以 delete 可删它，v 可重定义为持有 9 的普通数据属性。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty",
    "topics": [
      "getters-setters",
      "property-descriptors"
    ]
  },
  {
    "id": 1128,
    "type": "practical",
    "question": "以下代码打印什么？\nconst o = { get x() { return 1; } };\nconst d = Object.getOwnPropertyDescriptor(o, \"x\");\nconsole.log([typeof d.get, d.set === undefined, d.enumerable].join(\"|\"));",
    "options": [
      "function|true|true",
      "function|true|false",
      "undefined|true|true",
      "function|false|true"
    ],
    "correctIndex": 0,
    "explanation": "字面 getter 创建可枚举、可配置的访问器描述符，其 set 为 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyDescriptor",
    "topics": [
      "property-descriptors",
      "getters-setters"
    ]
  },
  {
    "id": 1129,
    "type": "practical",
    "question": "以下代码打印什么？\nclass A { static get kind() { return \"A-kind\"; } }\nclass B extends A {}\nconsole.log(B.kind);",
    "options": [
      "undefined",
      "TypeError",
      "B-kind",
      "A-kind"
    ],
    "correctIndex": 3,
    "explanation": "静态成员经构造器链继承，所以 B.kind 找到 A 的静态 getter。值为字符串 A-kind。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/extends",
    "topics": [
      "inheritance",
      "classes",
      "getters-setters"
    ]
  },
  {
    "id": 1130,
    "type": "practical",
    "question": "以下代码打印什么？\nconst acct = {\n  _bal: 100,\n  get bal() { return this._bal; },\n  set bal(v) { if (v < 0) throw new RangeError(\"negative\"); this._bal = v; },\n};\ntry { acct.bal = -5; } catch (e) { console.log(e.message); }\nconsole.log(acct.bal);",
    "options": [
      "-5",
      "negative then 100",
      "nothing then -5",
      "negative then -5"
    ],
    "correctIndex": 1,
    "explanation": "setter 在赋值前校验并抛 RangeError(\"negative\")；_bal 不变，所以 bal 仍读 100。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/set",
    "topics": [
      "getters-setters"
    ]
  },
  {
    "id": 1131,
    "type": "practical",
    "question": "以下代码打印什么？\nconst o = {};\nObject.defineProperty(o, \"n\", { value: 1, writable: true, configurable: false, enumerable: true });\no.n = 2;\ntry { Object.defineProperty(o, \"n\", { configurable: true }); } catch (e) { console.log(e.constructor.name); }\nconsole.log(o.n);",
    "options": [
      "1",
      "TypeError then 2",
      "nothing then 2",
      "TypeError then 1"
    ],
    "correctIndex": 1,
    "explanation": "writable:true 允许赋值为 2，但 configurable:false 禁止改变可配置性，所以重定义抛 TypeError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty",
    "topics": [
      "property-descriptors"
    ]
  },
  {
    "id": 1132,
    "type": "practical",
    "question": "以下代码打印什么？\nconst o = { m: 5 };\nObject.defineProperty(o, \"m\", { get() { return 99; }, configurable: true, enumerable: true });\nconsole.log(o.m);",
    "options": [
      "5",
      "undefined",
      "99",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "因字面属性可配置，它可从数据属性重定义为 getter 返回 99 的访问器属性。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty",
    "topics": [
      "property-descriptors",
      "getters-setters"
    ]
  },
  {
    "id": 1133,
    "type": "practical",
    "question": "以下代码打印什么？\nclass Counter {\n  constructor() { this._n = 0; }\n  set step(x) { this._n += x; }\n  get total() { return this._n; }\n}\nconst c = new Counter();\nc.step = 4;\nc.step = 1;\nconsole.log(c.total);",
    "options": [
      "4",
      "1",
      "undefined",
      "5"
    ],
    "correctIndex": 3,
    "explanation": "每次给 step 赋值都运行 setter 并加到 _n（0 + 4 + 1）；total getter 随后读到 5。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/set",
    "topics": [
      "getters-setters",
      "classes"
    ]
  },
  {
    "id": 1134,
    "type": "practical",
    "question": "以下代码打印什么？\nconst o = { p: 7 };\nconst d = Object.getOwnPropertyDescriptor(o, \"p\");\nconsole.log([d.value, d.writable, d.enumerable, d.configurable].join(\"|\"));",
    "options": [
      "7|true|true|true",
      "7|false|false|false",
      "7|true|false|true",
      "undefined|true|true|true"
    ],
    "correctIndex": 0,
    "explanation": "普通字面属性可写、可枚举、可配置——与 defineProperty 省略属性时的默认相反。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyDescriptor",
    "topics": [
      "property-descriptors"
    ]
  },
  {
    "id": 1135,
    "type": "practical",
    "question": "以下代码打印什么？\nclass A { set label(v) { this._label = \"A:\" + v; } get label() { return this._label; } }\nclass B extends A { set label(v) { super.label = v + \"!\"; } get label() { return super.label; } }\nconst b = new B();\nb.label = \"x\";\nconsole.log(b.label);",
    "options": [
      "x!",
      "A:x!",
      "A:x",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "B setter 把值变换为 \"x!\" 并以 super.label = 委托，调用 A setter，后者前缀 \"A:\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/extends",
    "topics": [
      "getters-setters",
      "inheritance",
      "classes"
    ]
  },
  {
    "id": 1136,
    "type": "practical",
    "question": "以下代码打印什么？\nconst proto = { x: 1 };\nconst child = Object.create(proto);\nconsole.log(String(Object.getOwnPropertyDescriptor(child, \"x\")) + \"|\" + child.x);",
    "options": [
      "[object Object]|1",
      "undefined|1",
      "undefined|undefined",
      "[object Object]|undefined"
    ],
    "correctIndex": 1,
    "explanation": "getOwnPropertyDescriptor 只报告 own 属性，所以对继承的 x 返回 undefined，尽管 child.x 经原型读到 1。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyDescriptor",
    "topics": [
      "property-descriptors",
      "prototypes"
    ]
  },
  {
    "id": 1137,
    "type": "practical",
    "question": "以下代码打印什么？\n\n// lib.js\nexport let count = 0;\nexport function inc() { count++; }\n// main.js\nimport { count, inc } from \"./lib.js\";\ninc();\ninc();\nconsole.log(count);",
    "options": [
      "0",
      "2",
      "undefined",
      "因 imports 是副本而抛错"
    ],
    "correctIndex": 1,
    "explanation": "命名 import 是指向导出模块的实时绑定，不是 import 时取的副本。每次 inc() 都递增同一导出的 count，所以 import 方读到 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 1138,
    "type": "practical",
    "question": "以下代码打印什么？\n\n// lib.js\nexport let step = 2;\n// main.js\nimport { step } from \"./lib.js\";\ntry { step = 99; } catch (e) { console.log(e.name); }\nconsole.log(step);",
    "options": [
      "TypeError then 2",
      "99 then 99",
      "TypeError then 99",
      "no output; SyntaxError at parse time"
    ],
    "correctIndex": 0,
    "explanation": "模块代码是严格的，import 绑定对 import 方只读：赋值抛 TypeError。导出方仍持有 2，所以最终日志打印 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/export",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 1139,
    "type": "practical",
    "question": "以下代码打印什么？\n\n// lib.js\nexport function helper() { return \"h\"; }\nexport const other = 1;\n// barrel.js\nexport { helper as util } from \"./lib.js\";\n// main.js\nimport { util } from \"./barrel.js\";\nconsole.log(util());",
    "options": [
      "undefined",
      "1",
      "h",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "barrel 模块以别名 util 再导出 helper。import util 因此得到原 helper 函数，返回 \"h\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/export",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 1140,
    "type": "practical",
    "question": "以下代码打印什么？\n\n// math.js\nexport const PI = 3;\nexport const add = (a, b) => a + b;\nexport default 9;\n// main.js\nimport * as math from \"./math.js\";\nconsole.log(Object.keys(math).join(\",\"));\nconsole.log(math.default, math.PI);",
    "options": [
      "add,PI,default then 9 3",
      "PI,default,add then 3 9",
      "PI,add then undefined 3",
      "PI,add,default then 9 3"
    ],
    "correctIndex": 3,
    "explanation": "命名空间 import 把每个导出含 default 作为命名空间对象的属性暴露。其键为 PI、add、default，math.default 为 9，math.PI 为 3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/import",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 1141,
    "type": "practical",
    "question": "输出顺序是什么？\n\n// lib.js\nconsole.log(\"lib eval\");\nexport const x = 5;\n// main.js\nconsole.log(\"main start\");\nimport { x } from \"./lib.js\";\nconsole.log(\"main\", x);",
    "options": [
      "main start, lib eval, main 5",
      "lib eval, main start, main 5",
      "main 5, lib eval, main start",
      "lib eval, main 5, main start"
    ],
    "correctIndex": 1,
    "explanation": "依赖在 import 模块体运行前求值，与 import 声明在文件中的位置无关。所以 lib 先日志，然后 main start，再 main 5。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 1142,
    "type": "practical",
    "question": "以下代码打印什么？（main.js 只 import \"./a.js\"）\n\n// a.js\nimport { b } from \"./b.js\";\nconsole.log(\"a eval\");\nexport function a() { return \"A\"; }\nconsole.log(\"a calls\", b());\n// b.js\nimport { a } from \"./a.js\";\nconsole.log(\"b eval\");\nexport function b() { return \"B+\" + a(); }",
    "options": [
      "a eval, b eval, a calls B+A",
      "b eval, a eval, a calls B+A",
      "b eval, a eval, then TypeError",
      "a calls B+A, a eval, b eval"
    ],
    "correctIndex": 1,
    "explanation": "因 a 依赖 b，循环图先求值 b，被提升的函数声明已初始化，所以 a 求值后 b() 可调 a()。输出：b eval、a eval、a calls B+A。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 1143,
    "type": "practical",
    "question": "以下代码打印什么？\n\n// lib.js\nexport default { v: 5 };\n// main.js\nimport cfg from \"./lib.js\";\ncfg.v++;\nconsole.log(cfg.v);",
    "options": [
      "5",
      "6",
      "TypeError",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "默认导出就是该对象。重绑 import 名会抛错，但改变导出对象的属性允许，所以 v 变 6。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/export",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 1144,
    "type": "practical",
    "question": "以下代码打印什么？\n\n// lib.js\nexport const a = 3;\nexport const b = 4;\n// main.js\nimport { a as x, b as y } from \"./lib.js\";\nconsole.log(x + y);",
    "options": [
      "34",
      "undefined",
      "7",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "`as` 子句只重命名本地绑定；导出值不变。x 为 3，y 为 4，所以和 7。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/import",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 1145,
    "type": "practical",
    "question": "输出顺序是什么？\n\n// lib.js\nexport const value = 7;\n// main.js\nconsole.log(\"sync\");\nimport(\"./lib.js\").then((m) => console.log(m.value));",
    "options": [
      "7 then sync",
      "nothing; dynamic import is syntax-only",
      "sync then undefined",
      "sync then 7"
    ],
    "correctIndex": 3,
    "explanation": "动态 import() 返回 Promise，所以 .then 回调在当前同步代码后异步运行。\"sync\" 先打印，再打印加载模块值 7。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/import",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 1146,
    "type": "practical",
    "question": "以下代码打印什么？\n\n// lib.js\nexport const data = await Promise.resolve(42);\n// main.js\nimport { data } from \"./lib.js\";\nconsole.log(data);",
    "options": [
      "undefined",
      "Promise 对象",
      "42",
      "SyntaxError"
    ],
    "correctIndex": 2,
    "explanation": "模块支持顶层 await。导出模块在 await 的 Promise 结算后才完成求值，所以 import 方看到解析值 42。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/import",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 1147,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconsole.log(new URL(\"./x.js\", import.meta.url).pathname.endsWith(\"x.js\"), typeof import.meta.url);",
    "options": [
      "false string",
      "true string",
      "true object",
      "仅在模块外抛 ReferenceError"
    ],
    "correctIndex": 1,
    "explanation": "import.meta.url 是当前模块绝对 URL 字符串，所以以它为基解析 \"./x.js\" 得到以 x.js 结尾的 pathname，其 typeof 为 \"string\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/import.meta",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 1148,
    "type": "practical",
    "question": "以下代码打印什么？\n\n// lib.js\nexport default 9;\nexport const n = 1;\n// barrel.js\nexport * from \"./lib.js\";\n// main.js\nimport * as ns from \"./barrel.js\";\nconsole.log(ns.default, ns.n);",
    "options": [
      "9 1",
      "undefined 1",
      "9 undefined",
      "undefined undefined"
    ],
    "correctIndex": 1,
    "explanation": "`export *` 再导出命名导出，从不导出默认。barrel 命名空间因此 n 为 1，无 default 属性，读作 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/export",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 1149,
    "type": "practical",
    "question": "运行此代码会发生什么？\n\n// lib.js\nexport const present = 1;\n// main.js\nconsole.log(\"before\");\nimport { missing } from \"./lib.js\";\nconsole.log(\"after\", missing);",
    "options": [
      "打印 before，再打印 undefined",
      "打印 before，再打印 after undefined",
      "不打印任何内容；链接失败，抛关于缺失导出的 SyntaxError",
      "打印 before，再打印 after 1"
    ],
    "correctIndex": 2,
    "explanation": "import 模块未提供的名称是链接期 SyntaxError。模块图从不实例化，连 \"before\" 日志都不运行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/import",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 1150,
    "type": "practical",
    "question": "以下代码打印什么？\n\n// lib.js\nconsole.log(\"eval once\");\nexport const v = 1;\n// barrel.js\nexport * from \"./lib.js\";\n// main.js\nimport { v } from \"./lib.js\";\nimport { v as v2 } from \"./barrel.js\";\nconsole.log(v + v2);",
    "options": [
      "eval once printed twice, then 2",
      "eval once printed once, then 2",
      "eval once printed twice, then 1",
      "nothing; duplicate import of v is an error"
    ],
    "correctIndex": 1,
    "explanation": "模块按 URL 只求值一次；barrel 仅再导出同一实例。两 import 读同一 v，日志出现一次，打印 1 + 1 即 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 1151,
    "type": "practical",
    "question": "以下代码打印什么？\n\n// lib.js\nexport default function greet() { return \"hi\"; }\nexport const name = \"ignored-name\";\n// main.js\nimport greet from \"./lib.js\";\nconsole.log(greet());",
    "options": [
      "ignored-name",
      "undefined",
      "TypeError: greet is not a function",
      "hi"
    ],
    "correctIndex": 3,
    "explanation": "默认 import 绑定到默认导出，与所选本地名无关。greet 是导出的函数，调用它返回 \"hi\"；命名导出 name 与此无关。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/import",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 1152,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconst chars = [...\"a😀b\"];\nconsole.log(chars.length, chars.join(\"|\"));",
    "options": [
      "4 a|?|?|b",
      "3 a|d83d|b",
      "2 a😀|b",
      "3 a|😀|b"
    ],
    "correctIndex": 3,
    "explanation": "字符串迭代按 Unicode 码点而非 UTF-16 码元。emoji 是单个码点，所以展开有三元素：a、emoji、b。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for...of",
    "topics": [
      "iterators"
    ]
  },
  {
    "id": 1153,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconst custom = {\n  [Symbol.iterator]() {\n    const vals = [10, 20];\n    let i = 0;\n    return { next() { return i < vals.length ? { value: vals[i++], done: false } : { value: undefined, done: true }; } };\n  }\n};\nlet sum = 0;\nfor (const v of custom) sum += v;\nconsole.log(sum);",
    "options": [
      "10",
      "TypeError",
      "undefined",
      "30"
    ],
    "correctIndex": 3,
    "explanation": "for...of 调用 Symbol.iterator 方法取迭代器，然后反复调用 next() 直至 done 为真。它先后产 10、20，所以 sum 为 30。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/iterator",
    "topics": [
      "iterators"
    ]
  },
  {
    "id": 1154,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconst it = [5, 6][Symbol.iterator]();\nconsole.log(JSON.stringify(it.next()));\nconsole.log(JSON.stringify(it.next()));\nconsole.log(JSON.stringify(it.next()).length > 0, it.next().done);",
    "options": [
      "{\"value\":5,\"done\":false}, {\"value\":6,\"done\":false}, true true",
      "{\"value\":6,\"done\":false}, {\"value\":5,\"done\":false}, true true",
      "{\"value\":5,\"done\":false}, {\"value\":6,\"done\":false}, true false",
      "抛错，因为数组迭代器不可调用"
    ],
    "correctIndex": 0,
    "explanation": "数组迭代器以 done:false 返回每个元素，耗尽后报告 done:true（无 value 属性）。第四次 next() 也报告 done:true。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/@@iterator",
    "topics": [
      "iterators"
    ]
  },
  {
    "id": 1155,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconst cleaned = {\n  [Symbol.iterator]() {\n    let i = 0;\n    return {\n      next() { return { value: ++i, done: false }; },\n      return() { console.log(\"cleanup called\"); return { done: true }; }\n    };\n  }\n};\nfor (const v of cleaned) { if (v === 2) break; }\nconsole.log(\"after loop\");",
    "options": [
      "先 cleanup called，再 after loop",
      "仅 after loop",
      "仅 cleanup called",
      "无限循环 TypeError"
    ],
    "correctIndex": 0,
    "explanation": "用 break 提前离开 for...of 执行 IteratorClose，存在时调用迭代器的 return() 方法。所以 cleanup 在 \"after loop\" 打印前运行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Iterator",
    "topics": [
      "iterators"
    ]
  },
  {
    "id": 1156,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconsole.log(Array.from(new Set([1, 1, 2]), (x) => x * 10).join(\",\"));",
    "options": [
      "10,10,20",
      "1,2,10",
      "10,20",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Set 先去重为 1、2，Array.from 消费任何可迭代对象，对每个元素应用映射函数。结果 [10, 20]，连接为 \"10,20\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/from",
    "topics": [
      "iterators"
    ]
  },
  {
    "id": 1157,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconsole.log(JSON.stringify([...new Map([[\"a\", 1]])]));",
    "options": [
      "{\"a\":1}",
      "[[\"a\",1]]",
      "[\"a\"]",
      "TypeError: Map is not iterable"
    ],
    "correctIndex": 1,
    "explanation": "Map 按 [key, value] 条目数组可迭代。展开单条目 Map 得 [[\"a\", 1]]，字符串化正如所示。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map/@@iterator",
    "topics": [
      "iterators"
    ]
  },
  {
    "id": 1158,
    "type": "practical",
    "question": "以下代码打印什么？\n\ntry {\n  for (const x of { a: 1 }) console.log(x);\n} catch (e) {\n  console.log(e.name);\n}",
    "options": [
      "a",
      "1",
      "无输出",
      "TypeError"
    ],
    "correctIndex": 3,
    "explanation": "普通对象不可迭代：没有 Symbol.iterator 方法。对它用 for...of 抛 TypeError，由 catch 块报告。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for...of",
    "topics": [
      "iterators"
    ]
  },
  {
    "id": 1159,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconst [a, b] = \"hi\";\nconsole.log(a + b);",
    "options": [
      "hi",
      "undefined",
      "TypeError",
      "仅 h"
    ],
    "correctIndex": 0,
    "explanation": "数组解构对值使用迭代器协议。迭代 \"hi\" 先后产 h、i，绑定 a、b，所以 a + b 是 \"hi\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "iterators"
    ]
  },
  {
    "id": 1160,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconst it = [9][Symbol.iterator]();\nconsole.log(it[Symbol.iterator]() === it);",
    "options": [
      "false",
      "true",
      "TypeError",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "内建迭代器本身也可迭代：其 Symbol.iterator 方法返回同一迭代器对象。这就是迭代器可直接传给 for...of 或展开的原因。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/iterator",
    "topics": [
      "iterators"
    ]
  },
  {
    "id": 1161,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconst sparse = [1, , 3];\nconsole.log([...sparse].join(\"-\"));",
    "options": [
      "1-3",
      "1--3",
      "1-undefined-3",
      "13"
    ],
    "correctIndex": 1,
    "explanation": "数组迭代访问每个索引，空洞产 undefined。展开得 [1, undefined, 3]，join 把 undefined 渲染为空字段：\"1--3\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/@@iterator",
    "topics": [
      "iterators"
    ]
  },
  {
    "id": 1162,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconst m = new Map([[\"x\", 1], [\"y\", 2]]);\nlet keys = \"\";\nfor (const k of m.keys()) keys += k;\nconsole.log(keys);",
    "options": [
      "xy",
      "x1y2",
      "1",
      "TypeError: keys() is not iterable"
    ],
    "correctIndex": 0,
    "explanation": "m.keys() 返回按插入序键的 MapIterator，for...of 消费它。累积 x 再 y 得 \"xy\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map/keys",
    "topics": [
      "iterators"
    ]
  },
  {
    "id": 1163,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconst reusable = {\n  values: [1, 2],\n  [Symbol.iterator]() {\n    let i = 0;\n    const v = this.values;\n    return { next() { return i < v.length ? { value: v[i++], done: false } : { done: true }; } };\n  }\n};\nconsole.log([...reusable].join(\"\"), [...reusable].join(\"\"));",
    "options": [
      "12（第一次）然后无",
      "12 12",
      "undefined undefined",
      "第二次展开抛 TypeError"
    ],
    "correctIndex": 1,
    "explanation": "每次迭代都重新调用 Symbol.iterator 并返回位于索引 0 的新迭代器。两次展开都得 \"12\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/iterator",
    "topics": [
      "iterators"
    ]
  },
  {
    "id": 1164,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconst bad = { [Symbol.iterator]() { return { next() { return 42; } }; } };\ntry {\n  for (const v of bad) console.log(v);\n} catch (e) {\n  console.log(e.name);\n}",
    "options": [
      "42",
      "TypeError",
      "undefined",
      "不输出；跳过循环"
    ],
    "correctIndex": 1,
    "explanation": "每个 next() 结果必须是含 value/done 的对象。返回裸数字违反迭代器协议，所以 for...of 抛 TypeError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Iterator",
    "topics": [
      "iterators"
    ]
  },
  {
    "id": 1165,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconsole.log(Array.from({ length: 2, 0: \"a\", 1: \"b\" }).join(\",\"));",
    "options": [
      "a,b",
      "undefined,undefined",
      "TypeError: not iterable",
      "0,1"
    ],
    "correctIndex": 0,
    "explanation": "Array.from 也接受类数组对象：它先读 length 再读每个索引属性。结果 [\"a\", \"b\"]，连接为 \"a,b\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/from",
    "topics": [
      "iterators"
    ]
  },
  {
    "id": 1166,
    "type": "practical",
    "question": "以下代码打印什么？\n\nconsole.log([...new Set([\"b\", \"a\", \"b\"])].join(\",\"));",
    "options": [
      "b,a,b",
      "a,b",
      "b,a",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "Set 按首次插入顺序存唯一值。迭代它先后产 b、a（重复 b 被丢弃），所以连接为 \"b,a\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Set/@@iterator",
    "topics": [
      "iterators"
    ]
  },
  {
    "id": 1167,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction* count(n) {\n  for (let i = 1; i <= n; i++) yield i;\n}\nconsole.log([...count(3)].join(\",\"));",
    "options": [
      "1,2,3",
      "3,2,1",
      "undefined",
      "TypeError: generators are not iterable"
    ],
    "correctIndex": 0,
    "explanation": "调用生成器函数返回生成器对象，其本身可迭代。展开它依次消费产出 1、2、3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/function*",
    "topics": [
      "generators",
      "iterators"
    ]
  },
  {
    "id": 1168,
    "type": "practical",
    "question": "输出顺序是什么？\n\nfunction* lazy() {\n  console.log(\"start\");\n  yield 1;\n}\nconst gen = lazy();\nconsole.log(\"created\");\nconsole.log(gen.next().value);",
    "options": [
      "start, created, 1",
      "created, start, 1",
      "created, 1, start",
      "start, 1, created"
    ],
    "correctIndex": 1,
    "explanation": "调用生成器函数只创建生成器对象；函数体在首次 next() 前不运行。所以 \"created\" 先打印，然后函数体日志 \"start\"，再 next() 返回 1。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator",
    "topics": [
      "generators"
    ]
  },
  {
    "id": 1169,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction* recv() {\n  const x = yield \"ready\";\n  yield x + 1;\n}\nconst it = recv();\nit.next();\nconsole.log(it.next(41).value);",
    "options": [
      "ready",
      "TypeError",
      "undefined",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "传给 next() 的参数成为挂起 yield 表达式的结果。这里 41 赋给 x，生成器恢复，产 x + 1 即 42。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator/next",
    "topics": [
      "generators"
    ]
  },
  {
    "id": 1170,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction* ret() {\n  yield 1;\n  return 99;\n}\nconst it = ret();\nit.next();\nconst last = it.next();\nconsole.log(last.value, last.done);",
    "options": [
      "1 false",
      "undefined false",
      "99 true",
      "99 false"
    ],
    "correctIndex": 2,
    "explanation": "生成器内 return 使其结束：那次 next() 报告返回值 99 且 done:true，不同于 yield 报告 done:false。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator/next",
    "topics": [
      "generators"
    ]
  },
  {
    "id": 1171,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction* inner() { yield 1; yield 2; }\nfunction* outer() {\n  yield* inner();\n  yield 3;\n}\nconsole.log([...outer()].join(\",\"));",
    "options": [
      "1,2,3",
      "3,2,1",
      "1,3",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "yield* 委托给内层可迭代对象，转发其值（1、2），然后外层生成器产 3。展开因此 1,2,3。",
    "mdnUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/yield",
    "topics": [
      "generators",
      "iterators"
    ]
  },
  {
    "id": 1172,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction* fin() {\n  try { yield 1; yield 2; yield 3; }\n  finally { console.log(\"cleanup\"); }\n}\nfor (const v of fin()) {\n  console.log(\"got\", v);\n  break;\n}",
    "options": [
      "仅 got 1",
      "got 1, cleanup",
      "cleanup, got 1",
      "got 1, got 2, cleanup"
    ],
    "correctIndex": 1,
    "explanation": "跳出 for...of 通过调用其 return() 关闭生成器，运行 finally 块然后继续执行。所以先打印 \"got 1\"，再 \"cleanup\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator/return",
    "topics": [
      "generators",
      "iterators"
    ]
  },
  {
    "id": 1173,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction* catcher() {\n  try { yield 1; }\n  catch (e) { yield \"caught \" + e.message; }\n}\nconst it = catcher();\nit.next();\nconsole.log(it.throw(new Error(\"boom\")).value);",
    "options": [
      "boom",
      "caught boom",
      "undefined",
      "程序以 boom 崩溃"
    ],
    "correctIndex": 1,
    "explanation": "对挂起生成器调用 throw() 会在其 yield 点内部引发错误。内层 catch 处理它并产出 \"caught boom\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator/throw",
    "topics": [
      "generators"
    ]
  },
  {
    "id": 1174,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction* early() {\n  try { yield 1; yield 2; }\n  finally { console.log(\"early finally\"); }\n}\nconst gen = early();\ngen.next();\nconst rv = gen.return(5);\nconsole.log(rv.value, rv.done, gen.next().done);",
    "options": [
      "undefined false true",
      "5 true true",
      "1 true true",
      "5 false false"
    ],
    "correctIndex": 1,
    "explanation": "return(v) 像在挂起点的 return 一样强制完成：finally 执行，调用报告值 5 且 done:true，后续 next() 仍报告 done:true。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator/return",
    "topics": [
      "generators"
    ]
  },
  {
    "id": 1175,
    "type": "practical",
    "question": "输出顺序是什么？\n\nfunction* side() {\n  console.log(\"body runs\");\n  yield 1;\n}\nconst gen = side();\nconsole.log(\"after call\");\ngen.next();\nconsole.log(\"after next\");",
    "options": [
      "body runs, after call, after next",
      "after call, body runs, after next",
      "after call, after next, body runs",
      "after next, after call, body runs"
    ],
    "correctIndex": 1,
    "explanation": "生成器函数体在调用 next() 前不活动。创建生成器不记日志，所以 \"after call\" 在先；函数体日志只在 next() 恢复它时出现。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/function*",
    "topics": [
      "generators"
    ]
  },
  {
    "id": 1176,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction* ids() {\n  let i = 0;\n  while (true) yield ++i;\n}\nlet sum = 0;\nfor (const v of ids()) {\n  if (v > 3) break;\n  sum += v;\n}\nconsole.log(sum);",
    "options": [
      "6",
      "10",
      "0",
      "无限循环；永不打印"
    ],
    "correctIndex": 0,
    "explanation": "生成器是惰性的，所以无限序列只被拉到循环要求处。break 前加 1、2、3 得 6，break 关闭生成器。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/function*",
    "topics": [
      "generators",
      "iterators"
    ]
  },
  {
    "id": 1177,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction* dbl() {\n  const v = yield;\n  yield v * 2;\n}\nconst it = dbl();\nit.next();\nconsole.log(it.next(21).value);",
    "options": [
      "21",
      "NaN",
      "undefined",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "第一次 next() 启动生成器并令其在裸 yield 处挂起。第二次 next(21) 送入的值成为 v，所以生成器随后产 v * 2 即 42。",
    "mdnUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/yield",
    "topics": [
      "generators"
    ]
  },
  {
    "id": 1178,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction* oneTwo() { yield 1; yield 2; }\nconsole.log(Array.from(oneTwo()).join(\",\"));",
    "options": [
      "1,2",
      "undefined,undefined",
      "[object Generator]",
      "TypeError: generator is not iterable"
    ],
    "correctIndex": 0,
    "explanation": "生成器对象可迭代，Array.from 消费任何可迭代。排空 oneTwo() 先后产 1、2，所以数组连接为 \"1,2\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/from",
    "topics": [
      "generators",
      "iterators"
    ]
  },
  {
    "id": 1179,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction* walk(a) {\n  for (const x of a) {\n    if (Array.isArray(x)) yield* walk(x);\n    else yield x;\n  }\n}\nconsole.log([...walk([1, [2, [3]], 4])].join(\",\"));",
    "options": [
      "1,2,[3],4",
      "1,[2,[3]],4",
      "1,2,3,4",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "walk 对嵌套数组用 yield* 递归委托自身，深度优先摊平结构。顺序叶是 1、2、3、4。",
    "mdnUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/yield",
    "topics": [
      "generators",
      "iterators"
    ]
  },
  {
    "id": 1180,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction* short() { yield 1; }\nconst it = short();\nit.next();\nconsole.log(it.next().done, it.next().done, it.next().value);",
    "options": [
      "true true undefined",
      "false false 1",
      "true false undefined",
      "第二次 next 抛错"
    ],
    "correctIndex": 0,
    "explanation": "生成器耗尽后，每次后续 next() 都返回 { value: undefined, done: true } 且不抛错。这里三读都在已完成生成器上。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator/next",
    "topics": [
      "generators"
    ]
  },
  {
    "id": 1181,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction* uncaught() { yield 1; yield 2; }\nconst it = uncaught();\nit.next();\ntry { it.throw(new Error(\"x\")); }\ncatch (e) { console.log(\"propagated\", e.message); }\nconsole.log(\"done?\", it.next().done);",
    "options": [
      "propagated x, done? false",
      "nothing, done? true",
      "propagated x, done? true",
      "propagated x, done? undefined"
    ],
    "correctIndex": 2,
    "explanation": "无内部 try/catch 时，throw() 把错误传播到调用方并完成生成器。catch 块记录它，后续 next() 报告 done:true。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator/throw",
    "topics": [
      "generators"
    ]
  },
  {
    "id": 1182,
    "type": "practical",
    "question": "以下代码打印什么？\n\n// lib.js\nexport function* range(n) {\n  for (let i = 1; i <= n; i++) yield i;\n}\n// main.js\nimport { range } from \"./lib.js\";\nconsole.log([...range(3)].join(\",\"));",
    "options": [
      "0,1,2",
      "undefined",
      "TypeError",
      "1,2,3"
    ],
    "correctIndex": 3,
    "explanation": "模块导出生成器函数 range；import 得到同一函数。展开 range(3) 排空其产出 1、2、3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/export",
    "topics": [
      "modules",
      "generators"
    ]
  },
  {
    "id": 1183,
    "type": "practical",
    "question": "以下代码打印什么？\n\n// lib.js\nexport function* counter(start) {\n  yield start;\n  yield start + 1;\n}\n// main.js\nimport { counter } from \"./lib.js\";\nconst a = counter(10);\nconst b = counter(100);\nconsole.log(a.next().value, b.next().value, a.next().value);",
    "options": [
      "10 100 101",
      "10 11 100",
      "100 10 11",
      "10 100 11"
    ],
    "correctIndex": 3,
    "explanation": "每次调用导入的生成器函数都创建带自有 start 绑定的独立生成器。a 先后产 10、11；b 产 100，按 next() 调用顺序交错。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/function*",
    "topics": [
      "modules",
      "generators"
    ]
  },
  {
    "id": 1184,
    "type": "practical",
    "question": "以下代码打印什么？\n\n// lib.js\nexport function* make() { yield \"x\"; yield \"y\"; }\n// barrel.js\nexport { make } from \"./lib.js\";\n// main.js\nimport { make } from \"./barrel.js\";\nconsole.log([...make()].join(\",\"));",
    "options": [
      "单次 yield 得 xy 一字符串",
      "x,y",
      "undefined,undefined",
      "TypeError：不能再导出生成器"
    ],
    "correctIndex": 1,
    "explanation": "barrel 原样再导出生成器函数 make。调用它并展开所得生成器先后产 x、y。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/export",
    "topics": [
      "modules",
      "generators"
    ]
  },
  {
    "id": 1185,
    "type": "practical",
    "question": "以下代码打印什么？\n\n// lib.js\nexport const bag = {\n  [Symbol.iterator]() { return [7, 8][Symbol.iterator](); }\n};\n// main.js\nimport { bag } from \"./lib.js\";\nlet sum = 0;\nfor (const v of bag) sum += v;\nconsole.log(sum);",
    "options": [
      "0",
      "undefined",
      "TypeError: bag is not iterable",
      "15"
    ],
    "correctIndex": 3,
    "explanation": "导出的对象因定义 Symbol.iterator 而可迭代，它在此委托给数组迭代器。因此 import 方 for...of 把 7、8 加为 15。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/iterator",
    "topics": [
      "modules",
      "iterators"
    ]
  },
  {
    "id": 1186,
    "type": "practical",
    "question": "以下代码打印什么？\n\n// lib.js\nexport function* gen() { yield 5; yield 6; }\n// main.js\nimport * as lib from \"./lib.js\";\nconsole.log([...lib.gen()].join(\"-\"));",
    "options": [
      "5-6",
      "undefined-undefined",
      "TypeError",
      "6-5"
    ],
    "correctIndex": 0,
    "explanation": "命名空间 import 把导出的生成器函数作为 lib.gen 暴露。调用它创建产出 5、6 的生成器并展开为数组。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/import",
    "topics": [
      "modules",
      "generators",
      "iterators"
    ]
  },
  {
    "id": 1187,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction* fib() {\n  let a = 0, b = 1;\n  for (let i = 0; i < 5; i++) {\n    yield a;\n    [a, b] = [b, a + b];\n  }\n}\nconsole.log([...fib()].join(\",\"));",
    "options": [
      "0,1,1,2,3,5",
      "1,1,2,3,5",
      "0,1,2,3,4",
      "0,1,1,2,3"
    ],
    "correctIndex": 3,
    "explanation": "每次迭代产当前 a，再推进数对。五次产出得 0、1、1、2、3，然后有界循环结束生成器。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/function*",
    "topics": [
      "generators"
    ]
  },
  {
    "id": 1188,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction* inter() { yield \"a\"; yield \"b\"; }\nconst gen = inter();\nconst parts = [gen.next().value];\nfor (const v of gen) parts.push(v);\nconsole.log(parts.join(\",\"));",
    "options": [
      "a",
      "b",
      "a,b",
      "a,a,b"
    ],
    "correctIndex": 2,
    "explanation": "生成器就是其自身迭代器，所以手动 next() 与 for...of 延续同序列而非重启。手动取 \"a\" 后，for...of 排空剩余 \"b\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator",
    "topics": [
      "generators",
      "iterators"
    ]
  },
  {
    "id": 1189,
    "type": "practical",
    "question": "以下代码打印什么？\n\nlet out = \"\";\nfor (const [k, v] of new Map([[\"a\", 1], [\"b\", 2]])) out += k + v;\nconsole.log(out);",
    "options": [
      "ab12",
      "TypeError",
      "1a2b",
      "a1b2"
    ],
    "correctIndex": 3,
    "explanation": "Map 迭代产 [key, value] 数组，for...of 头的解构模式绑定每对。按顺序追加得 \"a1b2\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map/@@iterator",
    "topics": [
      "iterators"
    ]
  },
  {
    "id": 1190,
    "type": "practical",
    "question": "以下代码打印什么？\n\nfunction* inner() { yield 1; return 99; }\nfunction* outer() {\n  const r = yield* inner();\n  yield r;\n}\nconsole.log([...outer()].join(\",\"));",
    "options": [
      "99",
      "1,undefined",
      "1,99",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "yield* 转发内层值，其结果是内层生成器的 return 值。inner 产 1 并 return 99，所以 outer 先后产 1、99。",
    "mdnUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/yield",
    "topics": [
      "generators"
    ]
  },
  {
    "id": 1191,
    "type": "practical",
    "question": "以下代码打印什么？\n\n// lib.js\nexport default function* gen() { yield 1; yield 2; }\n// main.js\nimport gen from \"./lib.js\";\nconst it = gen();\nit.next();\nconst r = it.return(\"stop\");\nconsole.log(r.value, r.done, it.next().done);",
    "options": [
      "undefined false false",
      "stop false true",
      "1 true true",
      "stop true true"
    ],
    "correctIndex": 3,
    "explanation": "默认导出是生成器函数；对活实例 return(\"stop\") 立即完成它，报告值 \"stop\" 且 done:true，后续 next() 保持 done。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator/return",
    "topics": [
      "modules",
      "generators"
    ]
  },
  {
    "id": 1192,
    "type": "practical",
    "question": "按顺序记录了什么？\n\nconsole.log(\"start\");\nsetTimeout(() => {\n  console.log(\"timeout\");\n  queueMicrotask(() => console.log(\"micro-in-timeout\"));\n}, 0);\nPromise.resolve().then(() => console.log(\"micro-1\"));\nconsole.log(\"end\");",
    "options": [
      "start, end, micro-1, timeout, micro-in-timeout",
      "start, micro-1, timeout, micro-in-timeout, end",
      "start, end, timeout, micro-1, micro-in-timeout",
      "start, timeout, micro-in-timeout, micro-1, end"
    ],
    "correctIndex": 0,
    "explanation": "同步日志先运行。Promise 回调是微任务，所以在计时器宏任务前运行；计时器内排的微任务在该计时器回调后立即运行，仍在任何后续宏任务前。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/HTML_DOM_API/Microtask_guide",
    "topics": [
      "event-loop",
      "microtasks"
    ]
  },
  {
    "id": 1193,
    "type": "practical",
    "question": "按顺序记录了什么？\n\nconsole.log(\"sync\");\nPromise.resolve(1)\n  .then(v => { console.log(v); return v + 1; })\n  .then(v => console.log(v));",
    "options": [
      "1, 3, sync",
      "1, 2, sync",
      "sync, 1, 2",
      "sync, 2, 1"
    ],
    "correctIndex": 2,
    "explanation": "同步日志先运行。每个 .then 回调以微任务排队；第一个接收 1 并返回 2，第二个回调随后记录它。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/HTML_DOM_API/Microtask_guide",
    "topics": [
      "microtasks",
      "event-loop"
    ]
  },
  {
    "id": 1194,
    "type": "practical",
    "question": "按顺序记录了什么？\n\nsetTimeout(() => console.log(\"t20\"), 20);\nsetTimeout(() => console.log(\"t0\"), 0);\nPromise.resolve().then(() => console.log(\"p\"));\nconsole.log(\"sync\");",
    "options": [
      "sync, t0, p, t20",
      "p, sync, t0, t20",
      "sync, p, t0, t20",
      "t0, p, sync, t20"
    ],
    "correctIndex": 2,
    "explanation": "同步代码在微任务前结束，微任务在下一宏任务前排空。零延时计时器随后在 20 毫秒计时器前触发。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Execution_model",
    "topics": [
      "event-loop",
      "microtasks"
    ]
  },
  {
    "id": 1195,
    "type": "practical",
    "question": "按顺序记录了什么？\n\nasync function f() {\n  console.log(\"f-start\");\n  return 7;\n}\nconsole.log(\"before\");\nf().then(v => console.log(\"f-value\", v));\nconsole.log(\"after\");",
    "options": [
      "before, after, f-start, f-value 7",
      "before, f-start, after, f-value 7",
      "f-start, before, after, f-value 7",
      "before, f-start, f-value 7, after"
    ],
    "correctIndex": 1,
    "explanation": "async 函数在返回或 await 前同步运行。调用方同步继续，.then 回调随后以微任务带返回值 7 运行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "event-loop",
      "microtasks"
    ]
  },
  {
    "id": 1196,
    "type": "practical",
    "question": "按顺序记录了什么？\n\n(async () => {\n  let total = 0;\n  for (const n of [1, 2, 3]) {\n    total += await n;\n    console.log(total);\n  }\n})();\nconsole.log(\"sync\");",
    "options": [
      "1, 3, 6, sync",
      "sync, 1, 3, 6",
      "1, sync, 3, 6",
      "sync, 6"
    ],
    "correctIndex": 1,
    "explanation": "即便 await 非 Promise 也会暂停 async 函数，并把其恢复排为微任务，所以 \"sync\" 先记录。循环随后恢复三次，累积 1、3 和最终 6。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "microtasks",
      "event-loop"
    ]
  },
  {
    "id": 1197,
    "type": "practical",
    "question": "按顺序记录了什么？\n\nPromise.resolve().then(() => {\n  console.log(\"a\");\n  Promise.resolve().then(() => console.log(\"c\"));\n});\nPromise.resolve().then(() => console.log(\"b\"));\nsetTimeout(() => console.log(\"t\"), 0);",
    "options": [
      "a, c, b, t",
      "a, b, c, t",
      "b, a, c, t",
      "a, b, t, c"
    ],
    "correctIndex": 1,
    "explanation": "微任务按 FIFO 运行。嵌套微任务 \"c\" 在 \"a\" 运行时入队，所以落在已排的 \"b\" 之后；计时器宏任务仅在微任务队列清空后运行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/HTML_DOM_API/Microtask_guide",
    "topics": [
      "microtasks",
      "event-loop"
    ]
  },
  {
    "id": 1198,
    "type": "practical",
    "question": "按顺序记录了什么？\n\nsetTimeout(() => console.log(\"timer\"), 0);\nPromise.resolve()\n  .then(() => console.log(\"then\"))\n  .finally(() => console.log(\"finally\"));\nconsole.log(\"sync\");",
    "options": [
      "sync, then, finally, timer",
      "sync, finally, then, timer",
      "then, finally, sync, timer",
      "sync, then, timer, finally"
    ],
    "correctIndex": 0,
    "explanation": "同步日志后，.then 与 .finally 回调按链顺序以微任务运行。计时器是宏任务，等到微任务队列空。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/HTML_DOM_API/Microtask_guide",
    "topics": [
      "microtasks",
      "event-loop"
    ]
  },
  {
    "id": 1199,
    "type": "practical",
    "question": "按顺序记录了什么？\n\nqueueMicrotask(() => console.log(\"q1\"));\nPromise.resolve().then(() => console.log(\"p1\"));\nqueueMicrotask(() => console.log(\"q2\"));\nconsole.log(\"sync\");",
    "options": [
      "q1, p1, q2, sync",
      "sync, p1, q1, q2",
      "p1, q1, q2, sync",
      "sync, q1, p1, q2"
    ],
    "correctIndex": 3,
    "explanation": "三回调都是共用一个 FIFO 队列的微任务，所以同步日志在先，回调随后按入队顺序 q1、p1、q2 运行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/HTML_DOM_API/Microtask_guide",
    "topics": [
      "microtasks",
      "event-loop"
    ]
  },
  {
    "id": 1200,
    "type": "practical",
    "question": "按顺序记录了什么？\n\nasync function f() {\n  try {\n    await new Promise((_, rej) => setTimeout(() => rej(\"late\"), 5));\n  } catch (e) {\n    console.log(\"caught\", e);\n  }\n  console.log(\"after-catch\");\n}\nf();\nconsole.log(\"sync\");",
    "options": [
      "caught late, after-catch, sync",
      "sync, after-catch, caught late",
      "sync, caught late, after-catch",
      "caught late, sync, after-catch"
    ],
    "correctIndex": 2,
    "explanation": "调用方在 f 挂起于 await 时记录 \"sync\"。计时器拒绝 Promise 时，f 以微任务恢复，catch 块记录，执行在其后继续。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "event-loop",
      "microtasks"
    ]
  },
  {
    "id": 1201,
    "type": "practical",
    "question": "按顺序记录了什么？\n\nconst slow = new Promise(r => setTimeout(() => r(\"slow\"), 15));\nconst fast = Promise.resolve(\"fast\");\nPromise.all([slow, fast]).then(v => console.log(v.join(\",\")));\nconsole.log(\"sync\");",
    "options": [
      "sync, slow,fast",
      "sync, fast,slow",
      "fast,slow, sync",
      "sync, fast"
    ],
    "correctIndex": 0,
    "explanation": "Promise.all 一旦每个输入都 fulfill，按输入序而非完成序 fulfill。同步日志先运行；.then 回调随后记录 \"slow,fast\"，即使 fast 更早结算。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Execution_model",
    "topics": [
      "event-loop",
      "microtasks"
    ]
  },
  {
    "id": 1202,
    "type": "practical",
    "question": "按顺序记录了什么？\n\nsetTimeout(() => {\n  console.log(\"outer-timer\");\n  Promise.resolve().then(() => console.log(\"outer-micro\"));\n  setTimeout(() => console.log(\"inner-timer\"), 0);\n}, 0);\nPromise.resolve().then(() => console.log(\"top-micro\"));\nconsole.log(\"sync\");",
    "options": [
      "sync, outer-timer, top-micro, outer-micro, inner-timer",
      "outer-timer, outer-micro, inner-timer, sync, top-micro",
      "sync, top-micro, outer-timer, outer-micro, inner-timer",
      "sync, outer-timer, inner-timer, outer-micro, top-micro"
    ],
    "correctIndex": 2,
    "explanation": "同步代码先运行，然后顶层微任务。外层计时器接着运行；其微任务在内层计时器宏任务获准运行前排空。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Execution_model",
    "topics": [
      "event-loop",
      "microtasks"
    ]
  },
  {
    "id": 1203,
    "type": "practical",
    "question": "按顺序记录了什么？\n\nasync function f() {\n  console.log(\"1\");\n  const v = await new Promise(res => { console.log(\"2\"); res(9); });\n  console.log(\"3\", v);\n}\nf();\nconsole.log(\"4\");",
    "options": [
      "1, 2, 3 9, 4",
      "1, 2, 4, 3 9",
      "2, 1, 4, 3 9",
      "1, 4, 2, 3 9"
    ],
    "correctIndex": 1,
    "explanation": "Promise 执行器在 await 表达式期间同步运行，记录 \"2\"。await 已解析 Promise 仍令 f 挂起，所以调用方在 f 以微任务恢复并记录 \"3 9\" 前记录 \"4\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "microtasks",
      "event-loop"
    ]
  },
  {
    "id": 1204,
    "type": "practical",
    "question": "按顺序记录了什么？\n\nPromise.resolve({\n  then(res) { console.log(\"thenable-then\"); res(\"v\"); }\n}).then(v => console.log(\"got\", v));\nconsole.log(\"sync\");",
    "options": [
      "thenable-then, sync, got v",
      "sync, thenable-then, got v",
      "sync, got v, thenable-then",
      "thenable-then, got v, sync"
    ],
    "correctIndex": 1,
    "explanation": "用 thenable 解析 Promise 会入队一个调用其 then 方法的作业，所以同步日志先运行。然后 thenable 以 \"v\" 解析，.then 回调随后记录它。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/HTML_DOM_API/Microtask_guide",
    "topics": [
      "microtasks",
      "event-loop"
    ]
  },
  {
    "id": 1205,
    "type": "practical",
    "question": "按顺序记录了什么？\n\nasync function f() {\n  console.log(\"f1\");\n  await null;\n  console.log(\"f2\");\n  await null;\n  console.log(\"f3\");\n}\nf();\nPromise.resolve().then(() => console.log(\"p1\")).then(() => console.log(\"p2\"));\nconsole.log(\"sync\");",
    "options": [
      "f1, sync, f2, f3, p1, p2",
      "f1, f2, f3, sync, p1, p2",
      "f1, sync, p1, p2, f2, f3",
      "f1, sync, f2, p1, f3, p2"
    ],
    "correctIndex": 3,
    "explanation": "每个 await 把 f 的恢复排为微任务，与 Promise 链按 FIFO 交错：\"sync\" 后 f2 运行，然后 p1（其后排 p2 至 f3 之后），再 f3，再 p2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "microtasks",
      "event-loop"
    ]
  },
  {
    "id": 1206,
    "type": "practical",
    "question": "按顺序记录了什么？\n\nconst id = setTimeout(() => console.log(\"never\"), 0);\nclearTimeout(id);\nPromise.resolve().then(() => console.log(\"micro\"));\nconsole.log(\"sync\");",
    "options": [
      "never, sync, micro",
      "sync, never, micro",
      "sync, micro",
      "micro, sync"
    ],
    "correctIndex": 2,
    "explanation": "clearTimeout 在计时器触发前取消它，所以 \"never\" 不被记录。同步日志先运行，随后 Promise 微任务。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Execution_model",
    "topics": [
      "event-loop",
      "microtasks"
    ]
  },
  {
    "id": 1207,
    "type": "practical",
    "question": "按顺序记录了什么？\n\nasync function g() { await Promise.reject(\"nope\"); }\nasync function h() {\n  try { await g(); } catch (e) { console.log(\"h-caught\", e); }\n}\nh();\nconsole.log(\"sync\");",
    "options": [
      "h-caught nope, sync",
      "sync, h-caught nope",
      "sync",
      "nope, sync, h-caught nope"
    ],
    "correctIndex": 1,
    "explanation": "g 在 await 处挂起，其返回 Promise 被拒绝；h 随后在 await g 处挂起。同步日志先运行，之后 h 才以微任务恢复并 catch 该拒绝。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "event-loop",
      "microtasks"
    ]
  },
  {
    "id": 1208,
    "type": "practical",
    "question": "按顺序记录了什么？\n\nPromise.resolve().then(() => {\n  console.log(\"micro\");\n  setTimeout(() => console.log(\"timer-from-micro\"), 0);\n});\nsetTimeout(() => console.log(\"timer-sync\"), 0);\nconsole.log(\"sync\");",
    "options": [
      "sync, micro, timer-from-micro, timer-sync",
      "micro, sync, timer-sync, timer-from-micro",
      "sync, timer-sync, micro, timer-from-micro",
      "sync, micro, timer-sync, timer-from-micro"
    ],
    "correctIndex": 3,
    "explanation": "微任务在任何计时器前运行，但同步计时器已先安排。相等延时计时器按安排顺序触发，所以 timer-sync 在 timer-from-micro 前。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Execution_model",
    "topics": [
      "event-loop",
      "microtasks"
    ]
  },
  {
    "id": 1209,
    "type": "practical",
    "question": "记录了什么？\n\nconst out = [];\n(async () => { out.push(\"a-start\"); await null; out.push(\"a-after\"); })();\nout.push(\"sync-push\");\nPromise.resolve().then(() => out.push(\"micro-push\"));\nsetTimeout(() => console.log(out.join(\",\")), 0);",
    "options": [
      "a-start, a-after, sync-push, micro-push",
      "a-start,sync-push,a-after,micro-push",
      "sync-push, a-start, a-after, micro-push",
      "a-start, sync-push, micro-push, a-after"
    ],
    "correctIndex": 1,
    "explanation": "async IIFE 同步 push \"a-start\"，然后在 await 处挂起，把其恢复排在后来的 Promise 回调前。计时器最终按 a-start、sync-push、a-after、micro-push 顺序记录数组。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "microtasks",
      "event-loop"
    ]
  },
  {
    "id": 1210,
    "type": "practical",
    "question": "按顺序记录了什么？\n\nconsole.log(\"s\");\nqueueMicrotask(() => {\n  console.log(\"m1\");\n  queueMicrotask(() => console.log(\"m2\"));\n});\nsetTimeout(() => console.log(\"t\"), 0);\nconsole.log(\"e\");",
    "options": [
      "s, m1, m2, e, t",
      "s, e, m1, m2, t",
      "s, e, m2, m1, t",
      "s, m1, e, m2, t"
    ],
    "correctIndex": 1,
    "explanation": "同步日志先运行。嵌套微任务持续从同一微任务队列排空——m2 在 m1 运行时追加并在其后立即执行——然后才运行计时器宏任务。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/HTML_DOM_API/Microtask_guide",
    "topics": [
      "microtasks",
      "event-loop"
    ]
  },
  {
    "id": 1211,
    "type": "practical",
    "question": "按顺序记录了什么？\n\nasync function f() {\n  try {\n    await new Promise(r => setTimeout(r, 5));\n    console.log(\"tried\");\n  } finally {\n    console.log(\"fin\");\n  }\n}\nf();\nconsole.log(\"sync\");",
    "options": [
      "tried, fin, sync",
      "sync, fin, tried",
      "sync, tried, fin",
      "fin, tried, sync"
    ],
    "correctIndex": 2,
    "explanation": "调用方记录 \"sync\" 时 f 挂起于 await。计时器解析时，f 以微任务恢复，记录 \"tried\"，finally 块随后在 f 完成前记录 \"fin\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "event-loop",
      "microtasks"
    ]
  },
  {
    "id": 1212,
    "type": "practical",
    "question": "按顺序记录了什么？\n\nPromise.race([\n  new Promise(r => setTimeout(() => r(\"timer-val\"), 10)),\n  Promise.resolve().then(() => \"micro-val\")\n]).then(v => console.log(v));\nconsole.log(\"sync\");",
    "options": [
      "timer-val, sync",
      "sync, timer-val",
      "micro-val, sync",
      "sync, micro-val"
    ],
    "correctIndex": 3,
    "explanation": "第二个输入在微任务中结算，远早于 10 毫秒计时器触发，所以竞速以 \"micro-val\" fulfill。同步日志仍在该微任务回调前运行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Execution_model",
    "topics": [
      "event-loop",
      "microtasks"
    ]
  },
  {
    "id": 1213,
    "type": "practical",
    "question": "按顺序会输出什么？\n\nasync function run() {\n  console.log(\"begin\");\n  await new Promise(r => setTimeout(r, 10));\n  console.log(\"after-10\");\n  await new Promise(r => setTimeout(r, 0));\n  console.log(\"after-0\");\n}\nrun();\nconsole.log(\"caller\");",
    "options": [
      "begin, after-0, after-10, caller",
      "begin, caller, after-10, after-0",
      "caller, begin, after-10, after-0",
      "begin, caller, after-0, after-10"
    ],
    "correctIndex": 1,
    "explanation": "run 同步输出 \"begin\"，然后在第一个 await 处挂起，调用方接着输出。第二个定时器要等第一个解析后才创建，所以尽管延迟更短，\"after-10\" 仍在 \"after-0\" 之前。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "event-loop",
      "microtasks"
    ]
  },
  {
    "id": 1214,
    "type": "practical",
    "question": "按顺序会输出什么？\n\nsetTimeout(() => console.log(\"t1\"), 0);\nsetTimeout(() => console.log(\"t2\"), 0);\nPromise.resolve().then(() => console.log(\"m-after-sync\"));\nconsole.log(\"sync\");",
    "options": [
      "sync, m-after-sync, t1, t2",
      "sync, t1, t2, m-after-sync",
      "m-after-sync, sync, t1, t2",
      "t1, sync, t2, m-after-sync"
    ],
    "correctIndex": 0,
    "explanation": "同步执行结束后，微任务队列先于事件循环取下一个宏任务被清空。两个零延迟定时器随后按调度顺序触发。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Execution_model",
    "topics": [
      "event-loop",
      "microtasks"
    ]
  },
  {
    "id": 1215,
    "type": "practical",
    "question": "按顺序会输出什么？\n\nasync function inner() { return \"inner-val\"; }\nasync function outer() {\n  const v = await inner();\n  console.log(\"outer\", v);\n  return v + \"!\";\n}\nouter().then(v => console.log(\"final\", v));\nconsole.log(\"sync\");",
    "options": [
      "sync, outer inner-val, final inner-val!",
      "outer inner-val, final inner-val!, sync",
      "sync, final inner-val!, outer inner-val",
      "outer inner-val, sync, final inner-val!"
    ],
    "correctIndex": 0,
    "explanation": "outer 在其 await 处挂起，调用方输出 \"sync\"。随后 outer 作为微任务恢复，输出 await 得到的值，其返回字符串之后再传给 .then 回调。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "microtasks",
      "event-loop"
    ]
  },
  {
    "id": 1216,
    "type": "practical",
    "question": "会输出什么？  console.log(\"A\"); const id = setTimeout(() => console.log(\"B\"), 0); clearTimeout(id); console.log(\"C\");",
    "options": [
      "A C",
      "A B C",
      "B A C",
      "A C B"
    ],
    "correctIndex": 0,
    "explanation": "clearTimeout 在回调运行前取消了待处理的回调，所以只出现两条同步日志。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/clearTimeout",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 1217,
    "type": "practical",
    "question": "会输出什么？  setTimeout((x, y) => console.log(x + y), 0, 2, 3);",
    "options": [
      "undefined",
      "5",
      "23",
      "抛出 TypeError"
    ],
    "correctIndex": 1,
    "explanation": "延迟之后多余参数会转发给回调，所以 x 为 2、y 为 3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/setTimeout",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 1218,
    "type": "practical",
    "question": "会输出什么？  let n = 0; const id = setInterval(() => { n++; console.log(n); if (n === 2) clearInterval(id); }, 5);",
    "options": [
      "1 2 3",
      "1",
      "1 2",
      "什么都不输出，因为定时器需要用户手势"
    ],
    "correctIndex": 2,
    "explanation": "该间隔触发两次，依次输出 1 和 2。第二次触发时它清除了自身，所以没有第三次触发。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/setInterval",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 1219,
    "type": "practical",
    "question": "按顺序会输出什么？  setTimeout(() => console.log(\"slow\"), 10); console.log(\"sync\"); setTimeout(() => console.log(\"fast\"), 0);",
    "options": [
      "sync slow fast",
      "fast sync slow",
      "slow fast sync",
      "sync fast slow"
    ],
    "correctIndex": 3,
    "explanation": "同步日志先运行。在定时器中，0 毫秒回调比 10 毫秒回调先到期。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/setTimeout",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 1220,
    "type": "practical",
    "question": "按顺序会输出什么？  const c = new AbortController(); c.signal.addEventListener(\"abort\", () => console.log(\"aborted\")); setTimeout(() => c.abort(), 0); console.log(\"sync\");",
    "options": [
      "sync aborted",
      "aborted sync",
      "sync",
      "aborted"
    ],
    "correctIndex": 0,
    "explanation": "同步日志在 0 毫秒定时器触发前运行。定时器中止控制器时，signal 监听器随后输出。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortSignal",
    "topics": [
      "timers",
      "abort-controller"
    ]
  },
  {
    "id": 1221,
    "type": "practical",
    "question": "按顺序会输出什么？  const wait = ms => new Promise(r => setTimeout(r, ms)); async function* poll() { yield \"a\"; await wait(5); yield \"b\"; } (async () => { console.log(\"start\"); for await (const v of poll()) console.log(v); console.log(\"done\"); })();",
    "options": [
      "a b start done",
      "start a b done",
      "start a done b",
      "start done"
    ],
    "correctIndex": 1,
    "explanation": "异步生成器产生 \"a\"，在生成器内部等待定时器时暂停，然后在循环结束前产生 \"b\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for-await...of",
    "topics": [
      "timers",
      "async-iteration"
    ]
  },
  {
    "id": 1222,
    "type": "practical",
    "question": "会输出什么？  const s = AbortSignal.timeout(5); setTimeout(() => console.log(s.aborted + \" \" + s.reason.name), 20);",
    "options": [
      "false AbortError",
      "true AbortError",
      "true TimeoutError",
      "false TimeoutError"
    ],
    "correctIndex": 2,
    "explanation": "到 20 毫秒时，5 毫秒超时信号已经触发。AbortSignal.timeout 的信号携带名为 \"TimeoutError\" 的原因。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortSignal/timeout",
    "topics": [
      "timers",
      "abort-controller"
    ]
  },
  {
    "id": 1223,
    "type": "practical",
    "question": "会输出什么？  async function* g() { yield 1; yield 2; yield 3; } (async () => { let sum = 0; for await (const v of g()) sum += v; console.log(sum); })();",
    "options": [
      "3",
      "123",
      "undefined",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "for await...of 驱动异步生成器完成全部三次 yield，所以 sum 累加 1 + 2 + 3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for-await...of",
    "topics": [
      "async-iteration"
    ]
  },
  {
    "id": 1224,
    "type": "practical",
    "question": "按顺序会输出什么？  async function* g() { yield \"x\"; yield \"y\"; } const it = g(); it.next().then(r => console.log(r.value)); it.next().then(r => console.log(r.value));",
    "options": [
      "x y",
      "y x",
      "x x",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "异步生成器上待处理的 next() 调用会排队，并按调用顺序以连续的 yield 值解析。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function*",
    "topics": [
      "async-iteration"
    ]
  },
  {
    "id": 1225,
    "type": "practical",
    "question": "按顺序会输出什么？  async function* g() { try { yield 1; yield 2; } finally { console.log(\"cleanup\"); } } (async () => { for await (const v of g()) { console.log(v); break; } console.log(\"after\"); })();",
    "options": [
      "1 2 cleanup after",
      "1 cleanup after",
      "1 after cleanup",
      "cleanup 1 after"
    ],
    "correctIndex": 1,
    "explanation": "break 关闭生成器，生成器在循环退出、输出 \"after\" 之前运行其 finally 块。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for-await...of",
    "topics": [
      "async-iteration"
    ]
  },
  {
    "id": 1226,
    "type": "practical",
    "question": "按顺序会输出什么？  (async () => { for await (const v of [Promise.resolve(10), Promise.resolve(20)]) console.log(v); })();",
    "options": [
      "输出 Promise 对象",
      "10",
      "10 20",
      "20 10"
    ],
    "correctIndex": 2,
    "explanation": "for await...of 接受同步可迭代对象并逐个等待其元素，所以循环体依次收到 10 和 20。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for-await...of",
    "topics": [
      "async-iteration"
    ]
  },
  {
    "id": 1227,
    "type": "practical",
    "question": "会输出什么？  async function* inner() { yield 1; yield 2; } async function* outer() { yield* inner(); yield 3; } (async () => { let s = \"\"; for await (const v of outer()) s += v; console.log(s); })();",
    "options": [
      "3",
      "13",
      "1",
      "123"
    ],
    "correctIndex": 3,
    "explanation": "yield* 委托给 inner()，转发 1 和 2，然后 outer 产生 3，得到字符串 \"123\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function*",
    "topics": [
      "async-iteration"
    ]
  },
  {
    "id": 1228,
    "type": "practical",
    "question": "会输出什么？  async function* g() { yield 1; return 99; } (async () => { const it = g(); await it.next(); const r = await it.next(); console.log(r.value + \" \" + r.done); })();",
    "options": [
      "99 true",
      "1 false",
      "undefined true",
      "99 false"
    ],
    "correctIndex": 0,
    "explanation": "异步生成器的返回值出现在最后一个 next() 结果的 value 中，且 done 为 true。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function*",
    "topics": [
      "async-iteration"
    ]
  },
  {
    "id": 1229,
    "type": "practical",
    "question": "会输出什么？  async function* g() { try { yield 1; } catch (e) { yield \"caught:\" + e.message; } } (async () => { const it = g(); await it.next(); const r = await it.throw(new Error(\"boom\")); console.log(r.value); })();",
    "options": [
      "1",
      "caught:boom",
      "boom",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "throw() 在 yield 点抛出错误使已暂停的生成器恢复，catch 块处理该错误并产生备用字符串。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function*",
    "topics": [
      "async-iteration"
    ]
  },
  {
    "id": 1230,
    "type": "practical",
    "question": "会输出什么？  const src = { [Symbol.asyncIterator]() { let i = 0; return { next: async () => i < 2 ? { value: ++i, done: false } : { value: undefined, done: true } }; } }; (async () => { let s = \"\"; for await (const v of src) s += v; console.log(s); })();",
    "options": [
      "012",
      "2",
      "12",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "自定义异步迭代器返回解析为 1、再 2、然后 done:true 的 Promise，所以循环拼出 \"12\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/asyncIterator",
    "topics": [
      "async-iteration"
    ]
  },
  {
    "id": 1231,
    "type": "practical",
    "question": "会输出什么？  async function* g() { yield 1; throw new Error(\"bad\"); } (async () => { try { for await (const v of g()) console.log(v); } catch (e) { console.log(\"caught \" + e.message); } })();",
    "options": [
      "1",
      "caught bad",
      "什么都不输出",
      "1 caught bad"
    ],
    "correctIndex": 3,
    "explanation": "第一个 yield 正常交付，然后抛出的错误使待处理的 next() 被拒绝，并从循环传播出去。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for-await...of",
    "topics": [
      "async-iteration"
    ]
  },
  {
    "id": 1232,
    "type": "practical",
    "question": "会输出什么？  const response = { body: (async function* () { yield \"he\"; yield \"llo\"; })() }; (async () => { let s = \"\"; for await (const chunk of response.body) s += chunk; console.log(s); })();",
    "options": [
      "hello",
      "he",
      "undefined",
      "heundefinedllo"
    ],
    "correctIndex": 0,
    "explanation": "异步可迭代的 body 按顺序产生数据块，类似于流式 fetch 响应体向 for await...of 产生 Uint8Array 数据块。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/ReadableStream",
    "topics": [
      "async-iteration",
      "fetch"
    ]
  },
  {
    "id": 1233,
    "type": "practical",
    "question": "按顺序会输出什么？  const c = new AbortController(); async function* g() { yield 1; yield 2; } (async () => { try { for await (const v of g()) { console.log(v); c.abort(); c.signal.throwIfAborted(); } } catch (e) { console.log(e.name); } })();",
    "options": [
      "1 2 AbortError",
      "1 AbortError",
      "AbortError",
      "1 2"
    ],
    "correctIndex": 1,
    "explanation": "输出 1 后循环体中止控制器，throwIfAborted 抛出错误，进入 catch 并得到 AbortError 后退出循环。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortSignal/throwIfAborted",
    "topics": [
      "async-iteration",
      "abort-controller"
    ]
  },
  {
    "id": 1234,
    "type": "practical",
    "question": "会输出什么？  const wait = ms => new Promise(r => setTimeout(r, ms)); async function* g() { try { yield 1; yield 2; } finally { await wait(1); console.log(\"async-cleanup\"); } } (async () => { for await (const v of g()) break; console.log(\"after\"); })();",
    "options": [
      "after async-cleanup",
      "after",
      "async-cleanup after",
      "async-cleanup"
    ],
    "correctIndex": 2,
    "explanation": "迭代器关闭会等待生成器 return() 的 Promise，所以异步 finally 清理在循环语句结束前完成。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function*",
    "topics": [
      "async-iteration"
    ]
  },
  {
    "id": 1235,
    "type": "practical",
    "question": "按顺序会输出什么？  (async () => { for await (const v of [Promise.resolve(\"x\"), \"y\"]) console.log(v); })();",
    "options": [
      "y x",
      "x",
      "一个 Promise 对象，然后是 y",
      "x y"
    ],
    "correctIndex": 3,
    "explanation": "同步可迭代对象的每个元素都会被等待，所以 Promise 解析为 \"x\"，纯字符串 \"y\" 原样通过。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for-await...of",
    "topics": [
      "async-iteration"
    ]
  },
  {
    "id": 1236,
    "type": "practical",
    "question": "会输出什么？  async function* g() { yield 7; } (async () => { const r = await g().next(); console.log(r.value + \" \" + r.done); })();",
    "options": [
      "7 false",
      "7 true",
      "undefined false",
      "一个 Promise 对象"
    ],
    "correctIndex": 0,
    "explanation": "异步生成器的 next() 解析为包含已产生值且 done:false 的对象，因为后面可能还有更多值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function*",
    "topics": [
      "async-iteration"
    ]
  },
  {
    "id": 1237,
    "type": "practical",
    "question": "按顺序会输出什么？  const wait = ms => new Promise(r => setTimeout(r, ms)); const fakeFetch = async n => n * 10; async function* poll() { yield await fakeFetch(1); await wait(5); yield await fakeFetch(2); } (async () => { for await (const v of poll()) console.log(v); })();",
    "options": [
      "20 10",
      "10 20",
      "1 2",
      "10"
    ],
    "correctIndex": 1,
    "explanation": "每个轮询步骤都在生成器内等待一次类似 fetch 的调用和定时器暂停，依次产生 10 然后 20。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for-await...of",
    "topics": [
      "async-iteration",
      "fetch",
      "timers"
    ]
  },
  {
    "id": 1238,
    "type": "practical",
    "question": "按顺序会输出什么？  const c = new AbortController(); c.signal.addEventListener(\"abort\", () => console.log(\"cancelled\")); async function* g() { try { yield 1; yield 2; } finally { c.abort(); } } (async () => { for await (const v of g()) { console.log(v); break; } })();",
    "options": [
      "1 2 cancelled",
      "cancelled 1",
      "1 cancelled",
      "1"
    ],
    "correctIndex": 2,
    "explanation": "break 运行生成器的 finally，它中止控制器并触发监听器，在循环结束前取消关联的 fetch。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortController",
    "topics": [
      "async-iteration",
      "abort-controller",
      "fetch"
    ]
  },
  {
    "id": 1239,
    "type": "practical",
    "question": "会输出什么？  const h = new Headers({ \"Content-Type\": \"application/json\" }); console.log(h.get(\"content-type\"));",
    "options": [
      "null",
      "undefined",
      "Content-Type",
      "application/json"
    ],
    "correctIndex": 3,
    "explanation": "请求头名称不区分大小写，所以读取 \"content-type\" 能找到存储在 \"Content-Type\" 下的值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Headers",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 1240,
    "type": "practical",
    "question": "会输出什么？  new Response(\"hello fetch\").text().then(t => console.log(t));",
    "options": [
      "hello fetch",
      "null",
      "undefined",
      "一个 Response 对象"
    ],
    "correctIndex": 0,
    "explanation": "用字符串主体构造的 Response，其 text() 会解析为那个确切字符串。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Response/text",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 1241,
    "type": "practical",
    "question": "会输出什么？两个 Promise 的值相同但先后顺序可能变化  const res = new Response(JSON.stringify({ a: 1 })); const copy = res.clone(); Promise.all([res.json(), copy.json()]).then(([x, y]) => console.log(x.a + \",\" + y.a));",
    "options": [
      "1,undefined",
      "1,1",
      "undefined,undefined",
      "同步抛出 TypeError"
    ],
    "correctIndex": 1,
    "explanation": "clone() 在主体被消费前对主体流进行分叉，所以原始对象和克隆对象都能独立解析同一份 JSON。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Response/clone",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 1242,
    "type": "practical",
    "question": "会输出什么？  const req = new Request(\"https://example.test/items\", { method: \"POST\", headers: { \"X-Token\": \"abc\" } }); console.log(req.method + \" \" + req.headers.get(\"x-token\"));",
    "options": [
      "GET null",
      "POST null",
      "POST abc",
      "get abc"
    ],
    "correctIndex": 2,
    "explanation": "Request 保存了规范化的方法 \"POST\"，且请求头可不区分大小写地读为 \"abc\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Request",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 1243,
    "type": "practical",
    "question": "会输出什么？  console.log(new URLSearchParams({ q: \"a b\", page: 2 }).toString());",
    "options": [
      "q=a b&page=2",
      "q=a%20b&page=2",
      "?q=a+b&page=2",
      "q=a+b&page=2"
    ],
    "correctIndex": 3,
    "explanation": "URLSearchParams 按 application/x-www-form-urlencoded 规则序列化，将 \"a b\" 中的空格编码为 \"+\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/URLSearchParams/toString",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 1244,
    "type": "practical",
    "question": "会输出什么？  const res = new Response(\"missing\", { status: 404 }); console.log(res.status + \" \" + res.ok);",
    "options": [
      "404 false",
      "404 true",
      "200 false",
      "missing false"
    ],
    "correctIndex": 0,
    "explanation": "status 报告数字状态码 404，而 ok 为 false，因为 ok 仅在状态码处于 200-299 范围时为 true。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Response/ok",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 1245,
    "type": "practical",
    "question": "会输出什么？  const h = new Headers(); h.append(\"X-Tag\", \"a\"); h.append(\"X-Tag\", \"b\"); console.log(h.get(\"X-Tag\"));",
    "options": [
      "a",
      "a, b",
      "b",
      "ab"
    ],
    "correctIndex": 1,
    "explanation": "重复追加同一个请求头会合并其值，get 以逗号加空格连接返回这些值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Headers",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 1246,
    "type": "practical",
    "question": "会输出什么？  const fd = new FormData(); fd.append(\"user\", \"ada\"); console.log(fd.get(\"user\"));",
    "options": [
      "null",
      "user=ada",
      "ada",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "FormData 按名称存储字段，get(\"user\") 返回所追加的字符串值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/FormData/get",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 1247,
    "type": "practical",
    "question": "会输出什么？  new Response(JSON.stringify({ items: [1, 2, 3] })).json().then(d => console.log(d.items.length));",
    "options": [
      "0",
      "1",
      "undefined",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "json() 将主体文本解析为 JSON，所以 d.items 是数组 [1, 2, 3]，其长度为 3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Response/json",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 1248,
    "type": "practical",
    "question": "会输出什么？  const c = new AbortController(); c.abort(); fetch(\"https://example.test/data\", { signal: c.signal }).catch(e => console.log(e.name));",
    "options": [
      "AbortError",
      "不输出；fetch 会忽略已中止的 signal",
      "TypeError",
      "TimeoutError"
    ],
    "correctIndex": 0,
    "explanation": "用已中止的 signal 调用 fetch 会立即以 AbortError 拒绝，由 catch 输出。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortController",
    "topics": [
      "abort-controller",
      "fetch"
    ]
  },
  {
    "id": 1249,
    "type": "practical",
    "question": "按顺序会输出什么？  const c = new AbortController(); const op = (label, signal) => new Promise((_, rej) => signal.addEventListener(\"abort\", () => rej(label + \":\" + signal.reason.name))); const p1 = op(\"first\", c.signal); const p2 = op(\"second\", c.signal); p1.catch(e => console.log(e)); p2.catch(e => console.log(e)); c.abort();",
    "options": [
      "second:AbortError first:AbortError",
      "first:AbortError second:AbortError",
      "只有 first，第二个监听器会被跳过",
      "什么都不输出；一个 signal 无法拒绝两个操作"
    ],
    "correctIndex": 1,
    "explanation": "两个操作都在共享 signal 上注册了中止监听器。中止按注册顺序触发它们，以 AbortError 原因拒绝两个 Promise。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortSignal",
    "topics": [
      "abort-controller",
      "fetch"
    ]
  },
  {
    "id": 1250,
    "type": "practical",
    "question": "会输出什么？  const c = new AbortController(); const task = fetch(\"https://example.test/x\", { signal: c.signal }).catch(e => console.log(e.message)); c.abort(new Error(\"user pressed stop\"));",
    "options": [
      "默认的 AbortError 消息",
      "什么都不输出，因为自定义原因只能用于 DOMException",
      "user pressed stop",
      "TypeError: Failed to fetch"
    ],
    "correctIndex": 2,
    "explanation": "以自定义原因中止会使待处理的 fetch 以那个确切原因拒绝，所以 catch 输出其消息。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortSignal/reason",
    "topics": [
      "abort-controller",
      "fetch"
    ]
  },
  {
    "id": 1251,
    "type": "practical",
    "question": "按顺序会输出什么？  const c = new AbortController(); const fakeFetch = signal => Promise.resolve(\"payload\"); fakeFetch(c.signal).then(v => console.log(v)); c.abort();",
    "options": [
      "AbortError，因为 abort 在 then 回调之前运行",
      "什么都不输出",
      "输出两次 payload",
      "payload，随后的中止对已 settled 的 Promise 没有影响"
    ],
    "correctIndex": 3,
    "explanation": "假 fetch 的 Promise 在 abort() 运行前已以 \"payload\" 解析。对已 settled 的 Promise 中止无法改变它。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortController",
    "topics": [
      "abort-controller",
      "fetch"
    ]
  },
  {
    "id": 1252,
    "type": "practical",
    "question": "会输出什么？  const c = new AbortController(); c.abort(); console.log(c.signal.reason.name);",
    "options": [
      "AbortError",
      "TypeError",
      "TimeoutError",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "不带自定义原因的普通 abort() 会把名为 \"AbortError\" 的默认 DOMException 存为 signal.reason。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortSignal/reason",
    "topics": [
      "abort-controller"
    ]
  },
  {
    "id": 1253,
    "type": "practical",
    "question": "会输出什么？  const c = new AbortController(); let n = 0; c.signal.addEventListener(\"abort\", () => n++); c.abort(); c.abort(); console.log(n);",
    "options": [
      "0",
      "1",
      "2",
      "抛出异常"
    ],
    "correctIndex": 1,
    "explanation": "中止事件只在第一次 abort 调用时触发。第二次调用是空操作，所以计数器只自增一次。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortController",
    "topics": [
      "abort-controller"
    ]
  },
  {
    "id": 1254,
    "type": "practical",
    "question": "会输出什么？  const c = new AbortController(); c.abort(new Error(\"halt\")); try { c.signal.throwIfAborted(); console.log(\"no throw\"); } catch (e) { console.log(e.message); }",
    "options": [
      "no throw",
      "AbortError",
      "halt",
      "进程崩溃"
    ],
    "correctIndex": 2,
    "explanation": "throwIfAborted 抛出所存储的自定义原因，所以 catch 输出 Error 消息 \"halt\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortSignal/throwIfAborted",
    "topics": [
      "abort-controller"
    ]
  },
  {
    "id": 1255,
    "type": "practical",
    "question": "会输出什么？  const manual = new AbortController(); const combined = AbortSignal.any([manual.signal, AbortSignal.timeout(60)]); manual.abort(); console.log(combined.aborted + \" \" + combined.reason.name);",
    "options": [
      "false undefined",
      "true TimeoutError",
      "false AbortError",
      "true AbortError"
    ],
    "correctIndex": 3,
    "explanation": "派生 signal 在手动输入源同步触发的瞬间就中止，采用其默认 AbortError 原因，早于 60 毫秒超时。",
    "mdnUrl": "https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/any",
    "topics": [
      "timers",
      "abort-controller"
    ]
  },
  {
    "id": 1256,
    "type": "practical",
    "question": "会输出什么？  const c = new AbortController(); c.abort(); let called = false; c.signal.addEventListener(\"abort\", () => { called = true; }); console.log(called);",
    "options": [
      "false",
      "true",
      "抛出异常",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "中止事件在监听器添加前已经触发，向已中止 signal 添加监听器不会重播该事件。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortSignal",
    "topics": [
      "abort-controller"
    ]
  },
  {
    "id": 1257,
    "type": "practical",
    "question": "会输出什么？  const a = new AbortController(); const b = new AbortController(); a.abort(); console.log(b.signal.aborted);",
    "options": [
      "true",
      "false",
      "undefined",
      "读取 b 时抛出"
    ],
    "correctIndex": 1,
    "explanation": "每个控制器拥有独立的 signal。中止控制器 a 不影响控制器 b，它仍可用于重试 fetch。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortController",
    "topics": [
      "abort-controller",
      "fetch"
    ]
  },
  {
    "id": 1258,
    "type": "practical",
    "question": "会输出什么？  const c = new AbortController(); const fn = () => console.log(\"fired\"); c.signal.addEventListener(\"abort\", fn); c.signal.removeEventListener(\"abort\", fn); c.abort(); console.log(\"done\");",
    "options": [
      "fired done",
      "done fired",
      "done",
      "什么都不输出"
    ],
    "correctIndex": 2,
    "explanation": "在中止前移除监听器意味着它永不运行；只有同步的 \"done\" 日志出现。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortSignal",
    "topics": [
      "abort-controller"
    ]
  },
  {
    "id": 1259,
    "type": "practical",
    "question": "按顺序会输出什么？  const c = new AbortController(); c.signal.addEventListener(\"abort\", () => console.log(\"one\")); c.signal.addEventListener(\"abort\", () => console.log(\"two\")); c.abort();",
    "options": [
      "two one",
      "one",
      "等到下一个 tick 前什么都不输出",
      "one two"
    ],
    "correctIndex": 3,
    "explanation": "同一 signal 上的中止监听器在调用 abort() 时按注册顺序同步运行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortSignal",
    "topics": [
      "abort-controller"
    ]
  },
  {
    "id": 1260,
    "type": "practical",
    "question": "按顺序会输出什么？  const c = new AbortController(); const fakeFetch = signal => Promise.resolve(signal.aborted ? \"aborted\" : \"data\"); async function* stream() { try { yield await fakeFetch(c.signal); yield await fakeFetch(c.signal); } finally { c.abort(); } } (async () => { for await (const v of stream()) { console.log(v); break; } console.log(c.signal.aborted); })();",
    "options": [
      "data true",
      "data data true",
      "data false",
      "true"
    ],
    "correctIndex": 0,
    "explanation": "第一个数据块被产生，break 运行生成器 finally 中止控制器，随后 aborted 标志读为 true。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortController",
    "topics": [
      "async-iteration",
      "abort-controller",
      "fetch"
    ]
  },
  {
    "id": 1261,
    "type": "practical",
    "question": "按顺序会输出什么？  const wait = ms => new Promise(r => setTimeout(r, ms)); const c = new AbortController(); setTimeout(() => c.abort(), 5); async function* g() { yield 1; await wait(15); yield 2; } (async () => { try { for await (const v of g()) { console.log(v); c.signal.throwIfAborted(); } } catch (e) { console.log(e.name); } console.log(\"end\"); })();",
    "options": [
      "1 AbortError end",
      "1 2 AbortError end",
      "1 2 end",
      "AbortError end"
    ],
    "correctIndex": 1,
    "explanation": "生成器等待期间定时器中止了控制器。第二个值仍被产生并输出，然后 throwIfAborted 使循环进入 catch。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortSignal/throwIfAborted",
    "topics": [
      "timers",
      "async-iteration",
      "abort-controller"
    ]
  },
  {
    "id": 1262,
    "type": "practical",
    "question": "会输出什么？  const fakeFetch = label => Promise.resolve(label); (async () => { let s = \"\"; for await (const v of [fakeFetch(\"a\"), fakeFetch(\"b\")]) s += v; console.log(s); })();",
    "options": [
      "ba",
      "a",
      "ab",
      "一个 Promise 对象的字符串"
    ],
    "correctIndex": 2,
    "explanation": "for await...of 按数组顺序等待每个类似 fetch 的 Promise，由解析值拼出 \"ab\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for-await...of",
    "topics": [
      "async-iteration",
      "fetch"
    ]
  },
  {
    "id": 1263,
    "type": "practical",
    "question": "会输出什么？  const fakeFetch = signal => new Promise((res, rej) => { const t = setTimeout(() => res(\"late\"), 50); signal.addEventListener(\"abort\", () => { clearTimeout(t); rej(signal.reason); }); }); (async () => { try { console.log(await fakeFetch(AbortSignal.timeout(5))); } catch (e) { console.log(e.name); } })();",
    "options": [
      "late",
      "AbortError",
      "什么都不输出",
      "TimeoutError"
    ],
    "correctIndex": 3,
    "explanation": "5 毫秒超时信号先触发，清除了待处理的定时器，并以其 TimeoutError 原因拒绝。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortSignal/timeout",
    "topics": [
      "timers",
      "abort-controller",
      "fetch"
    ]
  },
  {
    "id": 1264,
    "type": "practical",
    "question": "按顺序会输出什么？  const c = new AbortController(); const responseBody = { [Symbol.asyncIterator]() { let i = 0; return { async next() { i++; if (i === 1) return { value: \"chunk\", done: false }; c.signal.throwIfAborted(); return { value: undefined, done: true }; } }; } }; (async () => { try { for await (const chunk of responseBody) { console.log(chunk); c.abort(); } } catch (e) { console.log(e.name); } })();",
    "options": [
      "chunk AbortError",
      "chunk",
      "AbortError chunk",
      "chunk chunk AbortError"
    ],
    "correctIndex": 0,
    "explanation": "主体产生一个数据块，循环中止控制器，下一次 next() 调用将中止原因抛出循环外。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for-await...of",
    "topics": [
      "async-iteration",
      "fetch",
      "abort-controller"
    ]
  },
  {
    "id": 1265,
    "type": "practical",
    "question": "会输出什么？  async function* count() { let i = 0; while (i < 3) { i++; yield i; } } (async () => { for await (const v of count()) { if (v === 2) break; console.log(v); } })();",
    "options": [
      "1 2 3",
      "1",
      "1 2",
      "3"
    ],
    "correctIndex": 1,
    "explanation": "只输出第一个值。当 v 为 2 时循环在输出它之前就已 break，而此前已经输出了 1。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for-await...of",
    "topics": [
      "async-iteration"
    ]
  },
  {
    "id": 1266,
    "type": "practical",
    "question": "会输出什么？\n\nconsole.log('abcdef'.substring(4, 1));",
    "options": [
      "'ef'",
      "''",
      "'abcd'",
      "'bcd'"
    ],
    "correctIndex": 3,
    "explanation": "当第一个参数大于第二个参数时，substring 会交换两个参数，所以 substring(4, 1) 等同于 substring(1, 4)，返回 'bcd'。与 slice 不同，它还把负值当作 0 处理。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/substring",
    "topics": [
      "strings",
      "string-methods"
    ]
  },
  {
    "id": 1267,
    "type": "practical",
    "question": "会输出什么？\n\nconsole.log('7'.padStart(3, 'ab'), 'abc'.padEnd(2, 'x'));",
    "options": [
      "'ab7 abc'",
      "'7ab abcxx'",
      "'ab7 abx'",
      "'  7 abcxx'"
    ],
    "correctIndex": 0,
    "explanation": "padStart 在左侧重复填充 'ab' 直到长度为 3，得到 'ab7'。padEnd 从不截断：'abc' 已经长于 2，所以原样返回。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/padStart",
    "topics": [
      "strings",
      "string-methods"
    ]
  },
  {
    "id": 1268,
    "type": "practical",
    "question": "会输出什么？\n\nconst s = '  hi \\n';\nconsole.log(s.trimStart().length, s.trimEnd().length, s.trim().length);",
    "options": [
      "6 6 6",
      "2 4 4",
      "4 4 2",
      "4 4 4"
    ],
    "correctIndex": 2,
    "explanation": "trimStart 只移除开头的两个空格（'hi \\n'，长度 4），trimEnd 只移除末尾的空格和换行（'  hi'，长度 4），trim 移除两端，剩下 'hi'（长度 2）。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/trimStart",
    "topics": [
      "strings",
      "string-methods"
    ]
  },
  {
    "id": 1269,
    "type": "practical",
    "question": "会输出什么？\n\nconsole.log(JSON.stringify('abc'.at(-1)), JSON.stringify('abc'.charAt(-1)));",
    "options": [
      "\"c\" \"c\"",
      "\"\" \"c\"",
      "\"c\" \"\"",
      "\"a\" \"\""
    ],
    "correctIndex": 2,
    "explanation": "at() 接受从末尾计数的负索引，所以 at(-1) 是 'c'。charAt() 不支持负索引，对越界位置返回空字符串。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/at",
    "topics": [
      "strings",
      "string-methods"
    ]
  },
  {
    "id": 1270,
    "type": "practical",
    "question": "会输出什么？\n\nconsole.log('banana'.lastIndexOf('na'), 'banana'.lastIndexOf('na', 3), 'banana'.indexOf('na', -5));",
    "options": [
      "4 2 2",
      "2 2 2",
      "4 4 0",
      "5 3 2"
    ],
    "correctIndex": 0,
    "explanation": "lastIndexOf 找到最右侧的 'na'，位于索引 4；从位置 3 开始向后搜索则只限于索引 2 的匹配。indexOf 的负 fromIndex 按 0 处理，所以找到索引 2 的第一个匹配。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/lastIndexOf",
    "topics": [
      "strings",
      "string-methods"
    ]
  },
  {
    "id": 1271,
    "type": "practical",
    "question": "会输出什么？\n\nconsole.log('a1b2c'.split(/(\\d)/).join('-'));",
    "options": [
      "a-b-c",
      "a1b2c",
      "a-1-b-2-c",
      "1-2"
    ],
    "correctIndex": 2,
    "explanation": "当 split 分隔符是带捕获组的正则表达式时，捕获的子字符串会包含在结果数组中，得到 ['a','1','b','2','c']，而不是仅匹配之间的文本。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/split",
    "topics": [
      "strings",
      "string-methods"
    ]
  },
  {
    "id": 1272,
    "type": "practical",
    "question": "会输出什么？\n\nconsole.log('John Smith'.replace(/(\\w+)\\s(\\w+)/, '$2 $1'));",
    "options": [
      "John Smith",
      "Smith John",
      "John John",
      "$2 $1"
    ],
    "correctIndex": 1,
    "explanation": "替换字符串中，$1 和 $2 分别引用第一个和第二个捕获组。交换它们会颠倒两个单词，得到 'Smith John'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/replace",
    "topics": [
      "strings",
      "string-methods"
    ]
  },
  {
    "id": 1273,
    "type": "practical",
    "question": "会输出什么？\n\nconsole.log('a-b-c'.replaceAll('-', '$$'));",
    "options": [
      "a$b$c",
      "a-b-c",
      "a$$b$$c",
      "abc"
    ],
    "correctIndex": 0,
    "explanation": "replaceAll 替换每一个 '-'。替换字符串中的 '$$' 是转义的美元符号，插入一个字面的 '$'，所以每个连字符变成单个 '$'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/replaceAll",
    "topics": [
      "strings",
      "string-methods"
    ]
  },
  {
    "id": 1274,
    "type": "practical",
    "question": "会输出什么？\n\nconsole.log(JSON.stringify('a1 b22 c333'.match(/\\d+/g)));",
    "options": [
      "[\"1,22,333\"]",
      "[\"a1 b22 c333\"]",
      "null",
      "[\"1\",\"22\",\"333\"]"
    ],
    "correctIndex": 3,
    "explanation": "带全局标志时，match() 按顺序返回每个匹配子字符串组成的数组。不带全局标志时，它会返回单个匹配数组（附带 index 和分组属性）。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/match",
    "topics": [
      "strings",
      "string-methods"
    ]
  },
  {
    "id": 1275,
    "type": "practical",
    "question": "会输出什么？\n\nconsole.log('😀'.length, '😀'.codePointAt(0));",
    "options": [
      "1 128512",
      "2 55357",
      "2 128512",
      "1 55357"
    ],
    "correctIndex": 2,
    "explanation": "字符串是 16 位代码单元的序列，所以这个星平面字符占用一个代理对，length 为 2。codePointAt(0) 将该代理对解码为完整码点 128512，而 charCodeAt(0) 只返回第一个代码单元 55357。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/codePointAt",
    "topics": [
      "strings",
      "string-methods"
    ]
  },
  {
    "id": 1276,
    "type": "practical",
    "question": "会输出什么？\n\nconsole.log('abcdef'.startsWith('cd', 2), 'abcdef'.endsWith('cd', 4), 'abcdef'.endsWith('cd', 2));",
    "options": [
      "true true false",
      "true false false",
      "false true true",
      "true true true"
    ],
    "correctIndex": 0,
    "explanation": "startsWith 的第二个参数是开始搜索的位置，所以索引 2 处的 'cd' 匹配。endsWith 的第二个参数是所考虑字符串的结束索引：只考虑前 4 个字符 'abcd' 以 'cd' 结尾，但只考虑 'ab' 时不以 'cd' 结尾。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/startsWith",
    "topics": [
      "strings",
      "string-methods"
    ]
  },
  {
    "id": 1277,
    "type": "practical",
    "question": "会输出什么？\n\nconst s = 'e\\u0301';\nconsole.log(s.length, s.normalize('NFC').length);",
    "options": [
      "1 1",
      "2 2",
      "2 1",
      "1 2"
    ],
    "correctIndex": 2,
    "explanation": "该字面量是 'e' 后跟一个组合重音符号，共两个代码单元。NFC 规范化将它们组合成单个码点 'é'，所以规范化后长度为 1。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/normalize",
    "topics": [
      "strings",
      "string-methods"
    ]
  },
  {
    "id": 1278,
    "type": "practical",
    "question": "会输出什么？\n\nconst m = new Map();\nm.set('a', 1);\nm.set('b', 2);\nm.set('a', 3);\nconsole.log([...m.keys()].join(','), m.size, m.get('a'));",
    "options": [
      "b,a 2 3",
      "a,b 3 3",
      "b,a 3 1",
      "a,b 2 3"
    ],
    "correctIndex": 3,
    "explanation": "为已存在的键再次 set 会覆盖其值，但保留原来的插入位置。因此 Map 仍有键 a 再 b，size 为 2，且 'a' 的更新值为 3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map/set",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 1279,
    "type": "practical",
    "question": "会输出什么？\n\nconst m = new Map([['a', 1], ['b', 2], ['c', 3]]);\nm.delete('a');\nm.set('a', 9);\nconsole.log([...m.keys()].join(','));",
    "options": [
      "a,b,c",
      "b,c,a",
      "a,c,b",
      "c,b,a"
    ],
    "correctIndex": 1,
    "explanation": "删除 'a' 会完全移除其条目，所以再次 set 会把它作为新条目插入末尾。因此迭代顺序为 b、c、a。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map/delete",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 1280,
    "type": "practical",
    "question": "会输出什么？\n\nconst m = new Map();\nm.set('x', undefined);\nconsole.log(m.has('x'), m.get('x'), m.has('missing'));",
    "options": [
      "true undefined false",
      "false undefined false",
      "true undefined true",
      "false undefined true"
    ],
    "correctIndex": 0,
    "explanation": "显式设为 undefined 的键是存在的，所以尽管 get('x') 返回 undefined，has('x') 为 true。has() 是区分已存 undefined 与缺失键的可靠方式。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map/has",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 1281,
    "type": "practical",
    "question": "会输出什么？\n\nconst m = new Map();\nm.set(1, 'num');\nm.set('1', 'str');\nm.set(true, 'bool');\nconsole.log(m.size, m.get(1), m.get('1'), m.get(true));",
    "options": [
      "1 num str bool",
      "2 num num bool",
      "3 bool bool bool",
      "3 num str bool"
    ],
    "correctIndex": 3,
    "explanation": "Map 键按 SameValueZero 比较且不强制转为字符串，所以数字 1、字符串 '1' 和布尔值 true 是三个不同键，各自返回其值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 1282,
    "type": "practical",
    "question": "会输出什么？\n\nconst m = new Map();\nm.set(-0, 'neg');\nm.set(0, 'pos');\nconsole.log(m.size, m.get(-0));",
    "options": [
      "2 neg",
      "1 pos",
      "2 pos",
      "1 neg"
    ],
    "correctIndex": 1,
    "explanation": "SameValueZero 键比较将 +0 与 -0 视为同一键。第二次 set() 覆盖第一次，只留下一个条目，其值为 'pos'，所以 get(-0) 也返回 'pos'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 1283,
    "type": "practical",
    "question": "会输出什么？\n\nconst o = { id: 1 };\nconst s = new Set();\ns.add(o).add(o).add({ id: 1 });\nconsole.log(s.size, s.has(o), s.has({ id: 1 }));",
    "options": [
      "3 true true",
      "2 true false",
      "1 true true",
      "2 false false"
    ],
    "correctIndex": 1,
    "explanation": "Set 对对象的成员判定按引用恒等。同一个对象 o 添加两次只计一次，而内容相等的新对象字面量是不同条目，所以 size 为 2，has(o) 为 true，对新 { id: 1 } 调 has 为 false。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Set/has",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 1284,
    "type": "practical",
    "question": "会输出什么？\n\nconst parts = [];\nnew Map([['a', 1], ['b', 2]]).forEach((v, k) => parts.push(k + '=' + v));\nconsole.log(parts.join(';'));",
    "options": [
      "1=a;2=b",
      "a=1;b=2",
      "2=b;1=a",
      "b=2;a=1"
    ],
    "correctIndex": 1,
    "explanation": "Map.prototype.forEach 以 (value, key, map) 调用回调——值在前，不同于 for..of 解构。push 表达式套用该顺序得到 'a=1;b=2'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map/forEach",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 1285,
    "type": "practical",
    "question": "会输出什么？\n\nconst m = new Map([['a', 1], ['b', 2], ['c', 3]]);\nconst it = m.entries();\nit.next();\nconsole.log(JSON.stringify([...it]));",
    "options": [
      "[[\"a\",1],[\"b\",2],[\"c\",3]]",
      "[[\"c\",3]]",
      "[[\"b\",2],[\"c\",3]]",
      "[]"
    ],
    "correctIndex": 2,
    "explanation": "迭代器在推进过程中被消费。it.next() 取走第一个条目后，展开同一迭代器只得到剩余条目 [['b',2],['c',3]]。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map/entries",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 1286,
    "type": "practical",
    "question": "会输出什么？\n\nconst u = new Set([1, 2]).union(new Set([2, 3]));\nconsole.log([...u].join(','));",
    "options": [
      "1,2,3",
      "2",
      "1,2,2,3",
      "3,2,1"
    ],
    "correctIndex": 0,
    "explanation": "Set.prototype.union 返回包含两个集合元素、且去重的新集合，并保持首次出现顺序：1、2，然后 3。原集合不被修改。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Set/union",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 1287,
    "type": "practical",
    "question": "会输出什么？\n\nconst wm = new WeakMap();\nconst o = {};\nwm.set(o, 'hit');\nlet caught = 'none';\ntry { wm.set('seed', 1); } catch (e) { caught = e.constructor.name; }\nconsole.log(wm.get(o), wm.get({}), caught);",
    "options": [
      "hit hit none",
      "undefined undefined TypeError",
      "hit undefined none",
      "hit undefined TypeError"
    ],
    "correctIndex": 3,
    "explanation": "WeakMap 键必须是对象：get(o) 因引用相同返回所存的 'hit'，get({}) 用新对象返回 undefined，而 set('seed', 1) 因字符串不能作弱键而抛出 TypeError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/WeakMap",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 1288,
    "type": "practical",
    "question": "会输出什么？\n\nconsole.log(JSON.stringify([...new Set(['x', 'y']).entries()]));",
    "options": [
      "[[\"x\",\"y\"]]",
      "[[\"x\",\"x\"],[\"y\",\"y\"]]",
      "[[0,\"x\"],[1,\"y\"]]",
      "[[\"x\",0],[\"y\",1]]"
    ],
    "correctIndex": 1,
    "explanation": "Set 没有独立的键和值，所以其 entries() 迭代器对每个元素产生 [value, value] 对，得到 [['x','x'],['y','y']]。这使 Set 的迭代器接口与 Map 兼容。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Set/entries",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 1289,
    "type": "practical",
    "question": "会输出什么？\n\nconsole.log(Object.is([...new Set([-0])][0], -0));",
    "options": [
      "true",
      "false",
      "undefined",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "当 Set（或 Map 键）存储 -0 时，会作为 SameValueZero 处理的一部分将其规范化为 +0。因此展开该集合得到 +0，Object.is(+0, -0) 为 false。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Set",
    "topics": [
      "map-set"
    ]
  },
  {
    "id": 1290,
    "type": "practical",
    "question": "会打印什么？\n\nconst { title: heading = 'Untitled', pages } = { pages: 12 };\nconsole.log(JSON.stringify({ heading, pages }));",
    "options": [
      "{\"heading\":\"Untitled\",\"pages\":12}",
      "{\"heading\":undefined,\"pages\":12}",
      "{\"heading\":\"Untitled\",\"pages\":undefined}",
      "{\"pages\":12}"
    ],
    "correctIndex": 0,
    "explanation": "title 不存在（为 undefined），所以 heading 回退到 'Untitled'；pages 直接绑定为 12。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring"
    ]
  },
  {
    "id": 1291,
    "type": "practical",
    "question": "会打印什么？\n\nconst palette = ['red', 'green', 'blue'];\nconst [primary, , accent] = palette;\nconsole.log(JSON.stringify({ primary, accent }));",
    "options": [
      "{\"primary\":\"red\",\"accent\":\"green\"}",
      "{\"primary\":\"red\",\"accent\":\"blue\"}",
      "{\"primary\":\"green\",\"accent\":\"blue\"}",
      "{\"primary\":\"red\"}"
    ],
    "correctIndex": 1,
    "explanation": "空槽跳过 'green'，所以 primary 得到 'red'，accent 得到 'blue'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring"
    ]
  },
  {
    "id": 1292,
    "type": "practical",
    "question": "会打印什么？\n\nconst input = { settings: undefined };\nconst { settings: { theme = 'dark' } = {} } = input;\nconsole.log(theme);",
    "options": [
      "light",
      "undefined",
      "dark",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "settings 为 undefined，所以嵌套模式的默认值 {} 生效，然后 theme 回退到 'dark'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring"
    ]
  },
  {
    "id": 1293,
    "type": "practical",
    "question": "会打印什么？\n\nfunction scores() { return [10, 20, 30]; }\nconst [start, , finish] = scores();\nconsole.log(start + finish);",
    "options": [
      "30",
      "50",
      "undefined",
      "40"
    ],
    "correctIndex": 3,
    "explanation": "跳过中间元素后，start 为 10、finish 为 30，所以和为 40。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring"
    ]
  },
  {
    "id": 1294,
    "type": "practical",
    "question": "会打印什么？\n\nconst field = 'rating';\nconst { [field]: rating, count } = { rating: 9, count: 4 };\nconsole.log(rating * count);",
    "options": [
      "36",
      "9",
      "4",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "计算键 [field] 读取 rating 属性，所以 rating 为 9，9 * 4 等于 36。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring"
    ]
  },
  {
    "id": 1295,
    "type": "practical",
    "question": "会打印什么？\n\nconst [firstUnique, secondUnique] = new Set([7, 7, 8, 9]);\nconsole.log(JSON.stringify([firstUnique, secondUnique]));",
    "options": [
      "[7,7]",
      "[7,8]",
      "[7,9]",
      "[8,9]"
    ],
    "correctIndex": 1,
    "explanation": "数组模式消费 Set 的迭代器，去重后其值为 7、8、9，所以前两个绑定为 7 和 8。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring"
    ]
  },
  {
    "id": 1296,
    "type": "practical",
    "question": "会打印什么？\n\nconst [aChar, bChar] = 'xy';\nconsole.log(aChar + ',' + bChar);",
    "options": [
      "xy",
      "undefined,y",
      "x,y",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "字符串逐字符可迭代，所以模式绑定 'x' 和 'y'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring"
    ]
  },
  {
    "id": 1297,
    "type": "practical",
    "question": "会打印什么？\n\nlet firstRunner = 'Ana';\nlet secondRunner = 'Ben';\n[firstRunner, secondRunner] = [secondRunner, firstRunner];\nconsole.log(firstRunner + ' and ' + secondRunner);",
    "options": [
      "Ana and Ben",
      "Ana and Ana",
      "undefined and undefined",
      "Ben and Ana"
    ],
    "correctIndex": 3,
    "explanation": "先构造右侧数组，然后模式把其元素赋给已有变量，无需临时变量即可交换它们。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring"
    ]
  },
  {
    "id": 1298,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(Math.min(...[4, 2, 9, 2]));",
    "options": [
      "2",
      "4",
      "9",
      "[4,2,9,2]"
    ],
    "correctIndex": 0,
    "explanation": "展开将数组展开为独立参数 4、2、9、2，Math.min 返回最小值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Spread_syntax",
    "topics": [
      "spread-rest"
    ]
  },
  {
    "id": 1299,
    "type": "practical",
    "question": "会打印什么？\n\nconst leftPart = [1, 2];\nconst rightPart = [2, 3];\nconsole.log(JSON.stringify([...leftPart, ...rightPart]));",
    "options": [
      "[1,2,3]",
      "[1,2,2,3]",
      "[[1,2],[2,3]]",
      "[2,3,1,2]"
    ],
    "correctIndex": 1,
    "explanation": "每个展开按顺序贡献其元素，先 1、2，然后 2、3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Spread_syntax",
    "topics": [
      "spread-rest"
    ]
  },
  {
    "id": 1300,
    "type": "practical",
    "question": "会打印什么？\n\nconst mergedPrefs = { ...{ theme: 'light', volume: 5 }, volume: 9 };\nconsole.log(JSON.stringify(mergedPrefs));",
    "options": [
      "{\"theme\":\"light\",\"volume\":5}",
      "{\"volume\":9}",
      "{\"theme\":\"light\",\"volume\":9}",
      "{\"theme\":\"light\"}"
    ],
    "correctIndex": 2,
    "explanation": "对象展开复制 theme 和 volume，然后后面显式的 volume: 9 覆盖复制的值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Spread_syntax",
    "topics": [
      "spread-rest"
    ]
  },
  {
    "id": 1301,
    "type": "practical",
    "question": "会打印什么？\n\nconst shared = { count: 1 };\nconst holder = { shared };\nconst cloneHolder = { ...holder };\ncloneHolder.shared.count = 5;\nconsole.log(holder.shared.count);",
    "options": [
      "1",
      "undefined",
      "TypeError",
      "5"
    ],
    "correctIndex": 3,
    "explanation": "对象展开是浅复制：cloneHolder.shared 与 holder.shared 是同一对象，所以修改通过 holder 也可见。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Spread_syntax",
    "topics": [
      "spread-rest"
    ]
  },
  {
    "id": 1302,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(JSON.stringify([...new Set([3, 1, 3, 2, 1])]));",
    "options": [
      "[3,1,2]",
      "[3,1,3,2,1]",
      "[1,2,3]",
      "[3,1]"
    ],
    "correctIndex": 0,
    "explanation": "Set 按插入顺序保留首次出现的值（3、1、2），将其展开为数组时保留该顺序。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Spread_syntax",
    "topics": [
      "spread-rest"
    ]
  },
  {
    "id": 1303,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(JSON.stringify({ ...null, ...undefined, ready: true }));",
    "options": [
      "TypeError",
      "{\"ready\":true}",
      "{\"ready\":false}",
      "{}"
    ],
    "correctIndex": 1,
    "explanation": "对 null 和 undefined 做对象展开不贡献任何属性也不抛错，只剩下 ready。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Spread_syntax",
    "topics": [
      "spread-rest"
    ]
  },
  {
    "id": 1304,
    "type": "practical",
    "question": "会打印什么？\n\nconst queue = [1];\nqueue.push(...[2, 3]);\nconsole.log(JSON.stringify(queue));",
    "options": [
      "[1,[2,3]]",
      "[2,3]",
      "[1,2,3]",
      "[1,2]"
    ],
    "correctIndex": 2,
    "explanation": "展开 [2, 3] 把 2 和 3 作为独立参数传给 push，追加两个元素。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Spread_syntax",
    "topics": [
      "spread-rest"
    ]
  },
  {
    "id": 1305,
    "type": "practical",
    "question": "会打印什么？\n\nfunction totalWithFirst(first, ...rest) { return first + rest.length; }\nconsole.log(totalWithFirst(10, 1, 2, 3));",
    "options": [
      "10",
      "16",
      "undefined",
      "13"
    ],
    "correctIndex": 3,
    "explanation": "first 为 10，rest 参数收集 [1, 2, 3]，其长度为 3，所以结果为 13。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/rest_parameters",
    "topics": [
      "spread-rest"
    ]
  },
  {
    "id": 1306,
    "type": "practical",
    "question": "会打印什么？\n\nconst library = { science: { title: 'Physics' } };\nconsole.log(library?.science?.title);",
    "options": [
      "Physics",
      "undefined",
      "null",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "两层都存在，所以链正常读取 science.title，返回 'Physics'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining"
    ]
  },
  {
    "id": 1307,
    "type": "practical",
    "question": "会打印什么？\n\nconst cart = { items: null };\nconsole.log(cart?.items?.[0]);",
    "options": [
      "null",
      "undefined",
      "0",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "items 为 null，所以第二个 ?. 短路了索引访问，结果为 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining"
    ]
  },
  {
    "id": 1308,
    "type": "practical",
    "question": "会打印什么？\n\nconst sensor = { reading: 0 };\nconsole.log(sensor?.reading?.toFixed(1));",
    "options": [
      "undefined",
      "0",
      "0.0",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "0 不是 null 或 undefined，所以链不短路，toFixed(1) 运行，产生 '0.0'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining"
    ]
  },
  {
    "id": 1309,
    "type": "practical",
    "question": "会打印什么？\n\nlet attempts = 0;\nconst service = {};\nconsole.log(service.send?.(++attempts), attempts);",
    "options": [
      "undefined 1",
      "0 0",
      "TypeError",
      "undefined 0"
    ],
    "correctIndex": 3,
    "explanation": "send 不存在，所以可选调用返回 undefined，且不求值其参数 ++attempts；attempts 保持为 0。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining"
    ]
  },
  {
    "id": 1310,
    "type": "practical",
    "question": "会打印什么？\n\nconst drawer = { pens: 3 };\nconst slot = 'rulers';\nconsole.log(drawer?.[slot]?.length);",
    "options": [
      "undefined",
      "3",
      "null",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "drawer.rulers 为 undefined，所以 ?.length 访问短路为 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining"
    ]
  },
  {
    "id": 1311,
    "type": "practical",
    "question": "会打印什么？\n\nconst currentUser = null;\ntry {\n  console.log((currentUser?.profile).name);\n} catch (error) {\n  console.log(error.constructor.name);\n}",
    "options": [
      "undefined",
      "TypeError",
      "null",
      "profile"
    ],
    "correctIndex": 1,
    "explanation": "括号结束了可选链，所以从 undefined 读取 .name，抛出 TypeError，由 catch 分支报告。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining"
    ]
  },
  {
    "id": 1312,
    "type": "practical",
    "question": "会打印什么？\n\nconst counterBox = { value: 41, bump() { return this.value + 1; } };\nconsole.log(counterBox.bump?.());",
    "options": [
      "undefined",
      "41",
      "42",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "bump 存在，且可选调用仍把 this 绑定到 counterBox，所以返回 42。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining"
    ]
  },
  {
    "id": 1313,
    "type": "practical",
    "question": "会打印什么？\n\nconst rowsData = [[1], [2]];\nconsole.log(rowsData?.[5]?.[0]);",
    "options": [
      "1",
      "null",
      "TypeError",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "索引 5 越界（为 undefined），所以第二个 ?. 在对其索引前短路。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining"
    ]
  },
  {
    "id": 1314,
    "type": "practical",
    "question": "会打印什么？\n\nconst account = { owner: null };\nconsole.log(account?.owner?.email);",
    "options": [
      "undefined",
      "null",
      "TypeError",
      "\"\""
    ],
    "correctIndex": 0,
    "explanation": "owner 为 null，所以 ?.email 短路为 undefined 而不抛错。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining"
    ]
  },
  {
    "id": 1315,
    "type": "practical",
    "question": "会打印什么？\n\nconst viewer = { profile: null };\ntry {\n  console.log(viewer?.profile.name);\n} catch (error) {\n  console.log(error.constructor.name);\n}",
    "options": [
      "undefined",
      "TypeError",
      "null",
      "name"
    ],
    "correctIndex": 1,
    "explanation": "viewer 存在，所以 ?.profile 通过，但普通 .name 随后解引用 null 并抛出 TypeError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining"
    ]
  },
  {
    "id": 1316,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(JSON.stringify([false ?? true, '' ?? 'filled', 0 ?? 9]));",
    "options": [
      "[true,\"filled\",9]",
      "[false,\"filled\",0]",
      "[false,\"\",0]",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "false、'' 和 0 都是已定义的值，所以 ?? 保持每个左操作数不变。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "nullish-coalescing"
    ]
  },
  {
    "id": 1317,
    "type": "practical",
    "question": "会打印什么？\n\nlet increments = 0;\nconst chosen = 5 ?? (increments += 1);\nconsole.log(JSON.stringify([chosen, increments]));",
    "options": [
      "[5,1]",
      "[1,1]",
      "[6,1]",
      "[5,0]"
    ],
    "correctIndex": 3,
    "explanation": "5 不是 null 或 undefined，所以 ?? 短路，自增表达式永不运行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "nullish-coalescing"
    ]
  },
  {
    "id": 1318,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(null ?? undefined ?? 'third' ?? 'fourth');",
    "options": [
      "third",
      "fourth",
      "undefined",
      "null"
    ],
    "correctIndex": 0,
    "explanation": "求值从左到右跳过 null 和 undefined，在第一个已定义值 'third' 处停止。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "nullish-coalescing"
    ]
  },
  {
    "id": 1319,
    "type": "practical",
    "question": "会打印什么？\n\nlet mode = null;\nmode ??= 'dark';\nlet volumeLevel = 0;\nvolumeLevel ??= 9;\nconsole.log(mode + '|' + volumeLevel);",
    "options": [
      "dark|9",
      "dark|0",
      "null|0",
      "undefined|9"
    ],
    "correctIndex": 1,
    "explanation": "mode 为 null，所以 ??= 赋值 'dark'；volumeLevel 为 0，不是 null 或 undefined，所以保持 0。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "nullish-coalescing"
    ]
  },
  {
    "id": 1320,
    "type": "practical",
    "question": "会打印什么？\n\nconst labelText = '';\nconsole.log(JSON.stringify([labelText ?? 'fallback', labelText || 'fallback']));",
    "options": [
      "[\"fallback\",\"fallback\"]",
      "[\"\",\"\"]",
      "[\"\",\"fallback\"]",
      "[\"fallback\",\"\"]"
    ],
    "correctIndex": 2,
    "explanation": "?? 保留 ''，因为它已定义；而 || 把假值的 '' 替换为 'fallback'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Logical_OR",
    "topics": [
      "nullish-coalescing"
    ]
  },
  {
    "id": 1321,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(undefined ?? null ?? 0 ?? 7);",
    "options": [
      "7",
      "undefined",
      "null",
      "0"
    ],
    "correctIndex": 3,
    "explanation": "该链跳过 undefined 和 null，然后在第一个非 nullish 值 0 处停止。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "nullish-coalescing"
    ]
  },
  {
    "id": 1322,
    "type": "practical",
    "question": "会打印什么？\n\nconst settings = null;\nconsole.log(settings?.theme ?? 'light');",
    "options": [
      "light",
      "undefined",
      "null",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "settings 为 null，所以 ?.theme 得到 undefined，?? 将其替换为 'light'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining",
      "nullish-coalescing"
    ]
  },
  {
    "id": 1323,
    "type": "practical",
    "question": "会打印什么？\n\nconst userProfile = { name: '' };\nconsole.log(JSON.stringify(userProfile?.name ?? 'Guest'));",
    "options": [
      "\"Guest\"",
      "\"\"",
      "undefined",
      "\"null\""
    ],
    "correctIndex": 1,
    "explanation": "name 为 ''，?. 原样传递它，?? 保留它，因为 '' 不是 nullish；JSON 将其显示为空字符串。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "optional-chaining",
      "nullish-coalescing"
    ]
  },
  {
    "id": 1324,
    "type": "practical",
    "question": "会打印什么？\n\nconst shopCart = { total: 0 };\nconsole.log(shopCart?.total ?? 99);",
    "options": [
      "99",
      "undefined",
      "0",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "total 为 0：存在，所以 ?. 传递它；已定义，所以 ?? 保留 0 而不是 99。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "optional-chaining",
      "nullish-coalescing"
    ]
  },
  {
    "id": 1325,
    "type": "practical",
    "question": "会打印什么？\n\nconst apiConfig = { host: 'example.test' };\nconsole.log(apiConfig?.timeout ?? 3000);",
    "options": [
      "undefined",
      "0",
      "TypeError",
      "3000"
    ],
    "correctIndex": 3,
    "explanation": "timeout 不存在（为 undefined），所以 ?? 提供默认值 3000。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "optional-chaining",
      "nullish-coalescing"
    ]
  },
  {
    "id": 1326,
    "type": "practical",
    "question": "会打印什么？\n\nconst recordBox = { entries: { alpha: 1 } };\nconst wantedKey = 'beta';\nconsole.log(recordBox?.entries?.[wantedKey] ?? 'missing');",
    "options": [
      "missing",
      "1",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "entries.beta 为 undefined，所以使用后备值 'missing'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining",
      "nullish-coalescing"
    ]
  },
  {
    "id": 1327,
    "type": "practical",
    "question": "会打印什么？\n\nconst provider = { fetchScore() { return 0; } };\nconsole.log(provider?.fetchScore?.() ?? -1);",
    "options": [
      "-1",
      "0",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "fetchScore 存在并返回 0，?. 得到它，?? 因 0 不是 nullish 而保留它。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "optional-chaining",
      "nullish-coalescing"
    ]
  },
  {
    "id": 1328,
    "type": "practical",
    "question": "会打印什么？\n\nlet fallbackCalls = 0;\nconst configValue = { retries: 0 }?.retries ?? (fallbackCalls += 1);\nconsole.log(JSON.stringify([configValue, fallbackCalls]));",
    "options": [
      "[0,1]",
      "[1,1]",
      "[0,0]",
      "[1,0]"
    ],
    "correctIndex": 2,
    "explanation": "retries 为 0，不是 nullish，所以 ?? 从不求值后备的自增表达式。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    "topics": [
      "optional-chaining",
      "nullish-coalescing"
    ]
  },
  {
    "id": 1329,
    "type": "practical",
    "question": "会打印什么？\n\nconst dataSource = { user: { role: 'admin' } };\nconsole.log(dataSource?.user?.role ?? 'viewer');",
    "options": [
      "viewer",
      "undefined",
      "TypeError",
      "admin"
    ],
    "correctIndex": 3,
    "explanation": "深层可选链到达已定义值 'admin'，所以 ?? 不替换为 'viewer'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
    "topics": [
      "optional-chaining",
      "nullish-coalescing"
    ]
  },
  {
    "id": 1330,
    "type": "practical",
    "question": "会打印什么？\n\nconst [headItem, ...tailItems] = [8, 9, 10, 11];\nconsole.log(JSON.stringify({ headItem, tailItems }));",
    "options": [
      "{\"headItem\":8,\"tailItems\":[9,10,11]}",
      "{\"headItem\":8,\"tailItems\":[8,9,10,11]}",
      "{\"headItem\":[9,10,11]}",
      "{\"tailItems\":[9,10,11]}"
    ],
    "correctIndex": 0,
    "explanation": "headItem 绑定第一个元素，数组 rest 把剩余元素收集到新数组中。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring",
      "spread-rest"
    ]
  },
  {
    "id": 1331,
    "type": "practical",
    "question": "会打印什么？\n\nconst { id, ...publicInfo } = { id: 7, name: 'Ana', active: true };\nconsole.log(JSON.stringify(publicInfo));",
    "options": [
      "{\"id\":7,\"name\":\"Ana\",\"active\":true}",
      "{\"name\":\"Ana\",\"active\":true}",
      "{\"id\":7}",
      "[\"Ana\",true]"
    ],
    "correctIndex": 1,
    "explanation": "id 按名称取出，对象 rest 把其余自有可枚举属性收集到新对象中。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring",
      "spread-rest"
    ]
  },
  {
    "id": 1332,
    "type": "practical",
    "question": "会打印什么？\n\nfunction joinAfterFirst(firstValue, ...restValues) { return firstValue + ':' + restValues.join('-'); }\nconsole.log(joinAfterFirst('start', 'x', 'y'));",
    "options": [
      "start:x,y",
      "x-y",
      "start:x-y",
      "start:undefined"
    ],
    "correctIndex": 2,
    "explanation": "firstValue 为 'start'，rest 参数是数组 ['x', 'y']，以 '-' 连接。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/rest_parameters",
    "topics": [
      "destructuring",
      "spread-rest"
    ]
  },
  {
    "id": 1333,
    "type": "practical",
    "question": "会打印什么？\n\nfunction describeItem({ label, ...meta }) { return label + '=' + meta.color; }\nconsole.log(describeItem({ label: 'pen', color: 'blue', size: 2 }));",
    "options": [
      "undefined=blue",
      "pen=undefined",
      "pen=2",
      "pen=blue"
    ],
    "correctIndex": 3,
    "explanation": "label 从参数解构取出，对象 rest 把 color 和 size 收集到 meta 中，所以 meta.color 为 'blue'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring",
      "spread-rest"
    ]
  },
  {
    "id": 1334,
    "type": "practical",
    "question": "会打印什么？\n\nconst sourceList = [1, 2, 3];\nconst [listHead, ...listTail] = sourceList;\nlistTail.push(99);\nconsole.log(JSON.stringify({ sourceList, listTail }));",
    "options": [
      "{\"sourceList\":[1,2,3],\"listTail\":[2,3,99]}",
      "{\"sourceList\":[1,2,3,99],\"listTail\":[2,3,99]}",
      "{\"sourceList\":[1,2,3],\"listTail\":[2,3]}",
      "{\"sourceList\":[1],\"listTail\":[2,3,99]}"
    ],
    "correctIndex": 0,
    "explanation": "数组 rest 创建新数组，所以向 listTail push 99 不改变 sourceList。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring",
      "spread-rest"
    ]
  },
  {
    "id": 1335,
    "type": "practical",
    "question": "会打印什么？\n\nconst originalNested = { nested: { x: 1 }, keep: 'yes' };\nconst { keep, ...restObject } = originalNested;\nrestObject.nested.x = 9;\nconsole.log(originalNested.nested.x);",
    "options": [
      "1",
      "9",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "对象 rest 是浅拷贝：restObject.nested 与 originalNested.nested 是同一对象，所以修改可见。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring",
      "spread-rest"
    ]
  },
  {
    "id": 1336,
    "type": "practical",
    "question": "会打印什么？\n\nconst [[innerFirst, ...innerRest], outerSecond] = [[1, 2, 3], 4];\nconsole.log(JSON.stringify({ innerFirst, innerRest, outerSecond }));",
    "options": [
      "{\"innerFirst\":[1,2,3]}",
      "{\"innerFirst\":1,\"innerRest\":[3],\"outerSecond\":4}",
      "{\"innerFirst\":1,\"innerRest\":[2,3],\"outerSecond\":4}",
      "{\"innerRest\":[2,3],\"outerSecond\":4}"
    ],
    "correctIndex": 2,
    "explanation": "外层模式解构嵌套数组：其第一个元素 1 绑定 innerFirst，其 rest 收集 [2, 3]，outerSecond 为 4。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring",
    "topics": [
      "destructuring",
      "spread-rest"
    ]
  },
  {
    "id": 1337,
    "type": "practical",
    "question": "会打印什么？\n\nfunction tag(parts, value) {\n  return parts[0] + '|' + value + '|' + parts[1];\n}\nconsole.log(tag`a${2 + 3}b`);",
    "options": [
      "a|5|b",
      "a|2 + 3|b",
      "ab",
      "a|6|b"
    ],
    "correctIndex": 0,
    "explanation": "带标签模板把字面量部分数组和每个插值传给标签函数。这里 parts 为 'a' 和 'b'，value 为 2 + 3 = 5。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "functions"
    ]
  },
  {
    "id": 1338,
    "type": "practical",
    "question": "会打印什么？\n\nconst s = `line1\nline2`;\nconsole.log(s.split('\\n').length);",
    "options": [
      "1",
      "3",
      "0",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "模板字面量保留反引号内的字面换行。该字符串含一个换行，所以按 '\\n' 切分得到 2 段。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "strings"
    ]
  },
  {
    "id": 1339,
    "type": "practical",
    "question": "会打印什么？\n\nconst n = 3;\nconsole.log(`n=${n}${n + 1}`);",
    "options": [
      "n=34",
      "n=${n}${n + 1}",
      "n=36",
      "n=3"
    ],
    "correctIndex": 0,
    "explanation": "${n} 插入 3，${n + 1} 插入 4，得到无分隔符的 'n=34'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "strings"
    ]
  },
  {
    "id": 1340,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(`outer ${`inner ${1 + 1}`} end`);",
    "options": [
      "outer inner 2 end",
      "outer `inner 2` end",
      "outer ${1 + 1} end",
      "outer inner ${1 + 1} end"
    ],
    "correctIndex": 0,
    "explanation": "模板字面量可以嵌套：先求值内层模板得到 'inner 2'，再插入外层模板。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "strings"
    ]
  },
  {
    "id": 1341,
    "type": "practical",
    "question": "会打印什么？\n\nfunction tag(parts) {\n  return parts.raw[0];\n}\nconsole.log(tag`a\\nb`);",
    "options": [
      "a b（带真实换行）",
      "ab",
      "a\\nb（字面反斜杠与 n）",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "raw 属性保存未处理的字面文本，所以反斜杠字符和 'n' 原样保留，而不是变成换行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "strings"
    ]
  },
  {
    "id": 1342,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(`${undefined}-${null}`);",
    "options": [
      "-",
      "null-undefined",
      "undefined-null",
      "undefined-"
    ],
    "correctIndex": 2,
    "explanation": "插值值转为字符串：undefined 变为 'undefined'，null 变为 'null'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "data-types"
    ]
  },
  {
    "id": 1343,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(`a\\`b`);",
    "options": [
      "a`b",
      "a\\`b",
      "SyntaxError",
      "ab"
    ],
    "correctIndex": 0,
    "explanation": "用反斜杠转义反引号会在字符串中包含字面反引号，而不终止模板字面量。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "strings"
    ]
  },
  {
    "id": 1344,
    "type": "practical",
    "question": "会打印什么？\n\nconst o = { toString() { return 'OBJ'; } };\nconsole.log(`${o}`);",
    "options": [
      "OBJ",
      "[object Object]",
      "undefined",
      "toString()"
    ],
    "correctIndex": 0,
    "explanation": "把对象插入模板字面量会通过 toString（经原始值转换）转换它，所以打印自定义的 'OBJ' 结果。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "coercion"
    ]
  },
  {
    "id": 1345,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(`${[1, 2, 3]}`);",
    "options": [
      "123",
      "1,2,3",
      "[1,2,3]",
      "1 2 3"
    ],
    "correctIndex": 1,
    "explanation": "数组转为字符串时元素以逗号连接，所以插值结果为 '1,2,3'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "arrays"
    ]
  },
  {
    "id": 1346,
    "type": "practical",
    "question": "会打印什么？\n\nfunction tag(parts, ...values) {\n  return parts.length + ':' + values.length;\n}\nconsole.log(tag`a${1}b${2}c`);",
    "options": [
      "3:2",
      "2:3",
      "2:2",
      "3:3"
    ],
    "correctIndex": 0,
    "explanation": "有两次插值时有三段字面量（'a'、'b'、'c'）和两个值，所以结果为 '3:2'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "functions"
    ]
  },
  {
    "id": 1347,
    "type": "practical",
    "question": "会打印什么？\n\nfunction tag(parts) {\n  return parts[0] + '!';\n}\nconsole.log(tag`plain`);",
    "options": [
      "plain!",
      "!",
      "plain",
      "undefined!"
    ],
    "correctIndex": 0,
    "explanation": "没有插值的模板仍会以包含完整字面文本的一段 parts 数组调用标签。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "functions"
    ]
  },
  {
    "id": 1348,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(`price $5 and $ {x}`);",
    "options": [
      "price ${x} and $ {x}",
      "price 5 and x",
      "price $5 and $ {x}",
      "SyntaxError"
    ],
    "correctIndex": 2,
    "explanation": "只有 '${' 才开始插值。单个 '$' 后跟其他字符只是普通文本。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "strings"
    ]
  },
  {
    "id": 1349,
    "type": "practical",
    "question": "会打印什么？\n\nconst x = 0;\nconsole.log(`v=${x ? 'yes' : 'no'}`);",
    "options": [
      "v=undefined",
      "v=true",
      "v=no",
      "v=yes"
    ],
    "correctIndex": 2,
    "explanation": "0 为假值，所以条件表达式得到 'no'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "truthiness"
    ]
  },
  {
    "id": 1350,
    "type": "practical",
    "question": "会打印什么？\n\nfunction tag(parts) {\n  return parts.raw[0].length;\n}\nconsole.log(tag`a\\nb`);",
    "options": [
      "3",
      "2",
      "5",
      "4"
    ],
    "correctIndex": 3,
    "explanation": "原始文本是 a、反斜杠、n、b 四个字符。经处理的（cooked）值会是含真实换行的 3 个字符，但 raw 保留转义序列。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "strings"
    ]
  },
  {
    "id": 1351,
    "type": "practical",
    "question": "会打印什么？\n\nconst log = [];\nfunction f(v) { log.push(v); return v; }\nconst s = `${f(1)}${f(2)}`;\nconsole.log(log.join(','));",
    "options": [
      "2,1",
      "2",
      "1",
      "1,2"
    ],
    "correctIndex": 3,
    "explanation": "插值在插入前从左到右求值，所以 f(1) 先于 f(2) 运行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "functions"
    ]
  },
  {
    "id": 1352,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(Symbol('x') === Symbol('x'));",
    "options": [
      "true",
      "undefined",
      "false",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "每次 Symbol() 调用都创建新的唯一 symbol，即使描述相同，所以两个 symbol 永不严格相等。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol",
    "topics": [
      "symbols",
      "equality"
    ]
  },
  {
    "id": 1353,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(Symbol.for('k') === Symbol.for('k'));",
    "options": [
      "true",
      "false",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "Symbol.for 使用全局 symbol 注册表：第一次调用注册 'k'，之后相同键的调用返回同一 symbol。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/for",
    "topics": [
      "symbols"
    ]
  },
  {
    "id": 1354,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(Symbol.keyFor(Symbol.for('uid')));",
    "options": [
      "undefined",
      "Symbol(uid)",
      "null",
      "uid"
    ],
    "correctIndex": 3,
    "explanation": "keyFor 返回用 Symbol.for 创建的 symbol 的注册表键，即字符串 'uid'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/keyFor",
    "topics": [
      "symbols"
    ]
  },
  {
    "id": 1355,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(Symbol.keyFor(Symbol('uid')));",
    "options": [
      "uid",
      "undefined",
      "Symbol(uid)",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "直接用 Symbol() 创建的 symbol 不在全局注册表中，所以 keyFor 返回 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/keyFor",
    "topics": [
      "symbols"
    ]
  },
  {
    "id": 1356,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(typeof Symbol('id'));",
    "options": [
      "string",
      "symbol",
      "object",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Symbol 是其自身的一种原始类型，所以 symbol 值的 typeof 为 'symbol'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol",
    "topics": [
      "symbols",
      "data-types"
    ]
  },
  {
    "id": 1357,
    "type": "practical",
    "question": "会打印什么？\n\nconst s = Symbol('s');\nconst o = { [s]: 42 };\nconsole.log(o[s]);",
    "options": [
      "'s'",
      "undefined",
      "Symbol(s)",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "用 symbol 做方括号记法会设置以 symbol 为键的属性，之后可用同一 symbol 变量读取。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol",
    "topics": [
      "symbols",
      "objects"
    ]
  },
  {
    "id": 1358,
    "type": "practical",
    "question": "会打印什么？\n\nconst o = { [Symbol('s')]: 1, a: 2 };\nconsole.log(Object.keys(o).join(','));",
    "options": [
      "a,s",
      "s,a",
      "a",
      "s"
    ],
    "correctIndex": 2,
    "explanation": "Object.keys 只返回字符串键。以 symbol 为键的属性被跳过，只剩 'a'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol",
    "topics": [
      "symbols",
      "objects"
    ]
  },
  {
    "id": 1359,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(Symbol('hello').description);",
    "options": [
      "Symbol(hello)",
      "'hello'",
      "undefined",
      "hello"
    ],
    "correctIndex": 3,
    "explanation": "description 属性返回传给 Symbol() 的描述字符串，不带 Symbol(...) 外壳。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol",
    "topics": [
      "symbols",
      "strings"
    ]
  },
  {
    "id": 1360,
    "type": "practical",
    "question": "这段代码运行时会发生什么？\n\nconsole.log(`${Symbol('x')}`);",
    "options": [
      "抛出 TypeError",
      "打印 Symbol(x)",
      "打印 undefined",
      "打印 x"
    ],
    "correctIndex": 0,
    "explanation": "symbol 的隐式字符串转换（如在模板字面量中）会抛出 TypeError。显式 String(symbol) 可以，但插值不行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol",
    "topics": [
      "symbols",
      "template-literals"
    ]
  },
  {
    "id": 1361,
    "type": "practical",
    "question": "会打印什么？\n\nconst s = Symbol('s');\nconsole.log(JSON.stringify({ [s]: 1, a: 2 }));",
    "options": [
      "undefined",
      "{\"s\":1,\"a\":2}",
      "{}",
      "{\"a\":2}"
    ],
    "correctIndex": 3,
    "explanation": "JSON.stringify 忽略以 symbol 为键的属性，所以只有字符串键 'a' 被序列化。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "symbols",
      "json"
    ]
  },
  {
    "id": 1362,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(Object.getOwnPropertySymbols({ [Symbol('a')]: 1, [Symbol('b')]: 2 }).length);",
    "options": [
      "0",
      "2",
      "1",
      "3"
    ],
    "correctIndex": 1,
    "explanation": "getOwnPropertySymbols 返回所有自有 symbol 键，该对象有两个不同的 symbol 键。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol",
    "topics": [
      "symbols",
      "objects"
    ]
  },
  {
    "id": 1363,
    "type": "practical",
    "question": "会打印什么？\n\nconst o = {\n  [Symbol.iterator]: function* () { yield 1; yield 2; }\n};\nconsole.log([...o].join(','));",
    "options": [
      "1,2,",
      "undefined,undefined",
      "TypeError: not iterable",
      "1,2"
    ],
    "correctIndex": 3,
    "explanation": "定义 Symbol.iterator 使该对象可迭代；展开会消费该生成器，产生 1 然后 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/iterator",
    "topics": [
      "symbols",
      "iterators"
    ]
  },
  {
    "id": 1364,
    "type": "practical",
    "question": "会打印什么？\n\nconst o = { [Symbol.toPrimitive]() { return 7; } };\nconsole.log(o + 1);",
    "options": [
      "71",
      "[object Object]1",
      "undefined",
      "8"
    ],
    "correctIndex": 3,
    "explanation": "Symbol.toPrimitive 控制到原始值的转换。在 '+' 的默认提示下它返回 7，7 + 1 等于 8。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/toPrimitive",
    "topics": [
      "symbols",
      "coercion"
    ]
  },
  {
    "id": 1365,
    "type": "practical",
    "question": "会打印什么？\n\nconst s = Symbol('s');\nconst copy = Object.assign({}, { [s]: 9 });\nconsole.log(copy[s]);",
    "options": [
      "9",
      "undefined",
      "Symbol(s)",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "Object.assign 会复制自有的以 symbol 为键的可枚举属性，与字符串键一样。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/assign",
    "topics": [
      "symbols",
      "objects"
    ]
  },
  {
    "id": 1366,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(Object.prototype.toString.call({ [Symbol.toStringTag]: 'Widget' }));",
    "options": [
      "[object Object]",
      "Widget",
      "[object Widget]",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Symbol.toStringTag 提供 Object.prototype.toString 所用的标签，替代默认的 'Object'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/toStringTag",
    "topics": [
      "symbols",
      "objects"
    ]
  },
  {
    "id": 1367,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(typeof 10n);",
    "options": [
      "number",
      "string",
      "bigint",
      "object"
    ],
    "correctIndex": 2,
    "explanation": "'n' 后缀创建 BigInt 字面量，BigInt 值的 typeof 为 'bigint'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "data-types"
    ]
  },
  {
    "id": 1368,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(2n + 3n);",
    "options": [
      "5",
      "23n",
      "5n",
      "Error"
    ],
    "correctIndex": 2,
    "explanation": "两个操作数都是 BigInt，所以加法保持 BigInt 并打印为 5n。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "operators"
    ]
  },
  {
    "id": 1369,
    "type": "practical",
    "question": "这段代码运行时会发生什么？\n\nconsole.log(1n + 1);",
    "options": [
      "打印 2",
      "打印 11",
      "打印 2n",
      "抛出 TypeError"
    ],
    "correctIndex": 3,
    "explanation": "在算术中混用 BigInt 与 Number 会抛出 TypeError；操作数必须都是 BigInt（用于 +、-、*、/、%、**）。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "operators"
    ]
  },
  {
    "id": 1370,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(BigInt('123') + 1n);",
    "options": [
      "1231",
      "124n",
      "124",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "BigInt('123') 把字符串解析为 123n，加 1n 得到 124n。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "data-types"
    ]
  },
  {
    "id": 1371,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(10n == 10, 10n === 10);",
    "options": [
      "true false",
      "false false",
      "false true",
      "true true"
    ],
    "correctIndex": 0,
    "explanation": "宽松相等允许按数学值比较 BigInt 与 Number，所以 10n == 10 为 true。严格相等还要求类型相同，所以 10n === 10 为 false。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "equality"
    ]
  },
  {
    "id": 1372,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(2n > 1);",
    "options": [
      "false",
      "undefined",
      "true",
      "抛出 TypeError"
    ],
    "correctIndex": 2,
    "explanation": "关系比较可以混用 BigInt 与 Number：按数学值比较，所以 2n > 1 为 true。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "operators"
    ]
  },
  {
    "id": 1373,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(7n / 2n);",
    "options": [
      "3",
      "4n",
      "3.5n",
      "3n"
    ],
    "correctIndex": 3,
    "explanation": "BigInt 除法向零截断并丢弃余数，所以 7n / 2n 为 3n。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "operators"
    ]
  },
  {
    "id": 1374,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(-7n % 2n);",
    "options": [
      "1n",
      "1n（余数丢失）",
      "Error",
      "-1n"
    ],
    "correctIndex": 3,
    "explanation": "BigInt 余数的符号跟随被除数，所以 -7n % 2n 为 -1n。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "operators"
    ]
  },
  {
    "id": 1375,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(2n ** 10n);",
    "options": [
      "100n",
      "20n",
      "1024",
      "1024n"
    ],
    "correctIndex": 3,
    "explanation": "BigInt 操作数的幂运算在 BigInt 算术中计算 2 的 10 次方，结果为 1024n。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "operators"
    ]
  },
  {
    "id": 1376,
    "type": "practical",
    "question": "这段代码运行时会发生什么？\n\nconsole.log(BigInt(1.5));",
    "options": [
      "打印 1n",
      "抛出 RangeError",
      "打印 2n",
      "打印 NaN"
    ],
    "correctIndex": 1,
    "explanation": "BigInt() 对非整数数字以 RangeError 拒绝，因为 BigInt 值没有小数部分。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "error-handling"
    ]
  },
  {
    "id": 1377,
    "type": "practical",
    "question": "这段代码运行时会发生什么？\n\nconsole.log(BigInt('abc'));",
    "options": [
      "打印 0n",
      "打印 NaN",
      "抛出 SyntaxError",
      "打印 undefined"
    ],
    "correctIndex": 2,
    "explanation": "不是有效整数文字的字符串会使 BigInt() 抛出 SyntaxError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "error-handling"
    ]
  },
  {
    "id": 1378,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(Boolean(0n));",
    "options": [
      "true",
      "undefined",
      "false",
      "0"
    ],
    "correctIndex": 2,
    "explanation": "0n 与数字 0 一样为假值，所以 Boolean(0n) 为 false。非零 BigInt 为真值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "truthiness"
    ]
  },
  {
    "id": 1379,
    "type": "practical",
    "question": "这段代码运行时会发生什么？\n\nconsole.log(JSON.stringify({ x: 10n }));",
    "options": [
      "打印 {\"x\":10}",
      "抛出 TypeError",
      "打印 {}",
      "打印 {\"x\":\"10\"}"
    ],
    "correctIndex": 1,
    "explanation": "JSON 没有 BigInt 表示，所以 JSON.stringify 遇到 BigInt 值时会抛出 TypeError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "json"
    ]
  },
  {
    "id": 1380,
    "type": "practical",
    "question": "会打印什么？\n\nlet x = 5n;\nx++;\nconsole.log(x);",
    "options": [
      "5n",
      "6n",
      "6",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "自增 BigInt 变量会加 1n 并存储 BigInt，所以 x 变为 6n。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "operators"
    ]
  },
  {
    "id": 1381,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(9007199254740993n > 9007199254740992n);",
    "options": [
      "抛出 TypeError",
      "false（两者都舍入为同一 Number）",
      "undefined",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "作为 Number 两值都舍入为 9007199254740992，但 BigInt 保持完整精度，所以较大的字面量确实更大。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "operators"
    ]
  },
  {
    "id": 1382,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(String.raw`a\\nb`);",
    "options": [
      "a\\nb（字面反斜杠）",
      "ab",
      "a b（真实换行）",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "String.raw 是内置标签，使用原始的字面量部分，所以反斜杠加 n 保持为两个字符，而不是变成换行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "strings"
    ]
  },
  {
    "id": 1383,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(`\\${not}`);",
    "options": [
      "${not}",
      "not",
      "undefined",
      "SyntaxError"
    ],
    "correctIndex": 0,
    "explanation": "转义美元符号可阻止插值：\\${ 产生字面字符 ${，后面跟文本其余部分。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "strings"
    ]
  },
  {
    "id": 1384,
    "type": "practical",
    "question": "会打印什么？\n\nconst u = { name: 'Ana' };\nconsole.log(`Hi ${u.name}!`);",
    "options": [
      "Hi Ana!",
      "Hi undefined!",
      "Hi u.name!",
      "Hi ${u.name}!"
    ],
    "correctIndex": 0,
    "explanation": "表达式 u.name 被求值，其值 'Ana' 被插入模板。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "objects"
    ]
  },
  {
    "id": 1385,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(`${'ab'.toUpperCase()} ${[1, 2].length}`);",
    "options": [
      "ab 1,2",
      "AB 2",
      "AB [1,2]",
      "ab 2"
    ],
    "correctIndex": 1,
    "explanation": "两个插值都是任意表达式：'ab'.toUpperCase() 为 'AB'，[1, 2].length 为 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "strings"
    ]
  },
  {
    "id": 1386,
    "type": "practical",
    "question": "会打印什么？\n\nconst s = `  a  `;\nconsole.log(s.length);",
    "options": [
      "1",
      "5",
      "3",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "模板字面量精确保留空格：两个前导空格、'a' 和两个尾随空格共 5 个字符。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals",
    "topics": [
      "template-literals",
      "strings"
    ]
  },
  {
    "id": 1387,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(Symbol().description);",
    "options": [
      "''（空字符串）",
      "undefined",
      "'Symbol()'",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "不带参数调用 Symbol() 创建无描述的 symbol，所以 .description 为 undefined。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol",
    "topics": [
      "symbols"
    ]
  },
  {
    "id": 1388,
    "type": "practical",
    "question": "会打印什么？\n\nconst s = Symbol('s');\nconst m = new Map([[s, 'v']]);\nconsole.log(m.get(s));",
    "options": [
      "'v'",
      "undefined",
      "Symbol(s)",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "symbol 可以像任何值一样作 Map 键；使用同一 symbol 变量可取回所存值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol",
    "topics": [
      "symbols",
      "map-set"
    ]
  },
  {
    "id": 1389,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(Symbol('x').toString());",
    "options": [
      "undefined",
      "x",
      "Symbol(x)",
      "抛出 TypeError"
    ],
    "correctIndex": 2,
    "explanation": "对 symbol 显式以 toString()（或 String()）转换是允许的，得到 'Symbol(x)'——与模板中的隐式转换不同。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol",
    "topics": [
      "symbols",
      "data-types"
    ]
  },
  {
    "id": 1390,
    "type": "practical",
    "question": "这段代码运行时会发生什么？\n\nconsole.log(+10n);",
    "options": [
      "打印 10",
      "抛出 TypeError",
      "打印 10n",
      "打印 bigint"
    ],
    "correctIndex": 1,
    "explanation": "一元加号无法把 BigInt 操作数转为 Number（BigInt 转 Number 有损），所以抛出 TypeError。应改用显式 Number(10n)。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "coercion"
    ]
  },
  {
    "id": 1391,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(0xffn);",
    "options": [
      "255n",
      "255",
      "15n",
      "Error"
    ],
    "correctIndex": 0,
    "explanation": "BigInt 字面量接受与数字相同的进制：0xff 是十六进制 255，n 后缀使其成为 BigInt。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "data-types"
    ]
  },
  {
    "id": 1392,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(BigInt(' 42 '));",
    "options": [
      "SyntaxError",
      "42n",
      "42",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "BigInt() 在解析前去除字符串周围的空白，所以 ' 42 ' 变成 42n。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "strings"
    ]
  },
  {
    "id": 1393,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(10n == '10');",
    "options": [
      "false",
      "true",
      "undefined",
      "抛出 TypeError"
    ],
    "correctIndex": 1,
    "explanation": "BigInt 与字符串宽松比较时，会在可能时把字符串解析为整数，所以 10n == '10' 为 true。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
    "topics": [
      "bigint",
      "equality"
    ]
  },
  {
    "id": 1394,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(JSON.parse('{\"a\":1}').a);",
    "options": [
      "\"1\"",
      "undefined",
      "true",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "JSON.parse 把 JSON 文本转为真实对象，属性 a 是数字 1。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse",
    "topics": [
      "json",
      "objects"
    ]
  },
  {
    "id": 1395,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(JSON.stringify('a\"b'));",
    "options": [
      "\"a\\\"b\"",
      "undefined",
      "a\"b",
      "\"a\"b\""
    ],
    "correctIndex": 0,
    "explanation": "对字符串 stringify 会产生 JSON 字符串字面量，把内部双引号转义。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "json",
      "strings"
    ]
  },
  {
    "id": 1396,
    "type": "practical",
    "question": "会打印什么？\n\nconst out = JSON.parse('{\"n\":\"5\"}', (k, v) => k === 'n' ? Number(v) : v);\nconsole.log(out.n + 1);",
    "options": [
      "51",
      "6n",
      "6",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "reviver 在解析中把 'n' 字符串 '5' 转为数字 5，所以 out.n + 1 是数字 6。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse",
    "topics": [
      "json",
      "objects"
    ]
  },
  {
    "id": 1397,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(JSON.stringify({ a: 1, b: 2, c: 3 }, ['a', 'c']));",
    "options": [
      "{\"b\":2}",
      "{\"a\":1,\"b\":2,\"c\":3}",
      "{\"a\":1,\"c\":3}",
      "[1,3]"
    ],
    "correctIndex": 2,
    "explanation": "replacer 为数组时，输出只包含所列键，并按数组顺序。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "json",
      "objects"
    ]
  },
  {
    "id": 1398,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(JSON.stringify({ n: 1 }, (k, v) => k === 'n' ? v + 10 : v));",
    "options": [
      "{\"n\":1}",
      "{\"n\":11}",
      "{\"n\":10}",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "replacer 函数可变换值：对键 'n' 返回 v + 10，所以 1 在输出中变成 11。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "json",
      "functions"
    ]
  },
  {
    "id": 1399,
    "type": "practical",
    "question": "会打印什么？\n\nconsole.log(JSON.stringify({ a: undefined, b: () => 1, c: 2 }));",
    "options": [
      "{\"a\":null,\"c\":2}",
      "{\"a\":undefined,\"c\":2}",
      "{\"c\":2}",
      "{}"
    ],
    "correctIndex": 2,
    "explanation": "在对象中，JSON.stringify 省略值为 undefined、函数或 symbol 的属性。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "json",
      "objects"
    ]
  },
  {
    "id": 1400,
    "type": "practical",
    "question": "会打印什么？\n\nconst o = { x: 1, toJSON() { return 'custom'; } };\nconsole.log(JSON.stringify(o));",
    "options": [
      "{\"x\":1,\"toJSON\":\"custom\"}",
      "\"custom\"",
      "{\"x\":1}",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "若值有 toJSON 方法，stringify 调用它并序列化其返回值，而不是对象本身。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "json",
      "objects"
    ]
  },
  {
    "id": 1401,
    "type": "practical",
    "question": "这段代码运行时会发生什么？\n\nconst o = {};\no.self = o;\nconsole.log(JSON.stringify(o));",
    "options": [
      "无限循环",
      "打印 undefined",
      "打印 {\"self\":{}}",
      "抛出 TypeError（循环结构）"
    ],
    "correctIndex": 3,
    "explanation": "JSON.stringify 无法表示循环引用，所以抛出 TypeError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "json",
      "error-handling"
    ]
  },
  {
    "id": 1402,
    "type": "practical",
    "question": "HTML: <div id=\"parent\"><button id=\"child\">go</button></div>\n点击 #child 时会输出什么？\nchild.addEventListener(\"click\", e => { console.log(\"child\"); e.stopPropagation(); });\nparent.addEventListener(\"click\", () => console.log(\"parent\"));",
    "options": [
      "child",
      "child\nparent",
      "parent\nchild",
      "nothing"
    ],
    "correctIndex": 0,
    "explanation": "子元素处理器中的 stopPropagation() 阻止冒泡的点击到达父元素监听器。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Event/stopPropagation",
    "topics": [
      "dom",
      "events"
    ]
  },
  {
    "id": 1403,
    "type": "practical",
    "question": "HTML: <div id=\"parent\"><button id=\"child\">go</button></div>\n点击 #child 时会输出什么？\nchild.addEventListener(\"click\", e => { console.log(\"one\"); e.stopImmediatePropagation(); });\nchild.addEventListener(\"click\", () => console.log(\"two\"));\nparent.addEventListener(\"click\", () => console.log(\"parent\"));",
    "options": [
      "one\ntwo",
      "one",
      "one\ntwo\nparent",
      "one\nparent"
    ],
    "correctIndex": 1,
    "explanation": "stopImmediatePropagation() 阻止同一元素上的其余监听器，并停止进一步向祖先传播。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Event/stopImmediatePropagation",
    "topics": [
      "dom",
      "events"
    ]
  },
  {
    "id": 1404,
    "type": "practical",
    "question": "HTML: <button id=\"child\">go</button>\n会输出什么？\nchild.addEventListener(\"click\", () => console.log(\"hit\"), { once: true });\nchild.click(); child.click();",
    "options": [
      "hit\nhit",
      "nothing",
      "hit",
      "hit\nhit\nhit"
    ],
    "correctIndex": 2,
    "explanation": "once 监听器在第一次调用后被移除，所以第二次 click() 不产生日志。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/EventTarget/addEventListener",
    "topics": [
      "dom",
      "events"
    ]
  },
  {
    "id": 1405,
    "type": "practical",
    "question": "HTML: <button id=\"child\">go</button>\n会输出什么？\nconst h = () => console.log(\"hit\");\nchild.addEventListener(\"click\", h);\nchild.removeEventListener(\"click\", h);\nchild.click();",
    "options": [
      "hit",
      "hit\nhit",
      "TypeError",
      "nothing（空输出）"
    ],
    "correctIndex": 3,
    "explanation": "removeEventListener 按同一函数引用和捕获标志匹配。传入具名处理器 h 会在点击前将其移除。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/EventTarget/removeEventListener",
    "topics": [
      "dom",
      "events"
    ]
  },
  {
    "id": 1406,
    "type": "practical",
    "question": "HTML: <button id=\"child\">go</button>\n会输出什么？\nchild.addEventListener(\"click\", () => console.log(\"hit\"));\nchild.removeEventListener(\"click\", () => console.log(\"hit\"));\nchild.click();",
    "options": [
      "hit",
      "nothing（空输出）",
      "TypeError",
      "hit\nhit"
    ],
    "correctIndex": 0,
    "explanation": "第二个箭头函数是不同引用，所以移除找不到匹配，原监听器仍运行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/EventTarget/removeEventListener",
    "topics": [
      "dom",
      "events"
    ]
  },
  {
    "id": 1407,
    "type": "practical",
    "question": "HTML: <div id=\"parent\"><button id=\"child\">go</button></div>\n点击 #child 时会输出什么？\nparent.addEventListener(\"click\", () => console.log(\"parent\"), { capture: true });\nchild.addEventListener(\"click\", () => console.log(\"child\"));",
    "options": [
      "child\nparent",
      "parent\nchild",
      "child",
      "parent"
    ],
    "correctIndex": 1,
    "explanation": "祖先上的捕获监听器在捕获阶段运行，早于按钮上的目标冒泡监听器。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/EventTarget/addEventListener",
    "topics": [
      "dom",
      "events"
    ]
  },
  {
    "id": 1408,
    "type": "practical",
    "question": "HTML: <ul id=\"list\"><li data-id=\"7\"><span>seven</span></li></ul>\n点击 span 时会输出什么？\nlist.addEventListener(\"click\", e => {\n  const item = e.target.closest(\"li\");\n  console.log(item ? item.dataset.id : \"none\");\n});",
    "options": [
      "none",
      "undefined",
      "7",
      "span"
    ],
    "correctIndex": 2,
    "explanation": "closest(\"li\") 从 span 向上找到包裹的 li，其 dataset.id 是字符串 \"7\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Element/closest",
    "topics": [
      "dom",
      "events"
    ]
  },
  {
    "id": 1409,
    "type": "practical",
    "question": "HTML: <div id=\"box\"><button id=\"child\">go</button></div>\n会输出什么？\nbox.addEventListener(\"click\", e => {\n  console.log(e.target.closest(\".row\") ? \"row\" : \"none\");\n});\nchild.click();",
    "options": [
      "row",
      "box",
      "TypeError",
      "none"
    ],
    "correctIndex": 3,
    "explanation": "按钮及其向上到 box 的祖先都不匹配 .row，所以 closest 返回 null，三元输出 \"none\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Element/closest",
    "topics": [
      "dom",
      "events"
    ]
  },
  {
    "id": 1410,
    "type": "practical",
    "question": "HTML: <ul id=\"list\"><li id=\"item\">x</li></ul>\n点击 li 时会输出什么？\nlist.addEventListener(\"click\", e => console.log(e.currentTarget.id, e.target.id));",
    "options": [
      "list item",
      "item list",
      "item item",
      "list list"
    ],
    "correctIndex": 0,
    "explanation": "currentTarget 是正在执行监听器的 ul，而 target 是被点击的 li。事件委托正是利用这一区别。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Event/currentTarget",
    "topics": [
      "dom",
      "events"
    ]
  },
  {
    "id": 1411,
    "type": "practical",
    "question": "HTML: <form id=\"form\"><button>save</button></form>\n尝试提交。给定这段代码会发生什么？\nform.addEventListener(\"submit\", e => { e.preventDefault(); console.log(\"handled\"); });",
    "options": [
      "输出 handled 且表单提交两次",
      "输出 handled 且表单提交/导航的默认行为被取消",
      "什么都不输出，因为 preventDefault 会阻止处理器",
      "监听器抛出，因为 submit 无法被阻止"
    ],
    "correctIndex": 1,
    "explanation": "submit 上调用 preventDefault() 会取消提交的默认动作。处理器仍运行，传播行为不受影响。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Event/preventDefault",
    "topics": [
      "dom",
      "events"
    ]
  },
  {
    "id": 1412,
    "type": "practical",
    "question": "HTML: <button id=\"child\" data-count=\"0\">go</button>\n会输出什么？\nchild.addEventListener(\"click\", () => {\n  child.dataset.count = Number(child.dataset.count || 0) + 1;\n});\nchild.click(); child.click();\nconsole.log(child.dataset.count);",
    "options": [
      "1",
      "0",
      "2",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "dataset 值是字符串。把当前 \"0\" 转为数字，每次点击加 1，两次点击后 dataset 中留下 \"2\"，输出为 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLElement/dataset",
    "topics": [
      "dom",
      "events"
    ]
  },
  {
    "id": 1413,
    "type": "practical",
    "question": "HTML: <button id=\"child\">go</button>\n会输出什么？\nchild.addEventListener(\"click\", () => child.classList.toggle(\"active\"));\nchild.click(); child.click();\nconsole.log(child.classList.contains(\"active\"));",
    "options": [
      "true",
      "undefined",
      "active",
      "false"
    ],
    "correctIndex": 3,
    "explanation": "第一次点击添加 \"active\"；第二次点击将其切换掉。因此 contains() 报告 false。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Element/classList",
    "topics": [
      "dom",
      "events"
    ]
  },
  {
    "id": 1414,
    "type": "practical",
    "question": "HTML: <div id=\"box\"><b>old</b></div>\n会输出什么？\nbox.textContent = \"new\";\nconsole.log(box.childNodes.length, box.textContent);",
    "options": [
      "1 new",
      "2 new",
      "0 new",
      "1 <b>old</b>new"
    ],
    "correctIndex": 0,
    "explanation": "设置 textContent 会把所有子节点替换为单个文本节点，所以有一个文本为 new 的子节点。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Node/textContent",
    "topics": [
      "dom",
      "events"
    ]
  },
  {
    "id": 1415,
    "type": "practical",
    "question": "HTML: <ul id=\"list\"></ul>\n会输出什么？\nconst li = document.createElement(\"li\");\nli.textContent = \"Row\";\nlist.append(li);\nconsole.log(list.children.length, list.lastElementChild.textContent);",
    "options": [
      "0 Row",
      "1 Row",
      "1 undefined",
      "undefined Row"
    ],
    "correctIndex": 1,
    "explanation": "createElement 创建 li，textContent 安全地设置其文本，append 将其添加为列表的唯一子元素。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Document/createElement",
    "topics": [
      "dom",
      "events"
    ]
  },
  {
    "id": 1416,
    "type": "practical",
    "question": "HTML: <button id=\"child\">go</button>\n会输出什么？\nchild.setAttribute(\"data-state\", \"on\");\nconsole.log(child.getAttribute(\"data-state\"), child.dataset.state);",
    "options": [
      "on undefined",
      "undefined on",
      "on on",
      "null on"
    ],
    "correctIndex": 2,
    "explanation": "setAttribute(\"data-state\", ...) 反映在 dataset.state 中。两种读取都返回字符串 \"on\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Element/getAttribute",
    "topics": [
      "dom",
      "events"
    ]
  },
  {
    "id": 1417,
    "type": "practical",
    "question": "HTML: 有两个元素类名为 \"item\"，第一个 id 为 \"first\"。\n会输出什么？\nconst items = document.querySelectorAll(\".item\");\nitems.forEach(el => el.classList.add(\"ready\"));\nconsole.log(items[0].className);",
    "options": [
      "item",
      "ready",
      "undefined",
      "item ready"
    ],
    "correctIndex": 3,
    "explanation": "querySelectorAll 返回 NodeList；forEach 访问每个匹配，classList.add 向第一个元素的类列表追加 \"ready\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Document/querySelectorAll",
    "topics": [
      "dom",
      "events"
    ]
  },
  {
    "id": 1418,
    "type": "practical",
    "question": "HTML: <input id=\"field\">\n会输出什么？\nfield.addEventListener(\"keydown\", e => console.log(e.key));\nfield.dispatchEvent(new KeyboardEvent(\"keydown\", { key: \"Enter\", bubbles: true }));",
    "options": [
      "Enter",
      "keydown",
      "undefined",
      "nothing"
    ],
    "correctIndex": 0,
    "explanation": "派发的 KeyboardEvent 携带键 \"Enter\"，输入框上的监听器输出该键值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/KeyboardEvent/key",
    "topics": [
      "dom",
      "events"
    ]
  },
  {
    "id": 1419,
    "type": "practical",
    "question": "HTML: <button id=\"child\">go</button>\n会输出什么？\nconst ac = new AbortController();\nchild.addEventListener(\"click\", () => console.log(\"hit\"), { signal: ac.signal });\nac.abort();\nchild.click();",
    "options": [
      "hit",
      "nothing（空输出）",
      "TypeError",
      "hit\nhit"
    ],
    "correctIndex": 1,
    "explanation": "中止控制器会注销用其 signal 添加的监听器，所以随后的点击没有处理器可运行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/AbortController",
    "topics": [
      "dom",
      "events"
    ]
  },
  {
    "id": 1420,
    "type": "practical",
    "question": "在 https://app.example 上，storage 中已有 token = \"abc\"。注入脚本在页面中运行（XSS）。它能输出什么？\nconsole.log(localStorage.getItem(\"token\"));",
    "options": [
      "null",
      "一个空字符串",
      "abc",
      "抛出，因为 token 在 localStorage 中是 httpOnly"
    ],
    "correctIndex": 2,
    "explanation": "localStorage 可被该源中的任何脚本读取。XSS 脚本可直接外泄所存的 token 值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/localStorage",
    "topics": [
      "browser-storage",
      "security"
    ]
  },
  {
    "id": 1421,
    "type": "practical",
    "question": "所存名称是字面字符串 <b>Ada</b>。会输出什么？\nconst el = document.createElement(\"div\");\nel.textContent = localStorage.getItem(\"name\");\nconsole.log(el.textContent, el.children.length);",
    "options": [
      "Ada 1",
      "<b>Ada</b> 1",
      "Ada 0",
      "<b>Ada</b> 0"
    ],
    "correctIndex": 3,
    "explanation": "textContent 只把所存字符串作为文本插入。不创建 b 元素，所以 children.length 为 0。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Node/textContent",
    "topics": [
      "browser-storage",
      "security"
    ]
  },
  {
    "id": 1422,
    "type": "practical",
    "question": "所存名称为 <b>Ada</b>。若该值以 HTML 渲染会输出什么？\nbox.innerHTML = localStorage.getItem(\"name\");\nconsole.log(box.children.length, box.textContent);",
    "options": [
      "1 Ada",
      "0 <b>Ada</b>",
      "1 <b>Ada</b>",
      "0 Ada"
    ],
    "correctIndex": 0,
    "explanation": "innerHTML 把所存字符串解析为标记，创建一个含 Ada 的 b 元素。渲染已存标记是存储型 XSS 的汇点。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Element/innerHTML",
    "topics": [
      "browser-storage",
      "security"
    ]
  },
  {
    "id": 1423,
    "type": "practical",
    "question": "服务器只设置了一个 cookie：Set-Cookie: session=xyz; HttpOnly; Secure; Path=/\n页面脚本会输出什么？\nconsole.log(JSON.stringify(document.cookie));",
    "options": [
      "\"session=xyz\"",
      "\"\"",
      "\"xyz\"",
      "抛出 SecurityError"
    ],
    "correctIndex": 1,
    "explanation": "httpOnly cookie 由浏览器发送，但对脚本隐藏。没有脚本可读 cookie 时，document.cookie 是空字符串。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Document/cookie",
    "topics": [
      "browser-storage",
      "security"
    ]
  },
  {
    "id": 1424,
    "type": "practical",
    "question": "https://app.example 在 localStorage 设置了 token = \"abc\"。在 https://other.example 上运行的代码：\nconsole.log(localStorage.getItem(\"token\"));\n会输出什么？",
    "options": [
      "abc",
      "\"\"",
      "null",
      "abc（跨源共享）"
    ],
    "correctIndex": 2,
    "explanation": "存储区按源隔离。另一源有其自己的存储，那里没有 \"token\" 键。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/Security/Same-origin_policy",
    "topics": [
      "browser-storage",
      "security"
    ]
  },
  {
    "id": 1425,
    "type": "practical",
    "question": "本地存储保存着被攻击者篡改的客户端角色值：\nlocalStorage.setItem(\"role\", \"admin\");\nconst role = localStorage.getItem(\"role\");\nconsole.log(role);\n这说明了什么？",
    "options": [
      "user —— 服务器在脚本读取前重写角色",
      "null —— 浏览器阻止篡改",
      "TypeError —— 存储拒绝特权键",
      "admin —— 所存客户端值可被攻击者控制，不得用于授权信任"
    ],
    "correctIndex": 3,
    "explanation": "任何控制浏览器的人都能编辑 localStorage。从存储读出的角色仅是展示数据；授权必须在服务器检查。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/localStorage",
    "topics": [
      "browser-storage",
      "security"
    ]
  },
  {
    "id": 1426,
    "type": "practical",
    "question": "在同一标签页的如下设置下，重新加载后会发生什么？\nsessionStorage.setItem(\"token\", \"t\");\n// 页面重新加载，标签页保持打开\nconsole.log(sessionStorage.getItem(\"token\"));",
    "options": [
      "t —— sessionStorage 在标签页会话内可跨重加载存活，但标签页会话结束时被清除",
      "null —— sessionStorage 每次重加载都被清除",
      "t —— 而且关闭标签页后也永远存活",
      "重新加载后抛出"
    ],
    "correctIndex": 0,
    "explanation": "sessionStorage 作用域为标签页会话，在该标签页内可跨重加载存活。标签页会话结束时被丢弃，不同于 localStorage。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/sessionStorage",
    "topics": [
      "browser-storage",
      "security"
    ]
  },
  {
    "id": 1427,
    "type": "practical",
    "question": "所存值是损坏的字符串 {bad。会输出什么？\ntry { JSON.parse(localStorage.getItem(\"prefs\")); console.log(\"ok\"); }\ncatch { console.log(\"guest\"); }",
    "options": [
      "ok",
      "guest",
      "null",
      "{bad"
    ],
    "correctIndex": 1,
    "explanation": "JSON.parse 对格式错误的已存 JSON 抛出，所以 catch 分支运行并输出后备值 \"guest\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Storage/setItem",
    "topics": [
      "browser-storage",
      "security"
    ]
  },
  {
    "id": 1428,
    "type": "practical",
    "question": "标签页 A 运行 localStorage.setItem(\"theme\", \"dark\")。同源的标签页 B 有：\naddEventListener(\"storage\", e => console.log(e.key, e.newValue));\n标签页 B 会输出什么？",
    "options": [
      "什么都不输出 —— storage 事件只在作出变更的标签页触发",
      "token abc",
      "theme dark",
      "theme null"
    ],
    "correctIndex": 2,
    "explanation": "storage 事件在共享该存储区的其他文档中触发，携带变更的键和新值。源文档不会收到自己的事件。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/StorageEvent",
    "topics": [
      "browser-storage",
      "security"
    ]
  },
  {
    "id": 1429,
    "type": "practical",
    "question": "存储 token 后运行退出登录代码。会输出什么？\nlocalStorage.setItem(\"token\", \"abc\");\nlocalStorage.removeItem(\"token\");\nconsole.log(localStorage.getItem(\"token\"));",
    "options": [
      "abc",
      "\"\"",
      "undefined",
      "null"
    ],
    "correctIndex": 3,
    "explanation": "removeItem 删除 token 键，所以随后的 getItem 返回 null。退出时移除敏感键可避免遗留。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Storage/removeItem",
    "topics": [
      "browser-storage",
      "security"
    ]
  },
  {
    "id": 1430,
    "type": "practical",
    "question": "会输出什么？\nconsole.log(localStorage.getItem(\"never-set\"));",
    "options": [
      "null",
      "undefined",
      "\"\"",
      "抛出"
    ],
    "correctIndex": 0,
    "explanation": "键不在该源存储区时，getItem 返回 null。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Storage/getItem",
    "topics": [
      "browser-storage"
    ]
  },
  {
    "id": 1431,
    "type": "practical",
    "question": "会输出什么？\nlocalStorage.setItem(\"a\", \"1\");\nlocalStorage.setItem(\"a\", \"2\");\nconsole.log(localStorage.length, localStorage.getItem(\"a\"));",
    "options": [
      "2 2",
      "1 2",
      "1 1",
      "2 1"
    ],
    "correctIndex": 1,
    "explanation": "给已存在的键 set 会覆盖其值。不同键计数仍为 1，所存值为 \"2\"。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Storage/length",
    "topics": [
      "browser-storage"
    ]
  },
  {
    "id": 1432,
    "type": "practical",
    "question": "会输出什么？\nlocalStorage.setItem(\"a\", \"1\");\nlocalStorage.setItem(\"b\", \"2\");\nlocalStorage.removeItem(\"a\");\nconsole.log(localStorage.getItem(\"a\"), localStorage.getItem(\"b\"), localStorage.length);",
    "options": [
      "null null 0",
      "undefined 2 1",
      "null 2 1",
      "1 2 2"
    ],
    "correctIndex": 2,
    "explanation": "removeItem 只删除 \"a\"。键 \"b\" 保留值 \"2\"，length 降为 1。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Storage/removeItem",
    "topics": [
      "browser-storage"
    ]
  },
  {
    "id": 1433,
    "type": "practical",
    "question": "会输出什么？\nlocalStorage.setItem(\"a\", \"1\");\nlocalStorage.setItem(\"b\", \"2\");\nlocalStorage.clear();\nconsole.log(localStorage.length, localStorage.getItem(\"b\"));",
    "options": [
      "2 2",
      "0 undefined",
      "1 null",
      "0 null"
    ],
    "correctIndex": 3,
    "explanation": "clear() 清空该存储区，所以 length 为 0，原键读回为 null。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Storage/clear",
    "topics": [
      "browser-storage"
    ]
  },
  {
    "id": 1434,
    "type": "practical",
    "question": "已存键 \"a\" 和 \"b\"。会输出什么？\nconsole.log(typeof localStorage.key(0), localStorage.length);",
    "options": [
      "string 2",
      "undefined 2",
      "number 2",
      "string 0"
    ],
    "correctIndex": 0,
    "explanation": "key(0) 以字符串返回第一个键名，length 计数两个不同键。这里不依赖键的顺序。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Storage/key",
    "topics": [
      "browser-storage"
    ]
  },
  {
    "id": 1435,
    "type": "practical",
    "question": "会输出什么？\nlocalStorage.setItem(\"prefs\", JSON.stringify({ theme: \"dark\" }));\nconsole.log(JSON.parse(localStorage.getItem(\"prefs\")).theme);",
    "options": [
      "undefined",
      "dark",
      "[object Object]",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "对象写入时序列化为 JSON 字符串，读取时解析回来，恢复 theme 属性。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Storage/setItem",
    "topics": [
      "browser-storage"
    ]
  },
  {
    "id": 1436,
    "type": "practical",
    "question": "会输出什么？\nlocalStorage.setItem(\"mode\", \"keep\");\nsessionStorage.setItem(\"mode\", \"tab\");\nconsole.log(localStorage.getItem(\"mode\"), sessionStorage.getItem(\"mode\"));",
    "options": [
      "tab tab",
      "keep keep",
      "keep tab",
      "tab keep"
    ],
    "correctIndex": 2,
    "explanation": "localStorage 与 sessionStorage 是独立存储区。同一键在两者中保存不同值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/sessionStorage",
    "topics": [
      "browser-storage"
    ]
  },
  {
    "id": 1437,
    "type": "practical",
    "question": "会输出什么？\nlocalStorage.theme = \"dark\";\nconsole.log(localStorage.getItem(\"theme\"));",
    "options": [
      "null",
      "undefined",
      "TypeError",
      "dark"
    ],
    "correctIndex": 3,
    "explanation": "存储对象把所存键暴露为具名属性，所以给 .theme 赋值会存下与 getItem(\"theme\") 读取的同一条目。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/localStorage",
    "topics": [
      "browser-storage"
    ]
  },
  {
    "id": 1438,
    "type": "practical",
    "question": "会输出什么？\nlocalStorage.setItem(\"count\", \"2\");\nconst n = Number(localStorage.getItem(\"count\")) + 1;\nconsole.log(n);",
    "options": [
      "3",
      "\"21\"",
      "NaN",
      "null"
    ],
    "correctIndex": 0,
    "explanation": "getItem 返回字符串 \"2\"。Number() 将其转为 2，加 1 得数字 3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Storage/getItem",
    "topics": [
      "browser-storage"
    ]
  },
  {
    "id": 1439,
    "type": "practical",
    "question": "页面源：https://evil.example。它以 credentials \"include\" fetch https://api.example/data。响应发送 Access-Control-Allow-Origin: * 和 Access-Control-Allow-Credentials: true。fetch(...).then(() => console.log(\"ok\")).catch(() => console.log(\"blocked\")) 会输出什么？",
    "options": [
      "ok",
      "blocked",
      "ok（仅有警告）",
      "什么都不输出 —— Promise 永不 settled"
    ],
    "correctIndex": 1,
    "explanation": "带凭据读取时通配符会被拒绝。尽管有 Allow-Credentials，浏览器仍阻止脚本读取响应。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Access-Control-Allow-Origin",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 1440,
    "type": "practical",
    "question": "页面源 https://app.example 以 credentials \"include\" fetch。响应发送 Access-Control-Allow-Origin: https://app.example 和 Access-Control-Allow-Credentials: true。成功时会输出什么？",
    "options": [
      "blocked —— 带凭据禁止读取所有 CORS 响应",
      "blocked —— 即使精确源也要求 *",
      "ok —— 匹配源可读取带凭据的响应",
      "仅无 cookie 时 ok"
    ],
    "correctIndex": 2,
    "explanation": "精确源匹配加 Allow-Credentials 允许受信任源进行带凭据跨源读取。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Access-Control-Allow-Credentials",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 1441,
    "type": "practical",
    "question": "服务器反射任意 Origin 并发送 Access-Control-Allow-Credentials: true。请求以 Origin: https://evil.example 和凭据到达。安全结果是什么？",
    "options": [
      "浏览器自动拒绝被反射的源",
      "反射是安全的，因为服务器看过 Origin",
      "只有 evil.example 设置的 cookie 会暴露",
      "evil 源可读取带凭据的响应 —— 反射向每个网站授予信任"
    ],
    "correctIndex": 3,
    "explanation": "以凭据反射任意源会绕过精确匹配要求的保护，让任何网站读取已认证数据。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Access-Control-Allow-Credentials",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 1442,
    "type": "practical",
    "question": "向 https://api.example/items 的 fetch 跨源发送自定义头 X-Token。预检响应允许该方法但无 Access-Control-Allow-Headers。catch 处理器输出。输出什么，真实请求发出了吗？",
    "options": [
      "blocked —— 因预检失败真实请求未发出",
      "ok —— 自定义头从不需要预检批准",
      "blocked —— 但真实请求已发出",
      "ok —— 头被静默丢弃"
    ],
    "correctIndex": 0,
    "explanation": "预检失败会阻止真实请求。请求继续前，自定义头必须由 Access-Control-Allow-Headers 允许。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Access-Control-Allow-Headers",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 1443,
    "type": "practical",
    "question": "跨源 POST 以 Content-Type text/plain 且无自定义头发送。服务器处理了它但返回无 CORS 头。catch 输出 \"blocked\"，且服务器计数器增加了。为什么这是类似 CSRF 的风险？",
    "options": [
      "CORS 失败会阻止服务器处理简单请求",
      "简单请求无需预检即可通过，所以即使响应不可读也会发生副作用",
      "text/plain POST 总是已认证的",
      "计数器增加证明预检运行了"
    ],
    "correctIndex": 1,
    "explanation": "没有预检意味着改变状态的简单请求可到达服务器；CORS 只阻止读取。CSRF 令牌和 SameSite cookie 可应对副作用风险。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Guides/CORS",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 1444,
    "type": "practical",
    "question": "跨源响应包含头 X-Request-Id: r1 但无 Access-Control-Expose-Headers。会输出什么？\nconsole.log(res.headers.get(\"X-Request-Id\"));",
    "options": [
      "r1",
      "undefined",
      "null",
      "抛出"
    ],
    "correctIndex": 2,
    "explanation": "非安全列入响应头跨源隐藏，除非被暴露。get() 对脚本不可见的头返回 null。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Access-Control-Expose-Headers",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 1445,
    "type": "practical",
    "question": "同一响应现发送 Access-Control-Expose-Headers: X-Request-Id。会输出什么？\nconsole.log(res.headers.get(\"X-Request-Id\"));",
    "options": [
      "null",
      "undefined",
      "blocked",
      "r1"
    ],
    "correctIndex": 3,
    "explanation": "暴露该头后跨源脚本可读取它，所以 get() 返回其值 r1。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Access-Control-Expose-Headers",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 1446,
    "type": "practical",
    "question": "某 URL 的预检返回 Access-Control-Max-Age: 600。10 分钟内页面重复发出相同的跨源请求。服务器对重复请求看到几次预检请求？",
    "options": [
      "多 0 次预检 —— 可复用有效的已缓存预检",
      "1 次 —— 每个请求总是预检",
      "2 次 —— 每个头一次",
      "仅取决于 cookie"
    ],
    "correctIndex": 0,
    "explanation": "预检缓存条目有效期内，匹配的请求跳过新的 OPTIONS 预检。服务器只看到真实请求。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Access-Control-Max-Age",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 1447,
    "type": "practical",
    "question": "Access-Control-Allow-Origin: https://app.example 已配合 Vary: Origin 缓存。https://other.example 现无凭据 fetch 同一 URL。会发生什么？",
    "options": [
      "other.example 可读取，因为 Vary: Origin 允许所有源",
      "其响应不会得到 app.example 的 CORS 授权；other.example 的读取被阻止",
      "缓存返回主体且无 CORS 检查",
      "other.example 收到 ACAO app.example 并可读取"
    ],
    "correctIndex": 1,
    "explanation": "Vary: Origin 按源对缓存变体分区，所以 app.example 的授权不会作为 other.example 的许可重放。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Vary",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 1448,
    "type": "practical",
    "question": "预期方法是 DELETE 并带自定义头 X-Token。预检响应 Access-Control-Allow-Methods: GET, POST。catch 输出 \"blocked\"。DELETE 发出了吗？",
    "options": [
      "发出了 —— 方法列表只影响读取",
      "发出了 —— 预检失败仍会发送请求",
      "未发出 —— DELETE 不被允许，浏览器在预检失败后停止",
      "只有头被丢弃而 DELETE 已运行"
    ],
    "correctIndex": 2,
    "explanation": "浏览器把预期方法与预检允许方法列表比较。不在列表内则真实请求不发送。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Access-Control-Allow-Methods",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 1449,
    "type": "practical",
    "question": "页面源 https://example.com 无凭据 fetch https://api.example.com/data。响应发送 Access-Control-Allow-Origin: https://app.example.com。catch 输出。输出什么？",
    "options": [
      "ok",
      "ok，因为子域匹配",
      "什么都不输出",
      "blocked"
    ],
    "correctIndex": 3,
    "explanation": "允许的源与请求源不匹配（example.com 对 app.example.com），所以浏览器阻止读取。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Access-Control-Allow-Origin",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 1450,
    "type": "practical",
    "question": "页面源 https://app.example 对 https://api.example/data 做无自定义头的普通 GET。响应发送 Access-Control-Allow-Origin: *。状态处理输出 res.status。输出什么？",
    "options": [
      "200",
      "blocked",
      "0",
      "null status"
    ],
    "correctIndex": 0,
    "explanation": "通配授权的简单跨源 GET 可读，所以脚本看到真实状态 200。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Access-Control-Allow-Origin",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 1451,
    "type": "practical",
    "question": "跨源 POST 发送 Content-Type: application/json。预检允许 POST 和 Content-Type。真实响应发送页面源的 Access-Control-Allow-Origin。处理器输出 res.ok 时输出什么？",
    "options": [
      "blocked",
      "true",
      "false，因为预检运行了",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "JSON 内容类型不是简单的，所以先运行预检。方法和头均被允许后真实请求继续，res.ok 为 true。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Guides/CORS",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 1452,
    "type": "practical",
    "question": "跨源带凭据 fetch 发送 Authorization: Bearer t。预检响应 Access-Control-Allow-Headers: *。catch 输出。输出什么？",
    "options": [
      "ok",
      "ok，因为 * 包括 Authorization",
      "blocked",
      "头被静默移除而请求成功"
    ],
    "correctIndex": 2,
    "explanation": "通配符不覆盖 Authorization。它必须显式列出，所以此预检失败。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Access-Control-Allow-Headers",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 1453,
    "type": "practical",
    "question": "跨源 PUT 触发预检。响应 allow-methods 只列 GET 和 POST。catch 输出。输出什么？",
    "options": [
      "ok",
      "PUT 无预检直接进行",
      "redirect",
      "blocked"
    ],
    "correctIndex": 3,
    "explanation": "PUT 不在 Access-Control-Allow-Methods 中，所以预检失败且 PUT 不发送。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Access-Control-Allow-Methods",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 1454,
    "type": "practical",
    "question": "fetch(url, { mode: \"no-cors\" }) 对跨源 POST 解析。console.log(res.type, res.status) 会输出什么？",
    "options": [
      "opaque 0",
      "cors 200",
      "basic 200",
      "opaque 201"
    ],
    "correctIndex": 0,
    "explanation": "no-cors 产生不透明的过滤响应：type 为 \"opaque\"、status 为 0，且无可读头或主体。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Response/type",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 1455,
    "type": "practical",
    "question": "跨源 fetch 使用 credentials: \"omit\"，服务器以 Set-Cookie 响应。脚本随后经同源端点检查该 API 源的 cookie。哪项正确？",
    "options": [
      "cookie 已存储，因为 CORS 成功了",
      "该 fetch 省略凭据响应中的 cookie 不会被存储或发送",
      "cookie 在跨源时总被存储，与凭据模式无关",
      "fetch 抛出且无请求发送"
    ],
    "correctIndex": 1,
    "explanation": "credentials \"omit\" 使 cookie 不进入该 fetch 的请求，也不进入响应存储处理。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API/Using_Fetch",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 1456,
    "type": "practical",
    "question": "预检响应发送 Access-Control-Max-Age: 0。页面连续两次发出相同 CORS 请求。服务器看到几次预检？",
    "options": [
      "1 次 —— 第一次预检默认被缓存",
      "0 次 —— max-age 0 禁用 CORS",
      "2 次 —— 零 max-age 意味着预检结果不被复用",
      "取决于响应主体大小"
    ],
    "correctIndex": 2,
    "explanation": "Max-Age 0 禁止复用已缓存预检，所以第二个相同请求再次预检。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Access-Control-Max-Age",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 1457,
    "type": "practical",
    "question": "请求需要头 X-Token。预检在 Access-Control-Allow-Headers 中只允许 X-Other。catch 输出。输出什么？",
    "options": [
      "ok",
      "ok，但 X-Token 被改名",
      "redirect",
      "blocked"
    ],
    "correctIndex": 3,
    "explanation": "Allow-Headers 必须列出每个非安全列入的请求头。X-Token 缺失，所以预检失败。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Access-Control-Allow-Headers",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 1458,
    "type": "practical",
    "question": "响应为来自 https://app.example.com 的 fetch 发送 Access-Control-Allow-Origin: https://app.example.com/（尾随斜杠）。catch 输出。输出什么？",
    "options": [
      "blocked",
      "ok —— 尾随斜杠被忽略",
      "ok，因为主机名匹配",
      "什么都不输出，fetch 挂起"
    ],
    "correctIndex": 0,
    "explanation": "序列化源没有尾随斜杠或路径。该值与源不精确匹配，所以 CORS 检查失败。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Access-Control-Allow-Origin",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 1459,
    "type": "practical",
    "question": "会输出什么？\n\ntry {\n  const o = null;\n  console.log(o.x);\n} catch (e) {\n  console.log(e.name);\n}",
    "options": [
      "TypeError",
      "ReferenceError",
      "SyntaxError",
      "无输出；错误未被捕获"
    ],
    "correctIndex": 0,
    "explanation": "读取 null 的属性抛出 TypeError，catch 按名称输出它。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/TypeError",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 1460,
    "type": "practical",
    "question": "会输出什么？\n\ntry {\n  console.log(missingVariable);\n} catch (e) {\n  console.log(e.name);\n}",
    "options": [
      "TypeError",
      "ReferenceError",
      "Error",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "在 try 块内读取未声明变量会抛出 ReferenceError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/ReferenceError",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 1461,
    "type": "practical",
    "question": "会输出什么？\n\nfunction inner() { console.log('inner'); }\nfunction outer() { console.log('start'); inner(); console.log('end'); }\nouter();",
    "options": [
      "inner, start, end",
      "start, end, inner",
      "start, inner, end",
      "仅 inner"
    ],
    "correctIndex": 2,
    "explanation": "outer 先输出，然后 inner 运行，outer 恢复再输出 end。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/console/log",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 1462,
    "type": "practical",
    "question": "会输出什么？\n\nconsole.log('a');\nsetTimeout(() => console.log('c'), 0);\nconsole.log('b');",
    "options": [
      "a, c, b",
      "c, a, b",
      "仅 a, b；定时器丢失",
      "a, b, c"
    ],
    "correctIndex": 3,
    "explanation": "同步日志先完成；零延迟定时器回调随后运行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/setTimeout",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 1463,
    "type": "practical",
    "question": "会输出什么？\n\nPromise.reject(new Error('boom'))\n  .catch(e => console.log('caught ' + e.message));\nconsole.log('sync');",
    "options": [
      "sync, then caught boom",
      "caught boom, then sync",
      "仅 sync",
      "仅 caught boom"
    ],
    "correctIndex": 0,
    "explanation": "同步日志在微任务 catch 处理器运行前打印。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Error",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 1464,
    "type": "practical",
    "question": "会输出什么？\n\ntry {\n  throw new RangeError('too big');\n} catch (e) {\n  console.log(e.name + ': ' + e.message);\n}",
    "options": [
      "Error: too big",
      "RangeError: too big",
      "RangeError",
      "too big"
    ],
    "correctIndex": 1,
    "explanation": "名称与消息拼成 'RangeError: too big'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Error",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 1465,
    "type": "practical",
    "question": "会输出什么？\n\nfunction make() {\n  let secret = 42;\n  return () => secret;\n}\nconsole.log(make()());",
    "options": [
      "undefined",
      "ReferenceError",
      "42",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "闭包返回其捕获的 secret，即 42。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/console/log",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 1466,
    "type": "practical",
    "question": "会输出什么？\n\nlet hits = [];\nfor (let i = 0; i < 5; i++) {\n  if (i === 3) hits.push(i);\n}\nconsole.log(hits.join(','));",
    "options": [
      "0,1,2,3,4",
      "3,4",
      "（空字符串）",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "条件仅在 i 等于 3 时 push。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/console/log",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 1467,
    "type": "practical",
    "question": "会输出什么？\n\nconsole.count('check');\nconsole.count('check');\nconsole.count('check');",
    "options": [
      "check: 1, check: 2, check: 3",
      "仅 check: 3",
      "1, 2, 3（无标签）",
      "check: 0, check: 1, check: 2"
    ],
    "correctIndex": 0,
    "explanation": "每次 count 调用都打印标签及其运行计数。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/console/count",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 1468,
    "type": "practical",
    "question": "会输出什么？\n\ntry {\n  eval('const = 3');\n} catch (e) {\n  console.log(e.name);\n}",
    "options": [
      "TypeError",
      "SyntaxError",
      "ReferenceError",
      "EvalError 作为正常结果输出"
    ],
    "correctIndex": 1,
    "explanation": "传给 eval 的格式错误代码会抛出 SyntaxError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/SyntaxError",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 1469,
    "type": "practical",
    "question": "会输出什么？\n\nasync function load() {\n  try { throw new Error('net down'); }\n  catch (e) { console.log('failed: ' + e.message); }\n}\nload();",
    "options": [
      "net down",
      "Promise 被拒绝且什么都不输出",
      "failed: net down",
      "failed: undefined"
    ],
    "correctIndex": 2,
    "explanation": "抛出的 Error 在异步函数内部被捕获并输出。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 1470,
    "type": "practical",
    "question": "在 `total += price;` 行设置了条件断点，条件为 `price > 100`。所处理的价格为 40、250、90、120。在哪些迭代会暂停？",
    "options": [
      "每次迭代",
      "仅第一次迭代",
      "从不暂停，因为条件无效",
      "仅 250 和 120 的迭代"
    ],
    "correctIndex": 3,
    "explanation": "条件 price > 100 仅对 250 和 120 为 true。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 1471,
    "type": "practical",
    "question": "会输出什么？\n\nfunction caller() { probe(); }\nfunction probe() {\n  console.log(new Error().stack.includes('caller'));\n}\ncaller();",
    "options": [
      "true",
      "false",
      "undefined",
      "ReferenceError"
    ],
    "correctIndex": 0,
    "explanation": "新建 Error 的堆栈包含 probe 之上的 caller 帧。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Error/stack",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 1472,
    "type": "practical",
    "question": "会输出什么？\n\nconst cause = new Error('root cause');\nconst wrapped = new Error('wrapped', { cause });\nconsole.log(wrapped.cause.message);",
    "options": [
      "wrapped",
      "root cause",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "cause 选项把根错误存到包装错误上。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Error/cause",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 1473,
    "type": "practical",
    "question": "会输出什么？\n\nfor (let i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 0);\n}",
    "options": [
      "3, 3, 3",
      "0, 0, 0",
      "按顺序 0, 1, 2",
      "什么都不输出；循环内定时器从不运行"
    ],
    "correctIndex": 2,
    "explanation": "每个 let 绑定都是逐迭代的，所以定时器输出 0、1、2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/setTimeout",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 1474,
    "type": "practical",
    "question": "会输出什么？\n\nlet log = [];\nfunction step(n) { log.push(n); return n; }\nstep(step(step(1)) + 1);\nconsole.log(log.join(','));",
    "options": [
      "1,2,3",
      "2,1,1",
      "1,2",
      "1,1,2"
    ],
    "correctIndex": 3,
    "explanation": "由内向外求值：step(1) 输出 1，中间的 step(1) 再输出 1，然后 step(1 + 1) 输出 2，得到 1,1,2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/console/log",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 1475,
    "type": "practical",
    "question": "开发者工具已打开并处于暂停状态时，执行到达 `debugger;` 语句后可观察到的第一件事是什么？",
    "options": [
      "执行在该语句处暂停，直到恢复",
      "该语句被当作语法错误",
      "页面从服务器重新加载",
      "函数立即返回 `undefined`"
    ],
    "correctIndex": 0,
    "explanation": "工具打开且暂停时，执行在该语句处停住。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 1476,
    "type": "practical",
    "question": "会输出什么？\n\nconsole.log(typeof notDeclaredAnywhere);",
    "options": [
      "ReferenceError",
      "undefined",
      "function",
      "object"
    ],
    "correctIndex": 1,
    "explanation": "对未声明名称用 typeof 得到 'undefined' 而不抛错。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/ReferenceError",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 1477,
    "type": "practical",
    "question": "会输出什么？\n\ntry {\n  JSON.parse('{\"a\":}');\n} catch (e) {\n  console.log(e.constructor.name);\n}",
    "options": [
      "TypeError",
      "Error",
      "SyntaxError",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "parse 对格式错误的 JSON 抛出 SyntaxError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/SyntaxError",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 1478,
    "type": "practical",
    "question": "会输出什么？\n\nlet sum = 0;\nfor (let i = 1; i <= 4; i++) sum += i;\nconsole.log(sum);",
    "options": [
      "4",
      "24",
      "9",
      "10"
    ],
    "correctIndex": 3,
    "explanation": "1+2+3+4 = 10。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1479,
    "type": "practical",
    "question": "内层循环体运行多少次？\n\nlet count = 0;\nfor (let i = 0; i < 3; i++)\n  for (let j = 0; j < 3; j++) count++;\nconsole.log(count);",
    "options": [
      "9",
      "6",
      "3",
      "27"
    ],
    "correctIndex": 0,
    "explanation": "3×3 嵌套循环其循环体运行九次。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1480,
    "type": "practical",
    "question": "防抖处理器在最后一次调用后等 300 毫秒。调用在 t=0、100、200 毫秒到达，值分别为 'a'、'b'、'c'。什么会运行，何时运行？",
    "options": [
      "三次，每次调用一次",
      "一次，约在 t=500 毫秒，值为 'c'",
      "在 t=300 毫秒运行一次，值为 'a'",
      "从不运行，因为防抖取消一切"
    ],
    "correctIndex": 1,
    "explanation": "每次调用重置定时器；最后一次调用（t=200）后 300 毫秒，处理器以 'c' 运行一次。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/setTimeout",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1481,
    "type": "practical",
    "question": "前沿节流处理器立即运行一次处理器，然后在 100 毫秒内忽略调用（无尾调用）。调用在 t=0、30、60、120 毫秒到达。它运行多少次？",
    "options": [
      "4 次，每次调用一次",
      "仅 1 次",
      "2 次（t=0 和 t=120）",
      "0 次；第一次调用总是被抑制"
    ],
    "correctIndex": 2,
    "explanation": "t=0 和 t=120 的前沿调用运行；窗口内的调用被忽略。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/setTimeout",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1482,
    "type": "practical",
    "question": "`performance.now()` 返回值的类型是什么？",
    "options": [
      "Date 对象",
      "ISO 格式字符串",
      "带方法调用的 DOMHighResTimeStamp 对象",
      "自时间原点以来的毫秒数"
    ],
    "correctIndex": 3,
    "explanation": "performance.now() 返回 DOMHighResTimeStamp 类型的毫秒数。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Performance/now",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1483,
    "type": "practical",
    "question": "会输出什么？\n\nlet seen = 0;\nfor (const v of [5, 12, 7, 20]) {\n  seen++;\n  if (v > 10) break;\n}\nconsole.log(seen);",
    "options": [
      "2",
      "4",
      "1",
      "0"
    ],
    "correctIndex": 0,
    "explanation": "第一个值 5 不超过 10；第二个值 12 时 seen 增到 2 后 break。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1484,
    "type": "practical",
    "question": "回调被调用多少次？\n\nlet calls = 0;\n[1, 2, 3].map(x => { calls++; return x * 2; });\nconsole.log(calls);",
    "options": [
      "6",
      "3",
      "2",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "map 回调每个元素运行一次：三次调用。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1485,
    "type": "practical",
    "question": "会输出什么？\n\nconst cache = new Map();\nfunction square(n) {\n  if (cache.has(n)) return cache.get(n);\n  const r = n * n;\n  cache.set(n, r);\n  return r;\n}\nsquare(4); square(4); square(5);\nconsole.log(cache.size);",
    "options": [
      "3",
      "1",
      "2",
      "0"
    ],
    "correctIndex": 2,
    "explanation": "两个不同键（4 和 5）被缓存；对 4 的重复调用命中缓存。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1486,
    "type": "practical",
    "question": "会输出什么？\n\nconst s = new Set([1, 2, 2, 3, 3, 3]);\nconsole.log(s.size);",
    "options": [
      "6",
      "2",
      "1",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "Set 对重复值去重，只剩三个唯一数字。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Set",
    "topics": [
      "performance",
      "memory-management"
    ]
  },
  {
    "id": 1487,
    "type": "practical",
    "question": "会输出什么？\n\nlet out = '';\nfor (let i = 0; i < 3; i++) out += i;\nconsole.log(out);",
    "options": [
      "012",
      "0123",
      "0",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "字符串拼接依次追加 0、1、2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1488,
    "type": "practical",
    "question": "布局循环执行：读 `el.offsetWidth`、写 `el.style.width`、再读，重复三次。为什么这比先批量读取再批量写入慢？",
    "options": [
      "写入后无法读取",
      "每次写入都可能迫使在下次读取前进行新的布局",
      "浏览器禁止混用读写",
      "批量处理永远完全跳过布局"
    ],
    "correctIndex": 1,
    "explanation": "交错的写入使布局失效，迫使后续读取时同步重排。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1489,
    "type": "practical",
    "question": "会输出什么？\n\nlet runs = 0;\nfunction tick() { runs++; if (runs < 3) requestAnimationFrame(tick); }\nrequestAnimationFrame(tick);\nconsole.log(typeof tick);",
    "options": [
      "number",
      "undefined",
      "function",
      "3"
    ],
    "correctIndex": 2,
    "explanation": "tick 是具名函数声明，所以无论异步帧如何，typeof 为 'function'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/requestAnimationFrame",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1490,
    "type": "practical",
    "question": "页面初始块不含图表库；图表代码在懒加载块中，点击按钮时由 `import('./chart.js')` 加载。点击前浏览器已下载了什么？",
    "options": [
      "初始加载时两个块",
      "什么都没有，包括初始块",
      "仅图表块",
      "仅初始块，不含图表块"
    ],
    "correctIndex": 3,
    "explanation": "初始时仅加载入口块；图表块等候动态 import。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/import",
    "topics": [
      "performance",
      "bundlers"
    ]
  },
  {
    "id": 1491,
    "type": "practical",
    "question": "会输出什么？\n\nfunction memoSq(n) {\n  const c = memoSq.c ||= {};\n  return n in c ? c[n] : (c[n] = n * n);\n}\nmemoSq(3); memoSq(3);\nconsole.log(Object.keys(memoSq.c).length);",
    "options": [
      "1",
      "2",
      "0",
      "3"
    ],
    "correctIndex": 0,
    "explanation": "记忆化函数在两次调用间缓存一个键（3）。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1492,
    "type": "practical",
    "question": "为远低于折叠线以下的图片配置了 `IntersectionObserver`。未滚动前，会向回调发送关于该图片的什么信息？",
    "options": [
      "图片已加载完成的消息",
      "初始什么都不发送，或发送初始通知报告未相交；不是图片内容的加载触发器",
      "图片像素数据",
      "报错说观察者无法报告屏外元素"
    ],
    "correctIndex": 1,
    "explanation": "屏外目标报告未相交；观察者本身不加载图片内容。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/IntersectionObserver",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1493,
    "type": "practical",
    "question": "工作被投递到 Web Worker：`worker.postMessage([1, 2, 3])`，worker 回复其和。主线程在回复中收到什么值？",
    "options": [
      "123",
      "undefined",
      "6",
      "一个 Worker 对象"
    ],
    "correctIndex": 2,
    "explanation": "worker 计算 1+2+3 并把 6 发回。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Workers_API",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1494,
    "type": "practical",
    "question": "静态资源以内容哈希名称和 `Cache-Control: immutable` 提供。资源未变而再次访问时，浏览器应：",
    "options": [
      "每次都重新下载",
      "向服务器请求新名称",
      "清缓存前无法显示",
      "复用已缓存副本，不通过网络重新验证"
    ],
    "correctIndex": 3,
    "explanation": "带 immutable 的哈希资源从缓存复用，无需网络重新验证。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/Performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1495,
    "type": "practical",
    "question": "若刚调用 `performance.mark('a')`，然后读取 `performance.getEntriesByType('mark').length`，会输出什么？",
    "options": [
      "1",
      "0",
      "'a'",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "一个名为 'a' 的 mark 创建一条 mark 条目。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Performance/mark",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1496,
    "type": "practical",
    "question": "循环在正向迭代 4 项数组时用 `splice` 移除第一个匹配项，先移除索引 0。哪一项因索引移位而被跳过移除检查？",
    "options": [
      "没有项会被跳过",
      "移入索引 0 的项在下一迭代被跳过",
      "最后一项总是被跳过两次",
      "splice 不改变索引"
    ],
    "correctIndex": 1,
    "explanation": "移除索引 0 把下一项移入索引 0，但循环计数器移到 1，跳过对其检查。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Performance",
    "topics": [
      "performance",
      "memory-management"
    ]
  },
  {
    "id": 1497,
    "type": "practical",
    "question": "会输出什么？\n\nlet a = { n: 1 };\nlet b = a;\na = null;\nconsole.log(b.n);",
    "options": [
      "null",
      "undefined",
      "1",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "a 置为 null 后 b 仍引用该对象，所以 b.n 为 1。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Memory_management",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1498,
    "type": "practical",
    "question": "会输出什么？\n\nlet count = 0;\nfunction bump() { return ++count; }\nbump(); bump();\nconsole.log(bump());",
    "options": [
      "2",
      "undefined",
      "0",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "bump 共自增共享计数三次，最后返回 3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Memory_management",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1499,
    "type": "practical",
    "question": "会输出什么？\n\nconst handlers = [];\nfunction onClick() { handlers.push('clicked'); }\nconsole.log(typeof onClick);",
    "options": [
      "function",
      "object",
      "undefined",
      "string"
    ],
    "correctIndex": 0,
    "explanation": "函数声明是可调用值；typeof 为 'function'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/EventTarget/addEventListener",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1500,
    "type": "practical",
    "question": "会输出什么？\n\nconst wm = new WeakMap();\nconst key = {};\nwm.set(key, 'meta');\nconsole.log(wm.get(key));",
    "options": [
      "undefined",
      "meta",
      "null",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "WeakMap 返回以同一对象键所存的值。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/WeakMap",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1501,
    "type": "practical",
    "question": "会输出什么？\n\nconst wm = new WeakMap();\ntry { wm.set('not an object', 1); }\ncatch (e) { console.log(e.name); }",
    "options": [
      "RangeError",
      "ReferenceError",
      "TypeError",
      "什么都不输出"
    ],
    "correctIndex": 2,
    "explanation": "原始值的 WeakMap 键以 TypeError 被拒绝。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/WeakMap",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1502,
    "type": "practical",
    "question": "会输出什么？\n\nconst ws = new WeakSet();\nconst obj = {};\nws.add(obj);\nconsole.log(ws.has(obj));",
    "options": [
      "false",
      "undefined",
      "TypeError",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "同一对象在 WeakSet 中可找到，所以 has() 为 true。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/WeakSet",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1503,
    "type": "practical",
    "question": "会输出什么？\n\ntry {\n  const ws = new WeakSet();\n  ws.add(42);\n} catch (e) { console.log(e.name); }",
    "options": [
      "TypeError",
      "SyntaxError",
      "什么都不输出；数字被允许",
      "ReferenceError"
    ],
    "correctIndex": 0,
    "explanation": "WeakSet 只接受对象成员；42 抛出 TypeError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/WeakSet",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1504,
    "type": "practical",
    "question": "会输出什么？\n\nconst cache = new Map();\ncache.set({}, 1);\ncache.set({}, 2);\ncache.set({}, 3);\nconsole.log(cache.size);",
    "options": [
      "1",
      "3",
      "0",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "三个不同对象键创建三个 Map 条目。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1505,
    "type": "practical",
    "question": "会输出什么？\n\nconst a = [1, 2, 3];\nconst b = a;\na.length = 0;\nconsole.log(b.length);",
    "options": [
      "3",
      "undefined",
      "0",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "两个绑定共享同一数组；通过 a 截断会把 b 也清空。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Memory_management",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1506,
    "type": "practical",
    "question": "会输出什么？\n\nconst m = new Map([['a', 1], ['b', 2]]);\nm.delete('a');\nconsole.log(m.size);",
    "options": [
      "2",
      "0",
      "undefined",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "删除两个条目中的一个后 size 为 1。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1507,
    "type": "practical",
    "question": "会输出什么？\n\nconst obj = { tag: 'DIV' };\nconst detached = obj;\nconsole.log(detached.tag);",
    "options": [
      "DIV",
      "null",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "分离对象的 tag 属性仍读为 'DIV'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Memory_management",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1508,
    "type": "practical",
    "question": "会输出什么？\n\nfunction counter() {\n  let n = 10;\n  return () => ++n;\n}\nconst c = counter();\nc();\nconsole.log(c());",
    "options": [
      "11",
      "12",
      "10",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "第一次 c() 返回 11，第二次返回 12 并输出。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Memory_management",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1509,
    "type": "practical",
    "question": "会输出什么？\n\nconst fns = [];\nfor (let i = 0; i < 3; i++) fns.push(() => i);\nconsole.log(fns.map(f => f()).join(','));",
    "options": [
      "3,3,3",
      "0,0,0",
      "0,1,2",
      "undefined,undefined,undefined"
    ],
    "correctIndex": 2,
    "explanation": "let 每迭代创建新绑定，捕获为 0、1、2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Memory_management",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1510,
    "type": "practical",
    "question": "会输出什么？\n\nconst o = { name: 'x' };\no.self = o;\ntry { JSON.stringify(o); }\ncatch (e) { console.log(e.name); }",
    "options": [
      "SyntaxError",
      "RangeError",
      "什么都不输出；stringify 能处理循环",
      "TypeError"
    ],
    "correctIndex": 3,
    "explanation": "循环结构无法 JSON 序列化；stringify 抛出 TypeError。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1511,
    "type": "practical",
    "question": "会输出什么？\n\nconst original = { nested: [1, 2] };\nconst copy = structuredClone(original);\ncopy.nested.push(3);\nconsole.log(original.nested.length);",
    "options": [
      "2",
      "3",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "克隆与原对象断开，所以向其嵌套数组 push 不改变原对象长度 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/structuredClone",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1512,
    "type": "practical",
    "question": "会输出什么？\n\nconst target = { id: 7 };\nconst ref = new WeakRef(target);\nconsole.log(ref.deref() === target);",
    "options": [
      "false",
      "true",
      "undefined",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "该对象仍被 target 强引用，所以 deref 返回它且恒等成立。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/WeakRef",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1513,
    "type": "practical",
    "question": "会输出什么？\n\nconst reg = new FinalizationRegistry(() => {});\nconst held = {};\nconst token = {};\nreg.register(held, 'cleanup', token);\nconsole.log(reg.unregister(token));",
    "options": [
      "false",
      "undefined",
      "true",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "当匹配的注册被移除时，unregister 返回 true。",
    "mdnUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/FinalizationRegistry",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1514,
    "type": "practical",
    "question": "模块 `math.js`：`export const base = 10;` 模块 `main.js`：`import { base } from './math.js'; console.log(base + 5);` 打包运行后，会输出什么？",
    "options": [
      "105",
      "undefined",
      "SyntaxError",
      "15"
    ],
    "correctIndex": 3,
    "explanation": "导入的 const base 为 10，加 5 输出 15。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/import",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 1515,
    "type": "practical",
    "question": "模块 `greet.js`：`export default function greet() { return 'hi'; }` 主模块：`import greet from './greet.js'; console.log(greet());` 会输出什么？",
    "options": [
      "hi",
      "undefined",
      "greet",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "默认导出的函数返回 'hi'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/export",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 1516,
    "type": "practical",
    "question": "模块 `counter.js` 导出 `let n = 0` 和自增 `n` 的 `inc()`。主模块导入两者，调用 `inc()`，然后输出 `n`。会输出什么？",
    "options": [
      "0（导入是过期副本）",
      "1",
      "undefined",
      "SyntaxError"
    ],
    "correctIndex": 1,
    "explanation": "ESM 导入是活动绑定，所以自增对导入方可见。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 1517,
    "type": "practical",
    "question": "主代码：`console.log('sync'); import('./lazy.js').then(m => console.log('lazy'));` 且 `lazy.js` 导出了值。日志顺序是什么？",
    "options": [
      "lazy，然后 sync",
      "仅 lazy，因为动态 import 被提升到日志之上",
      "sync，然后 lazy",
      "仅 sync"
    ],
    "correctIndex": 2,
    "explanation": "同步输出先于异步的动态 import 解析。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/import",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 1518,
    "type": "practical",
    "question": "模块 `unused.js` 只有 `export function unused() { console.log('unused ran'); }`，且无人导入 `unused`。在摇树后的生产打包中页面运行时会发生什么？",
    "options": [
      "每次页面加载都输出",
      "解析时输出一次",
      "导入错误使页面崩溃",
      "'unused ran' 永不出现，因为该函数从未被调用"
    ],
    "correctIndex": 3,
    "explanation": "未被调用的导出函数不产生输出；摇树也可能将其移除。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 1519,
    "type": "practical",
    "question": "标记为无副作用的模块有顶层 `console.log('setup')` 和未用导出。打包器丢弃了整个模块。该模块会输出什么？",
    "options": [
      "什么都不输出",
      "setup",
      "unused",
      "先 setup，然后 unused"
    ],
    "correctIndex": 0,
    "explanation": "被丢弃的无副作用模块永不执行其顶层日志。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 1520,
    "type": "practical",
    "question": "主模块：`import './setup.js'; console.log(ready);` `setup.js` 设置 `globalThis.ready = 'yes';`（且无人导入其导出）。假设保留了该副作用 import，会输出什么？",
    "options": [
      "undefined",
      "yes",
      "ReferenceError",
      "setup.js"
    ],
    "correctIndex": 1,
    "explanation": "保留的副作用 import 会运行 setup.js，在输出前设置 globalThis.ready。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/import",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 1521,
    "type": "practical",
    "question": "构建输出列出 `main.js` 为 480 kB、`chart.[hash].js` 为 210 kB，其中图表块仅在显示图表时加载。初始 JavaScript 下载量约是多少？",
    "options": [
      "在任何内容运行前 690 kB",
      "仅 210 kB",
      "初始块 480 kB",
      "零，因为懒加载块从不下载"
    ],
    "correctIndex": 2,
    "explanation": "初始加载只需要入口块；懒加载块按需下载。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Client-side_tools/Overview",
    "topics": [
      "bundlers",
      "performance"
    ]
  },
  {
    "id": 1522,
    "type": "practical",
    "question": "打包中的 CommonJS 风格模块：`a.js` 设置 `module.exports.count = 1`；主模块 require 两次，通过第一个引用自增，然后通过第二个读取。第二个引用读到什么？",
    "options": [
      "1，因为每次 require 得到新副本",
      "undefined",
      "抛出，因为模块不能 require 两次",
      "2，因为两次 require 共享同一已缓存的 exports 对象"
    ],
    "correctIndex": 3,
    "explanation": "两次 require 返回同一已缓存的 exports 对象，所以自增可见。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 1523,
    "type": "practical",
    "question": "入口从 `lib.js` 导入 `{ used }`；`lib.js` 还导出含大表格的 `unusedHeavy`。已启用摇树且该模块无副作用。打包中留什么？",
    "options": [
      "保留 `used`，`unusedHeavy` 可被丢弃",
      "两个导出总是完整保留",
      "仅保留 `unusedHeavy`",
      "整个库及其全部依赖每次导入都被复制"
    ],
    "correctIndex": 0,
    "explanation": "已用导出被保留，而可证明未用的导出可被消除。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 1524,
    "type": "practical",
    "question": "桶文件 `index.js` 含 `export * from './a.js'; export * from './b.js';`，主模块从桶导入 `{ aFn }`。打包器仍须解析什么才能找到 `aFn`？",
    "options": [
      "什么都不用；桶文件无法打包",
      "经桶到 `a.js` 的再导出链",
      "浏览器不打包时运行时每个导出一次单独网络请求",
      "同名 CSS 文件"
    ],
    "correctIndex": 1,
    "explanation": "打包器沿再导出穿过桶文件找到定义模块。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/export",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 1525,
    "type": "practical",
    "question": "两个不同导入路径 `@lib/util` 和 `@/util` 配置为别名，解析到同一物理模块文件。该模块在加载时自增计数器。其主体运行几次？",
    "options": [
      "两次，每种别名拼写一次",
      "每个导入文件一次，与解析无关",
      "一次，因为已解析模块被缓存",
      "用别名导入时从不运行"
    ],
    "correctIndex": 2,
    "explanation": "解析到同一文件的别名共享一条模块记录和一次执行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 1526,
    "type": "practical",
    "question": "生产构建配置为丢弃 `console.log` 调用。代码：`console.log('debug-value'); console.log(1 + 2);` 生产中会输出什么？",
    "options": [
      "仅 debug-value",
      "仅 3",
      "debug-value 和 3",
      "这些调用什么都不输出"
    ],
    "correctIndex": 3,
    "explanation": "被丢弃的 console 调用在生产构建中不产生输出。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Client-side_tools/Overview",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 1527,
    "type": "practical",
    "question": "压缩后的生产错误显示 `at t (app.min.js:1:52341)`。在开发者工具中加载了该打包的 source map，点击该帧会做什么？",
    "options": [
      "打开生成该压缩位置的原始源码行",
      "下载一份新的压缩文件副本",
      "自动重新构建项目",
      "显示服务器的访问日志"
    ],
    "correctIndex": 0,
    "explanation": "source map 把压缩帧翻译回原始源码位置。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Client-side_tools/Overview",
    "topics": [
      "bundlers",
      "debugging"
    ]
  },
  {
    "id": 1528,
    "type": "practical",
    "question": "模块 `data.js`：`export default { rows: 3 };` 主模块：`import data from './data.js'; console.log(data.rows);` 会输出什么？",
    "options": [
      "undefined",
      "3",
      "SyntaxError",
      "[object Object]"
    ],
    "correctIndex": 1,
    "explanation": "默认导出就是该对象，其 rows 属性为 3。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/export",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 1529,
    "type": "practical",
    "question": "主模块：`import * as ns from './ns.js';`，其中 `ns.js` 导出 `a` 和 `b`。`Object.keys(ns).sort().join(',')` 是什么？",
    "options": [
      "b,a",
      "'a' 和 'b' 在命名空间上不可枚举",
      "a,b",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "模块命名空间把其导出名暴露为键：a 和 b。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/import",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 1530,
    "type": "practical",
    "question": "`feature.js` 导出 `export function feature() { return 'on'; }`。任何动态 import 执行前，主模块仅静态 `import { boot }` 另一模块后输出 `typeof feature`。会输出什么？",
    "options": [
      "function",
      "string",
      "object",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "feature 未被静态导入，所以主模块作用域中不存在该绑定。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/import",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 1531,
    "type": "practical",
    "question": "循环 ESM：`a.js` 从 `b.js` 导入被提升的函数声明 `who()`，并在 `a.js` 求值期间调用它；`b.js` 从 `a.js` 导入一个 `const` 值，但只在 `who()` 内以后读取它。两模块加载后调用 `who()` 会从 `b.js` 输出 `who`。为什么这不触发暂时性死区？",
    "options": [
      "因为该 `const` 只在 `a.js` 求值结束并初始化它之后才读取",
      "循环导入总是抛出，所以日志不可能发生",
      "被提升函数会初始化每个导入的 const",
      "打包器会自动移除所有循环"
    ],
    "correctIndex": 0,
    "explanation": "该 const 只在 who() 运行时读取，此时 a.js 求值已初始化它。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 1532,
    "type": "practical",
    "question": "JSON 文件 `config.json` 含 `{\"retries\": 2}`，并以该设置所需的 JSON/import 断言语法导入。打包后 `console.log(config.retries)` 输出：",
    "options": [
      "undefined",
      "2",
      "SyntaxError",
      "字符串 {\"retries\":2}"
    ],
    "correctIndex": 1,
    "explanation": "导入的 JSON 对象的 retries 属性为 2。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/import",
    "topics": [
      "bundlers"
    ]
  },
  {
    "id": 1533,
    "type": "practical",
    "question": "打包分析器显示：`vendor.js` 300 kB、`main.js` 120 kB、`chart.[hash].js` 180 kB（懒加载）。哪种单一削减最能减少初始加载？",
    "options": [
      "移除懒加载图表块文件",
      "给图表块改名",
      "缩小或拆分 `vendor.js`/`main.js`，因为懒加载图表块不在初始下载中",
      "再次压缩懒加载块"
    ],
    "correctIndex": 2,
    "explanation": "初始字节来自 vendor 和 main；懒加载图表块被排除在外。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Client-side_tools/Overview",
    "topics": [
      "bundlers",
      "performance"
    ]
  },
  {
    "id": 1534,
    "type": "practical",
    "question": "给定 `function add(a, b) { return a + b; }`，Jest 风格断言 `expect(add(2, 3)).toBe(5)` 的结果是什么？",
    "options": [
      "失败，因为 toBe 严格检查类型且 5 是数字",
      "失败，因为 add 未被 await",
      "运行前抛出 SyntaxError",
      "通过"
    ],
    "correctIndex": 3,
    "explanation": "add(2,3) 正好是 5，所以 toBe 通过。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1535,
    "type": "practical",
    "question": "在典型使用严格相等的测试运行器中，`expect(0.1 + 0.2).toBe(0.3)` 的结果是什么？",
    "options": [
      "失败，因为 0.1 + 0.2 是 0.30000000000000004",
      "精确通过",
      "通过，因为 toBe 自动四舍五入",
      "抛出 RangeError"
    ],
    "correctIndex": 0,
    "explanation": "二进制浮点使和为 0.30000000000000004，严格相等失败。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1536,
    "type": "practical",
    "question": "`expect(0.1 + 0.2).toBeCloseTo(0.3)` 默认精度的结果是什么？",
    "options": [
      "因与严格相等相同原因失败",
      "通过",
      "仅精度 15 时通过",
      "抛出 TypeError"
    ],
    "correctIndex": 1,
    "explanation": "差值在默认精度内，所以 toBeCloseTo 通过。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1537,
    "type": "practical",
    "question": "Jest 中 `expect({ a: 1 }).toBe({ a: 1 })` 的结果是什么？",
    "options": [
      "通过，因为 toBe 做深相等",
      "仅严格模式通过",
      "失败，因为 toBe 用恒等判断，两个对象是不同引用",
      "抛出 SyntaxError"
    ],
    "correctIndex": 2,
    "explanation": "toBe 是恒等（Object.is）；尽管形状相等，不同对象仍失败。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1538,
    "type": "practical",
    "question": "Jest 中 `expect({ a: 1 }).toEqual({ a: 1 })` 的结果是什么？",
    "options": [
      "失败，因为对象从不能相等",
      "仅两者冻结时通过",
      "抛出 TypeError",
      "通过，因为 toEqual 深层比较结构"
    ],
    "correctIndex": 3,
    "explanation": "toEqual 做递归结构比较并通过。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1539,
    "type": "practical",
    "question": "`expect(() => { throw new TypeError('bad'); }).toThrow(TypeError)` 的结果是什么？",
    "options": [
      "通过",
      "失败，因为 toThrow 需要消息字符串",
      "仅函数为异步时通过",
      "在断言外抛出并使套件崩溃"
    ],
    "correctIndex": 0,
    "explanation": "回调抛出 TypeError，与 toThrow(TypeError) 匹配。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1540,
    "type": "practical",
    "question": "假定时器测试调度 `setTimeout(() => calls++, 1000)`，然后把定时器推进 999 毫秒。`calls` 是多少？",
    "options": [
      "1",
      "0",
      "1000",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "已流逝 999 毫秒，不足 1000 毫秒延迟，所以回调尚未运行。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/setTimeout",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1541,
    "type": "practical",
    "question": "续假定时器测试：再推进 1 毫秒（共 1000 毫秒）后，`calls` 是多少？",
    "options": [
      "0",
      "2",
      "1",
      "1001"
    ],
    "correctIndex": 2,
    "explanation": "到共 1000 毫秒时定时器恰好触发一次。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Window/setTimeout",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1542,
    "type": "practical",
    "question": "mock 函数被 `mock('x')` 然后 `mock('y')` 调用。`mock.mock.calls.length` 是多少？",
    "options": [
      "1",
      "0",
      "'xy'",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "两次 mock 调用记录在 mock.calls 中。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1543,
    "type": "practical",
    "question": "已配置桩：第一次调用返回 10，后续调用返回 20（先一次性返回值然后默认）。`stub()`、`stub()`、`stub()` 返回：",
    "options": [
      "10, 20, 20",
      "10, 10, 10",
      "20, 20, 20",
      "undefined, undefined, undefined"
    ],
    "correctIndex": 0,
    "explanation": "一次性值 10 先被消费，然后默认的 20 重复。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1544,
    "type": "practical",
    "question": "给定 `function isAdult(age) { return age >= 18; }`，哪条边界测试断言通过？",
    "options": [
      "`expect(isAdult(17)).toBe(true)`",
      "`expect(isAdult(18)).toBe(true)`",
      "`expect(isAdult(18)).toBe(false)`",
      "`expect(isAdult(-1)).toBe(true)`"
    ],
    "correctIndex": 1,
    "explanation": "18 是包含边界，所以 isAdult(18) 为 true。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1545,
    "type": "practical",
    "question": "`expect(Object.is(NaN, NaN)).toBe(true)` 求值为？",
    "options": [
      "false，因为 NaN 永不等于任何东西",
      "TypeError",
      "true：内部 Object.is 为 true，toBe 通过",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Object.is 把 NaN 视为等于 NaN，不像 === 那样。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/is",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1546,
    "type": "practical",
    "question": "`expect(Object.is(-0, 0)).toBe(true)` 求值为？",
    "options": [
      "true，因为 -0 与 0 总可互换",
      "通过，因为 toBe 用 ===",
      "抛出 SyntaxError",
      "断言内为 false，所以测试失败：Object.is 区分 -0 与 +0"
    ],
    "correctIndex": 3,
    "explanation": "Object.is 区分 -0 与 +0，所以断言失败。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/is",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1547,
    "type": "practical",
    "question": "异步 `fetchName()` 被打桩为解析 `'Ada'`。await 后测试断言值等于 `'Ada'`。结果：",
    "options": [
      "通过",
      "失败，因为桩无法解析 Promise",
      "失败，因为测试中不允许 await",
      "抛出，因为桩立即返回字符串"
    ],
    "correctIndex": 0,
    "explanation": "被 await 的桩解析为 'Ada'，与期望匹配。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1548,
    "type": "practical",
    "question": "测试套件使用 `beforeEach` 把计数器对象重置为 `{ n: 0 }`。测试 1 自增两次并断言 2。测试 2 自增一次。测试 2 断言什么？",
    "options": [
      "3，因为状态跨测试累积",
      "1，因为重置使其与测试 1 隔离",
      "0，因为 beforeEach 在测试后清除",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "beforeEach 重建计数器，所以测试 2 只看到它自己的自增。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1549,
    "type": "practical",
    "question": "函数 `check(flag)` 在 flag 为真时返回 `'yes'`，否则返回 `'no'`。只测试了 `check(true)`。该 if/else 的分支覆盖率是多少？",
    "options": [
      "100%：一次调用覆盖两个分支",
      "0%：测试不计数分支",
      "50%：只有真分支运行",
      "行覆盖恒等于分支覆盖"
    ],
    "correctIndex": 2,
    "explanation": "两个分支中只执行了一个：分支覆盖 50%。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1550,
    "type": "practical",
    "question": "记录的快照期望 `<p>Hello</p>`，但组件现渲染 `<p>Hello!</p>`。快照测试结果是：",
    "options": [
      "通过并在 CI 中静默更新自身",
      "通过，因为快照忽略文本",
      "抛出并停止整个运行器",
      "失败并显示变更差异"
    ],
    "correctIndex": 3,
    "explanation": "变更的快照不匹配，会以可见差异失败。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1551,
    "type": "practical",
    "question": "打桩的 `Math.random` 总返回 0.5。代码：`const pick = Math.random() > 0.4 ? 'A' : 'B'; console.log(pick);` 测试中会输出什么？",
    "options": [
      "A",
      "B",
      "0.5",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "0.5 > 0.4 为真，所以 pick 为 'A'。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1552,
    "type": "practical",
    "question": "针对已修复解析缺陷的回归测试把 `'2024-02-29'` 喂给 `parseDate` 并期望有效日期对象。修复前它失败；修复已落地。现运行该单个测试应：",
    "options": [
      "失败，因为回归测试必须总是失败",
      "通过，证明原失败保持已修复",
      "跳过，因为它历史上已运行过一次",
      "仅在无关测试之后运行时通过"
    ],
    "correctIndex": 1,
    "explanation": "闰日解析缺陷修复后，回归测试现在通过。",
    "mdnUrl": "https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Testing/Introduction",
    "topics": [
      "testing",
      "debugging"
    ]
  }
];
