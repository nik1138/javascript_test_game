// 中文 texts for the coded questions in ../questions/zh.js.
// Trial (experiment/question-message-codes): keys are codes ("q001" =
// question id 1), values are the question,
// options and explanation shown in the game. Question texts use a small
// markdown subset: blank-line paragraphs, fenced code blocks and backtick
// inline spans. Edit wording here; keep codes stable.
export const messages = {
  "q001": {
    "question": "哪个关键字声明的常量不能被重新赋值？",
    "options": [
      "var",
      "let",
      "const",
      "static"
    ],
    "explanation": "`const` 创建一个只读绑定。重新赋值会抛出 TypeError。注意：`const` 对象的属性仍可修改——只是绑定本身固定不变。"
  },
  "q002": {
    "question": "这段代码会输出什么？\n\n```\nconsole.log(typeof null);\n```",
    "options": [
      "\"null\"",
      "\"undefined\"",
      "\"object\"",
      "\"string\""
    ],
    "explanation": "这是第一个 JavaScript 引擎留下的著名历史 bug：`typeof null` 是 `\"object\"`。它从未被修复，因为修复会破坏旧代码。"
  },
  "q003": {
    "question": "`==` 和 `===` 有什么区别？",
    "options": [
      "`===` 速度更快",
      "`==` 仅适用于数字",
      "=== 在不转换的情况下同时检查值和类型",
      "没有区别"
    ],
    "explanation": "`==` 在比较前会转换类型（“宽松”相等：`1 == \"1\"` 为 true）。`===`（严格相等）要求类型和值都相同，所以 `1 === \"1\"` 为 false。"
  },
  "q004": {
    "question": "这段代码会输出什么？\n\n```\nconsole.log(2 + \"2\");\n```",
    "options": [
      "4",
      "\"22\"",
      "NaN",
      "Error"
    ],
    "explanation": "当 `+` 遇到字符串操作数时，JavaScript 会把另一个操作数转换成字符串并拼接：`2 + \"2\"` 变成 `\"22\"`。"
  },
  "q005": {
    "question": "变量声明但未赋值时，JavaScript 自动赋给它的值是什么？",
    "options": [
      "null",
      "undefined",
      "NaN",
      "false"
    ],
    "explanation": "`let x;` 会让 `x` 等于 `undefined`。`null` 不同——它是程序员故意设置的、表示“这里没有对象”的值。"
  },
  "q006": {
    "question": "哪个数组方法会通过转换每个元素创建一个新数组？",
    "options": [
      "forEach",
      "map",
      "push",
      "sort"
    ],
    "explanation": "`map` 为每个元素调用你的函数，并把返回值收集到一个新数组中。`forEach` 只是遍历——它返回 `undefined`。"
  },
  "q007": {
    "question": "在箭头函数中，`this` 是……",
    "options": [
      "绑定到被点击的元素",
      "总是全局对象",
      "取自定义它所在周围作用域的 this（词法绑定）",
      "Undefined"
    ],
    "explanation": "箭头函数不会创建自己的 `this`——它使用函数定义所在作用域的 `this`。这就是为什么在类方法回调中使用箭头函数很方便。"
  },
  "q008": {
    "question": "`async` 函数总是返回什么？",
    "options": [
      "直接返回该值",
      "一个 Promise",
      "undefined",
      "一个生成器"
    ],
    "explanation": "`async` 函数总是返回一个 Promise。在其中 `return 5` 会让该 Promise 解析为 `5`，抛出错误则会让它被拒绝。"
  },
  "q009": {
    "question": "什么是闭包（closure）？",
    "options": [
      "关闭文件的一种方式",
      "一个函数，即使其创建作用域已结束，仍能访问该作用域中的变量",
      "一个私有类字段",
      "HTML 中的结束标签"
    ],
    "explanation": "当一个函数在另一个函数内部创建时，它会“封闭”外层变量并使其保持存活。计数器、工厂函数和私有状态在 JS 中正是这样实现的。"
  },
  "q010": {
    "question": "这里会发生什么？\n\n```\nconsole.log(x);\nlet x = 10;\n```",
    "options": [
      "输出 10",
      "输出 undefined",
      "输出 null",
      "抛出 ReferenceError"
    ],
    "explanation": "`let` 和 `const` 声明会被提升，但执行到达它们之前处于“暂时性死区”。提前访问会抛出 ReferenceError。"
  },
  "q011": {
    "question": "`NaN === NaN` 的结果是什么？",
    "options": [
      "true",
      "false",
      "undefined",
      "Error"
    ],
    "explanation": "`NaN` 与任何值都不相等——连它自己也不等。所以 `NaN === NaN` 是 `false`。请使用 `Number.isNaN(value)` 来检测它。"
  },
  "q012": {
    "question": "这段代码会输出什么？\n\n```\nconst [a, b] = [1, 2, 3];\nconsole.log(b);\n```",
    "options": [
      "1",
      "2",
      "3",
      "undefined"
    ],
    "explanation": "数组解构按位置取元素：`a` 得到 `1`，`b` 得到 `2`。第三个元素（3）在这里没有被赋值。"
  },
  "q013": {
    "question": "展开语法在 `[1, ...[2, 3], 4]` 中起什么作用？",
    "options": [
      "把数组 [2, 3] 作为单个元素添加",
      "把元素相乘",
      "把 [2, 3] 展开为单独的元素，结果为 [1, 2, 3, 4]",
      "抛出错误"
    ],
    "explanation": "`...` 把可迭代对象展开为独立元素。`[1, ...[2, 3], 4]` 产生 `[1, 2, 3, 4]`。展开语法也常用于复制数组/对象而不修改原值。"
  },
  "q014": {
    "question": "这些日志的输出顺序是什么？\n\n```\nconsole.log(\"1\");\nsetTimeout(() => console.log(\"2\"), 0);\nconsole.log(\"3\");\n```",
    "options": [
      "1, 2, 3",
      "1, 3, 2",
      "2, 1, 3",
      "3, 1, 2"
    ],
    "explanation": "`setTimeout` 回调要等当前调用栈清空后（事件循环）才会执行。所以同步日志先运行：1，然后 3，定时器回调最后运行：2。"
  },
  "q015": {
    "question": "运行后还能修改这个对象吗？\n\n```\nconst user = { name: \"Sam\" };\nuser.name = \"Alex\";\n```",
    "options": [
      "不能——const 对象是冻结的",
      "可以——const 只防止重新赋值绑定，不防止修改属性",
      "不能——会抛出错误",
      "可以，但仅在严格模式下"
    ],
    "explanation": "`const` 防止重新赋值绑定（`user = {...}` 会抛出错误），但对象本身仍可修改。使用 `Object.freeze(user)` 才能让它真正不可变。"
  },
  "q016": {
    "question": "下面哪个值在 JavaScript 中是假值（falsy）？",
    "options": [
      "\"0\"",
      "[]",
      "{}",
      "\"\"（空字符串）"
    ],
    "explanation": "假值只有少数几个：`false`、`0`、`\"\"`、`null`、`undefined` 和 `NaN`。令人意外的是，`[]` 和 `{}` 是真值——即使为空也是。"
  },
  "q017": {
    "question": "`parseInt(\"42px\")` 返回什么？",
    "options": [
      "Error",
      "42",
      "NaN",
      "420"
    ],
    "explanation": "`parseInt` 读取开头的数字，遇到第一个非数字字符就停止，所以 `\"42px\"` 变成了 `42`。如果开头没有数字，它返回 `NaN`。"
  },
  "q018": {
    "question": "可选链（`?.`）有什么作用？\n\n```\nuser?.address?.city\n```",
    "options": [
      "任何部分缺失时抛出错误",
      "当值是 null 或 undefined 时安全地返回 undefined，而不是抛出错误",
      "删除缺失的属性",
      "对对象的键排序"
    ],
    "explanation": "如果 `?.` 前面的值是 `null` 或 `undefined`，整个表达式会变成 `undefined`，而不会抛出 TypeError。它让深层访问既安全又易读。"
  },
  "q019": {
    "question": "`\"5\" - 1` 的结果是什么？",
    "options": [
      "\"51\"",
      "4",
      "\"4\"",
      "NaN"
    ],
    "explanation": "与 `+` 不同，`-` 运算符总是把操作数转换成数字。`\"5\" - 1` 会把 `\"5\"` 转成 `5`，得到 `4`。"
  },
  "q020": {
    "question": "哪个方法返回一个只包含通过测试元素的新数组？",
    "options": [
      "slice",
      "filter",
      "find",
      "splice"
    ],
    "explanation": "`filter` 保留回调返回真值的元素。`find` 只返回第一个匹配项，`slice`/`splice` 则截取连续的区间。"
  },
  "q021": {
    "question": "在文件开头写 `\"use strict\"` 有什么作用？",
    "options": [
      "让代码运行得更快",
      "启用严格模式：静默的错误（如使用未声明变量）会变成错误",
      "强制所有字符串大写",
      "禁用控制台"
    ],
    "explanation": "严格模式会把常见的粗心错误变成抛出的错误——例如给未声明的变量赋值——并禁止某些过时语法。现代模块默认运行在严格模式下。"
  },
  "q022": {
    "question": "如何检查一个对象是否是某个类/构造函数的实例？",
    "options": [
      "typeof obj === MyClass",
      "obj instanceof MyClass",
      "obj is MyClass",
      "MyClass.of(obj)"
    ],
    "explanation": "`instanceof` 运算符沿原型链向上查找，报告构造函数的原型是否在其中。`[] instanceof Array` 为 `true`。"
  },
  "q023": {
    "question": "`[1, 2, 3].reduce((sum, n) => sum + n, 0)` 返回什么？",
    "options": [
      "6",
      "3",
      "0",
      "[1, 2, 3]"
    ],
    "explanation": "`reduce` 把数组折叠成单个值：从初始值 `0` 开始，把每个元素传入回调。0 + 1 + 2 + 3 = 6。"
  },
  "q024": {
    "question": "模板字符串（反引号）可以用来……",
    "options": [
      "编写多行字符串并嵌入 ${表达式}",
      "运行 SQL 查询",
      "定义类",
      "只能包含 HTML"
    ],
    "explanation": "反引号字符串可以跨行，并能用 `${...}` 嵌入值：`` `Hello, ${name}!` ``。它是用 `+` 拼接字符串的现代替代品。"
  },
  "q025": {
    "question": "`console.log(Boolean([]))` 输出什么？",
    "options": [
      "false",
      "true",
      "undefined",
      "Error"
    ],
    "explanation": "数组是对象，而 JavaScript 中所有对象都是真值——空对象也不例外。所以 `Boolean([])` 是 `true`。只有前面列出的少数假值会转换为 `false`。"
  },
  "q026": {
    "question": "这样定义的函数会立即运行一次：\n\n```\n(function () { /* ... */ })();\n```\n\n它叫什么？",
    "options": [
      "回调函数",
      "IIFE（立即执行函数表达式）",
      "闭包",
      "工厂函数"
    ],
    "explanation": "IIFE 是用括号包裹并立即调用的函数表达式。模块出现之前，它是创建私有作用域的标准做法。"
  },
  "q027": {
    "question": "`await` 在 `async` 函数里做什么？",
    "options": [
      "暂停当前函数，直到 Promise 敲定，然后用其值继续执行",
      "阻塞整个浏览器",
      "启动一个新线程",
      "重复执行该函数"
    ],
    "explanation": "`await` 只暂停当前 async 函数（不会暂停页面），直到 Promise 解析，然后用解析值继续。如果它被拒绝，就会进入 `catch`。"
  },
  "q028": {
    "question": "用 async/await 时如何处理被拒绝的 Promise？",
    "options": [
      "在 await 外面包一层 try/catch",
      "使用 `await.catch()`",
      "无法处理——它会崩溃",
      "使用 switch 语句"
    ],
    "explanation": "在 `try` 中被 await 的已拒绝 Promise 会跳到 `catch`，就像抛出的错误一样。如果没有 catch，拒绝会一直传播到 async 函数的调用者。"
  },
  "q029": {
    "question": "`console.log(0.1 + 0.2 === 0.3)` 输出什么？",
    "options": [
      "true",
      "false",
      "Error",
      "undefined"
    ],
    "explanation": "JavaScript 中的数字是 IEEE-754 双精度浮点数，0.1 + 0.2 实际上等于 0.30000000000000004。因此浮点相等比较不可靠——应使用小容差来比较。"
  },
  "q030": {
    "question": "关于用 `===` 比较对象，下面哪项正确？",
    "options": [
      "属性值相同的两个对象是 ===",
      "只有引用相同（同一对象）的对象之间才是 ===",
      "=== 把对象转换成字符串再比较",
      "对于对象，=== 总是返回 false"
    ],
    "explanation": "对于对象，`===` 比较的是引用而非内容：`const a = {}; a === {}` 为 `false`，但 `a === a` 为 `true`。深度相等需要辅助函数或用 JSON 比较。"
  }
};
