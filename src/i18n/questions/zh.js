// Chinese (Simplified) questions. Keep the same ids, options order and correctIndex
// in every other language file - only the texts are translated.
export const questions = [
  {
    "id": 1,
    "question": "哪个关键字声明的常量不能被重新赋值？",
    "options": [
      "var",
      "let",
      "const",
      "static"
    ],
    "correctIndex": 2,
    "explanation": "`const` 创建一个只读绑定。重新赋值会抛出 TypeError。注意：`const` 对象的属性仍可修改——只是绑定本身固定不变。"
  },
  {
    "id": 2,
    "question": "这段代码会输出什么？\n\nconsole.log(typeof null);",
    "options": [
      "\"null\"",
      "\"undefined\"",
      "\"object\"",
      "\"string\""
    ],
    "correctIndex": 2,
    "explanation": "这是第一个 JavaScript 引擎留下的著名历史 bug：`typeof null` 是 `\"object\"`。它从未被修复，因为修复会破坏旧代码。"
  },
  {
    "id": 3,
    "question": "`==` 和 `===` 有什么区别？",
    "options": [
      "`===` 速度更快",
      "`==` 仅适用于数字",
      "=== 在不转换的情况下同时检查值和类型",
      "没有区别"
    ],
    "correctIndex": 2,
    "explanation": "`==` 在比较前会转换类型（“宽松”相等：`1 == \"1\"` 为 true）。`===`（严格相等）要求类型和值都相同，所以 `1 === \"1\"` 为 false。"
  },
  {
    "id": 4,
    "question": "这段代码会输出什么？\n\nconsole.log(2 + \"2\");",
    "options": [
      "4",
      "\"22\"",
      "NaN",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "当 `+` 遇到字符串操作数时，JavaScript 会把另一个操作数转换成字符串并拼接：`2 + \"2\"` 变成 `\"22\"`。"
  },
  {
    "id": 5,
    "question": "变量声明但未赋值时，JavaScript 自动赋给它的值是什么？",
    "options": [
      "null",
      "undefined",
      "NaN",
      "false"
    ],
    "correctIndex": 1,
    "explanation": "`let x;` 会让 `x` 等于 `undefined`。`null` 不同——它是程序员故意设置的、表示“这里没有对象”的值。"
  },
  {
    "id": 6,
    "question": "哪个数组方法会通过转换每个元素创建一个新数组？",
    "options": [
      "forEach",
      "map",
      "push",
      "sort"
    ],
    "correctIndex": 1,
    "explanation": "`map` 为每个元素调用你的函数，并把返回值收集到一个新数组中。`forEach` 只是遍历——它返回 `undefined`。"
  },
  {
    "id": 7,
    "question": "在箭头函数中，`this` 是……",
    "options": [
      "绑定到被点击的元素",
      "总是全局对象",
      "取自定义它所在周围作用域的 this（词法绑定）",
      "Undefined"
    ],
    "correctIndex": 2,
    "explanation": "箭头函数不会创建自己的 `this`——它使用函数定义所在作用域的 `this`。这就是为什么在类方法回调中使用箭头函数很方便。"
  },
  {
    "id": 8,
    "question": "`async` 函数总是返回什么？",
    "options": [
      "直接返回该值",
      "一个 Promise",
      "undefined",
      "一个生成器"
    ],
    "correctIndex": 1,
    "explanation": "`async` 函数总是返回一个 Promise。在其中 `return 5` 会让该 Promise 解析为 `5`，抛出错误则会让它被拒绝。"
  },
  {
    "id": 9,
    "question": "什么是闭包（closure）？",
    "options": [
      "关闭文件的一种方式",
      "一个函数，即使其创建作用域已结束，仍能访问该作用域中的变量",
      "一个私有类字段",
      "HTML 中的结束标签"
    ],
    "correctIndex": 1,
    "explanation": "当一个函数在另一个函数内部创建时，它会“封闭”外层变量并使其保持存活。计数器、工厂函数和私有状态在 JS 中正是这样实现的。"
  },
  {
    "id": 10,
    "question": "这里会发生什么？\n\nconsole.log(x);\nlet x = 10;",
    "options": [
      "输出 10",
      "输出 undefined",
      "输出 null",
      "抛出 ReferenceError"
    ],
    "correctIndex": 3,
    "explanation": "`let` 和 `const` 声明会被提升，但执行到达它们之前处于“暂时性死区”。提前访问会抛出 ReferenceError。"
  },
  {
    "id": 11,
    "question": "`NaN === NaN` 的结果是什么？",
    "options": [
      "true",
      "false",
      "undefined",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "`NaN` 与任何值都不相等——连它自己也不等。所以 `NaN === NaN` 是 `false`。请使用 `Number.isNaN(value)` 来检测它。"
  },
  {
    "id": 12,
    "question": "这段代码会输出什么？\n\nconst [a, b] = [1, 2, 3];\nconsole.log(b);",
    "options": [
      "1",
      "2",
      "3",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "数组解构按位置取元素：`a` 得到 `1`，`b` 得到 `2`。第三个元素（3）在这里没有被赋值。"
  },
  {
    "id": 13,
    "question": "展开语法在 `[1, ...[2, 3], 4]` 中起什么作用？",
    "options": [
      "把数组 [2, 3] 作为单个元素添加",
      "把元素相乘",
      "把 [2, 3] 展开为单独的元素，结果为 [1, 2, 3, 4]",
      "抛出错误"
    ],
    "correctIndex": 2,
    "explanation": "`...` 把可迭代对象展开为独立元素。`[1, ...[2, 3], 4]` 产生 `[1, 2, 3, 4]`。展开语法也常用于复制数组/对象而不修改原值。"
  },
  {
    "id": 14,
    "question": "这些日志的输出顺序是什么？\n\nconsole.log(\"1\");\nsetTimeout(() => console.log(\"2\"), 0);\nconsole.log(\"3\");",
    "options": [
      "1, 2, 3",
      "1, 3, 2",
      "2, 1, 3",
      "3, 1, 2"
    ],
    "correctIndex": 1,
    "explanation": "`setTimeout` 回调要等当前调用栈清空后（事件循环）才会执行。所以同步日志先运行：1，然后 3，定时器回调最后运行：2。"
  },
  {
    "id": 15,
    "question": "运行后还能修改这个对象吗？\n\nconst user = { name: \"Sam\" };\nuser.name = \"Alex\";",
    "options": [
      "不能——const 对象是冻结的",
      "可以——const 只防止重新赋值绑定，不防止修改属性",
      "不能——会抛出错误",
      "可以，但仅在严格模式下"
    ],
    "correctIndex": 1,
    "explanation": "`const` 防止重新赋值绑定（`user = {...}` 会抛出错误），但对象本身仍可修改。使用 `Object.freeze(user)` 才能让它真正不可变。"
  },
  {
    "id": 16,
    "question": "下面哪个值在 JavaScript 中是假值（falsy）？",
    "options": [
      "\"0\"",
      "[]",
      "{}",
      "\"\"（空字符串）"
    ],
    "correctIndex": 3,
    "explanation": "假值只有少数几个：`false`、`0`、`\"\"`、`null`、`undefined` 和 `NaN`。令人意外的是，`[]` 和 `{}` 是真值——即使为空也是。"
  },
  {
    "id": 17,
    "question": "`parseInt(\"42px\")` 返回什么？",
    "options": [
      "Error",
      "42",
      "NaN",
      "420"
    ],
    "correctIndex": 1,
    "explanation": "`parseInt` 读取开头的数字，遇到第一个非数字字符就停止，所以 `\"42px\"` 变成了 `42`。如果开头没有数字，它返回 `NaN`。"
  },
  {
    "id": 18,
    "question": "可选链（`?.`）有什么作用？\n\nuser?.address?.city",
    "options": [
      "任何部分缺失时抛出错误",
      "当值是 null 或 undefined 时安全地返回 undefined，而不是抛出错误",
      "删除缺失的属性",
      "对对象的键排序"
    ],
    "correctIndex": 1,
    "explanation": "如果 `?.` 前面的值是 `null` 或 `undefined`，整个表达式会变成 `undefined`，而不会抛出 TypeError。它让深层访问既安全又易读。"
  },
  {
    "id": 19,
    "question": "`\"5\" - 1` 的结果是什么？",
    "options": [
      "\"51\"",
      "4",
      "\"4\"",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "与 `+` 不同，`-` 运算符总是把操作数转换成数字。`\"5\" - 1` 会把 `\"5\"` 转成 `5`，得到 `4`。"
  },
  {
    "id": 20,
    "question": "哪个方法返回一个只包含通过测试元素的新数组？",
    "options": [
      "slice",
      "filter",
      "find",
      "splice"
    ],
    "correctIndex": 1,
    "explanation": "`filter` 保留回调返回真值的元素。`find` 只返回第一个匹配项，`slice`/`splice` 则截取连续的区间。"
  },
  {
    "id": 21,
    "question": "在文件开头写 `\"use strict\"` 有什么作用？",
    "options": [
      "让代码运行得更快",
      "启用严格模式：静默的错误（如使用未声明变量）会变成错误",
      "强制所有字符串大写",
      "禁用控制台"
    ],
    "correctIndex": 1,
    "explanation": "严格模式会把常见的粗心错误变成抛出的错误——例如给未声明的变量赋值——并禁止某些过时语法。现代模块默认运行在严格模式下。"
  },
  {
    "id": 22,
    "question": "如何检查一个对象是否是某个类/构造函数的实例？",
    "options": [
      "typeof obj === MyClass",
      "obj instanceof MyClass",
      "obj is MyClass",
      "MyClass.of(obj)"
    ],
    "correctIndex": 1,
    "explanation": "`instanceof` 运算符沿原型链向上查找，报告构造函数的原型是否在其中。`[] instanceof Array` 为 `true`。"
  },
  {
    "id": 23,
    "question": "`[1, 2, 3].reduce((sum, n) => sum + n, 0)` 返回什么？",
    "options": [
      "6",
      "3",
      "0",
      "[1, 2, 3]"
    ],
    "correctIndex": 0,
    "explanation": "`reduce` 把数组折叠成单个值：从初始值 `0` 开始，把每个元素传入回调。0 + 1 + 2 + 3 = 6。"
  },
  {
    "id": 24,
    "question": "模板字符串（反引号）可以用来……",
    "options": [
      "编写多行字符串并嵌入 ${表达式}",
      "运行 SQL 查询",
      "定义类",
      "只能包含 HTML"
    ],
    "correctIndex": 0,
    "explanation": "反引号字符串可以跨行，并能用 `${...}` 嵌入值：`` `Hello, ${name}!` ``。它是用 `+` 拼接字符串的现代替代品。"
  },
  {
    "id": 25,
    "question": "`console.log(Boolean([]))` 输出什么？",
    "options": [
      "false",
      "true",
      "undefined",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "数组是对象，而 JavaScript 中所有对象都是真值——空对象也不例外。所以 `Boolean([])` 是 `true`。只有前面列出的少数假值会转换为 `false`。"
  },
  {
    "id": 26,
    "question": "这样定义的函数会立即运行一次：\n\n(function () { /* ... */ })();\n\n它叫什么？",
    "options": [
      "回调函数",
      "IIFE（立即执行函数表达式）",
      "闭包",
      "工厂函数"
    ],
    "correctIndex": 1,
    "explanation": "IIFE 是用括号包裹并立即调用的函数表达式。模块出现之前，它是创建私有作用域的标准做法。"
  },
  {
    "id": 27,
    "question": "`await` 在 `async` 函数里做什么？",
    "options": [
      "暂停当前函数，直到 Promise 敲定，然后用其值继续执行",
      "阻塞整个浏览器",
      "启动一个新线程",
      "重复执行该函数"
    ],
    "correctIndex": 0,
    "explanation": "`await` 只暂停当前 async 函数（不会暂停页面），直到 Promise 解析，然后用解析值继续。如果它被拒绝，就会进入 `catch`。"
  },
  {
    "id": 28,
    "question": "用 async/await 时如何处理被拒绝的 Promise？",
    "options": [
      "在 await 外面包一层 try/catch",
      "使用 `await.catch()`",
      "无法处理——它会崩溃",
      "使用 switch 语句"
    ],
    "correctIndex": 0,
    "explanation": "在 `try` 中被 await 的已拒绝 Promise 会跳到 `catch`，就像抛出的错误一样。如果没有 catch，拒绝会一直传播到 async 函数的调用者。"
  },
  {
    "id": 29,
    "question": "`console.log(0.1 + 0.2 === 0.3)` 输出什么？",
    "options": [
      "true",
      "false",
      "Error",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "JavaScript 中的数字是 IEEE-754 双精度浮点数，0.1 + 0.2 实际上等于 0.30000000000000004。因此浮点相等比较不可靠——应使用小容差来比较。"
  },
  {
    "id": 30,
    "question": "关于用 `===` 比较对象，下面哪项正确？",
    "options": [
      "属性值相同的两个对象是 ===",
      "只有引用相同（同一对象）的对象之间才是 ===",
      "=== 把对象转换成字符串再比较",
      "对于对象，=== 总是返回 false"
    ],
    "correctIndex": 1,
    "explanation": "对于对象，`===` 比较的是引用而非内容：`const a = {}; a === {}` 为 `false`，但 `a === a` 为 `true`。深度相等需要辅助函数或用 JSON 比较。"
  },
  {
    "id": 31,
    "question": "在 `let a = 10; let b = a; b = 20;` 中，`a` 的值是多少？",
    "options": [
      "10",
      "20",
      "undefined",
      "ReferenceError"
    ],
    "correctIndex": 0,
    "explanation": "基本类型的数值是按值复制的。`b` 被重新赋值不会影响 `a`，因此 `a` 仍然等于 10。"
  },
  {
    "id": 32,
    "question": "在 `const a = { n: 1 }; const b = a; b.n = 2;` 中，`a.n` 的值是多少？",
    "options": [
      "1",
      "undefined",
      "2",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "对象绑定持有对同一个对象的引用。`b` 通过修改来改变 `a` 也引用的对象。"
  },
  {
    "id": 33,
    "question": "关于 `const` 对象绑定的哪一项说法是正确的？",
    "options": [
      "对象不能被修改",
      "所有属性都变成只读",
      "只能被重新赋值一次",
      "绑定不能被重新赋值，但对象的属性可以被修改"
    ],
    "correctIndex": 3,
    "explanation": "`const` 只阻止标识符被重新赋值，并不阻止它持有的对象被修改。除非属性被设为不可写，否则属性赋值仍然允许。"
  },
  {
    "id": 34,
    "question": "字符串是基本类型，为什么 `\"abc\"`.toUpperCase() 也可以工作？",
    "options": [
      "字符串基本类型实际上是可变对象",
      "JavaScript 会为属性访问创建一个临时的 String 包装对象",
      "字符串方法会修改原始基本值",
      "只有在调用了 Object.assign 之后，toUpperCase 才可用"
    ],
    "correctIndex": 1,
    "explanation": "对基本类型的值进行属性访问时，JavaScript 会先将其包装进对应的包装对象。该方法返回一个新的字符串，并且不会修改原值。"
  },
  {
    "id": 35,
    "question": "给 `obj.x = null` 赋值，最直接的含义是什么？",
    "options": [
      "x 有意不设置对象值",
      "x 创建了一个新的对象",
      "x 变成了未声明",
      "x 被转换为数字 0"
    ],
    "correctIndex": 0,
    "explanation": "`null` 是一个常用的值，用来表示有意不设置对象值。不过这个属性在对象上仍然存在。"
  },
  {
    "id": 36,
    "question": "关于 Symbol 值，哪一项说法是正确的？",
    "options": [
      "描述相同的两个 Symbol 是相等的",
      "Symbol 是围绕字符串的包装对象",
      "在字符串拼接中，Symbol 会被自动转换",
      "每次调用 `Symbol()` 都会创建一个唯一的、可以作为对象键的基本值"
    ],
    "correctIndex": 3,
    "explanation": "每次调用 `Symbol()` 都会生成一个唯一的基本值。Symbol 适合作为非字符串的对象属性键，但描述相同并不意味着两个 Symbol 相等。"
  },
  {
    "id": 37,
    "question": "在涉及 BigInt 和 Number 混合运算的算术中，例如 `1n + 2`，会发生什么？",
    "options": [
      "3",
      "3n",
      "TypeError",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "BigInt 和 Number 的值不能直接进行混合运算。需要使用显式转换，但可能导致精度丢失。"
  },
  {
    "id": 38,
    "question": "对 `Number(\"   \")` 这样的字符串进行数值转换，结果是多少？",
    "options": [
      "NaN",
      "0",
      "Infinity",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "仅包含空白字符的字符串进行数值转换会得到 0。如果字符串不为空且包含非数字字符，则会得到 NaN。"
  },
  {
    "id": 39,
    "question": "哪一个表达式会显式地把一个值转换为数字？",
    "options": [
      "+value",
      "!!value",
      "typeof value",
      "value.toString()"
    ],
    "correctIndex": 0,
    "explanation": "一元加号会对操作数执行数值转换。双重否定会转换为布尔值，`typeof` 返回字符串，`toString` 会转换为字符串。"
  },
  {
    "id": 40,
    "question": "在布尔上下文中，哪一个值是假值？",
    "options": [
      "[]",
      "{}",
      "NaN",
      "function () {}"
    ],
    "correctIndex": 2,
    "explanation": "NaN 是 JavaScript 中几种假值之一。空数组、空对象和函数都是真值，因为它们是对象或可调用对象。"
  },
  {
    "id": 41,
    "question": "为什么条件为 `[]` 的 if 语句会执行它的分支？",
    "options": [
      "空数组是假值",
      "JavaScript 会把数组长度和 0 比较",
      "在条件中数组会被转换为 null",
      "空数组是一个对象，而对象是真值"
    ],
    "correctIndex": 3,
    "explanation": "数组是对象，普通对象总是真值。条件检查的是数组本身的值，而不是数组是否有元素。"
  },
  {
    "id": 42,
    "question": "在 `const x = 0 || \"fallback\";` 中，`x` 被赋值为什么？",
    "options": [
      "true",
      "false",
      "0",
      "\"fallback\""
    ],
    "correctIndex": 3,
    "explanation": "逻辑或运算符返回的是操作数本身，不一定是布尔值。因为 0 是假值，所以表达式返回右操作数，即 \"fallback\"。"
  },
  {
    "id": 43,
    "question": "当 `user` 为 null 时，`user && user.name` 返回什么？",
    "options": [
      "TypeError",
      "undefined",
      "null",
      "false"
    ],
    "correctIndex": 2,
    "explanation": "逻辑与运算符在左侧操作数为假值时会短路。由于 null 是假值，右侧操作数不会被求值，返回的是 null。"
  },
  {
    "id": 44,
    "question": "`0 ?? 10` 的结果是多少？",
    "options": [
      "0",
      "10",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "空值合并运算符只有在左侧操作数为 null 或 undefined 时才返回右操作数。0 都不是，所以返回 0。"
  },
  {
    "id": 45,
    "question": "对于没有自定义转换方法、且是普通对象的值，字符串强制转换时首先会尝试哪个方法？",
    "options": [
      "valueOf()",
      "toString()",
      "toJSON()",
      "constructor()"
    ],
    "correctIndex": 1,
    "explanation": "对于普通对象且没有自定义转换方法，在进行字符串强制转换时，会先尝试 `toString`。如果存在自定义的 `Symbol.toPrimitive` 方法，它会优先被使用。"
  },
  {
    "id": 46,
    "question": "在函数内部，`var` 声明属于哪个作用域？",
    "options": [
      "只有最近的块",
      "只有当前语句",
      "最外层函数的作用域，如果在函数外则是全局作用域",
      "只有声明它的文件"
    ],
    "correctIndex": 2,
    "explanation": "`var` 声明是函数作用域的，而不是块作用域的。if 和 for 这样的块不会创建独立的 `var` 作用域。"
  },
  {
    "id": 47,
    "question": "在函数内部，`console.log(x); var x = 3; log;` 打印什么？",
    "options": [
      "undefined",
      "3",
      "ReferenceError",
      "null"
    ],
    "correctIndex": 0,
    "explanation": "`var` 绑定会被提升到其所在函数作用域的顶部，并初始值为 undefined。3 的赋值发生在 log 之后。"
  },
  {
    "id": 48,
    "question": "为什么函数声明可以在同一个作用域中出现在它定义的位置之前就被调用？",
    "options": [
      "函数声明会被包装进一个 Promise",
      "JavaScript 会把它当作类方法",
      "函数声明只有在 await 边界之后才会运行",
      "声明会在实例化期间和函数值一起被提升"
    ],
    "correctIndex": 3,
    "explanation": "函数声明和初始化后的函数值一起被提升。因此在声明出现在源代码中之前，它就可以被调用了。"
  },
  {
    "id": 49,
    "question": "当把函数表达式赋值给 `const`，并在其定义行之前被调用时，通常会发生什么？",
    "options": [
      "它总是可以工作，因为函数表达式会提升其值",
      "在表达式被求值之前，`const` 绑定是未初始化的，因此访问时会抛出",
      "它返回 undefined，并且调用被忽略",
      "它总是会导致 SyntaxError"
    ],
    "correctIndex": 1,
    "explanation": "函数表达式不会像函数声明那样被提升。由于使用了 `const`，绑定要等到初始化器执行完才初始化，因此提前访问会抛出错误。"
  },
  {
    "id": 50,
    "question": "在 `const f = function g() { return g === f; }; f();` 这行代码中，返回什么？",
    "options": [
      "SyntaxError",
      "false",
      "true",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "命名函数表达式会为自己的名字创建一个内部绑定。`g` 和 `f` 都指向同一个函数对象。"
  },
  {
    "id": 51,
    "question": "对于 `function sum(a, b = 0, ...rest) {}`，`sum.length` 的值是多少？",
    "options": [
      "0",
      "2",
      "3",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "函数的 `length` 属性统计的是第一个带有默认值的参数之前的参数个数。只有 `a` 符合条件，所以 `sum.length` 是 1。"
  },
  {
    "id": 52,
    "question": "哪一项特性让内部函数在外部函数返回后还能保持对外部变量的访问？",
    "options": [
      "闭包",
      "原型链",
      "事件循环",
      "回调队列"
    ],
    "correctIndex": 0,
    "explanation": "闭包是函数和它词法环境的组合。内部函数可以在外层函数调用结束后继续读取该环境中的变量。"
  },
  {
    "id": 53,
    "question": "闭包保留访问的是什么？",
    "options": [
      "创建时每个值的拷贝",
      "它词法环境中的变量绑定",
      "调用栈的快照",
      "只有全局变量"
    ],
    "correctIndex": 1,
    "explanation": "闭包捕获的是绑定，而不是值的独立拷贝。如果被捕获的绑定之后发生变化，闭包会观察到更新后的值。"
  },
  {
    "id": 54,
    "question": "在 `for (var i = 0; i < 3; i++) { setTimeout(() => console.log(i)); }` 这个循环之后，会输出什么？",
    "options": [
      "0, 1, 2",
      "0, 0, 0",
      "3, 3, 3",
      "ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "`var` 创建了一个在所有回调中共享的函数作用域绑定。计时器会在循环结束后执行，此时 `i` 的值是 3。"
  },
  {
    "id": 55,
    "question": "在 `for (let i = 0; i < 3; i++) { setTimeout(() => console.log(i)); }` 这个循环之后，会输出什么？",
    "options": [
      "3, 3, 3",
      "循环后会报 ReferenceError",
      "0, 0, 0",
      "0, 1, 2"
    ],
    "correctIndex": 3,
    "explanation": "`let` 在 for 循环中声明会在每次迭代中创建一个新的绑定。每个回调都闭合着自己独立的 `i` 值。"
  },
  {
    "id": 56,
    "question": "在脚本代码中，IIFE（立即执行函数表达式）的常见用途是什么？",
    "options": [
      "立即在自己的作用域中运行代码，并避免全局污染",
      "把任何函数都转换成 async 函数",
      "强制整个程序使用严格模式",
      "创建新的原型链"
    ],
    "correctIndex": 0,
    "explanation": "立即执行函数表达式会在它被定义时就立即执行。它的局部变量不会留在全局命名空间中。"
  },
  {
    "id": 57,
    "question": "哪一个箭头函数返回了一个属性 `x` 等于 1 的对象字面量？",
    "options": [
      "const f = () => { x: 1 };",
      "const f = () => ({ x: 1 });",
      "const f = () => new { x: 1 };",
      "const f = () => x: 1;"
    ],
    "correctIndex": 1,
    "explanation": "给对象字面量加上括号会让它成为表达式，而不是函数体。不加括号时大括号会被解析成块，函数因此返回 undefined。"
  },
  {
    "id": 58,
    "question": "哪一种函数没有自己独立的原型属性，也不能和 new 一起使用？",
    "options": [
      "函数声明",
      "函数表达式",
      "箭头函数",
      "对象方法"
    ],
    "correctIndex": 2,
    "explanation": "箭头函数不是构造函数，也没有自己的原型属性。使用 new 调用箭头函数会抛出 TypeError。"
  },
  {
    "id": 59,
    "question": "在箭头函数内部，`arguments` 这个名字指的是什么？",
    "options": [
      "一个只包含箭头参数的数组",
      "一个空对象",
      "一个参数名 Map",
      "最近的、不是箭头函数的外层函数的 arguments 对象"
    ],
    "correctIndex": 3,
    "explanation": "箭头函数不会创建自己的 `arguments` 绑定。箭头函数内部对 `arguments` 的引用会解析到最近的、有 arguments 的那层非箭头函数。"
  },
  {
    "id": 60,
    "question": "像 `...nums` 这样的 rest 参数在函数体内部是如何表示的？",
    "options": [
      "一个真正的 Array",
      "一个没有 length 的类数组对象",
      "一个字符串",
      "只是一个没有索引的迭代器"
    ],
    "correctIndex": 0,
    "explanation": "rest 参数会把剩余参数收集到一个真正的 Array 中。可以用它的数组方法和索引。"
  },
  {
    "id": 61,
    "question": "对于 `function f(x = 5) { return x; }`，`f(null)` 返回什么？",
    "options": [
      "5",
      "null",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "默认参数值只会在参数为 undefined 时生效，而不是为 null。传入 null 时，`x` 的值就是 null。"
  },
  {
    "id": 62,
    "question": "对于 `let n = 1; function f(x = n) { return x; } n = 2; f();`，返回什么？",
    "options": [
      "1",
      "undefined",
      "2",
      "ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "默认参数表达式会在函数被调用时进行求值。由于调用时 `n` 的值是 2，`x` 就变成了 2。"
  },
  {
    "id": 63,
    "question": "在使用默认参数时，参数顺序一般来说哪种最可预测？",
    "options": [
      "把有默认值的参数放在必需参数之前",
      "把 rest 参数放在默认参数之前",
      "只在 rest 参数之后才使用默认值",
      "把必需参数放在有默认值的参数之前"
    ],
    "correctIndex": 3,
    "explanation": "参数是从左到右依次赋值的，因此把必需参数放在前面可以避免意外。调用者仍然可以显式传入 undefined 来请求使用默认值。"
  },
  {
    "id": 64,
    "question": "对于 `function f({ x = 1 } = {}) { return x; }`，`f()` 返回什么？",
    "options": [
      "1",
      "undefined",
      "null",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "空对象作为默认值可以防止解构 undefined。属性默认值会在 `x` 缺失时提供 1。"
  },
  {
    "id": 65,
    "question": "哪一种操作可以直接作用于普通函数中的 `arguments` 对象？",
    "options": [
      "arguments.map(callback)",
      "arguments.slice(1)",
      "arguments.length",
      "arguments.includes(value)"
    ],
    "correctIndex": 2,
    "explanation": "`arguments` 是类数组：它有索引条目和 `length` 属性。它并不继承 Array 的方法，比如 `map`、`slice` 或 `includes`。"
  },
  {
    "id": 66,
    "question": "在非严格模式且参数很简单的代码中，修改 `arguments[0]` 也可能改变第一个参数。哪一项特性可以防止这种映射行为？",
    "options": [
      "使用两个参数",
      "添加一个默认参数或 rest 参数",
      "用更少的参数来调用",
      "提前返回"
    ],
    "correctIndex": 1,
    "explanation": "简单参数列表可能会创建一个映射了 `arguments` 的对象。使用默认、rest 或解构参数可以让 `arguments` 对象不再映射。"
  },
  {
    "id": 67,
    "question": "use strict 指令可以在一个脚本或函数体中启用严格模式吗？",
    "options": [
      "在任何可执行语句之后",
      "只能在类构造函数内部",
      "只能在模块中",
      "在脚本顶部或函数体顶部"
    ],
    "correctIndex": 3,
    "explanation": "严格模式指令必须出现在其脚本或函数体中的其他语句之前。模块默认已经是严格模式。"
  },
  {
    "id": 68,
    "question": "在严格模式下，当代码给一个未声明的标识符赋值时会发生什么？",
    "options": [
      "抛出 ReferenceError",
      "创建一个新的全局变量",
      "创建一个局部变量",
      "返回 undefined"
    ],
    "correctIndex": 0,
    "explanation": "严格模式会将错误的全局创建变成错误。给一个未声明的标识符赋值会抛出 ReferenceError。"
  },
  {
    "id": 69,
    "question": "在以 `f()` 方式调用的严格模式普通函数中，`this` 的值是多少？",
    "options": [
      "全局对象",
      "undefined",
      "函数本身",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "在严格模式下，`this` 不会因为未绑定调用而被包装或替换为全局对象，它仍然是 undefined。"
  },
  {
    "id": 70,
    "question": "对于 `obj.method()` 这个调用，`this` 在作为方法使用的普通函数中是什么？",
    "options": [
      "方法函数对象本身",
      "全局对象",
      "点号之前的那个对象",
      "始终是 undefined"
    ],
    "correctIndex": 2,
    "explanation": "方法调用会使用接收者对象作为 `this`。在 `obj.method()` 中，接收者是 `obj`。"
  },
  {
    "id": 71,
    "question": "为什么一个被分离的方法会失去它原来的接收者？",
    "options": [
      "方法会永久保存原来的接收者",
      "访问对象属性时属性会被复制",
      "普通函数中 `this` 会被忽略",
      "判断依据是调用位置，而不是函数被定义的位置"
    ],
    "correctIndex": 3,
    "explanation": "对于普通函数，`this` 来自函数是如何被调用的。去掉了 `obj.method()` 的调用形式，就会不再有 `obj` 作为接收者。"
  },
  {
    "id": 72,
    "question": "哪一个调用会将 `this` 设置为 user，并把 1 和 2 作为单独的参数传给 fn？",
    "options": [
      "fn.call(user, [1, 2])",
      "fn.apply(user, 1, 2)",
      "fn.call(user, 1, 2)",
      "fn.bind([1, 2], user)"
    ],
    "correctIndex": 2,
    "explanation": "Function.prototype.call 把 thisArg 放在最前，后面跟着单独的参数。使用数组形式的是 apply。"
  },
  {
    "id": 73,
    "question": "哪一个方法可以使用指定的 thisArg 和一个类数组形式的参数列表来调用一个函数？",
    "options": [
      "call",
      "apply",
      "bind",
      "valueOf"
    ],
    "correctIndex": 1,
    "explanation": "`apply` 会使用数组或类数组对象来调用函数。call 接收单独的参数值，`bind` 返回一个新的函数。"
  },
  {
    "id": 74,
    "question": "`fn.bind(obj)` 返回什么？",
    "options": [
      "fn 的立即返回值",
      "一个新的、把 `this` 固定为 obj 的函数",
      "一个包装 fn 的普通对象",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "`bind` 不会立即调用函数。它返回一个新的函数，之后调用它的时候才会把 `this` 固定到指定的对象上。"
  },
  {
    "id": 75,
    "question": "当普通函数用 `new` 调用时，在构造过程中，`this` 指的是什么？",
    "options": [
      "新创建的实例",
      "全局对象",
      "调用方函数",
      "原型对象本身"
    ],
    "correctIndex": 0,
    "explanation": "`new` 会创建一个新对象，并把这个对象作为 `this` 传给构造函数。通常通过 `this` 来添加实例字段。"
  },
  {
    "id": 76,
    "question": "如果一个用 `new` 调用的构造函数显式地返回一个基本值，会怎么样？",
    "options": [
      "返回这个基本值",
      "返回新创建的那个对象",
      "抛出一个 TypeError",
      "返回 undefined"
    ],
    "correctIndex": 1,
    "explanation": "构造函数只有通过返回对象才能改变结果。返回的基本值会被忽略，因此会返回新创建的实例。"
  },
  {
    "id": 77,
    "question": "递归函数为什么需要基本情况？",
    "options": [
      "让函数变得异步",
      "把 `this` 绑定到调用方",
      "停止递归调用并防止调用栈无限增长",
      "启用 rest 参数"
    ],
    "correctIndex": 2,
    "explanation": "基本情况为递归提供了一个终止条件。没有它的话，递归调用会一直累积，直到引擎耗尽调用栈。"
  },
  {
    "id": 78,
    "question": "哪一种错误通常会从永远不会到达基本情况的递归中产生？",
    "options": [
      "过多递归通常会导致 RangeError 或 InternalError",
      "无效递归会导致 SyntaxError",
      "调用函数会导致 TypeError",
      "缺少 `this` 会导致 ReferenceError"
    ],
    "correctIndex": 0,
    "explanation": "过度的递归调用会耗尽调用栈。根据引擎的不同，报告的错误是 RangeError 或 InternalError。"
  },
  {
    "id": 79,
    "question": "哪一项说法最准确地描述了一个纯函数？",
    "options": [
      "它总是返回 Promise",
      "它总是会修改输入",
      "它必须使用递归",
      "它对相同的输入会返回相同的结果，并且没有可观察到的副作用"
    ],
    "correctIndex": 3,
    "explanation": "纯函数的定义是：对相同的输入总能产生相同的输出，并且没有可观察到的副作用，比如修改外部状态。"
  },
  {
    "id": 80,
    "question": "关于函数声明和函数表达式，哪一项说法是正确的？",
    "options": [
      "在所有情况下，函数声明都可以直接作为参数传递",
      "函数表达式会产生一个函数值，并且可以在期望表达式的地方使用它",
      "只有 async 函数声明是表达式",
      "声明和表达式具有相同的语法"
    ],
    "correctIndex": 1,
    "explanation": "函数表达式会求值为一个函数对象，因此它可以赋值、作为参数传递或立即调用。声明则是一种语句形式。"
  },
  {
    "id": 81,
    "question": "在对象字面量中，当 key 为 'score' 时，像 { [key]: 1 } 这样的计算属性键会起什么作用？",
    "options": [
      "它创建一个字面名为 key 的属性",
      "它创建一个字面名为 [key] 的属性",
      "它创建一个名为 score 的属性",
      "它会产生语法错误"
    ],
    "correctIndex": 2,
    "explanation": "键周围的方括号会让 JavaScript 计算表达式并将其结果用作属性键。由于 key 包含 'score'，属性名为 score。"
  },
  {
    "id": 82,
    "question": "在对象字面量中，简写形式 { name } 是什么意思？",
    "options": [
      "它创建一个值为字符串 name 的属性",
      "它等同于使用名为 name 的变量的 { name: name }",
      "它创建一个始终返回字符串 name 的方法",
      "它创建一个以 symbol 为键的属性"
    ],
    "correctIndex": 1,
    "explanation": "简写属性会从同名变量中取值。对象会获得一个名为 name 的自有属性，其值为该变量的值。"
  },
  {
    "id": 83,
    "question": "Object.create(proto) 使用什么作为新对象的原型？",
    "options": [
      "将 proto 的浅拷贝作为自有属性",
      "始终是 Object.prototype",
      "null，因为无法提供父对象",
      "一个内部原型为 proto 的对象"
    ],
    "correctIndex": 3,
    "explanation": "Object.create 将新对象内部的 [[Prototype]] 槽设置为它的第一个参数。它不会把 proto 的属性复制到新对象上。"
  },
  {
    "id": 84,
    "question": "对于继承的属性，哪种检查会返回 false？",
    "options": [
      "key in obj",
      "Object.hasOwn(obj, key)",
      "obj[key] !== undefined",
      "Reflect.has(obj, key)"
    ],
    "correctIndex": 1,
    "explanation": "Object.hasOwn 只检查自有属性。in 运算符和 Reflect.has 也会搜索原型链，而当值为 undefined 时，值检查无法区分属性是继承自原型还是根本不存在。"
  },
  {
    "id": 85,
    "question": "读取 obj.missing 且该键不是自有属性时，默认会发生什么？",
    "options": [
      "读取总会抛出 ReferenceError",
      "引擎会自动创建一个新的自有属性",
      "引擎会沿原型链查找，直到找到该键或链结束",
      "无论原型链如何，读取都会返回 Object.prototype"
    ],
    "correctIndex": 2,
    "explanation": "属性查找先检查对象本身，然后检查原型链中的每个对象。如果在到达 null 之前没有找到匹配项，结果为 undefined。"
  },
  {
    "id": 86,
    "question": "哪个调用会返回 obj 的内部原型？",
    "options": [
      "Object.getPrototypeOf(obj)",
      "obj.constructor.prototype",
      "Object.prototype",
      "Object.getOwnPropertyDescriptor(obj)"
    ],
    "correctIndex": 0,
    "explanation": "Object.getPrototypeOf 读取对象的内部 [[Prototype]]。constructor 属性可能被遮蔽，因此 obj.constructor.prototype 并不可靠。"
  },
  {
    "id": 87,
    "question": "为什么在已使用的对象上通常避免使用 Object.setPrototypeOf？",
    "options": [
      "它会永久冻结该对象",
      "它会把所有数据属性转换为访问器",
      "创建后更改内部原型可能会使依赖稳定形状的引擎去优化",
      "它会先删除所有自有属性"
    ],
    "correctIndex": 2,
    "explanation": "创建后更改内部原型可能会使引擎对对象布局的假设失效。通常更好的做法是用 Object.create 或 class 一开始就创建正确的原型。"
  },
  {
    "id": 88,
    "question": "对于普通构造函数，哪句话最能描述 new C() 的作用？",
    "options": [
      "它以全局对象作为 this 调用 C 并返回 undefined",
      "它创建一个以 C.prototype 为原型的新对象，以该对象作为 this 调用 C，然后返回该对象",
      "它把 C 的所有静态属性复制到一个普通对象上",
      "它仅在 C 是箭头函数时才有效"
    ],
    "correctIndex": 1,
    "explanation": "会创建一个原型为 C.prototype 的新对象，构造函数以该对象作为 this 运行，原始类型的返回值会被忽略。如果构造函数返回一个对象，该对象即为结果。"
  },
  {
    "id": 89,
    "question": "默认情况下，obj instanceof C 检查什么？",
    "options": [
      "obj 是否由与 C 完全相同的源代码创建",
      "obj 是否有名为 prototype 的自有属性",
      "C 是否有名为 constructor 的自有属性",
      "C.prototype 是否出现在 obj 原型链的任意位置"
    ],
    "correctIndex": 3,
    "explanation": "普通的 instanceof 检查会遍历 obj 的原型链查找 C.prototype。原型关系可以被更改，因此该检查针对的是原型链而非创建历史。"
  },
  {
    "id": 90,
    "question": "类如何自定义 value instanceof MyClass 的结果？",
    "options": [
      "定义静态方法 [Symbol.hasInstance](value)",
      "定义名为 instanceof 的实例方法",
      "重写 Object.prototype.toString",
      "使该类不可扩展"
    ],
    "correctIndex": 0,
    "explanation": "当静态 Symbol.hasInstance 方法存在时，instanceof 会调用它。该方法接收左侧的值并返回一个布尔值。"
  },
  {
    "id": 91,
    "question": "哪个属性描述符对象对 Object.defineProperty 是有效的？",
    "options": [
      "{ value: 1, get() { return 1; } }",
      "{ writable: true, set(v) { this.value = v; } }",
      "{ value: 1, writable: true, enumerable: true, configurable: true }",
      "{ get() { return 1; }, configurable: true, enumerable: true, writable: false }"
    ],
    "correctIndex": 2,
    "explanation": "常规的数据描述符可以定义 value、writable、enumerable 和 configurable。描述符不能把数据属性与 get 或 set 混用。"
  },
  {
    "id": 92,
    "question": "一个已有的数据属性的 writable 设为 false。当严格模式代码对其赋值时会发生什么？",
    "options": [
      "该属性变为可配置",
      "抛出 TypeError",
      "在严格模式下赋值静默成功",
      "该属性被转换为 setter"
    ],
    "correctIndex": 1,
    "explanation": "不可写的数据属性不能被赋予新值。非严格模式会静默忽略该赋值，但严格模式会抛出 TypeError。"
  },
  {
    "id": 93,
    "question": "Object.keys(obj) 返回什么？",
    "options": [
      "所有自有属性，包括 symbol 键",
      "所有继承的字符串键",
      "仅不可枚举的自有字符串键",
      "由自有可枚举字符串键组成的数组"
    ],
    "correctIndex": 3,
    "explanation": "Object.keys 列出键为字符串的自有可枚举属性。它排除 symbol、继承属性和不可枚举属性。"
  },
  {
    "id": 94,
    "question": "如果属性描述符的 configurable 为 false、writable 为 true，哪种更改仍然允许？",
    "options": [
      "为该数据属性赋一个新值",
      "把 configurable 改为 true",
      "把 enumerable 改为 false",
      "把它转换为访问器"
    ],
    "correctIndex": 0,
    "explanation": "当 configurable 为 false、writable 为 true 时，仍可更改存储的值。需要可配置性的描述符更改（如更改可枚举性或转换为访问器）会被阻止。"
  },
  {
    "id": 95,
    "question": "一个访问器属性有 getter 但没有 setter。在严格模式下对其赋值会发生什么？",
    "options": [
      "该值被存储为一个新的数据属性",
      "getter 以被赋的值作为参数被调用",
      "抛出 TypeError",
      "该赋值总被静默忽略而不报错"
    ],
    "correctIndex": 2,
    "explanation": "没有 setter 的访问器无法接受赋值。严格模式下赋值会抛出 TypeError；非严格模式下则被忽略。"
  },
  {
    "id": 96,
    "question": "一个访问器属性有 setter 但没有 getter。读取它的结果是什么？",
    "options": [
      "最后一次传给 setter 的值",
      "undefined",
      "setter 函数本身",
      "抛出 ReferenceError"
    ],
    "correctIndex": 1,
    "explanation": "读取访问器会调用其 getter。当不存在 getter 时，即使之前调用过 setter，读取结果也是 undefined。"
  },
  {
    "id": 97,
    "question": "给定 const proto = { get label() { return this.name; } }; const a = Object.create(proto); a.name = 'Ada'; a.label 是什么？",
    "options": [
      "undefined",
      "空字符串",
      "Ada",
      "抛出 TypeError"
    ],
    "correctIndex": 2,
    "explanation": "getter 以 a 作为接收者运行，因此 this.name 找到的是 a 上的自有属性。getter 并不绑定到定义它的对象。"
  },
  {
    "id": 98,
    "question": "关于 Object.assign(target, source)，哪项说法是准确的？",
    "options": [
      "它既复制继承属性也复制自有属性",
      "它为每个嵌套对象创建深拷贝",
      "它忽略以 symbol 为键的属性",
      "它复制自有可枚举的字符串和 symbol 属性，且是浅拷贝"
    ],
    "correctIndex": 3,
    "explanation": "Object.assign 从 source 读取自有可枚举的字符串和 symbol 属性并写入 target。它是浅拷贝，并使用 Get 和 Set 操作，因此 getter 和 setter 可能会运行。"
  },
  {
    "id": 99,
    "question": "const copy = { ...obj } 的作用是什么？",
    "options": [
      "创建 obj 的深拷贝",
      "创建 obj 自有可枚举属性的浅拷贝",
      "创建一个原型相同但没有属性的对象",
      "除非 obj 是类实例，否则会抛出错误"
    ],
    "correctIndex": 1,
    "explanation": "对象展开会枚举自有可枚举属性并将它们定义在一个新的普通对象上。嵌套对象是共享的，因此拷贝是浅的。"
  },
  {
    "id": 100,
    "question": "在 Object.freeze(obj) 之后，哪项说法是正确的？",
    "options": [
      "该对象不能新增或删除属性，其数据属性也不能被重写",
      "所有嵌套对象也被冻结",
      "所有数据属性都变为 getter",
      "对象的原型被移除"
    ],
    "correctIndex": 0,
    "explanation": "Object.freeze 使对象不可扩展，并把属性标记为不可配置和不可写。它是浅操作，因此属性引用的对象仍可改变。"
  },
  {
    "id": 101,
    "question": "Object.seal(obj) 阻止什么？",
    "options": [
      "对已有属性的所有赋值",
      "仅阻止访问继承属性",
      "添加或删除属性，并使已有属性不可配置",
      "所有更改，包括嵌套对象的修改"
    ],
    "correctIndex": 2,
    "explanation": "密封使对象不可扩展，并使已有属性不可配置。已有可写的数据属性仍可被赋值。"
  },
  {
    "id": 102,
    "question": "Object.preventExtensions(obj) 的主要作用是什么？",
    "options": [
      "它阻止读取不存在的属性",
      "它使所有属性不可写",
      "它移除 obj 的原型",
      "它阻止添加新的自有属性"
    ],
    "correctIndex": 3,
    "explanation": "不可扩展的对象不能获得新的自有属性。当描述符允许时，已有属性仍可被修改或删除。"
  },
  {
    "id": 103,
    "question": "哪个表达式用于测试属性是否存在于对象本身或其原型链的任意位置？",
    "options": [
      "'x' in obj",
      "Object.hasOwn(obj, 'x')",
      "Object.keys(obj).includes('x')",
      "obj.hasOwnProperty('x')"
    ],
    "correctIndex": 0,
    "explanation": "in 运算符会在整个原型链中检查属性键。Object.hasOwn 和 hasOwnProperty 调用只检查自有属性。"
  },
  {
    "id": 104,
    "question": "当 x 是可配置的自有属性时，delete obj.x 的作用是什么？",
    "options": [
      "它把 x 设为 null 但保留该属性",
      "它删除所有同名的继承属性",
      "它删除自有属性并返回 true",
      "它使 x 不可枚举"
    ],
    "correctIndex": 2,
    "explanation": "删除可配置的自有属性会把它从对象中移除。对于不可配置的属性，delete 会失败而不会删除它。"
  },
  {
    "id": 105,
    "question": "for (const key in obj) 会枚举什么？",
    "options": [
      "仅自有的 symbol 键",
      "可枚举的字符串键，包括继承的键",
      "仅不可枚举的自有键",
      "仅定义在原型上的方法"
    ],
    "correctIndex": 1,
    "explanation": "for...in 循环会访问对象及其原型链上可枚举的字符串键。它不访问 symbol 键，继承的键可以用 Object.hasOwn 过滤掉。"
  },
  {
    "id": 106,
    "question": "Object.entries(obj) 返回什么？",
    "options": [
      "由所有自有 symbol 键组成的数组",
      "一个包含继承属性的对象",
      "不可枚举描述符的列表",
      "由自有可枚举的字符串键 [key, value] 对组成的数组"
    ],
    "correctIndex": 3,
    "explanation": "Object.entries 为键为字符串的自有可枚举属性返回由两个元素组成的数组。不包括 symbol 键和继承属性。"
  },
  {
    "id": 107,
    "question": "哪个表达式能从 [['a', 1], ['b', 2]] 创建对象？",
    "options": [
      "Object.fromEntries([['a', 1], ['b', 2]])",
      "Object.entries([['a', 1], ['b', 2]])",
      "Object.assign([['a', 1], ['b', 2]])",
      "Object.create([['a', 1], ['b', 2]])"
    ],
    "correctIndex": 0,
    "explanation": "Object.fromEntries 把键值对的可迭代对象转换为新对象。对于字符串键的数据，它是 Object.entries 的逆操作。"
  },
  {
    "id": 108,
    "question": "如何创建一个没有继承属性或方法的对象？",
    "options": [
      "调用 Object.freeze({})",
      "使用空对象字面量并删除 Object.prototype",
      "使用 Object.create(null)",
      "使用 Object.seal(null)"
    ],
    "correctIndex": 2,
    "explanation": "Object.create(null) 把内部原型设为 null，因此新对象没有 Object.prototype 上的方法（如 toString）。它常用于安全的查找表。"
  },
  {
    "id": 109,
    "question": "当方括号表示法使用 obj[1] 时，使用的是什么属性键？",
    "options": [
      "数字 1，不进行转换",
      "字符串 '1'",
      "名为 1 的 symbol",
      "两个键，一个数字键和一个字符串键"
    ],
    "correctIndex": 1,
    "explanation": "属性键必须是字符串或 symbol。数字表达式在查找前会转换为字符串，因此 obj[1] 访问的是与 obj['1'] 相同的键。"
  },
  {
    "id": 110,
    "question": "当 obj.profile 为 null 时，obj?.profile?.name 的结果是什么？",
    "options": [
      "TypeError",
      "null",
      "空对象",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "当点号前的值为 null 或 undefined 时，可选链会短路返回 undefined。它可防止后续属性访问抛出异常。"
  },
  {
    "id": 111,
    "question": "在非严格模式代码中，普通函数以 f() 而非对象方法的形式调用时，其中的 this 是什么？",
    "options": [
      "globalThis",
      "undefined",
      "函数对象 f",
      "一个新创建的空对象"
    ],
    "correctIndex": 0,
    "explanation": "普通调用不提供接收者。非严格模式下 this 默认为全局对象，而严格模式下为 undefined。"
  },
  {
    "id": 112,
    "question": "当 method 是普通函数时，obj.method() 中的 this 是什么？",
    "options": [
      "全局对象",
      "始终为 undefined",
      "作为调用接收者的对象 obj",
      "函数本身"
    ],
    "correctIndex": 2,
    "explanation": "成员调用语法把点号前的值作为接收者。函数定义在哪里不会改变该接收者。"
  },
  {
    "id": 113,
    "question": "在 const m = obj.method 之后，严格模式下 m() 会怎样？",
    "options": [
      "它会自动以 obj 作为 this 调用",
      "由于接收者丢失，调用时 this 为 undefined",
      "它会抛出错误，因为方法不能被分离",
      "它把 this 绑定到全局对象"
    ],
    "correctIndex": 1,
    "explanation": "函数并不永久绑定到存储它的对象。作为普通函数调用时不提供接收者，因此严格模式下 this 的值为 undefined。"
  },
  {
    "id": 114,
    "question": "哪个调用会以 ctx 作为 this 调用 fn，并把 1 和 2 作为单独的参数传入？",
    "options": [
      "fn(ctx, 1, 2)",
      "fn.apply(ctx, 1, 2)",
      "fn.bind(1, 2, ctx)",
      "fn.call(ctx, 1, 2)"
    ],
    "correctIndex": 3,
    "explanation": "Function.prototype.call 先接收 this 值，然后逐个接收参数。Function.prototype.apply 则以类数组对象的形式接收参数。"
  },
  {
    "id": 115,
    "question": "哪个表达式把数组 [1, 2] 作为单独的参数传入，并以 ctx 作为 this？",
    "options": [
      "fn.apply(ctx, [1, 2])",
      "fn.call(ctx, [1, 2])",
      "fn.bind([1, 2])",
      "fn(ctx, [1, 2])"
    ],
    "correctIndex": 0,
    "explanation": "Function.prototype.apply 把第二个参数用作调用参数的类数组列表。以 ctx 为第一个参数时，效果等同于以 ctx 作为 this、参数 1 和 2 调用 fn。"
  },
  {
    "id": 116,
    "question": "const g = fn.bind(ctx, 1) 创建了什么？",
    "options": [
      "一个行为与 fn 完全相同的别名",
      "ctx 的一个绑定副本",
      "一个新函数，其 this 固定为 ctx，并预置 1 作为第一个参数",
      "一个解析为 fn 结果的 Promise"
    ],
    "correctIndex": 2,
    "explanation": "bind 返回一个 this 值固定、并可预置参数的新函数。之后传给 g 的参数会追加在绑定参数之后。"
  },
  {
    "id": 117,
    "question": "当绑定函数用 new 调用时，哪项说法是准确的？",
    "options": [
      "绑定的 this 值仍被用作实例",
      "新创建的对象被用作 this，但预置参数仍然生效",
      "该调用总抛出 TypeError",
      "所有绑定参数都被丢弃"
    ],
    "correctIndex": 1,
    "explanation": "构造绑定函数时会忽略绑定的 this 值，使用新实例。绑定参数列表仍会前置到构造函数参数之前。"
  },
  {
    "id": 118,
    "question": "关于类声明，哪项说法是准确的？",
    "options": [
      "它们只是伪装的函数声明",
      "它们在进入作用域时、任何代码运行前就已初始化",
      "它们可以像普通函数一样不用 new 就调用",
      "它们是块级作用域的，在声明被求值前处于未初始化状态"
    ],
    "correctIndex": 3,
    "explanation": "类声明创建块级作用域的绑定，直到求值到达声明处才会初始化。提前访问该绑定会抛出 ReferenceError，不用 new 调用类会抛出 TypeError。"
  },
  {
    "id": 119,
    "question": "用 class 语法定义的普通实例方法存储在哪里？",
    "options": [
      "作为每个实例的可枚举自有属性",
      "在类的原型对象上，且不可枚举",
      "仅在构造函数闭包中",
      "作为类构造函数的静态属性"
    ],
    "correctIndex": 1,
    "explanation": "类体中的方法被安装在 ClassName.prototype 上，且不可枚举。实例通过原型链找到它们，而不是各自持有一份方法副本。"
  },
  {
    "id": 120,
    "question": "基类构造函数返回 42。new C() 的结果是什么？",
    "options": [
      "42",
      "抛出 TypeError",
      "正常创建的 C 实例，因为构造函数返回原始值会被忽略",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "对于基类构造函数，返回对象会覆盖新创建的实例。返回原始值会被忽略，因此产生的是正常的实例。"
  },
  {
    "id": 121,
    "question": "为什么派生类的构造函数必须在使用 this 之前调用 super()？",
    "options": [
      "这只是风格规则，没有运行时影响",
      "基类构造函数必须初始化 this，提前读取它会抛出 ReferenceError",
      "它把静态字段复制到实例中",
      "它创建类的原型对象"
    ],
    "correctIndex": 1,
    "explanation": "派生构造函数中的 this 值由父类的构造过程初始化。在 super() 之前访问它会抛出 ReferenceError。"
  },
  {
    "id": 122,
    "question": "类的公有实例字段是在什么时候添加的？",
    "options": [
      "在类定义时作为构造函数的属性添加",
      "仅在 getter 首次读取它们时",
      "在原型链被删除之后",
      "在基类构造函数体运行之前，或在派生类中 super() 返回之后立即添加"
    ],
    "correctIndex": 3,
    "explanation": "每个实例会在相应的构造时点获得自己的字段属性。字段初始化器按实例分别求值。"
  },
  {
    "id": 123,
    "question": "关于用 #name 声明的私有字段，哪项说法是准确的？",
    "options": [
      "它们是名称被隐藏的普通字符串属性",
      "它们会出现在 Object.getOwnPropertyNames 中",
      "它们是由语法强制的私有名称，只能在声明它们的类内部访问",
      "它们作为可枚举属性被继承"
    ],
    "correctIndex": 2,
    "explanation": "私有字段不是普通属性，无法通过字符串键访问。JavaScript 通过品牌检查来强制访问限制，因此声明类外部的代码无法读写它们。"
  },
  {
    "id": 124,
    "question": "关于类的静态成员，哪项说法是准确的？",
    "options": [
      "它们是类构造函数的属性，可通过静态继承在子类中访问",
      "它们在构造时被复制到每个实例上",
      "它们仅在其他静态方法内部可用",
      "它们必须用 #name 声明"
    ],
    "correctIndex": 0,
    "explanation": "静态方法或字段是类构造函数的成员，而非实例的成员。由于 extends 通过原型链把子类构造函数链接到基类构造函数，静态成员会被继承。"
  },
  {
    "id": 125,
    "question": "ES 模块中的顶层绑定是如何作用域化的？",
    "options": [
      "它们总会成为 globalThis 的属性",
      "它们位于模块作用域中，除非显式暴露，否则不是全局的",
      "它们仅在 import 语句内部局部有效",
      "它们与页面上的每个传统脚本共享同一个作用域"
    ],
    "correctIndex": 1,
    "explanation": "每个 ES 模块都有自己独立的作用域。绑定必须导出才能被其他地方导入，导入模块并不会把它们放入全局作用域。"
  },
  {
    "id": 126,
    "question": "一个模块包含 export const limit = 10。哪条 import 语句能正确读取它？",
    "options": [
      "import limit from './config.js';",
      "import { limit: 10 } from './config.js';",
      "import limit = require('./config.js');",
      "import { limit } from './config.js';"
    ],
    "correctIndex": 3,
    "explanation": "具名导出用花括号和导出的名称导入。默认导入使用不同的语法，不能匹配名为 limit 的具名导出。"
  },
  {
    "id": 127,
    "question": "一个模块有 export default class User。哪项说法是准确的？",
    "options": [
      "导入模块可以为默认绑定选择任意本地名称",
      "导入必须写成从该模块 import { User }",
      "默认导出不能是类",
      "默认类只能被同一文件夹中的模块导入"
    ],
    "correctIndex": 0,
    "explanation": "默认导出不用花括号导入，本地名称由导入方决定。相比之下，具名导出要按导出的名称匹配。"
  },
  {
    "id": 128,
    "question": "import * as api from './api.js' 创建了什么？",
    "options": [
      "每个导出值的深拷贝",
      "一个模块命名空间对象，其属性暴露具名导出",
      "一个可调用来运行模块的函数",
      "一个名为 api 的全局变量"
    ],
    "correctIndex": 1,
    "explanation": "命名空间导入会创建一个对象，其属性对应导出的绑定。这些属性是实时导出值的只读视图，而非拷贝的值。"
  },
  {
    "id": 129,
    "question": "import('./report.js') 返回什么？",
    "options": [
      "模块的源代码文本",
      "一个同步导出模块的函数",
      "undefined，因为 import 只是声明",
      "一个解析为模块命名空间对象的 Promise"
    ],
    "correctIndex": 3,
    "explanation": "动态 import 是一个异步加载模块的表达式。它返回一个 Promise，其解析值为模块命名空间对象。"
  },
  {
    "id": 130,
    "question": "在 ES 模块内部，import.meta.url 提供什么？",
    "options": [
      "宿主提供的当前模块的 URL",
      "仅第一个被导入模块的 URL",
      "默认导出的值",
      "指向模块命名空间对象的 Promise"
    ],
    "correctIndex": 0,
    "explanation": "import.meta 仅在模块中可用，用于暴露宿主提供的元数据。浏览器把 url 设为加载该模块所用的 URL。"
  },
  {
    "id": 131,
    "question": "哪一组名称表示 Promise 在其生命周期中可以处于的三种状态？",
    "options": [
      "fulfilled、rejected、canceled",
      "pending、resolved、completed",
      "pending、fulfilled、rejected",
      "idle、running、done"
    ],
    "correctIndex": 2,
    "explanation": "Promise 一开始就处于 pending 状态，最终变为 fulfilled 或 rejected。一旦不再是 pending，就称为 settled，但 settled 只是一个统称，并不是第三种状态。"
  },
  {
    "id": 132,
    "question": "在 promise.then(onFulfilled, onRejected) 中，当 promise 被拒绝时哪个回调会执行？",
    "options": [
      "onRejected",
      "onFulfilled",
      "finally",
      "catch"
    ],
    "correctIndex": 0,
    "explanation": "then 的第二个参数是拒绝处理函数。第一个参数只在 promise 兑现时调用。"
  },
  {
    "id": 133,
    "question": ".then 兑现处理函数返回的值会怎样？",
    "options": [
      "它会改变原 promise 的值",
      "它被忽略",
      "它总会被转换为 undefined",
      "它成为 .then 返回的 promise 的兑现值"
    ],
    "correctIndex": 3,
    "explanation": ".then 返回的 promise 会采用处理函数的结果。如果处理函数返回另一个 promise，链式 promise 会等待并采用该 promise 的结果。"
  },
  {
    "id": 134,
    "question": "Promise.all 什么时候会拒绝？",
    "options": [
      "只有在所有输入的 promise 都拒绝之后",
      "只要任一输入的 promise 拒绝就立即拒绝，并使用该拒绝原因",
      "在所有输入都敲定后，以 AggregateError 拒绝",
      "永远不会，因为它总是等待兑现"
    ],
    "correctIndex": 1,
    "explanation": "Promise.all 会在任一输入 promise 拒绝时立即拒绝，并使用该拒绝原因。其他操作可能仍会继续，但组合后的 promise 已经被拒绝。"
  },
  {
    "id": 135,
    "question": "什么决定了 Promise.race 的结果？",
    "options": [
      "第一个兑现的输入 promise",
      "索引最小的输入 promise",
      "第一个敲定的输入 promise，无论兑现还是拒绝",
      "最后一个敲定的输入 promise"
    ],
    "correctIndex": 2,
    "explanation": "Promise.race 的结果取决于第一个敲定的输入 promise。如果这第一次敲定是拒绝，那么 race 的 promise 也会拒绝。"
  },
  {
    "id": 136,
    "question": "在所有输入完成后，Promise.allSettled 会提供什么？",
    "options": [
      "一个由结果对象组成的数组，其 status 为 fulfilled 或 rejected",
      "只有第一个拒绝原因",
      "一个包含所有原因的 AggregateError",
      "一个表示所有 promise 是否都兑现的布尔值"
    ],
    "correctIndex": 0,
    "explanation": "Promise.allSettled 在每个输入都敲定后兑现，并同时包含成功和失败的结果。输入的拒绝会作为结果对象报告，而不会让组合 promise 拒绝。"
  },
  {
    "id": 137,
    "question": "当 Promise.any 接收到的 promise 全部拒绝时会怎样？",
    "options": [
      "它以 undefined 兑现",
      "它立即以第一个拒绝原因拒绝",
      "它的行为与 Promise.race 完全相同",
      "它以包含所有拒绝原因的 AggregateError 拒绝"
    ],
    "correctIndex": 3,
    "explanation": "Promise.any 以第一个兑现的输入 promise 的结果兑现。只有当所有输入都拒绝时它才会拒绝，并报告一个 AggregateError。"
  },
  {
    "id": 138,
    "question": "哪项描述最准确地说明了 promise.catch(onRejected)？",
    "options": [
      "它只对已经被拒绝的 promise 有效",
      "它注册一个拒绝处理函数并返回一个新的 promise，因此恢复后链条可以继续执行",
      "它会移除链上所有之前的处理函数",
      "它会把每次拒绝转换为同步抛出"
    ],
    "correctIndex": 1,
    "explanation": "catch 是只带拒绝处理函数的 then 的简写。它返回一个新的 promise，因此在处理函数中返回一个值可以让链条恢复。"
  },
  {
    "id": 139,
    "question": "关于 Promise.prototype.finally，哪项是正确的？",
    "options": [
      "它以兑现值作为参数",
      "它只在 promise 兑现时运行",
      "它在 promise 敲定时运行，通常保留原有结果",
      "它总是把拒绝转换为兑现"
    ],
    "correctIndex": 2,
    "explanation": "无论 promise 兑现还是拒绝，finally 都会在敲定后运行。除非回调抛出异常，或返回一个拒绝或一直 pending 的 promise，否则它会原样传递原有结果。"
  },
  {
    "id": 140,
    "question": "当 await 的操作数不是 Promise 值时，它会做什么？",
    "options": [
      "它在异步恢复后以该值继续执行，无需等待 promise 敲定",
      "它抛出 TypeError",
      "它永远等待",
      "它把该值转换为一个被拒绝的 promise"
    ],
    "correctIndex": 0,
    "explanation": "await 会把操作数当作已兑现的 promise，然后暂停 async 函数。函数会在微任务中以该值作为 await 的结果恢复执行。"
  },
  {
    "id": 141,
    "question": "当 async 函数抛出错误时会发生什么？",
    "options": [
      "错误被忽略",
      "错误立即被打印，执行继续",
      "函数返回 undefined",
      "函数返回的 promise 会拒绝，等待它的调用方会看到一个抛出的错误"
    ],
    "correctIndex": 3,
    "explanation": "在 async 函数内部，抛出的错误会走 promise 拒绝的路径。await 表达式会把该拒绝在调用处重新转换为抛出。"
  },
  {
    "id": 142,
    "question": "包围在 await 表达式外的 try/catch 块会捕获什么？",
    "options": [
      "只捕获源文件中的语法错误",
      "捕获被 await 的 promise 的拒绝，以及 try 块内的同步抛出",
      "只捕获 setTimeout 回调抛出的错误",
      "什么都不捕获，因为 await 不能用在 try 块中"
    ],
    "correctIndex": 1,
    "explanation": "当 await 收到一个被拒绝的 promise 时，它会在该行抛出拒绝原因。外层的 catch 也能捕获 await 之前或之后抛出的同步错误。"
  },
  {
    "id": 143,
    "question": "在经典脚本中，如果在 async 函数外使用 await 会发生什么？",
    "options": [
      "它返回 undefined",
      "它暂停整个脚本，直到某个 promise 敲定",
      "这是一个 SyntaxError；顶层 await 只在模块中可用",
      "它自动创建一个全局 promise"
    ],
    "correctIndex": 2,
    "explanation": "除非代码是支持顶层 await 的模块，否则 await 关键字只在 async 函数内有效。经典脚本不能在顶层使用 await。"
  },
  {
    "id": 144,
    "question": "如何让两个独立的异步操作并发运行？",
    "options": [
      "同时启动两个 promise，并对它们 await Promise.all",
      "先 await 第一个 promise，再启动第二个",
      "把两个调用都包在 finally 块中",
      "对两个 promise 调用 JSON.stringify"
    ],
    "correctIndex": 0,
    "explanation": "在启动下一个操作前先 await 每个操作，会使总时间大致等于各延迟之和。Promise.all 会同时启动它们并等待最慢的那个。"
  },
  {
    "id": 145,
    "question": "如果 Promise.all 中的一个 promise 被拒绝，其他操作会被取消吗？",
    "options": [
      "会，JavaScript 会自动取消列表中的每个 promise",
      "会，但只取消用 fetch 创建的 promise",
      "不会，但因为事件循环停止，它们会立即停止运行",
      "不会，Promise.all 停止等待，但其他操作仍可继续"
    ],
    "correctIndex": 3,
    "explanation": "一旦某个输入拒绝，Promise.all 就停止等待，但它不会取消其他 promise。这些操作中的副作用仍可能发生。"
  },
  {
    "id": 146,
    "question": "setTimeout(() => console.log('timeout'), 0); Promise.resolve().then(() => console.log('promise')); console.log('sync'); 的日志顺序是什么？",
    "options": [
      "timeout、promise、sync",
      "sync、promise、timeout",
      "promise、sync、timeout",
      "sync、timeout、promise"
    ],
    "correctIndex": 1,
    "explanation": "当前脚本先输出 sync。Promise 回调是微任务，会在 setTimeout 任务之前运行，因此接着输出 promise，最后输出 timeout。"
  },
  {
    "id": 147,
    "question": "queueMicrotask(callback) 的作用是什么？",
    "options": [
      "在所有渲染之后的下一个宏任务中运行回调",
      "在当前函数继续执行前立即运行回调",
      "把回调加入微任务队列",
      "为该回调创建一个新的 Web Worker"
    ],
    "correctIndex": 2,
    "explanation": "queueMicrotask 会把一个微任务排入微任务队列。它会在当前调用栈清空后、任务队列中的下一个任务之前运行。"
  },
  {
    "id": 148,
    "question": "一个任务完成后，事件循环如何处理微任务？",
    "options": [
      "在取下一个任务前清空微任务队列",
      "在页面关闭前一直忽略微任务",
      "在任何微任务之前先运行所有定时器",
      "只运行一个微任务，然后立即渲染"
    ],
    "correctIndex": 0,
    "explanation": "当调用栈为空时，事件循环会执行一个任务，然后清空微任务队列。由其他微任务排入的微任务也会在下一个任务之前运行。"
  },
  {
    "id": 149,
    "question": "在 setTimeout(callback, 0) 中，延迟为 0 意味着什么？",
    "options": [
      "回调在当前脚本结束前运行",
      "回调同步运行",
      "回调永远不会运行",
      "回调被安排到未来的任务中，最小延迟约为零毫秒"
    ],
    "correctIndex": 3,
    "explanation": "零延迟并不意味着立即执行。回调会作为未来的任务排队，只有当前调用栈和待处理的微任务完成后才能运行。"
  },
  {
    "id": 150,
    "question": "关于 setInterval，哪项说法是准确的？",
    "options": [
      "即使主线程繁忙，它也会准时运行回调",
      "它按指定的延迟反复将回调排队，并返回一个 interval id",
      "它只在延迟后运行一次回调",
      "它只能在 async 函数内使用"
    ],
    "correctIndex": 1,
    "explanation": "setInterval 会按指定的延迟反复将回调排队，但只有调用栈空闲时回调才能运行。它返回一个 interval id，可传给 clearInterval。"
  },
  {
    "id": 151,
    "question": "如果一个微任务又排入另一个微任务，第二个微任务何时运行？",
    "options": [
      "在下一个定时器任务之后",
      "仅在下一次浏览器渲染之后",
      "在下一个任务之前，同一次微任务清空过程中",
      "永远不会，因为微任务不能排入微任务"
    ],
    "correctIndex": 2,
    "explanation": "事件循环会持续清空微任务队列，直到队列为空。因此，由微任务排入的另一个微任务会在下一个任务开始前运行。"
  },
  {
    "id": 152,
    "question": "为什么在浏览器中做动画时首选 requestAnimationFrame？",
    "options": [
      "它在下一次重绘前运行，并与显示器刷新同步",
      "它总是在所有同步代码之前完成",
      "它完全绕过事件循环",
      "它保证网络请求先完成"
    ],
    "correctIndex": 0,
    "explanation": "requestAnimationFrame 会把回调安排在下一次浏览器重绘前，并与显示器刷新率同步。setTimeout 的延迟与渲染无关。"
  },
  {
    "id": 153,
    "question": "调用生成器函数时会发生什么？",
    "options": [
      "它的整个函数体立即运行",
      "它返回第一个 yield 的值",
      "除非传入一个值，否则它会抛出错误",
      "它返回一个生成器对象，直到调用 next 才会运行函数体"
    ],
    "correctIndex": 3,
    "explanation": "调用生成器函数会创建一个生成器对象。函数体只在调用 next 时开始执行，并在每个 yield 处暂停。"
  },
  {
    "id": 154,
    "question": "哪项描述最准确地说明了生成器中的 yield？",
    "options": [
      "它永久删除生成器函数",
      "它暂停执行并返回一个值，之后的 next 调用可以把一个值传回",
      "它自动创建一个新的 Promise",
      "它退出生成器而不产生值"
    ],
    "correctIndex": 1,
    "explanation": "yield 表达式会暂停生成器并向调用方提供一个值。之后 next 调用传入的值会成为该暂停处 yield 表达式的结果。"
  },
  {
    "id": 155,
    "question": "在生成器内部，yield* 的作用是什么？",
    "options": [
      "只产出可迭代对象的最终值",
      "把生成器转换为 async 函数",
      "委托给另一个可迭代对象，转发其产出的值和最终返回值",
      "创建生成器对象的浅拷贝"
    ],
    "correctIndex": 2,
    "explanation": "yield* 会在生成器内部迭代另一个可迭代对象。该对象产出的值会经由外层生成器产出，其返回值成为 yield* 的结果。"
  },
  {
    "id": 156,
    "question": "for...of 循环如何消费生成器？",
    "options": [
      "它反复调用 next，直到迭代器结果的 done 为 true",
      "它像数组一样对生成器进行索引",
      "它在循环开始前就把生成器函数体运行完",
      "它只读取生成器的返回值"
    ],
    "correctIndex": 0,
    "explanation": "生成器遵循迭代器协议，因此 for...of 每次迭代都会调用 next。当迭代器结果的 done 为 true 时，循环停止。"
  },
  {
    "id": 157,
    "question": "对暂停的生成器调用 return 时会发生什么？",
    "options": [
      "生成器从头重新开始",
      "除非 done 为 true，否则生成器忽略该调用",
      "它抛出 SyntaxError",
      "它在运行所有生效的 finally 块后关闭生成器"
    ],
    "correctIndex": 3,
    "explanation": "调用 return 会结束生成器，并执行诸如生效的 finally 块之类的清理代码。之后的 next 调用会报告生成器已结束。"
  },
  {
    "id": 158,
    "question": "为什么生成器常被称为一次性的？",
    "options": [
      "它一生只能用一个参数调用",
      "耗尽之后，next 返回 done true，而不是重新播放值",
      "它只能在一个函数作用域内工作",
      "它不能存储局部变量"
    ],
    "correctIndex": 1,
    "explanation": "生成器实例会在函数体中推进并保留内部位置。一旦耗尽，它不会自动重新开始。"
  },
  {
    "id": 159,
    "question": "调用异步生成器函数会返回什么？",
    "options": [
      "一个由 promise 组成的普通数组",
      "一个包含所有值的已兑现 promise",
      "一个异步迭代器，其 next 方法返回迭代器结果的 promise",
      "一个在每个 yield 处拒绝的同步生成器"
    ],
    "correctIndex": 2,
    "explanation": "调用异步生成器函数会返回一个异步迭代器。它的 next 方法返回一个 promise，该 promise 会兑现为迭代器结果对象。"
  },
  {
    "id": 160,
    "question": "for await...of 的作用是什么？",
    "options": [
      "迭代异步可迭代对象，并 await 每次 next 的结果",
      "等到所有浏览器任务完成后才开始循环",
      "把同步数组转换为生成器",
      "只有所有 promise 都拒绝时才运行循环体"
    ],
    "correctIndex": 0,
    "explanation": "for await...of 用于消费异步可迭代对象。它 await 迭代器返回的每个 promise，并把结果值绑定到循环变量。"
  },
  {
    "id": 161,
    "question": "哪个良构符号（well-known symbol）把对象标记为异步可迭代？",
    "options": [
      "Symbol.iterator",
      "Symbol.toPrimitive",
      "Symbol.hasInstance",
      "Symbol.asyncIterator"
    ],
    "correctIndex": 3,
    "explanation": "异步可迭代对象提供一个以 Symbol.asyncIterator 为键的方法。该方法返回一个供 for await...of 使用的异步迭代器。"
  },
  {
    "id": 162,
    "question": "异步生成器函数内允许使用什么？",
    "options": [
      "只能使用同步的 yield 语句",
      "await 表达式以及能随时间产出一个个值的 yield",
      "不能使用 await，因为生成器是同步的",
      "只能使用带 promise 值的 return 语句"
    ],
    "correctIndex": 1,
    "explanation": "异步生成器可以在函数体中 await promise，并随时间逐个产出值。每次 next 调用都会等待生成器产生下一个迭代器结果。"
  },
  {
    "id": 163,
    "question": "异步迭代器的 next 方法与同步迭代器的 next 方法有何不同？",
    "options": [
      "它无法报告 done",
      "它只能调用一次",
      "它返回一个关于迭代器结果的 promise，而不是直接返回结果",
      "迭代器耗尽时它总是抛出错误"
    ],
    "correctIndex": 2,
    "explanation": "同步 next 调用会立即返回迭代器结果对象。异步 next 调用返回一个 promise，该 promise 会兑现为这类对象。"
  },
  {
    "id": 164,
    "question": "如何取消正在进行中的 fetch 请求？",
    "options": [
      "把 AbortController 的 signal 传给 fetch，并在控制器上调用 abort",
      "在 fetch 的 promise 上调用 Promise.cancel",
      "把 fetch.timeout 设为零",
      "在附加到响应的 then 处理函数中抛出错误"
    ],
    "correctIndex": 0,
    "explanation": "把 controller.signal 传给 fetch 会将请求与控制器关联。在浏览器中调用 abort 会让 fetch 的 promise 以一个 AbortError DOMException 拒绝。"
  },
  {
    "id": 165,
    "question": "在控制器上调用 abort 后，AbortSignal 具有什么特点？",
    "options": [
      "它的 aborted 属性变为 false",
      "可以通过调用 reset 重新使用",
      "它会自动兑现页面中的所有 promise",
      "它的 aborted 属性为 true，且该 signal 无法重置"
    ],
    "correctIndex": 3,
    "explanation": "被中止的 signal 在其整个生命周期内保持中止状态。监听器可以对 abort 事件作出反应，但 signal 无法回到未中止状态。"
  },
  {
    "id": 166,
    "question": "Response.ok 表示什么？",
    "options": [
      "响应体已经被读取",
      "HTTP 状态码在 200 到 299 之间",
      "fetch 从不使用 HTTPS",
      "响应来自浏览器缓存"
    ],
    "correctIndex": 1,
    "explanation": "状态码在 200 到 299 之间时，Response.ok 为 true。fetch 只在网络或请求失败时拒绝 promise，因此 404 和 500 响应仍会兑现。"
  },
  {
    "id": 167,
    "question": "response.json() 返回什么？",
    "options": [
      "原始响应体组成的字符串",
      "一个 Headers 对象",
      "一个兑现为解析后 JSON 值的 promise",
      "该请求的 AbortSignal"
    ],
    "correctIndex": 2,
    "explanation": "json 方法以 JSON 形式读取响应体并返回一个 promise。await 它即可得到解析后的 JavaScript 值。"
  },
  {
    "id": 168,
    "question": "关于 fetch 的 Headers 对象，哪项说法是准确的？",
    "options": [
      "标头字段名被规范化为小写",
      "标头名称在所有情况下都区分大小写",
      "标头只能读取，不能设置",
      "Headers 只存储响应状态码"
    ],
    "correctIndex": 0,
    "explanation": "Headers 会把标头字段名规范化为小写，并提供 get、set、has 等方法。出于安全原因，某些标头会受到浏览器限制。"
  },
  {
    "id": 169,
    "question": "什么时候 promise 拒绝会被视为未处理？",
    "options": [
      "promise 一创建就是",
      "只有当它以 Error 对象拒绝时",
      "只有当 promise 在 setTimeout 内创建时",
      "当微任务检查点结束时仍未附加拒绝处理函数"
    ],
    "correctIndex": 3,
    "explanation": "微任务检查点结束时仍没有处理函数的拒绝会被视为未处理。浏览器可以触发 unhandledrejection 事件，而运行时可能发出警告或终止程序。"
  },
  {
    "id": 170,
    "question": "PromiseRejectionEvent 上通常有哪些字段？",
    "options": [
      "status 和 body",
      "promise 和 reason",
      "target 和 intervalId",
      "signal 和 aborted"
    ],
    "correctIndex": 1,
    "explanation": "unhandledrejection 事件对象把被拒绝的 promise 暴露为 promise，把拒绝值暴露为 reason。这些字段有助于日志记录或集中恢复。"
  },
  {
    "id": 171,
    "question": "在浏览器中，对 unhandledrejection 事件调用 preventDefault 会怎样？",
    "options": [
      "取消原始 promise",
      "把拒绝转换为已兑现的 promise",
      "把该拒绝标记为已处理，并可抑制默认的错误报告",
      "重新启动被拒绝的操作"
    ],
    "correctIndex": 2,
    "explanation": "对 unhandledrejection 事件调用 preventDefault 会告诉浏览器该拒绝已被处理。这可以抑制针对该拒绝的默认错误报告。"
  },
  {
    "id": 172,
    "question": "为什么给 Promise.reject(reason) 附加 catch 可以避免未处理拒绝警告？",
    "options": [
      "被拒绝的 promise 现在有了拒绝处理函数",
      "拒绝原因被删除",
      "catch 把 promise 状态改为 pending",
      "事件循环会忽略 catch 之后的所有 promise"
    ],
    "correctIndex": 0,
    "explanation": "附加拒绝处理函数会把该拒绝标记为已处理。catch 回调接收拒绝原因，并可以返回一个值来恢复链条。"
  },
  {
    "id": 173,
    "question": "当传入 thenable 时，Promise.resolve 会怎么做？",
    "options": [
      "把 thenable 作为兑现值包装起来，而不调用它",
      "以 TypeError 拒绝",
      "忽略 thenable，并以 undefined 兑现",
      "通过调用其 then 方法采用 thenable 的最终状态"
    ],
    "correctIndex": 3,
    "explanation": "Promise 的同化会调用 thenable 的 then 方法，并跟随其最终的敲定结果。这使原生 promise 能与其他 promise 实现互操作。"
  },
  {
    "id": 174,
    "question": "为什么 promise 最终不能以另一个 promise 作为兑现值？",
    "options": [
      "promise 不能存储对象值",
      "解析过程会采用 promise 或 thenable，因此外层 promise 会镜像其最终状态",
      "已兑现的 promise 必须始终包含 undefined",
      "JavaScript 会把 promise 转换为数字"
    ],
    "correctIndex": 1,
    "explanation": "经过同化后，promise 只能以非 promise 值兑现。如果解析值是 promise 或 thenable，外层 promise 会等待并镜像其最终状态。"
  },
  {
    "id": 175,
    "question": ".then 回调何时被调用？",
    "options": [
      "在 promise 敲定的那一刻同步调用",
      "只在下一个定时器触发后",
      "作为微任务，在当前同步代码执行完之后",
      "只在页面重新加载时"
    ],
    "correctIndex": 2,
    "explanation": "promise 敲定后会把其响应回调排入微任务队列。即使 promise 早已敲定，.then 也不会同步调用处理函数。"
  },
  {
    "id": 176,
    "question": "什么是 thenable？",
    "options": [
      "具有可调用的 then 方法的对象",
      "只能拒绝的 promise",
      "由 setTimeout 安排的函数",
      "一种特殊的生成器迭代器"
    ],
    "correctIndex": 0,
    "explanation": "thenable 是任何具有可调用 then 方法的对象。Promise 解析和 await 都会通过跟随该方法来同化 thenable。"
  },
  {
    "id": 177,
    "question": "如果 onFulfilled 处理函数抛出错误会怎样？",
    "options": [
      "错误被忽略",
      "原始 promise 永远保持 pending",
      "错误被传递给 setTimeout",
      ".then 返回的 promise 会拒绝，下游 catch 处理函数可以接收到它"
    ],
    "correctIndex": 3,
    "explanation": "promise 响应中的抛出会被捕获为 .then 返回 promise 的拒绝。它不会同步抛到周围的代码中。"
  },
  {
    "id": 178,
    "question": "如果 catch 处理函数抛出错误会怎样？",
    "options": [
      "错误消失",
      "catch 返回的 promise 会拒绝，因此需要另一个下游处理函数",
      "原始 promise 变为已兑现",
      "处理函数会永远重试"
    ],
    "correctIndex": 1,
    "explanation": "catch 处理函数与其他 promise 响应一样。从它抛出错误会让 catch 返回的 promise 拒绝。"
  },
  {
    "id": 179,
    "question": "当某个输入拒绝时，Promise.allSettled 与 Promise.all 有何不同？",
    "options": [
      "两者都立即以相同原因拒绝",
      "Promise.allSettled 拒绝，而 Promise.all 兑现",
      "Promise.allSettled 仍以所有状态兑现，而 Promise.all 提前拒绝",
      "没有区别"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all 在第一次拒绝时就拒绝，而 Promise.allSettled 会等待所有输入。allSettled 的结果会描述每一个结果，不会短路。"
  },
  {
    "id": 180,
    "question": "运行大量异步任务时，限制并发的常用方法是什么？",
    "options": [
      "使用一个小型工作池，最多启动 N 个任务，每完成一个就启动下一个",
      "在 for 循环内先 await 每个任务再启动下一个，并称之为并行",
      "为所有任务创建一个 Promise，并依靠 Promise.race 让它们慢慢运行",
      "用相同的延迟把每个任务包在 setTimeout 中"
    ],
    "correctIndex": 0,
    "explanation": "工作池通过最多启动 N 个任务、每完成一个就启动下一个来限制进行中的 promise 数量。同时运行所有任务可能压垮资源，而严格的串行执行可能更慢。"
  },
  {
    "id": 181,
    "question": "执行 const data = { config: { retries: 0 } }; const { config: { retries: x = 3 }, timeout = 500 } = data; 之后，x 的值是多少？",
    "options": [
      "3",
      "500",
      "0",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "嵌套模式读取 config.retries，解构默认值仅在值为 undefined 时生效；重命名将该值绑定到 x。"
  },
  {
    "id": 182,
    "question": "对于 const [first, ...rest] = [1, 2, 3];，rest 包含什么？",
    "options": [
      "[2, 3]",
      "[1, 2, 3]",
      "3",
      "[1]"
    ],
    "correctIndex": 0,
    "explanation": "数组模式中的 rest 元素会把所有剩余元素收集到一个新数组中。"
  },
  {
    "id": 183,
    "question": "执行 const { a, b: renamed, ...rest } = { a: 1, b: 2, c: 3, d: 4 }; 后，rest 中保留了哪些属性？",
    "options": [
      "{ a: 1, b: 2 }",
      "{ c: 3 }",
      "{ b: 2, c: 3, d: 4 }",
      "{ c: 3, d: 4 }"
    ],
    "correctIndex": 3,
    "explanation": "a 属性被直接取出，b 在重命名后被取出，因此 rest 接收剩余的自有可枚举属性。"
  },
  {
    "id": 184,
    "question": "调用 f() 时，function f({ a = 1, b = 2 } = {}) { return a + b; } 返回什么？",
    "options": [
      "SyntaxError",
      "3",
      "NaN",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "参数的默认空对象避免了对 undefined 进行解构，属性默认值提供了 1 和 2。"
  },
  {
    "id": 185,
    "question": "Math.max(...[3, 1, 4]) 的作用是什么？",
    "options": [
      "将数组元素展开为各自的参数",
      "创建一个参数数组",
      "原样返回该数组",
      "抛出错误，因为 Math.max 需要以逗号分隔的数字"
    ],
    "correctIndex": 0,
    "explanation": "展开语法将数组展开为独立的参数，因此 Math.max 比较的是 3、1 和 4。"
  },
  {
    "id": 186,
    "question": "哪个函数签名会把前两个参数之后的所有参数收集到一个数组中？",
    "options": [
      "function f(first, second, args)",
      "function f(...first, second)",
      "function f(first, second, ...args)",
      "function f(first, second, [args])"
    ],
    "correctIndex": 2,
    "explanation": "rest 参数必须位于末尾，并且始终是剩余参数组成的数组。"
  },
  {
    "id": 187,
    "question": "执行 const merged = { a: 1, b: 2, ...{ b: 3, c: 4 } }; 后，merged 是什么？",
    "options": [
      "{ a: 1, b: 2 }",
      "{ b: 3, c: 4 }",
      "{ a: 1, b: 2, c: 3 }",
      "{ a: 1, b: 3, c: 4 }"
    ],
    "correctIndex": 3,
    "explanation": "对象展开按顺序复制属性；后面同键的属性会覆盖前面的。"
  },
  {
    "id": 188,
    "question": "哪个 rest 参数声明是有效的？",
    "options": [
      "function f(...args, last) {}",
      "function f(a, ...args) {}",
      "function f(...args,) {}",
      "function f(...args = []) {}"
    ],
    "correctIndex": 1,
    "explanation": "rest 参数必须位于末尾，不能有默认值，也不能带尾随逗号。"
  },
  {
    "id": 189,
    "question": "当 method 不存在时，obj.method?.() 会做什么？",
    "options": [
      "总是抛出 TypeError",
      "调用 obj.method，并将 this 设为 undefined",
      "不调用任何东西，返回 undefined",
      "返回 null"
    ],
    "correctIndex": 2,
    "explanation": "可选调用会检查被调用者是否为 null 或 undefined，当它缺失时安全地返回 undefined。"
  },
  {
    "id": 190,
    "question": "当 obj 为 null 时，const key = \"id\"; obj?.[key]?.value 的结果是什么？",
    "options": [
      "在 obj?. 处抛出错误",
      "返回一个空对象",
      "返回 null",
      "返回 undefined"
    ],
    "correctIndex": 3,
    "explanation": "带方括号的可选链可处理动态键；当 obj 为 null 或 undefined 时，第二次可选访问会短路。"
  },
  {
    "id": 191,
    "question": "在 const result = maybe?.prop?.(sideEffect()); 中，当 maybe 为 null 时，sideEffect 会被调用吗？",
    "options": [
      "不会，链在计算调用参数之前就短路了",
      "会，调用一次",
      "会，调用两次",
      "仅当 prop 为 null 时"
    ],
    "correctIndex": 0,
    "explanation": "如果可选链的基础值为 null 或 undefined，整条链会短路，调用参数不会被求值。"
  },
  {
    "id": 192,
    "question": "对于 const count = 0;，count || 10 和 count ?? 10 的结果分别是什么？",
    "options": [
      "都是 10",
      "10 和 0",
      "0 和 10",
      "都是 0"
    ],
    "correctIndex": 1,
    "explanation": "逻辑或（||）对任何假值都会取回退值，而空值合并（??）仅在 null 或 undefined 时取回退值。"
  },
  {
    "id": 193,
    "question": "哪个表达式在不给混合运算符加括号的情况下是有效的？",
    "options": [
      "const x = a || b ?? c;",
      "const x = a && b ?? c;",
      "const x = a ?? b || c;",
      "const x = (a || b) ?? c;"
    ],
    "correctIndex": 3,
    "explanation": "当 ?? 与 || 或 && 直接混用时，JavaScript 要求加括号以明确优先级。"
  },
  {
    "id": 194,
    "question": "模板字符串中的插值表达式是如何求值的？",
    "options": [
      "在解析时求值一次并永久缓存",
      "仅在将字面量赋给变量时求值",
      "每次求值时从左到右执行，并将结果转换为字符串",
      "作为位运算"
    ],
    "correctIndex": 2,
    "explanation": "每次求值模板字面量时，插值表达式都会从左到右求值，然后转换为字符串。"
  },
  {
    "id": 195,
    "question": "在标签模板中，标签函数的第一个参数是什么？",
    "options": [
      "一个已处理字符串的数组，其 raw 属性保存原始字符串",
      "仅最终字符串",
      "标签函数本身",
      "一个以表达式值为键的对象"
    ],
    "correctIndex": 0,
    "explanation": "标签函数接收已处理的字符串片段组成的数组，该数组的 raw 属性包含原始文本。"
  },
  {
    "id": 196,
    "question": "String.raw 的主要作用是什么？",
    "options": [
      "移除所有转义序列",
      "使用原始模板字符串返回字符串，因此转义序列不会被解释",
      "将字符串转换为原始字节",
      "总是返回 Promise"
    ],
    "correctIndex": 1,
    "explanation": "String.raw 利用标签数据，使转义序列保持原样而不被解释。"
  },
  {
    "id": 197,
    "question": "Symbol(\"id\") === Symbol(\"id\") 的值是什么？",
    "options": [
      "true，描述决定身份",
      "true，所有 Symbol 都会被驻留",
      "false，每次调用都会创建一个唯一的 Symbol 值",
      "SyntaxError"
    ],
    "correctIndex": 2,
    "explanation": "每次调用 Symbol 都会创建一个新的唯一值，即使描述相同。"
  },
  {
    "id": 198,
    "question": "哪种操作可以取出对象中以 Symbol 为键的自有属性？",
    "options": [
      "Object.keys",
      "Object.values",
      "JSON.stringify 的输出",
      "Object.getOwnPropertySymbols"
    ],
    "correctIndex": 3,
    "explanation": "Object.keys 和 JSON.stringify 会忽略 Symbol 键，而 Object.getOwnPropertySymbols 返回以 Symbol 为键的自有属性。"
  },
  {
    "id": 199,
    "question": "对象必须提供什么才能被 for...of 识别为可迭代对象？",
    "options": [
      "一个返回迭代器对象的 Symbol.iterator 方法",
      "仅有 length 属性",
      "一个 valueOf 方法",
      "一个 toJSON 方法"
    ],
    "correctIndex": 0,
    "explanation": "可迭代协议要求提供 Symbol.iterator 方法，该方法返回一个实现迭代器协议的对象。"
  },
  {
    "id": 200,
    "question": "Symbol.for(\"token\") === Symbol.for(\"token\") 的值是什么？",
    "options": [
      "false",
      "true",
      "取决于描述是否不同",
      "抛出 TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Symbol.for 使用全局 Symbol 注册表，因此相同的键返回同一个共享的 Symbol 值。"
  },
  {
    "id": 201,
    "question": "哪个表达式能安全地创建 BigInt？",
    "options": [
      "Math.floor(9007199254740993)",
      "new BigInt(9007199254740993)",
      "BigInt(1.5)",
      "9007199254740993n"
    ],
    "correctIndex": 3,
    "explanation": "n 后缀创建 BigInt 字面量；BigInt() 也适用于整数和整数字符串，但不适用于小数。"
  },
  {
    "id": 202,
    "question": "在 1n + 1 中混用 BigInt 和 Number 会发生什么？",
    "options": [
      "返回 2n",
      "返回 2",
      "抛出 TypeError",
      "返回 NaN"
    ],
    "correctIndex": 2,
    "explanation": "BigInt 与 Number 之间的算术运算不会隐式进行；两个操作数必须显式转换为同一类型。"
  },
  {
    "id": 203,
    "question": "哪个数值字面量是有效的？",
    "options": [
      "1_000_000",
      "100__000",
      "100_",
      "0_1"
    ],
    "correctIndex": 0,
    "explanation": "分隔符必须位于数字之间；重复使用、放在末尾或前导零之后都是语法错误。"
  },
  {
    "id": 204,
    "question": "2 ** 3 ** 2 的值是多少？",
    "options": [
      "64",
      "512",
      "36",
      "24"
    ],
    "correctIndex": 1,
    "explanation": "幂运算是右结合的，因此等价于 2 ** (3 ** 2)，结果为 512。"
  },
  {
    "id": 205,
    "question": "为什么 -2 ** 2 是无效的 JavaScript？",
    "options": [
      "一元减号的优先级高于幂运算",
      "幂运算完全不能使用负数",
      "一元表达式不加括号不能作为 ** 的左操作数",
      "仅在严格模式下返回 -4"
    ],
    "correctIndex": 2,
    "explanation": "用 (-2) ** 2 得到 4，用 -(2 ** 2) 得到 -4；语法不允许一元表达式直接出现在 ** 左侧。"
  },
  {
    "id": 206,
    "question": "执行 const m = new Map(); m.set({}, \"a\"); m.set({}, \"b\"); 后，m.size 是多少？",
    "options": [
      "0",
      "1，值为 \"b\"",
      "2，但第一个键被覆盖",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "Map 按身份比较对象键，因此分别创建的两个空对象是不同的键。"
  },
  {
    "id": 207,
    "question": "Map 的迭代采用什么顺序？",
    "options": [
      "按键值排序",
      "条目的插入顺序",
      "可能变化的哈希顺序",
      "按字符串化键的字母顺序"
    ],
    "correctIndex": 1,
    "explanation": "Map 按照条目首次插入的顺序迭代其键值对。"
  },
  {
    "id": 208,
    "question": "Map 将哪一对视为相同的键？",
    "options": [
      "NaN 和 NaN",
      "0 和 \"0\"（字符串）",
      "true 和 1",
      "[] 和 []"
    ],
    "correctIndex": 0,
    "explanation": "Map 的键使用 SameValueZero 相等比较，因此 NaN 与 NaN 匹配、0 与 -0 匹配，但不会进行类型转换。"
  },
  {
    "id": 209,
    "question": "[...new Set([1, 1, \"2\", 2, NaN, NaN])] 的值是什么？",
    "options": [
      "[1, \"2\", 2]",
      "[1, 1, \"2\", 2, NaN, NaN]",
      "[1, \"2\", 2, NaN]",
      "[1, \"2\", NaN]"
    ],
    "correctIndex": 2,
    "explanation": "Set 使用 SameValueZero 相等比较去除重复项，因此 NaN 会被去重，字符串 \"2\" 与数字 2 仍被视为不同。"
  },
  {
    "id": 210,
    "question": "哪个值可以用作 WeakMap 的键？",
    "options": [
      "42",
      "\"key\"",
      "null",
      "一个对象"
    ],
    "correctIndex": 3,
    "explanation": "WeakMap 的键必须是对象，并且这些对象键是弱引用的，因此可以被垃圾回收。"
  },
  {
    "id": 211,
    "question": "为什么 WeakMap 不能被迭代或查询大小？",
    "options": [
      "因为值必须是原始类型",
      "因为键是弱引用且可能被回收，枚举会暴露不确定的状态",
      "因为 WeakMap 只存储字符串",
      "因为 WeakMap 已被弃用"
    ],
    "correctIndex": 1,
    "explanation": "WeakMap 特意不提供 size 和迭代，因为有效的弱引用键可能在垃圾回收时消失。"
  },
  {
    "id": 212,
    "question": "WeakSet 与 Set 的区别是什么？",
    "options": [
      "它只存储对象，并且对它们保持弱引用",
      "它允许重复的原始值",
      "它是有序且可迭代的",
      "它把值转换为字符串"
    ],
    "correctIndex": 0,
    "explanation": "WeakSet 只接受对象值并对它们保持弱引用，因此其中的条目不会阻止垃圾回收。"
  },
  {
    "id": 213,
    "question": "迭代器的 next() 方法返回什么？",
    "options": [
      "一个解析为某值的 Promise",
      "下一个可迭代对象本身",
      "一个带有 value 和 done 属性的对象",
      "结束时返回 undefined，否则返回原始值"
    ],
    "correctIndex": 2,
    "explanation": "迭代器协议规定 next() 返回一个带 value 和 done 字段的 IteratorResult 对象。"
  },
  {
    "id": 214,
    "question": "关于可迭代对象和迭代器，哪条说法是正确的？",
    "options": [
      "每个可迭代对象都是它自己的迭代器",
      "迭代器必须有 Symbol.iterator",
      "实现 next 就足以用于 for...of",
      "可迭代对象拥有返回迭代器的 Symbol.iterator"
    ],
    "correctIndex": 3,
    "explanation": "for...of 会向数据源请求 Symbol.iterator，然后消费该方法返回的迭代器。"
  },
  {
    "id": 215,
    "question": "对于 const a = [\"x\"]; a.extra = 1;，哪种循环会访问 extra 属性？",
    "options": [
      "for...of",
      "for...in",
      "都不会",
      "都会"
    ],
    "correctIndex": 1,
    "explanation": "for...in 会枚举可枚举的字符串键（包括自定义键），而 for...of 消费的是可迭代的值。"
  },
  {
    "id": 216,
    "question": "for (const x of { a: 1 }) 会发生什么？",
    "options": [
      "抛出 TypeError，因为该对象不可迭代",
      "输出 \"a\"",
      "输出 1",
      "什么都不做"
    ],
    "correctIndex": 0,
    "explanation": "普通对象没有 Symbol.iterator 方法，因此 for...of 无法获取迭代器并抛出错误。"
  },
  {
    "id": 217,
    "question": "对于产生 Promise 的同步可迭代对象，for await...of 会产生什么值？",
    "options": [
      "Promise 对象本身",
      "什么都不产生，因为可迭代对象必须是异步的",
      "已解析的值",
      "由已敲定结果组成的数组"
    ],
    "correctIndex": 2,
    "explanation": "循环会等待每个产生的值，因此在循环体中 Promise 表现为已解析的值。"
  },
  {
    "id": 218,
    "question": "Array.from 可以把哪种数据源转换为数组？",
    "options": [
      "仅普通对象",
      "仅字符串",
      "仅迭代器，不包括类数组对象",
      "类数组对象和可迭代对象都可以"
    ],
    "correctIndex": 3,
    "explanation": "Array.from 接受可迭代对象以及带有 length 属性的类数组对象。"
  },
  {
    "id": 219,
    "question": "哪条说法正确地对比了数组展开与对象展开？",
    "options": [
      "数组展开复制可枚举的字符串键；对象展开需要迭代器",
      "数组展开需要可迭代对象；对象展开复制自有可枚举属性",
      "两者总是创建可迭代值的深拷贝",
      "两者使用相同的 ToObject 转换"
    ],
    "correctIndex": 1,
    "explanation": "数组展开会消费可迭代对象，而对象展开会把自有可枚举的字符串和 Symbol 属性复制到新对象中。"
  },
  {
    "id": 220,
    "question": "[1, [2, [3]]].flat() 返回什么？",
    "options": [
      "[1, 2, [3]]",
      "[1, 2, 3]",
      "[1, [2], [3]]",
      "[3, 2, 1]"
    ],
    "correctIndex": 0,
    "explanation": "flat 默认深度为 1，因此只展开外层嵌套数组，保留 [3] 不变。"
  },
  {
    "id": 221,
    "question": "flatMap 与先调用 map 再调用 flat(1) 有什么不同？",
    "options": [
      "它跳过空位",
      "它总是展开到任意深度",
      "概念上它应用回调函数并展开一层，但效率更高",
      "它反转数组"
    ],
    "correctIndex": 2,
    "explanation": "flatMap 相当于先 map（带回调）再展开一层，但将两步合并为一次遍历。"
  },
  {
    "id": 222,
    "question": "[\"a\", \"b\", \"c\"].at(-1) 返回什么？",
    "options": [
      "undefined",
      "\"a\"",
      "-1",
      "\"c\""
    ],
    "correctIndex": 3,
    "explanation": "at 接受负数索引，其中 -1 表示数组的最后一个元素。"
  },
  {
    "id": 223,
    "question": "[1, 3, 5, 4].findLast((n) => n % 2 === 0) 返回什么？",
    "options": [
      "3",
      "4",
      "undefined",
      "1"
    ],
    "correctIndex": 1,
    "explanation": "findLast 从末尾开始扫描，返回最后一个通过谓词的元素，即 4。"
  },
  {
    "id": 224,
    "question": "在 [NaN] 中，includes 能找到哪个值？",
    "options": [
      "NaN",
      "找不到任何值",
      "undefined",
      "仅 -0"
    ],
    "correctIndex": 0,
    "explanation": "includes 使用 SameValueZero 相等比较，它认为 NaN 与自身相等。"
  },
  {
    "id": 225,
    "question": "[10, 2, 1].sort() 的默认排序结果是什么？",
    "options": [
      "数值升序：[1, 2, 10]",
      "数值降序：[10, 2, 1]",
      "按字符串形式的字典序：[1, 10, 2]",
      "不变：[10, 2, 1]"
    ],
    "correctIndex": 2,
    "explanation": "没有比较函数时，sort 会把元素转换为字符串并按字典序比较。"
  },
  {
    "id": 226,
    "question": "在没有初始值的情况下对空数组调用 reduce 会发生什么？",
    "options": [
      "返回 0",
      "返回 undefined",
      "返回 NaN",
      "抛出 TypeError"
    ],
    "correctIndex": 3,
    "explanation": "没有初始值时，reduce 会使用第一个元素作为累加器；空数组没有这样的元素，因此会抛出错误。"
  },
  {
    "id": 227,
    "question": "在 s.replace(pattern, callback) 中，callback 接收什么参数？",
    "options": [
      "仅匹配的子字符串",
      "匹配项、捕获组、偏移量以及完整字符串",
      "仅替换字符串",
      "一个替换内容的 Map"
    ],
    "correctIndex": 1,
    "explanation": "callback 接收匹配的子字符串、各个捕获内容、偏移量以及完整输入字符串；如果存在命名捕获组，它会作为最后一个参数提供。"
  },
  {
    "id": 228,
    "question": "String.prototype.matchAll 有什么使用要求？",
    "options": [
      "正则表达式必须带有全局标志，并返回迭代器",
      "模式必须是无标志的字符串",
      "它会修改原始字符串",
      "它只返回第一个匹配项"
    ],
    "correctIndex": 0,
    "explanation": "matchAll 要求使用全局正则表达式，并返回遍历所有匹配项（包括捕获组）的迭代器。"
  },
  {
    "id": 229,
    "question": "关于名为 #secret 的私有类字段，哪条说法是正确的？",
    "options": [
      "它是一个名为 \"#secret\" 的普通字符串属性",
      "可以通过方括号记法用 \"#secret\" 访问它",
      "它是语法层面的私有元素，只能在类体内访问",
      "它是可被 Object.keys 列出的可配置属性"
    ],
    "correctIndex": 2,
    "explanation": "以 # 命名的私有元素不是字符串属性；JavaScript 强制只能在类体内访问它们。"
  },
  {
    "id": 230,
    "question": "顶层 await 可以直接用在哪里？",
    "options": [
      "任何传统脚本中",
      "在 ES 模块中，它会延迟该模块及其导入者的求值",
      "仅能在类字段初始化器中",
      "非模块脚本中的普通函数内"
    ],
    "correctIndex": 1,
    "explanation": "模块顶层的 await 只允许在模块中使用，依赖模块会等待该异步求值完成。"
  },
  {
    "id": 231,
    "question": "一个 button 嵌套在 div 中，两个元素都通过 addEventListener(type, handler) 注册了 click 监听器且未传入 options。点击 button 时，处理程序的执行顺序是什么？",
    "options": [
      "先执行 div 的处理程序，再执行 button 的处理程序",
      "只执行 button 的处理程序，因为冒泡默认是禁用的",
      "先执行 button 的处理程序，再执行 div 的处理程序",
      "两个处理程序的执行顺序由浏览器任意决定"
    ],
    "correctIndex": 2,
    "explanation": "click 事件默认会冒泡，因此目标 button 上的处理程序在目标阶段先执行，祖先 div 上的处理程序在冒泡阶段后执行。"
  },
  {
    "id": 232,
    "question": "在绑定到 ul 元素的单个 click 监听器中，用户点击嵌套的 li 时，event.target 指向什么？",
    "options": [
      "实际被点击的最内层元素，例如 li 或其子元素",
      "始终是 ul，因为监听器注册在它上面",
      "所有事件都是 document 对象",
      "当前获得键盘焦点的元素"
    ],
    "correctIndex": 0,
    "explanation": "event.target 是派发事件的对象，即点击命中的最深层元素。这正是事件委托得以实现的基础。"
  },
  {
    "id": 233,
    "question": "Event 的哪个属性始终指向其 addEventListener 回调正在执行的元素？",
    "options": [
      "event.target",
      "event.source",
      "event.relatedTarget",
      "event.currentTarget"
    ],
    "correctIndex": 3,
    "explanation": "event.currentTarget 指向正在调用其监听器的对象，而 event.target 始终是原始事件目标。"
  },
  {
    "id": 234,
    "question": "开发者想阻止 click 事件传到祖先监听器，但仍允许浏览器默认行为（例如打开链接）。哪个调用可以实现？",
    "options": [
      "event.preventDefault()",
      "event.stopPropagation()",
      "event.stopImmediatePropagation() 与 event.preventDefault() 一起使用",
      "在监听器中 return false"
    ],
    "correctIndex": 1,
    "explanation": "stopPropagation 阻止事件传播到祖先上的其他监听器，但不取消默认行为。preventDefault 的作用正好相反，而在 addEventListener 处理程序中 return false 没有特殊含义。"
  },
  {
    "id": 235,
    "question": "向 addEventListener 传入 { capture: true } 作为第三个参数会有什么效果？",
    "options": [
      "它会阻止处理程序在冒泡阶段被调用",
      "它把处理程序注册在 window 上而不是该元素上",
      "它把处理程序注册为在目标阶段之前的捕获阶段执行",
      "它让处理程序在微任务中异步执行"
    ],
    "correctIndex": 2,
    "explanation": "capture 设为 true 时，监听器会在事件从 window 向下传到目标的过程中被调用，早于目标阶段和冒泡阶段的监听器。该处理程序仍然是同步执行的。"
  },
  {
    "id": 236,
    "question": "为什么调用 removeEventListener 可能无法移除之前添加的监听器？",
    "options": [
      "因为 removeEventListener 需要使用与添加时相同的函数引用和相同的 capture 设置",
      "因为事件触发过一次后监听器就无法再移除",
      "因为 removeEventListener 只对以 { once: true } 添加的监听器有效",
      "因为浏览器只在页面卸载时移除监听器"
    ],
    "correctIndex": 0,
    "explanation": "浏览器通过事件类型、回调函数引用和捕获标志来匹配监听器。传入一个新的箭头函数或不同的 capture 值会创建一个不同的注册项，无法被原来的调用移除。"
  },
  {
    "id": 237,
    "question": "用 addEventListener(type, handler, { once: true }) 注册监听器有什么效果？",
    "options": [
      "只有事件是可信事件时处理程序才运行",
      "处理程序在第一次运行前就被移除",
      "处理程序在除第一次之外的每次事件上运行",
      "处理程序最多运行一次，随后自动被移除"
    ],
    "correctIndex": 3,
    "explanation": "once 选项让浏览器在监听器第一次调用后将其移除，适合一次性初始化和清理，无需手动调用 removeEventListener。"
  },
  {
    "id": 238,
    "question": "在父元素上使用事件委托而不是给每个子元素都绑定监听器，主要原因是什么？",
    "options": [
      "委托的监听器总是在捕获阶段执行",
      "单个监听器对之后添加的子元素同样有效，并减少注册的处理程序数量",
      "委托会自动禁用浏览器默认行为",
      "委托是监听键盘事件的唯一方式"
    ],
    "correctIndex": 1,
    "explanation": "由于事件会冒泡，一个父元素监听器就能处理当前及未来后代元素的事件。这降低了内存占用，也避免了动态更新 DOM 后重新绑定处理程序。"
  },
  {
    "id": 239,
    "question": "对于 focus 或 mouseover 事件，哪个属性表示指针或焦点移出或移入的元素？",
    "options": [
      "event.currentTarget",
      "event.srcElement",
      "event.relatedTarget",
      "event.origin"
    ],
    "correctIndex": 2,
    "explanation": "relatedTarget 保存 focusin、focusout、mouseover 和 mouseout 等切换事件中涉及的另一个元素。没有相关元素时为 null。"
  },
  {
    "id": 240,
    "question": "CustomEvent 的哪个属性承载构造函数 init 对象中传入的应用特定数据？",
    "options": [
      "event.detail",
      "event.data",
      "event.payload",
      "event.body"
    ],
    "correctIndex": 0,
    "explanation": "CustomEvent 构造函数的 init 字典接受 detail 字段，监听器从 event.detail 读取该值。这是传递自定义事件数据的惯用方式。"
  },
  {
    "id": 241,
    "question": "调用 element.dispatchEvent(new Event('click')) 会做什么？",
    "options": [
      "它在该元素上注册一个 click 监听器",
      "它取消该元素上的所有 click 监听器",
      "它像事件真的发生一样同步调用该元素的 click 监听器，但不触发浏览器默认行为",
      "它让浏览器导航到该元素"
    ],
    "correctIndex": 2,
    "explanation": "dispatchEvent 让事件依次经过 DOM 事件阶段并同步调用已注册的监听器。以编程方式派发的事件不会执行默认行为，例如激活链接。"
  },
  {
    "id": 242,
    "question": "sessionStorage 与 localStorage 有何区别？",
    "options": [
      "sessionStorage 在所有标签页之间共享，而 localStorage 是每标签页独立的",
      "sessionStorage 的数据在页面会话结束时被清除，而 localStorage 的数据会一直保留直到被显式删除",
      "sessionStorage 可以直接存储对象，而 localStorage 只存储字符串",
      "sessionStorage 会随每个 HTTP 请求发送，而 localStorage 不会"
    ],
    "correctIndex": 1,
    "explanation": "两者都以源为作用范围存储字符串键值对，但 sessionStorage 仅限于单个页面会话，在该标签页或会话结束时被清除。localStorage 在浏览器重启后仍然存在，直到被清除。"
  },
  {
    "id": 243,
    "question": "用 setItem 将普通 JavaScript 对象存入 localStorage 会发生什么？",
    "options": [
      "对象按引用存储并保持动态关联",
      "浏览器抛出 SyntaxError，不存储任何内容",
      "对象会自动压缩为二进制",
      "除非先进行序列化，否则对象会被转换为字符串，通常是 \"[object Object]\""
    ],
    "correctIndex": 3,
    "explanation": "Web Storage 的值都是字符串，因此 setItem 会通过字符串转换强制转换非字符串值。要保留结构和类型，存储前用 JSON.stringify 序列化，读取后用 JSON.parse 解析。"
  },
  {
    "id": 244,
    "question": "当一个标签页修改 localStorage 时，StorageEvent 在哪里触发？",
    "options": [
      "在其他同源文档中触发，但不在做出修改的文档中触发",
      "只在做出修改的标签页中触发",
      "在所有源的所有标签页中触发",
      "永远不会触发，因为存储变更是静默的"
    ],
    "correctIndex": 0,
    "explanation": "storage 事件是发送给同一源的其他浏览上下文的跨文档通知。执行写入的文档不会收到它，因此通常需要直接更新自己的 UI。"
  },
  {
    "id": 245,
    "question": "一个 fetch Promise 成功兑现。哪项检查能告诉你 HTTP 响应状态是否在 2xx 范围内？",
    "options": [
      "检查 response.body 是否不为 null",
      "检查 response.text() 是否返回非空字符串",
      "检查 response.ok",
      "检查 Promise 是否未被拒绝"
    ],
    "correctIndex": 2,
    "explanation": "状态码在 200 到 299 之间时 Response.ok 为 true。Promise 兑现仅表示浏览器收到了响应，并不代表请求在 HTTP 层面成功。"
  },
  {
    "id": 246,
    "question": "默认情况下，fetch 收到 404 响应时会发生什么？",
    "options": [
      "Promise 立即以 TypeError 被拒绝",
      "Promise 兑现，得到一个 ok 为 false、status 为 404 的 Response",
      "浏览器抛出 SyntaxError",
      "请求会自动用 GET 重试"
    ],
    "correctIndex": 1,
    "explanation": "fetch 只在网络层面出现问题时才拒绝，例如连接失败或请求被阻止。HTTP 错误状态也是有效响应，因此调用方必须自行检查 response.ok 或 response.status。"
  },
  {
    "id": 247,
    "question": "为什么对同一个 Response 调用两次 response.json() 会出现 \"body stream already read\" 错误？",
    "options": [
      "每次页面加载 JSON 只能解析一次",
      "第二次调用总是返回 undefined，不会报错",
      "response.json() 要求使用 POST 请求",
      "Response 的 body 是只能消费一次的流"
    ],
    "correctIndex": 3,
    "explanation": "Response body 的读取器消费的是单个流，第一次读取后 body 就被标记为已使用。如果两个使用者都需要相同数据，请在读取前使用 response.clone()。"
  },
  {
    "id": 248,
    "question": "哪个 API 可以取消进行中的 fetch 请求？",
    "options": [
      "在 fetch 的 options 中传入来自 AbortController 的 AbortSignal",
      "用请求 URL 调用 window.cancelFetch()",
      "在请求头中设置 fetch.timeout",
      "在 Promise 兑现后调用 response.abort()"
    ],
    "correctIndex": 0,
    "explanation": "创建 AbortController 并在 fetch 的 init 字典中传入其 signal，就可以调用 abort() 让待定的 Promise 以 AbortError 被拒绝。并不存在 cancelFetch 函数或 fetch 超时请求头。"
  },
  {
    "id": 249,
    "question": "Headers 接口如何处理请求头名称？",
    "options": [
      "它们区分大小写，必须与服务器使用的拼写完全一致",
      "它们在 HTTP 请求中会自动转换为小写",
      "它们不区分大小写，因此 Content-Type 和 content-type 指的是同一个头",
      "只允许以 X- 开头的自定义头"
    ],
    "correctIndex": 2,
    "explanation": "HTTP 头字段名不区分大小写，Headers 接口也据此进行规范化比较。这意味着无论名称大小写如何，查找都能正常工作。"
  },
  {
    "id": 250,
    "question": "两个 URL 的主机名和协议相同，但一个使用端口 443，另一个使用端口 8443。它们同源吗？",
    "options": [
      "是，因为主机名相同",
      "否，因为协议、主机和端口必须全部匹配",
      "是，只要两者都使用 HTTPS",
      "否，因为端口只有在 HTTP 中才会被忽略，HTTPS 不会"
    ],
    "correctIndex": 1,
    "explanation": "源由协议、主机和端口共同组成。即使协议和主机名相同，端口不同也会构成不同的源，这会影响 CORS 和脚本访问权限。"
  },
  {
    "id": 251,
    "question": "为什么带有自定义头 X-Auth-Token 的跨域请求会触发预检 OPTIONS 请求？",
    "options": [
      "因为所有 GET 请求都需要预检",
      "因为自定义头会使响应无法缓存",
      "因为除非有用户手势，否则浏览器会阻止所有自定义头",
      "因为非简单头使请求成为非简单请求，浏览器会先询问许可再发送"
    ],
    "correctIndex": 3,
    "explanation": "CORS 预检可保护服务器免受简单跨域请求无法产生的头或方法的影响。自定义头不属于 CORS 安全列出的头，因此浏览器会先发送 OPTIONS 来检查服务器策略。"
  },
  {
    "id": 252,
    "question": "在不使用凭据的情况下，服务器需要发送哪个响应头才能允许来自 https://app.example.com 的跨域 fetch？",
    "options": [
      "Access-Control-Allow-Origin: https://app.example.com",
      "Allow-Origin: https://app.example.com",
      "Access-Control-Request-Method: GET",
      "Cross-Origin-Resource-Policy: cross-site"
    ],
    "correctIndex": 0,
    "explanation": "Access-Control-Allow-Origin 指明哪个源可以读取响应，可以是明确的源或通配符。Access-Control-Request-Method 是浏览器在预检请求中发送的，而不是服务器发送的。"
  },
  {
    "id": 253,
    "question": "为什么对于包含 cookie 等凭据的跨域请求，不接受 Access-Control-Allow-Origin: *？",
    "options": [
      "因为通配符值会在 24 小时后过期",
      "因为浏览器从不在跨域请求中发送 cookie",
      "因为带凭据的请求需要明确的源，而不是通配符",
      "因为通配符只对 POST 请求有效"
    ],
    "correctIndex": 2,
    "explanation": "当 credentials 模式为 include 时，CORS 协议要求服务器指明确切的请求源，并发送 Access-Control-Allow-Credentials: true。通配符被有意拒绝，以避免泄露带凭据的数据。"
  },
  {
    "id": 254,
    "question": "同源策略的主要目的是什么？",
    "options": [
      "通过跨站点缓存脚本让网站加载更快",
      "防止来自一个源的文档读取另一个源的敏感数据",
      "保证所有 JavaScript 都在严格模式下运行",
      "阻止不同服务器之间的所有网络请求"
    ],
    "correctIndex": 1,
    "explanation": "同源策略将文档相互隔离，使恶意页面无法读取其他站点的 DOM、存储或网络数据。只有当对方站点明确允许时（例如通过 CORS），才允许跨域读取。"
  },
  {
    "id": 255,
    "question": "在传统的浏览器脚本中，哪种声明会在全局 window 对象上创建属性？",
    "options": [
      "let",
      "const",
      "class",
      "var"
    ],
    "correctIndex": 3,
    "explanation": "传统脚本中顶层的 var 会成为全局对象的属性。顶层的 let、const 和 class 声明位于全局词法环境中，但不是 window 的属性。"
  },
  {
    "id": 256,
    "question": "在通过 type=\"module\" 加载的 JavaScript 模块中，顶层的 this 表现如何？",
    "options": [
      "它是 undefined，而不是全局对象",
      "它始终等于 window",
      "它等于模块命名空间对象",
      "它等于加载该模块的 script 元素"
    ],
    "correctIndex": 0,
    "explanation": "模块始终处于严格模式并有自己的作用域，因此顶层的 this 是 undefined。确实需要全局对象的代码可以使用 globalThis。"
  },
  {
    "id": 257,
    "question": "setTimeout(callback, 0) 能保证什么？",
    "options": [
      "回调立即运行，在当前脚本结束之前",
      "回调在任何已兑现的 Promise 回调之前运行",
      "回调被排入队列，在当前任务完成后、至少经过指定延迟时运行",
      "回调在单独的线程中并行运行"
    ],
    "correctIndex": 2,
    "explanation": "零延迟并不意味着立即执行。回调会在当前任务完成后进入任务队列，浏览器还可能对嵌套定时器强制施加最小延迟。"
  },
  {
    "id": 258,
    "question": "哪个函数可以取消由 setInterval 创建的重复定时器？",
    "options": [
      "仅 clearTimeout",
      "clearInterval",
      "cancelAnimationFrame",
      "stopInterval"
    ],
    "correctIndex": 1,
    "explanation": "clearInterval 接受 setInterval 返回的 id 并停止后续调用。实际上 clearTimeout 和 clearInterval 共用同一个定时器 id 池，但 clearInterval 能更清晰地表达意图。"
  },
  {
    "id": 259,
    "question": "为什么在流畅的视觉动画中通常首选 requestAnimationFrame 而不是 setInterval？",
    "options": [
      "它每秒运行回调的次数比任何定时器都多",
      "它保证回调在 Web Worker 中运行",
      "它会在一帧后自动取消自身",
      "它把回调安排在下次重绘之前执行，并在后台标签页中暂停"
    ],
    "correctIndex": 3,
    "explanation": "requestAnimationFrame 让回调与显示器刷新同步，并允许浏览器在隐藏标签页中节流或暂停工作。与固定定时器相比，这避免了无谓的工作并减少可见的卡顿。"
  },
  {
    "id": 260,
    "question": "当前同步脚本执行完毕后，谁先运行：已兑现 Promise 的回调，还是 setTimeout(callback, 0) 的回调？",
    "options": [
      "Promise 回调，因为微任务会在下一个任务之前清空",
      "setTimeout 回调，因为定时器优先级更高",
      "它们总是按代码中调用的顺序运行",
      "由浏览器随机选择"
    ],
    "correctIndex": 0,
    "explanation": "Promise 回调属于微任务，微任务队列会在当前任务结束后、下一个任务（如定时器回调）开始前被完全清空。如果微任务不断调度新的微任务，可能会导致定时器被饿死。"
  },
  {
    "id": 261,
    "question": "代码读取未声明的变量时会抛出哪种错误类型？",
    "options": [
      "TypeError",
      "SyntaxError",
      "ReferenceError",
      "RangeError"
    ],
    "correctIndex": 2,
    "explanation": "ReferenceError 表示无法解析某个绑定。TypeError 表示值的类型不对，SyntaxError 表示源代码无效。"
  },
  {
    "id": 262,
    "question": "表达式 null.f() 会抛出哪种错误类型？",
    "options": [
      "ReferenceError",
      "TypeError",
      "URIError",
      "EvalError"
    ],
    "correctIndex": 1,
    "explanation": "当对类型不合适的值执行操作时（例如从 null 读取属性或调用非函数值），会抛出 TypeError。"
  },
  {
    "id": 263,
    "question": "try 块执行 return 1，finally 块执行 return 2。函数返回什么值？",
    "options": [
      "1，因为 try 块先返回",
      "undefined，因为 finally 中的 return 会被忽略",
      "函数抛出 SyntaxError",
      "2，因为 finally 中的 return 会覆盖待返回的值"
    ],
    "correctIndex": 3,
    "explanation": "finally 块总会在控制权离开 try 语句前运行，其中的 return 或 throw 会替换 try 或 catch 中待传递的完成值。"
  },
  {
    "id": 264,
    "question": "可选的 catch 绑定语法 try { work(); } catch { cleanup(); } 有什么作用？",
    "options": [
      "它让你无需为异常对象命名即可处理错误",
      "它只捕获同步错误，不捕获 Promise 拒绝",
      "它会阻止 finally 块运行",
      "它把错误转换为警告"
    ],
    "correctIndex": 0,
    "explanation": "省略 catch 参数时，抛出的值会被直接丢弃，但代码块仍会执行。当恢复逻辑不需要检查错误本身时，这很有用。"
  },
  {
    "id": 265,
    "question": "将错误包装为新错误时，哪个 Error 选项可以保留原始错误？",
    "options": [
      "new Error(message, { parent })",
      "new Error(message, { original })",
      "new Error(message, { cause })",
      "new Error(message, { from })"
    ],
    "correctIndex": 2,
    "explanation": "cause 选项把原始错误保存在新的 Error 实例上，可通过 error.cause 访问。当底层故障被转换为领域特定错误时，这能保留诊断链条。"
  },
  {
    "id": 266,
    "question": "定义一个继承 Error 的自定义错误类时，最重要的细节是什么？",
    "options": [
      "它必须恰好命名为 Error",
      "它应调用 super(message)，并通常设置 this.name 以便诊断信息易读",
      "它必须重写 toString，否则无法被抛出",
      "它必须用 const 而不是 class 声明"
    ],
    "correctIndex": 1,
    "explanation": "调用 super(message) 会初始化 message 和 stack 属性，设置 this.name 使日志和 instanceof 检查更易理解。任何对象都可以被抛出，因此不必重写 toString。"
  },
  {
    "id": 267,
    "question": "在 JavaScript 中，throw 语句可以抛出哪些值？",
    "options": [
      "只有 Error 对象",
      "只有字符串",
      "只有带 message 属性的对象",
      "任何值，不过推荐抛出 Error 对象"
    ],
    "correctIndex": 3,
    "explanation": "throw 表达式接受任何 JavaScript 值，包括原始值。推荐使用 Error 实例，因为它们自动带有 message，通常还带有堆栈跟踪。"
  },
  {
    "id": 268,
    "question": "没有附加 catch 处理程序的 Promise 拒绝会发生什么？",
    "options": [
      "浏览器报告未处理的 Promise 拒绝，但脚本继续执行",
      "整个页面立即停止渲染",
      "Promise 静默兑现为 undefined",
      "拒绝会自动重试三次"
    ],
    "correctIndex": 0,
    "explanation": "拒绝不会同步抛出，因此缺少处理程序时会通过 unhandledrejection 机制或控制台报告。与未捕获异常不同，它本身不会中断脚本其余部分的执行。"
  },
  {
    "id": 269,
    "question": "开发者工具打开时，debugger; 语句有什么效果？",
    "options": [
      "它向控制台输出一条警告并继续执行",
      "它抛出 DebuggerError",
      "它在该行暂停执行，以便你检查状态",
      "它禁用页面上后续的断点"
    ],
    "correctIndex": 2,
    "explanation": "当调试器已附加时，debugger 语句相当于一个编程设置的断点。如果没有调试工具，它不会产生可见效果。"
  },
  {
    "id": 270,
    "question": "在典型的前端构建中，转译和打包有什么区别？",
    "options": [
      "它们是压缩 CSS 的同义词",
      "转译会为较旧的运行时重写语法，而打包会把模块和资源合并为更少的文件",
      "转译负责合并文件，而打包负责把类型注解转换为运行时检查",
      "打包只在浏览器中运行，而转译只在服务器上运行"
    ],
    "correctIndex": 1,
    "explanation": "Babel 等转译器把较新的语法转换为较旧的目标语法，而 webpack 或 Vite 等打包器解析导入并打包模块以供发布。两者通常在构建时运行，而不是在浏览器中。"
  },
  {
    "id": 271,
    "question": "在典型的 JavaScript 引擎中，对象什么时候可以被垃圾回收？",
    "options": [
      "在引用它的变量离开作用域后立即回收，即使还存在其他引用",
      "正好闲置 30 秒之后",
      "当它无法再从任何根（如全局变量或活动调用栈）到达时",
      "仅在页面关闭时"
    ],
    "correctIndex": 2,
    "explanation": "引擎使用可达性而不是引用计数。当从全局对象或活动栈帧等根出发的引用链都无法到达某个对象时，它就可以被回收。"
  },
  {
    "id": 272,
    "question": "哪种模式会在长期运行的单页应用中造成内存泄漏？",
    "options": [
      "在循环中使用 let",
      "对小对象调用 JSON.parse",
      "对事件处理程序函数使用 const",
      "把已从文档中移除的脱离 DOM 节点继续保存在全局数组中"
    ],
    "correctIndex": 3,
    "explanation": "从文档中移除节点并不会释放它，只要应用代码仍持有引用。全局缓存和被遗忘的监听器是让脱离的子树保持存活的常见根。"
  },
  {
    "id": 273,
    "question": "在把元数据与 DOM 元素关联时，WeakMap 为什么有助于避免内存泄漏？",
    "options": [
      "它的键是弱引用的，因此当键对象在其他地方不可达时，对应条目可以被回收",
      "它会在固定超时后自动删除所有条目",
      "它只以字符串形式存储值",
      "为了安全起见，它完全阻止垃圾回收"
    ],
    "correctIndex": 0,
    "explanation": "WeakMap 的键不会让对象保持存活。当元素被移除且没有其他引用时，元素本身及其元数据条目都可以被自动回收。"
  },
  {
    "id": 274,
    "question": "浏览器动画循环中什么会导致布局抖动？",
    "options": [
      "连续两次读取同一元素的样式",
      "使用 CSS transform 来移动元素",
      "在循环中交替写入样式与读取 offsetHeight 等布局属性",
      "使用 requestAnimationFrame 而不是 setInterval"
    ],
    "correctIndex": 2,
    "explanation": "写入样式会使布局失效，而读取几何属性会迫使浏览器立即重新计算。在一帧内反复写后读会破坏批处理，并可能占用大部分帧时间。"
  },
  {
    "id": 275,
    "question": "事件处理中的防抖（debouncing）用于什么场景？",
    "options": [
      "每个动画帧最多运行一次处理程序",
      "把处理程序延迟到一连串事件停止一段设定时间后才执行一次",
      "把回调转换为 Promise",
      "移除事件的浏览器默认行为"
    ],
    "correctIndex": 1,
    "explanation": "防抖函数会在每次事件到来时重启计时器，只在事件暂停后才执行，非常适合搜索输入和窗口缩放处理。相比之下，节流（throttling）以稳定的最高频率运行。"
  },
  {
    "id": 276,
    "question": "为什么把不可信文本直接赋值给 element.innerHTML 很危险？",
    "options": [
      "对字符串它总是抛出 TypeError",
      "它比使用 textContent 慢，但除此之外是安全的",
      "它会自动把页面资源下载两次",
      "文本中的 script 元素或事件处理程序属性等标记可能被解析并执行"
    ],
    "correctIndex": 3,
    "explanation": "innerHTML 会把字符串解析为 HTML，因此攻击者控制的内容可以引入可执行的标记和属性。使用 textContent 或严格的净化器可以避免这种解析。"
  },
  {
    "id": 277,
    "question": "在会改变状态的表单中，反 CSRF 令牌的主要作用是什么？",
    "options": [
      "证明请求来自应用页面，因为第三方站点无法读取该令牌",
      "对传输中的表单数据进行加密",
      "让表单提交更快",
      "允许无需 CORS 的跨域请求"
    ],
    "correctIndex": 0,
    "explanation": "表单中包含并由服务器校验的每会话密钥可以防止外部站点伪造已认证的请求。传输加密是 TLS 的职责，而不是 CSRF 令牌的职责。"
  },
  {
    "id": 278,
    "question": "哪个 DOM 属性可以安全地插入用户提供的文本而不将其解析为 HTML？",
    "options": [
      "innerHTML",
      "outerHTML",
      "textContent",
      "insertAdjacentHTML"
    ],
    "correctIndex": 2,
    "explanation": "textContent 设置节点的文本内容，并把所有尖括号当作普通字符。基于 HTML 的替代属性会解析标记，可能引入不需要的元素或脚本。"
  },
  {
    "id": 279,
    "question": "与传统脚本相比，带 type=\"module\" 的 script 元素默认行为如何？",
    "options": [
      "它像没有 defer 的传统脚本一样同步运行并阻塞解析",
      "它是延迟执行的，在文档解析完成后运行，并有自己的模块作用域",
      "它在 Web Worker 中运行，而不是主线程",
      "它不能导入其他文件"
    ],
    "correctIndex": 1,
    "explanation": "模块脚本会自动延迟执行，并在文档解析完成后运行。它们还使用严格模式和独立作用域，并且可以通过静态或动态 import 导入其他模块。"
  },
  {
    "id": 280,
    "question": "在单元测试中，mock 或 stub 的主要作用是什么？",
    "options": [
      "彻底消除对集成测试的需求",
      "自动修复测试发现的缺陷",
      "让测试套件在生产环境而非开发环境中运行",
      "用受控的替代品替换依赖项，使该单元可以被隔离测试"
    ],
    "correctIndex": 3,
    "explanation": "mock 和 stub 消除了测试中的网络、时序和数据库等不确定因素，使测试只针对被测单元。仍然需要集成测试来验证真实的协作者能否协同工作。"
  },
  {
    "id": 281,
    "question": "这段代码会输出什么？\n\nconsole.log(1 + 2 + \"3\" + 4 + 5);",
    "options": [
      "12",
      "15",
      "3345",
      "33345"
    ],
    "correctIndex": 2,
    "explanation": "加法从左到右分组计算。1 + 2 等于 3，加上 \"3\" 得到 \"33\"，其余数字依次拼接为 \"3345\"。"
  },
  {
    "id": 282,
    "question": "这段代码会输出什么？\n\nconsole.log(\"5\" - 2 + \"3\");",
    "options": [
      "33",
      "5",
      "3",
      "233"
    ],
    "correctIndex": 0,
    "explanation": "减法会把 \"5\" 转换为 5，因此 \"5\" - 2 等于 3。再加上字符串 \"3\" 会把结果转回文本，得到 \"33\"。"
  },
  {
    "id": 283,
    "question": "这段代码会输出什么？\n\nconsole.log([] + {});",
    "options": [
      "[object Object]0",
      "[object Object]",
      "0",
      "{}"
    ],
    "correctIndex": 1,
    "explanation": "数组会转换为空字符串，对象会转换为 \"[object Object]\"。两者相加得到 \"[object Object]\"。"
  },
  {
    "id": 284,
    "question": "这段代码会输出什么？\n\nconsole.log(typeof [], typeof NaN, typeof /x/);",
    "options": [
      "object function object",
      "object number function",
      "function number object",
      "object number object"
    ],
    "correctIndex": 3,
    "explanation": "typeof [] 是 \"object\"，typeof NaN 是 \"number\"（尽管它表示非数值），typeof /x/ 是 \"object\"。"
  },
  {
    "id": 285,
    "question": "这段代码会输出什么？\n\nconsole.log(NaN === NaN, Object.is(NaN, NaN));",
    "options": [
      "true true",
      "false false",
      "false true",
      "true false"
    ],
    "correctIndex": 2,
    "explanation": "NaN 永远不会与自身严格相等。Object.is 则认为 NaN 等于 NaN。"
  },
  {
    "id": 286,
    "question": "这段代码会输出什么？\n\nconsole.log(\"0\" == false, \"\" == 0, \"0\" == 0);",
    "options": [
      "true true true",
      "true false true",
      "false true true",
      "false false false"
    ],
    "correctIndex": 0,
    "explanation": "宽松相等会把这些比较中的字符串和布尔值转换为数字。三次比较最终都是 0 与 0 相比。"
  },
  {
    "id": 287,
    "question": "这段代码会输出什么？\n\nconsole.log(null == 0, null >= 0, null > 0);",
    "options": [
      "true true false",
      "false true false",
      "false false true",
      "true false true"
    ],
    "correctIndex": 1,
    "explanation": "null == 0 为 false，因为 null 只与 undefined 宽松相等。关系比较会把 null 转换为 0，因此 null >= 0 为 true，而 null > 0 为 false。"
  },
  {
    "id": 288,
    "question": "这段代码会输出什么？\n\nconsole.log(undefined == null, undefined == 0, null == 0);",
    "options": [
      "false false true",
      "true true false",
      "false true false",
      "true false false"
    ],
    "correctIndex": 3,
    "explanation": "undefined 和 null 彼此宽松相等，但不与其他原始值相等。这里两者都不等于 0，所以结果是 true、false、false。"
  },
  {
    "id": 289,
    "question": "这段代码会输出什么？\n\nconsole.log(\"\" == false, [] == false, [0] == false);",
    "options": [
      "true false true",
      "false true true",
      "true true true",
      "false false false"
    ],
    "correctIndex": 2,
    "explanation": "宽松相等会把空字符串转换为 0。[] 和 [0] 都会先转成字符串，再转成数字，因此每次比较都是 0 == false。"
  },
  {
    "id": 290,
    "question": "这段代码会输出什么？\n\nconsole.log([0] == false, [1] == true, [\"1\"] == 2);",
    "options": [
      "true true false",
      "false true false",
      "true false true",
      "false false true"
    ],
    "correctIndex": 0,
    "explanation": "数组在宽松相等前会先转换为字符串。\"0\" 转为 0，\"1\" 转为 1，而 true 转为 1，2 与 1 不匹配。"
  },
  {
    "id": 291,
    "question": "这段代码会输出什么？\n\nconsole.log(JSON.stringify(\" \" + null + undefined + NaN));",
    "options": [
      "\"nullundefinedNaN\"",
      "\" nullundefinedNaN\"",
      "\" nullundefinedNaN3\"",
      "\"undefinedNaN\""
    ],
    "correctIndex": 1,
    "explanation": "一旦出现第一个字符串操作数，后续操作数都会按文本拼接。null、undefined 和 NaN 变成它们的字符串形式，JSON.stringify 让开头的空格可见。"
  },
  {
    "id": 292,
    "question": "这段代码会输出什么？\n\nconsole.log(3 * \"2\" - 1, \"3\" / \"1\", \"2\" ** 3);",
    "options": [
      "5 3 6",
      "3 3 8",
      "5 1 8",
      "5 3 8"
    ],
    "correctIndex": 3,
    "explanation": "乘法、除法和幂运算会把数字字符串转换为数字。结果分别是 6 - 1、3 / 1 和 2 的三次方。"
  },
  {
    "id": 293,
    "question": "这段代码会输出什么？\n\nconsole.log(5 % \"2\", -5 % 2, 5 % -2);",
    "options": [
      "1 1 -1",
      "1 -1 -1",
      "1 -1 1",
      "-1 -1 1"
    ],
    "correctIndex": 2,
    "explanation": "字符串会转换为数字。JavaScript 在余数中保留被除数的符号，因此 -5 % 2 是 -1，5 % -2 是 1。"
  },
  {
    "id": 294,
    "question": "这段代码会输出什么？\n\nconsole.log(+\"3\", +\"\", +\"abc\", -\"3\");",
    "options": [
      "3 0 NaN -3",
      "3 NaN NaN -3",
      "3 0 0 -3",
      "NaN 0 NaN 3"
    ],
    "correctIndex": 0,
    "explanation": "一元加号会转换为数字，因此 \"3\" 变成 3，\"\" 变成 0。\"abc\" 变成 NaN，对 \"3\" 使用一元减号得到 -3。"
  },
  {
    "id": 295,
    "question": "这段代码会输出什么？\n\nconsole.log([] && {} ? \"truthy\" : \"falsy\");",
    "options": [
      "falsy",
      "truthy",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "数组和普通对象即使为空也是真值。&& 表达式得到该对象，三元运算符将其视为 true。"
  },
  {
    "id": 296,
    "question": "这段代码会输出什么？\n\nconsole.log(Boolean(\"false\"), Boolean(0), Boolean([]));",
    "options": [
      "false false true",
      "true true false",
      "false true true",
      "true false true"
    ],
    "correctIndex": 3,
    "explanation": "非空字符串和对象都是真值，而数字 0 是假值。Boolean 依次返回 true、false、true。"
  },
  {
    "id": 297,
    "question": "这段代码会输出什么？\n\nlet x = 0;\nconsole.log(x && 5, x || 7, x ?? 7);",
    "options": [
      "5 7 7",
      "0 7 7",
      "0 7 0",
      "0 5 0"
    ],
    "correctIndex": 2,
    "explanation": "0 是假值，所以 && 返回 0，|| 返回 7。空值合并只检查 null 或 undefined，因此返回 0。"
  },
  {
    "id": 298,
    "question": "这段代码会输出什么？\n\nconsole.log(JSON.stringify([null ?? \"d\", undefined ?? \"d\", 0 ?? \"d\", \"\" ?? \"d\"]));",
    "options": [
      "[\"d\",\"d\",0,\"\"]",
      "[\"d\",\"d\",\"d\",\"d\"]",
      "[0,0,0,\"\"]",
      "[\"d\",\"d\",0,\"d\"]"
    ],
    "correctIndex": 0,
    "explanation": "空值合并只替换 null 和 undefined。0 和空字符串会被保留，JSON.stringify 将它们清晰地显示出来。"
  },
  {
    "id": 299,
    "question": "这段代码会输出什么？\n\nconsole.log(1 || 2, 0 || 2, null || 3, \"\" || 4);",
    "options": [
      "2 2 3 4",
      "1 2 3 4",
      "1 2 3 3",
      "1 0 null 4"
    ],
    "correctIndex": 1,
    "explanation": "逻辑或返回第一个真值操作数。这里只有 0、null 和空字符串需要回退值。"
  },
  {
    "id": 300,
    "question": "这段代码会输出什么？\n\nlet x = 0;\nconsole.log(x || 10, x ?? 10);",
    "options": [
      "0 0",
      "10 10",
      "0 10",
      "10 0"
    ],
    "correctIndex": 3,
    "explanation": "假值 0 使逻辑或选择 10。空值合并不把 0 视为缺失，因此保留 0。"
  },
  {
    "id": 301,
    "question": "这段代码会输出什么？\n\nconsole.log(a);\nvar a = 2;\nconsole.log(a);",
    "options": [
      "undefined 2",
      "ReferenceError",
      "2 2",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "var 声明会被提升并在执行前初始化为 undefined。赋值为 2 发生在第二次输出之前。"
  },
  {
    "id": 302,
    "question": "这段代码会输出什么？\n\nconsole.log(f());\nfunction f() { return 3; }",
    "options": [
      "undefined",
      "ReferenceError",
      "3",
      "9"
    ],
    "correctIndex": 2,
    "explanation": "函数声明会连同函数体一起被提升。在文本定义之前调用 f 仍会返回 3。"
  },
  {
    "id": 303,
    "question": "这段代码会输出什么？\n\nconsole.log(typeof g);\nvar g = function () {};\nconsole.log(typeof g);",
    "options": [
      "function function",
      "undefined function",
      "undefined undefined",
      "ReferenceError function"
    ],
    "correctIndex": 1,
    "explanation": "var 声明被提升为 undefined，而赋值的函数值不会被提升。赋值之后，typeof g 是 \"function\"。"
  },
  {
    "id": 304,
    "question": "这段代码会输出什么？\n\nfunction demo() {\n  console.log(typeof f);\n  var f = 1;\n  function f() {}\n  console.log(f);\n}\ndemo();",
    "options": [
      "undefined 1",
      "function function",
      "1 1",
      "function 1"
    ],
    "correctIndex": 3,
    "explanation": "在 demo 内部，函数声明被提升并初始化，所以第一次输出看到的是一个函数。之后的赋值把同一个绑定改为 1。"
  },
  {
    "id": 305,
    "question": "会报告什么错误？\n\ntry {\n  console.log(x);\n  let x = 1;\n} catch (e) {\n  console.log(e.name);\n}",
    "options": [
      "TypeError",
      "SyntaxError",
      "ReferenceError",
      "RangeError"
    ],
    "correctIndex": 2,
    "explanation": "let 绑定在进入代码块时创建，但直到声明语句执行前都保持未初始化。先读取它会抛出 ReferenceError，catch 会输出其名称。"
  },
  {
    "id": 306,
    "question": "这段代码会输出什么？\n\nlet x = 1;\ntry {\n  { console.log(x); let x = 2; }\n} catch (e) {\n  console.log(e.name, x);\n}",
    "options": [
      "ReferenceError 1",
      "1 2",
      "ReferenceError 2",
      "SyntaxError 1"
    ],
    "correctIndex": 0,
    "explanation": "内部的 let x 在整个代码块中遮蔽外部 x，在第一次输出时仍处于暂时性死区。catch 输出 ReferenceError，随后输出未改变的外部值 1。"
  },
  {
    "id": 307,
    "question": "这段代码会输出什么？\n\nvar x = 1;\n{ let x = 2; console.log(x); }\nconsole.log(x);",
    "options": [
      "1 2",
      "2 1",
      "2 2",
      "SyntaxError"
    ],
    "correctIndex": 1,
    "explanation": "块级作用域的 let x 与函数作用域的 var x 彼此独立。内部输出 2，外部仍输出 1。"
  },
  {
    "id": 308,
    "question": "这段代码会输出什么？\n\nconst fs = [];\nfor (var i = 0; i < 3; i++) fs.push(() => i);\nconsole.log(fs[0](), fs[1](), fs[2]());",
    "options": [
      "0 1 2",
      "1 2 3",
      "0 0 0",
      "3 3 3"
    ],
    "correctIndex": 3,
    "explanation": "所有箭头函数都闭包捕获同一个 var 绑定。循环结束后该绑定为 3，因此每次调用都输出 3。"
  },
  {
    "id": 309,
    "question": "这段代码会输出什么？\n\nconst fs = [];\nfor (let i = 0; i < 3; i++) fs.push(() => i);\nconsole.log(JSON.stringify(fs.map(f => f())));",
    "options": [
      "[3,3,3]",
      "[0,0,0]",
      "[0,1,2]",
      "[1,2,3]"
    ],
    "correctIndex": 2,
    "explanation": "每次使用 let 的循环迭代都会创建一个新的绑定供箭头函数捕获。对这些函数求值得到 0、1、2，JSON.stringify 去掉了空格。"
  },
  {
    "id": 310,
    "question": "这段代码会输出什么？\n\nconst obj = {\n  x: 1,\n  f: function () { \"use strict\"; return this && this.x; }\n};\nconst g = obj.f;\nconsole.log(obj.f(), g());",
    "options": [
      "1 undefined",
      "1 1",
      "undefined 1",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "严格模式函数先作为方法调用，因此 this 是 obj，this && this.x 为 1。提取后直接调用时 this 为 undefined，守卫表达式返回 undefined。"
  },
  {
    "id": 311,
    "question": "这段代码会输出什么？\n\nfunction f() { \"use strict\"; return this === undefined; }\nconsole.log(f());",
    "options": [
      "false",
      "true",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "严格模式指令使普通函数调用中的 this 为 undefined。因此与 undefined 的比较返回 true。"
  },
  {
    "id": 312,
    "question": "这段代码会输出什么？\n\nconst obj = { x: 2, f() { return this.x; } };\nconst nested = { x: 5, f: obj.f };\nconsole.log(nested.f(), obj.f.call({ x: 9 }));",
    "options": [
      "2 9",
      "5 2",
      "2 5",
      "5 9"
    ],
    "correctIndex": 3,
    "explanation": "nested.f 作为 nested 的方法调用，所以 this.x 是 5。call 显式把第二次调用的 this 设为 x 为 9 的对象。"
  },
  {
    "id": 313,
    "question": "这段代码会输出什么？\n\nlet x = 1;\nswitch (x) {\n  case 1: console.log(\"a\");\n  case 2: console.log(\"b\"); break;\n  default: console.log(\"c\");\n}",
    "options": [
      "a",
      "a b c",
      "a b",
      "b"
    ],
    "correctIndex": 2,
    "explanation": "case 1 匹配并输出 a。case 2 之前没有 break，执行会继续穿透，在 break 前输出 b。"
  },
  {
    "id": 314,
    "question": "这段代码会输出什么？\n\nlet x = 3;\nswitch (x) {\n  case 1: console.log(\"a\"); break;\n  case 3: console.log(\"c\");\n  case 4: console.log(\"d\"); break;\n  default: console.log(\"z\");\n}",
    "options": [
      "c d",
      "c",
      "c d z",
      "z"
    ],
    "correctIndex": 0,
    "explanation": "case 3 匹配并输出 c。由于没有 break，它会继续执行 case 4，输出 d，然后在 break 处停止。"
  },
  {
    "id": 315,
    "question": "这段代码会输出什么？\n\nswitch (\"1\") {\n  case 1: console.log(\"number\"); break;\n  default: console.log(\"other\");\n}",
    "options": [
      "number",
      "other",
      "number other",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "switch 比较使用严格相等。字符串 \"1\" 与数字 1 不匹配，因此执行 default 分支。"
  },
  {
    "id": 316,
    "question": "这段代码会输出什么？\n\nconsole.log((1, 2, 3));",
    "options": [
      "1",
      "2",
      "123",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "逗号运算符会求值每个操作数并返回最后一个。括号中的表达式因此求值为 3。"
  },
  {
    "id": 317,
    "question": "这段代码会输出什么？\n\nlet x = 0;\nconsole.log((x++, x + 1, x));",
    "options": [
      "0",
      "2",
      "1",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "x++ 把 x 增加到 1，同时返回旧值，而旧值在这里被丢弃。中间的 x + 1 也被丢弃，最终的 x 是 1。"
  },
  {
    "id": 318,
    "question": "这段代码会输出什么？\n\nfor (let i = 0, j = 5; i < j; i++, j--) console.log(i + j);",
    "options": [
      "5 5 5",
      "5 5",
      "0 5 1 4",
      "4 4 4"
    ],
    "correctIndex": 0,
    "explanation": "for 的更新子句使用逗号运算符同时递增 i 和递减 j。从 0 和 5 开始，三次迭代中它们的和始终为 5。"
  },
  {
    "id": 319,
    "question": "这段代码会输出什么？\n\nconsole.log(2 + true, 2 + false, true + true);",
    "options": [
      "2 2 2",
      "3 2 2",
      "3 2 1",
      "true false 2"
    ],
    "correctIndex": 1,
    "explanation": "当 + 的某个操作数是布尔值时，布尔值会转换为数字。三个和分别是 3、2、2。"
  },
  {
    "id": 320,
    "question": "这段代码会输出什么？\n\nconsole.log(\"3\" * \"2\" + \"1\");",
    "options": [
      "6",
      "7",
      "61",
      "321"
    ],
    "correctIndex": 2,
    "explanation": "乘法把两个字符串都转换为数字，得到 6。再加上字符串 \"1\" 会进行拼接，而不是数值相加。"
  },
  {
    "id": 321,
    "question": "这段代码会输出什么？\n\nconsole.log(1 < 2 < 3, 3 < 2 < 1);",
    "options": [
      "true false",
      "false true",
      "false false",
      "true true"
    ],
    "correctIndex": 3,
    "explanation": "第一次比较变成 true < 3，即 1 < 3。第二次变成 false < 1，即 0 < 1，所以两个结果都是 true。"
  },
  {
    "id": 322,
    "question": "这段代码会输出什么？\n\nconsole.log(\"b\" > \"a\", \"10\" > \"9\", \"10\" > 9);",
    "options": [
      "true false true",
      "true true true",
      "false false true",
      "true false false"
    ],
    "correctIndex": 0,
    "explanation": "当两个操作数都是字符串时，比较按字典序进行，因此 \"10\" 小于 \"9\"。当一个操作数是数字时，数值比较使 \"10\" 大于 9。"
  },
  {
    "id": 323,
    "question": "这段代码会输出什么？\n\nconsole.log({} + 1, 1 + {});",
    "options": [
      "1[object Object] [object Object]1",
      "[object Object]1 1[object Object]",
      "[object Object] [object Object]",
      "11"
    ],
    "correctIndex": 1,
    "explanation": "在参数位置，{} 是对象字面量，其原始字符串为 \"[object Object]\"。在它之前或之后加 1 只改变这段文本出现的位置。"
  },
  {
    "id": 324,
    "question": "这段代码会输出什么？\n\nconsole.log(typeof (function () {}), typeof (class C {}), typeof Symbol(\"x\"), typeof 1n);",
    "options": [
      "function object symbol bigint",
      "function function symbol number",
      "function function symbol bigint",
      "object function symbol bigint"
    ],
    "correctIndex": 2,
    "explanation": "函数表达式、类、Symbol 值和 BigInt 值的 typeof 结果分别是 function、function、symbol 和 bigint。"
  },
  {
    "id": 325,
    "question": "这段代码会输出什么？\n\nconsole.log(typeof NaN, typeof Infinity, typeof -Infinity);",
    "options": [
      "string number number",
      "number string number",
      "number number string",
      "number number number"
    ],
    "correctIndex": 3,
    "explanation": "NaN、Infinity 和 -Infinity 都是 Number 类型的值。它们的 typeof 结果是 \"number\"，即使 NaN 表示非数值。"
  },
  {
    "id": 326,
    "question": "这段代码会输出什么？\n\nconsole.log(void 0, void \"x\", typeof void 0);",
    "options": [
      "undefined undefined undefined",
      "undefined x undefined",
      "undefined undefined string",
      "0 x undefined"
    ],
    "correctIndex": 0,
    "explanation": "void 会求值其操作数并始终产生 undefined。typeof void 0 也是 undefined，因此三个参数都输出 undefined。"
  },
  {
    "id": 327,
    "question": "这段代码会输出什么？\n\nconsole.log(+[], +[1], +[1, 2], +\"\");",
    "options": [
      "0 1 0 NaN",
      "0 1 NaN 0",
      "NaN 1 NaN 0",
      "0 NaN NaN 0"
    ],
    "correctIndex": 1,
    "explanation": "一元加号使用数字转换。空数组变成 \"\" 再变成 0，[1] 变成 1，[1, 2] 变成 \"1,2\" 即 NaN，空字符串变成 0。"
  },
  {
    "id": 328,
    "question": "这段代码会输出什么？\n\nconsole.log(!\"\", !0, !1, ![], !!{});",
    "options": [
      "false false true true false",
      "true true false true false",
      "true true false false true",
      "true true false false false"
    ],
    "correctIndex": 2,
    "explanation": "逻辑非返回布尔值并依据真值判断。空字符串和 0 是假值，1、数组和对象是真值，因此对对象双重非运算为 true。"
  },
  {
    "id": 329,
    "question": "这段代码会输出什么？\n\nconsole.log((null ?? 0) || 5, (0 ?? 1) || 2);",
    "options": [
      "0 2",
      "5 1",
      "0 1",
      "5 2"
    ],
    "correctIndex": 3,
    "explanation": "第一次空值合并把 null 变成 0，随后或运算把这个 0 替换为 5。第二组中 0 不是空值，因此空值合并保留 0，或运算再选择 2。"
  },
  {
    "id": 330,
    "question": "这段代码会输出什么？\n\nconsole.log(typeof (0, function () {}), (0, 1, 2));",
    "options": [
      "function 2",
      "function 0",
      "object 2",
      "function 1"
    ],
    "correctIndex": 0,
    "explanation": "typeof (0, function () {}) 对最后一个逗号操作数（一个函数）应用 typeof。第二个括号中的逗号表达式同样返回其最后一个操作数 2。"
  },
  {
    "id": 331,
    "question": "输出是什么？\n\nconst a = [1, , 3];\nconst r = a.map(x => x * 2);\nconsole.log(JSON.stringify(r));",
    "options": [
      "[2,NaN,6]",
      "[2,null,6]",
      "[2,undefined,6]",
      "[2,0,6]"
    ],
    "correctIndex": 1,
    "explanation": "map 会跳过空位并在结果中保留该空位，因此回调函数只对 1 和 3 运行。JSON.stringify 将稀疏空位渲染为 null，得到 [2,null,6]。"
  },
  {
    "id": 332,
    "question": "输出是什么？\n\nconsole.log(JSON.stringify([NaN, 0, -1, 2].filter(Boolean)));",
    "options": [
      "[NaN,-1,2]",
      "[0,-1,2]",
      "[-1,2]",
      "[NaN,0,-1,2]"
    ],
    "correctIndex": 2,
    "explanation": "filter 保留回调结果为真值（truthy）的值。Boolean 将 NaN 和 0 转换为 false，而 -1 和 2 是真值。"
  },
  {
    "id": 333,
    "question": "输出或抛出什么？\n\nconst r = [].reduce((a, b) => a + b);\nconsole.log(r);",
    "options": [
      "TypeError",
      "undefined",
      "0",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "当数组为空、无法调用回调时，reduce 需要提供初始值。没有初始值，它会在 console.log 执行之前抛出 TypeError。"
  },
  {
    "id": 334,
    "question": "输出是什么？\n\nconsole.log([].reduce((a, b) => a + b, 5));",
    "options": [
      "undefined",
      "5",
      "0",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "有了初始值，reduce 就可以处理空数组。回调不会运行，因此初始值 5 原样返回。"
  },
  {
    "id": 335,
    "question": "输出是什么？\n\nconsole.log(JSON.stringify({ every: [].every(Boolean), some: [].some(Boolean) }));",
    "options": [
      "{\"every\":false,\"some\":false}",
      "{\"every\":false,\"some\":true}",
      "{\"every\":true,\"some\":false}",
      "{\"every\":true,\"some\":true}"
    ],
    "correctIndex": 2,
    "explanation": "对于空数组，every 返回 true，因为没有任何元素未通过测试。some 返回 false，因为没有任何元素通过测试。"
  },
  {
    "id": 336,
    "question": "输出是什么？\n\nconsole.log([NaN].find(x => x === NaN));",
    "options": [
      "NaN",
      "0",
      "null",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "find 返回第一个使回调结果为真值的元素。NaN 永远不会严格等于自身，因此没有元素匹配，find 返回 undefined。"
  },
  {
    "id": 337,
    "question": "输出是什么？\n\nconsole.log([1, NaN, 3].findIndex(Number.isNaN));",
    "options": [
      "1",
      "-1",
      "0",
      "2"
    ],
    "correctIndex": 0,
    "explanation": "findIndex 会把值、索引和数组传给回调。Number.isNaN 只使用第一个参数，在索引 1 处找到 NaN，并返回该索引。"
  },
  {
    "id": 338,
    "question": "输出是什么？\n\nconsole.log(JSON.stringify([1, [2, [3]]].flat()));",
    "options": [
      "[1,2,3]",
      "[1,2,[3]]",
      "[1,[2,[3]]]",
      "[1,[2,3]]"
    ],
    "correctIndex": 1,
    "explanation": "不传深度参数时，flat 只展开一层。内部数组 [3] 仍然存在，因为它深达两层。"
  },
  {
    "id": 339,
    "question": "输出是什么？\n\nconsole.log(JSON.stringify([1, [2, [3, [4]]]].flat(Infinity)));",
    "options": [
      "[1,2,[3,[4]]]",
      "[1,2,3,[4]]",
      "[1,2,3,4]",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "flat 接受 Infinity 作为深度，并递归移除所有嵌套的数组层。展开后的值是 1、2、3 和 4。"
  },
  {
    "id": 340,
    "question": "输出是什么？\n\nconsole.log(JSON.stringify([10, 2, 1].sort()));",
    "options": [
      "[1,2,10]",
      "[10,1,2]",
      "[2,1,10]",
      "[1,10,2]"
    ],
    "correctIndex": 3,
    "explanation": "不带比较器时，sort 会把元素转换为字符串并按字典序排序。按字符串顺序，10 位于 1 和 2 之间。"
  },
  {
    "id": 341,
    "question": "输出是什么？\n\nconst a = [3, 1, 2];\nconst r = a.sort((x, y) => x - y);\nconsole.log(JSON.stringify({ same: a === r, a }));",
    "options": [
      "{\"same\":true,\"a\":[1,2,3]}",
      "{\"same\":false,\"a\":[1,2,3]}",
      "{\"same\":true,\"a\":[3,1,2]}",
      "{\"same\":false,\"a\":[3,1,2]}"
    ],
    "correctIndex": 0,
    "explanation": "sort 会修改原数组并返回同一个数组对象。数值比较器将这些值排列为 1、2、3。"
  },
  {
    "id": 342,
    "question": "输出是什么？\n\nconst a = [1, 2, 3];\nconst b = a.slice(1);\nb.push(9);\nconsole.log(JSON.stringify({ a, b }));",
    "options": [
      "{\"a\":[1,2,3,9],\"b\":[2,3,9]}",
      "{\"a\":[1,2,3],\"b\":[2,3,9]}",
      "{\"a\":[1,2,3],\"b\":[1,2,3,9]}",
      "{\"a\":[2,3,9],\"b\":[2,3,9]}"
    ],
    "correctIndex": 1,
    "explanation": "slice 返回一个包含从索引 1 开始的元素的新数组。向 b 中 push 不会改变 a。"
  },
  {
    "id": 343,
    "question": "输出是什么？\n\nconst a = [1, 2, 3, 4];\nconst r = a.splice(1, 2, 9);\nconsole.log(JSON.stringify({ a, r }));",
    "options": [
      "{\"a\":[1,9,4],\"r\":[1,2]}",
      "{\"a\":[1,2,9,4],\"r\":[2,3]}",
      "{\"a\":[1,9,4],\"r\":[2,3]}",
      "{\"a\":[1,2,3,4],\"r\":[9]}"
    ],
    "correctIndex": 2,
    "explanation": "splice 从索引 1 开始移除两个元素，并在其位置插入 9。它返回被移除的元素 [2,3]，并修改 a。"
  },
  {
    "id": 344,
    "question": "输出是什么？\n\nconst a = [1, 2, 3];\nconst r = a.splice(-1, 1);\nconsole.log(JSON.stringify({ a, r }));",
    "options": [
      "{\"a\":[1,2,3],\"r\":[3]}",
      "{\"a\":[1],\"r\":[2,3]}",
      "{\"a\":[1,2],\"r\":[2]}",
      "{\"a\":[1,2],\"r\":[3]}"
    ],
    "correctIndex": 3,
    "explanation": "负数的起始位置从末尾开始计数，因此 -1 指向最后一个元素。splice 移除 3，返回 [3]，并使 a 保持为 [1,2]。"
  },
  {
    "id": 345,
    "question": "输出是什么？\n\nconst a = [1, 2, 3];\nconst r = a.reverse();\nconsole.log(JSON.stringify({ same: a === r, first: a[0] }));",
    "options": [
      "{\"same\":true,\"first\":3}",
      "{\"same\":false,\"first\":3}",
      "{\"same\":true,\"first\":1}",
      "{\"same\":false,\"first\":1}"
    ],
    "correctIndex": 0,
    "explanation": "reverse 会修改原数组并返回同一个数组引用。反转后，第一个元素是 3。"
  },
  {
    "id": 346,
    "question": "输出是什么？\n\nconst a = [1];\nconst b = a.concat([2]);\nconsole.log(JSON.stringify({ a, b }));",
    "options": [
      "{\"a\":[1,2],\"b\":[1,2]}",
      "{\"a\":[1],\"b\":[1,2]}",
      "{\"a\":[1],\"b\":[2]}",
      "{\"a\":[2],\"b\":[1,2]}"
    ],
    "correctIndex": 1,
    "explanation": "concat 返回一个新数组，不会修改原数组。新数组包含 a 的元素，后接 2。"
  },
  {
    "id": 347,
    "question": "输出是什么？\n\nconst obj = { x: 0 };\nconst a = Array(3).fill(obj);\na[0].x = 1;\nconsole.log(JSON.stringify(a));",
    "options": [
      "[{\"x\":1},{\"x\":0},{\"x\":0}]",
      "[{\"x\":1},{\"x\":1},{\"x\":0}]",
      "[{\"x\":1},{\"x\":1},{\"x\":1}]",
      "[{\"x\":0},{\"x\":0},{\"x\":0}]"
    ],
    "correctIndex": 2,
    "explanation": "fill 重复的是同一个值，而该值是一个对象引用。通过 a[0] 进行的修改在每个位置都可见。"
  },
  {
    "id": 348,
    "question": "输出是什么？\n\nconsole.log(JSON.stringify(Array.from({ length: 3 }, (_, i) => i * 2)));",
    "options": [
      "[0,1,2]",
      "[1,2,3]",
      "[2,4,6]",
      "[0,2,4]"
    ],
    "correctIndex": 3,
    "explanation": "Array.from 将类数组对象转换为三个 undefined 值并逐一映射。索引参数产生 0、2 和 4。"
  },
  {
    "id": 349,
    "question": "输出是什么？\n\nconsole.log(JSON.stringify({ of: Array.of(3).length, ctor: Array(3).length }));",
    "options": [
      "{\"of\":1,\"ctor\":3}",
      "{\"of\":3,\"ctor\":3}",
      "{\"of\":1,\"ctor\":1}",
      "{\"of\":0,\"ctor\":3}"
    ],
    "correctIndex": 0,
    "explanation": "Array.of 将其参数视为元素，因此只创建一个元素。而传入一个数字时，Array 构造函数将其作为长度。"
  },
  {
    "id": 350,
    "question": "输出是什么？\n\nconsole.log(JSON.stringify([1, 2, 3, 4, 5].copyWithin(0, 3)));",
    "options": [
      "[1,2,3,4,5]",
      "[4,5,3,4,5]",
      "[3,4,5,4,5]",
      "[4,5,1,2,3]"
    ],
    "correctIndex": 1,
    "explanation": "copyWithin 将索引 3 到末尾的元素复制到位置 0。值 4 和 5 覆盖了前两个位置，并返回修改后的数组。"
  },
  {
    "id": 351,
    "question": "输出是什么？\n\nconsole.log([NaN].includes(NaN));",
    "options": [
      "false",
      "0",
      "true",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "includes 使用 SameValueZero 算法，该算法认为 NaN 等于 NaN。因此搜索找到了该元素。"
  },
  {
    "id": 352,
    "question": "输出是什么？\n\nconsole.log([NaN].indexOf(NaN));",
    "options": [
      "0",
      "1",
      "NaN",
      "-1"
    ],
    "correctIndex": 3,
    "explanation": "indexOf 使用严格相等，而 NaN 不严格等于自身。没有找到匹配项，因此返回 -1。"
  },
  {
    "id": 353,
    "question": "输出是什么？\n\nconst a = [1];\nconst b = a;\nb.push(2);\nconsole.log(a.length);",
    "options": [
      "2",
      "1",
      "3",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "赋值复制的是数组引用，而不是数组内容。两个变量指向同一个数组，因此 push 会改变 a 所看到的内容。"
  },
  {
    "id": 354,
    "question": "输出是什么？\n\nconst a = [{ n: 1 }];\nconst b = [...a];\nb[0].n = 2;\nconsole.log(a[0].n);",
    "options": [
      "1",
      "2",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "数组展开会创建一个新的外层数组，但复制的是嵌套引用。索引 0 处的对象被共享，因此修改 n 会通过 a 体现出来。"
  },
  {
    "id": 355,
    "question": "输出是什么？\n\nconsole.log(JSON.stringify([...\"abc\"]));",
    "options": [
      "[\"abc\"]",
      "[\"a,b,c\"]",
      "[\"a\",\"b\",\"c\"]",
      "[3]"
    ],
    "correctIndex": 2,
    "explanation": "字符串是可迭代的，因此数组展开会将其展开为单个字符。JSON.stringify 显示三个字符字符串。"
  },
  {
    "id": 356,
    "question": "输出是什么？\n\nconst [first, ...rest] = [1, 2, 3];\nconsole.log(JSON.stringify({ first, rest }));",
    "options": [
      "{\"first\":1,\"rest\":[3]}",
      "{\"first\":[1],\"rest\":[2,3]}",
      "{\"first\":1,\"rest\":[]}",
      "{\"first\":1,\"rest\":[2,3]}"
    ],
    "correctIndex": 3,
    "explanation": "数组解构将第一个元素赋给 first。剩余模式（rest）将所有剩余元素收集到一个新数组中。"
  },
  {
    "id": 357,
    "question": "输出是什么？\n\nconst { a = 1, b = 2 } = { a: undefined, b: null };\nconsole.log(JSON.stringify({ a, b }));",
    "options": [
      "{\"a\":1,\"b\":null}",
      "{\"a\":1,\"b\":2}",
      "{\"a\":undefined,\"b\":null}",
      "{\"a\":undefined,\"b\":2}"
    ],
    "correctIndex": 0,
    "explanation": "解构默认值仅在属性为 undefined 时生效。null 不是 undefined，因此被保留。"
  },
  {
    "id": 358,
    "question": "输出是什么？\n\nconst { n: value } = { n: 7 };\nconsole.log(value);",
    "options": [
      "undefined",
      "7",
      "n",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "解构模式读取属性 n，但将其绑定到本地名称 value。打印出的值是 7。"
  },
  {
    "id": 359,
    "question": "输出是什么？\n\nconst { user: { name = \"guest\" } = {} } = {};\nconsole.log(name);",
    "options": [
      "undefined",
      "null",
      "guest",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "user 属性缺失，因此使用嵌套默认值 {}。从该空对象解构 name 时，再应用 guest 默认值。"
  },
  {
    "id": 360,
    "question": "输出是什么？\n\nconst k = \"id\";\nconst o = { [k]: 1, k: 2 };\nconsole.log(JSON.stringify(o));",
    "options": [
      "{\"k\":1,\"k\":2}",
      "{\"id\":1,\"id\":2}",
      "{\"k\":2,\"id\":1}",
      "{\"id\":1,\"k\":2}"
    ],
    "correctIndex": 3,
    "explanation": "带方括号的键使用 k 的值作为属性名，即 id。不带方括号的 k 属性名就是字面的 k。"
  },
  {
    "id": 361,
    "question": "输出是什么？\n\nconst o = { b: 1, 2: \"two\", 1: \"one\", a: 3 };\nconsole.log(Object.keys(o).join(\",\"));",
    "options": [
      "1,2,b,a",
      "b,2,1,a",
      "2,1,b,a",
      "b,1,2,a"
    ],
    "correctIndex": 0,
    "explanation": "类似整数的键首先按数字升序列出。字符串键随后按插入顺序排列，得到 b 然后是 a。"
  },
  {
    "id": 362,
    "question": "输出是什么？\n\nconsole.log(Object.values({ a: 1, b: 2 }).reduce((s, n) => s + n, 0));",
    "options": [
      "0",
      "3",
      "NaN",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Object.values 按与 Object.keys 相同的属性顺序返回 [1,2]。reduce 将这些数字加到初始值 0 上。"
  },
  {
    "id": 363,
    "question": "输出是什么？\n\nconsole.log(JSON.stringify(Object.entries({ a: 1, b: 2 })));",
    "options": [
      "{\"a\":1,\"b\":2}",
      "[\"a\",\"b\"]",
      "[[\"a\",1],[\"b\",2]]",
      "[1,2]"
    ],
    "correctIndex": 2,
    "explanation": "Object.entries 返回键值对的数组。每一对都是包含两个元素的数组，因此 JSON.stringify 显示嵌套数组。"
  },
  {
    "id": 364,
    "question": "输出是什么？\n\nconsole.log(JSON.stringify(Object.fromEntries([[\"a\", 1], [\"b\", 2]])));",
    "options": [
      "[[\"a\",1],[\"b\",2]]",
      "[\"a\",\"b\"]",
      "[1,2]",
      "{\"a\":1,\"b\":2}"
    ],
    "correctIndex": 3,
    "explanation": "Object.fromEntries 根据可迭代的键值对构建对象。每一对提供属性名和值。"
  },
  {
    "id": 365,
    "question": "输出是什么？\n\nconst src = { n: 1 };\nconst dst = Object.assign({}, src);\ndst.n = 2;\nconsole.log(JSON.stringify({ src, dst }));",
    "options": [
      "{\"src\":{\"n\":1},\"dst\":{\"n\":2}}",
      "{\"src\":{\"n\":2},\"dst\":{\"n\":2}}",
      "{\"src\":{\"n\":1},\"dst\":{\"n\":1}}",
      "{\"src\":{},\"dst\":{\"n\":2}}"
    ],
    "correctIndex": 0,
    "explanation": "Object.assign 将自身可枚举属性复制到一个新的目标对象。修改复制过来的原始值属性不会影响 src。"
  },
  {
    "id": 366,
    "question": "输出是什么？\n\nconst target = { a: 1 };\nconst r = Object.assign(target, { b: 2 });\nconsole.log(JSON.stringify({ same: r === target, target }));",
    "options": [
      "{\"same\":false,\"target\":{\"a\":1,\"b\":2}}",
      "{\"same\":true,\"target\":{\"a\":1,\"b\":2}}",
      "{\"same\":true,\"target\":{\"b\":2}}",
      "{\"same\":false,\"target\":{\"a\":1}}"
    ],
    "correctIndex": 1,
    "explanation": "Object.assign 会修改并返回其目标对象。源对象的属性 b 被添加到 target，因此 target 和 r 指向同一个对象。"
  },
  {
    "id": 367,
    "question": "输出是什么？\n\nconst o = { a: { b: 1 } };\nconsole.log(o.x?.b);",
    "options": [
      "null",
      "0",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "当 o.x 为 undefined 时，可选链会短路。表达式求值为 undefined，而不是在读取 b 时抛出错误。"
  },
  {
    "id": 368,
    "question": "输出是什么？\n\nconst o = {};\nconsole.log(o.fn?.());",
    "options": [
      "null",
      "TypeError",
      "0",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "可选调用语法会检查 o.fn 是否可调用。由于它是 undefined，调用被跳过，表达式结果为 undefined。"
  },
  {
    "id": 369,
    "question": "输出是什么？\n\nconsole.log(JSON.stringify([0 ?? 5, 0 || 5]));",
    "options": [
      "[0,5]",
      "[5,5]",
      "[0,0]",
      "[5,0]"
    ],
    "correctIndex": 0,
    "explanation": "空值合并运算符仅在值为 null 或 undefined 时才回退，因此保留 0。逻辑或对所有假值都会回退，因此返回 5。"
  },
  {
    "id": 370,
    "question": "输出是什么？\n\nconst n = NaN;\nconsole.log(n ?? 1);",
    "options": [
      "1",
      "NaN",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "空值合并运算符只替换 null 或 undefined。NaN 两者都不是，因此返回左操作数。"
  },
  {
    "id": 371,
    "question": "输出是什么？\n\nconst o = { a: 1, b: undefined, c: function () {} };\nconsole.log(JSON.stringify(JSON.parse(JSON.stringify(o))));",
    "options": [
      "{\"a\":1,\"b\":null}",
      "{\"a\":1,\"c\":null}",
      "{\"a\":1}",
      "{\"a\":1,\"b\":undefined,\"c\":null}"
    ],
    "correctIndex": 2,
    "explanation": "JSON.stringify 会省略值为 undefined 或函数的对象属性。解析后的对象只包含 a，因此将其字符串化得到 {\"a\":1}。"
  },
  {
    "id": 372,
    "question": "输出是什么？\n\nconst o = { d: new Date(0) };\nconsole.log(JSON.stringify(JSON.parse(JSON.stringify(o))));",
    "options": [
      "{\"d\":{}}",
      "{\"d\":0}",
      "{\"d\":\"1970-01-01T00:00:00Z\"}",
      "{\"d\":\"1970-01-01T00:00:00.000Z\"}"
    ],
    "correctIndex": 3,
    "explanation": "Date 对象有一个 toJSON 方法，返回 ISO 字符串。经过往返转换后，该字符串保留在解析后的对象中。"
  },
  {
    "id": 373,
    "question": "输出是什么？\n\nconst s = '{\"n\":2}';\nconsole.log(JSON.parse(s, (k, v) => k === \"n\" ? v * 2 : v).n);",
    "options": [
      "4",
      "2",
      "NaN",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "JSON.parse 会为每个键调用 reviver 函数。当键为 n 时，reviver 将数值从 2 翻倍为 4。"
  },
  {
    "id": 374,
    "question": "输出是什么？\n\nconst m = new Map();\nconst k = {};\nm.set(k, 1);\nconsole.log(m.get({}));",
    "options": [
      "1",
      "undefined",
      "null",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Map 按标识（identity）而非结构比较对象键。传给 get 的对象与 k 不同，因此找不到对应条目。"
  },
  {
    "id": 375,
    "question": "输出是什么？\n\nconst m = new Map([[1, \"a\"], [1, \"b\"]]);\nconsole.log(JSON.stringify({ size: m.size, value: m.get(1) }));",
    "options": [
      "{\"size\":2,\"value\":\"a\"}",
      "{\"size\":2,\"value\":\"b\"}",
      "{\"size\":1,\"value\":\"b\"}",
      "{\"size\":1,\"value\":\"a\"}"
    ],
    "correctIndex": 2,
    "explanation": "Map 的键在其相等规则下必须唯一。两次设置键 1 只保留一个条目，并将值替换为 b。"
  },
  {
    "id": 376,
    "question": "输出是什么？\n\nconsole.log(JSON.stringify([...new Map([[\"a\", 1], [\"b\", 2]])]));",
    "options": [
      "[\"a\",\"b\"]",
      "[1,2]",
      "{\"a\":1,\"b\":2}",
      "[[\"a\",1],[\"b\",2]]"
    ],
    "correctIndex": 3,
    "explanation": "展开 Map 会按插入顺序产生其条目。每个条目都是包含键和值的两元素数组。"
  },
  {
    "id": 377,
    "question": "输出是什么？\n\nconsole.log(new Set([1, 2, 2, NaN, NaN]).size);",
    "options": [
      "3",
      "2",
      "4",
      "5"
    ],
    "correctIndex": 0,
    "explanation": "Set 只保留唯一值。重复的 2 合并为一个，重复的 NaN 也合并为一个。"
  },
  {
    "id": 378,
    "question": "输出是什么？\n\nconsole.log(new Set([NaN]).has(NaN));",
    "options": [
      "false",
      "true",
      "0",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Set 使用 SameValueZero 相等算法判断成员资格。该算法认为 NaN 等于自身。"
  },
  {
    "id": 379,
    "question": "输出是什么？\n\nconst a = new Set([1, 2]);\nconst b = new Set([2, 3]);\nconsole.log([...a].filter(x => !b.has(x)).join(\",\"));",
    "options": [
      "2",
      "1,2",
      "1",
      "3"
    ],
    "correctIndex": 2,
    "explanation": "展开 a 得到 [1,2]，filter 移除 b 包含的所有值。只剩下 1，join 产生字符串 1。"
  },
  {
    "id": 380,
    "question": "输出是什么？\n\nconst groups = [1, 2, 3, 4].reduce((g, n) => (g[n % 2 ? \"odd\" : \"even\"].push(n), g), { odd: [], even: [] });\nconsole.log(JSON.stringify(groups));",
    "options": [
      "{\"odd\":[2,4],\"even\":[1,3]}",
      "{\"odd\":[1,2,3,4],\"even\":[]}",
      "{\"odd\":[],\"even\":[1,2,3,4]}",
      "{\"odd\":[1,3],\"even\":[2,4]}"
    ],
    "correctIndex": 3,
    "explanation": "归约函数根据余数将每个数字推入 odd 或 even。逗号表达式在每次 push 后返回同一个累加器对象。"
  },
  {
    "id": 381,
    "question": "按顺序输出的是什么？\n\nconsole.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");",
    "options": [
      "A B C D",
      "A D C B",
      "A D B C",
      "D A C B"
    ],
    "correctIndex": 1,
    "explanation": "同步日志先执行，因此 A 和 D 立即输出。Promise 回调是微任务，在定时器任务之前运行，所以 C 在 B 之前输出。"
  },
  {
    "id": 382,
    "question": "输出的是什么？\n\nPromise.resolve(2)\n  .then(v => v + 1)\n  .then(v => console.log(v));",
    "options": [
      "2",
      "4",
      "3",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "第一个 then 接收 2 并返回 3。下一个 then 接收到这个返回值并输出 3。"
  },
  {
    "id": 383,
    "question": "输出的是什么？\n\nPromise.resolve(1)\n  .then(v => Promise.resolve(v + 4))\n  .then(v => console.log(v));",
    "options": [
      "5",
      "1",
      "Promise { 5 }",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "返回 Promise 的 then 回调会让整条链等待该 Promise。解析出的值 5 被传给下一个 then。"
  },
  {
    "id": 384,
    "question": "输出的是什么？\n\nPromise.resolve()\n  .then(() => { throw new Error(\"x\"); })\n  .catch(e => console.log(e.message));",
    "options": [
      "nothing",
      "Error: x",
      "x1",
      "x"
    ],
    "correctIndex": 3,
    "explanation": "在 then 中抛出错误会拒绝派生的 Promise。catch 接收到该 Error 并输出其消息 x。"
  },
  {
    "id": 385,
    "question": "输出的是什么？\n\nPromise.reject(\"bad\")\n  .then(v => console.log(\"ok\", v))\n  .catch(e => console.log(\"caught\", e));",
    "options": [
      "ok bad",
      "caught bad",
      "bad",
      "caught undefined"
    ],
    "correctIndex": 1,
    "explanation": "被拒绝的 Promise 会跳过 then 中的成功处理函数。拒绝传递到 catch，它输出 caught 和原因 bad。"
  },
  {
    "id": 386,
    "question": "按顺序输出的是什么？\n\nPromise.resolve(7)\n  .finally(() => console.log(\"cleanup\"))\n  .then(v => console.log(v));",
    "options": [
      "7",
      "cleanup",
      "cleanup 7",
      "7 cleanup"
    ],
    "correctIndex": 2,
    "explanation": "finally 在后面的 then 之前运行。它不改变已完成的值，所以 7 会传到下一个 then。"
  },
  {
    "id": 387,
    "question": "输出的是什么？\n\nPromise.resolve(1)\n  .finally(() => 99)\n  .then(v => console.log(v));",
    "options": [
      "1",
      "99",
      "undefined",
      "1 99"
    ],
    "correctIndex": 0,
    "explanation": "finally 中的普通返回值不会影响已完成的值，会被忽略。原始值 1 继续沿链传递。"
  },
  {
    "id": 388,
    "question": "输出的是什么？\n\nPromise.resolve(1)\n  .finally(() => Promise.reject(\"oops\"))\n  .catch(e => console.log(e));",
    "options": [
      "1",
      "oops",
      "cleanup",
      "nothing"
    ],
    "correctIndex": 1,
    "explanation": "如果 finally 回调返回一个被拒绝的 Promise，整条链会采用该拒绝状态。随后 catch 输出 oops。"
  },
  {
    "id": 389,
    "question": "输出的是什么？\n\nPromise.all([Promise.resolve(1), 2, Promise.resolve(3)])\n  .then(v => console.log(v));",
    "options": [
      "[1,3]",
      "[1,2,3]",
      "[3,2,1]",
      "1,2,3"
    ],
    "correctIndex": 1,
    "explanation": "Promise.all 会用 Promise.resolve 转换非 Promise 值并等待每一项。结果数组保持输入的顺序。"
  },
  {
    "id": 390,
    "question": "输出的是什么？\n\nPromise.all([Promise.resolve(1), Promise.reject(\"x\"), Promise.resolve(3)])\n  .catch(e => console.log(e));",
    "options": [
      "1",
      "undefined",
      "x",
      "Error: x"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all 在任意输入被拒绝时会立即拒绝。catch 接收到第一个拒绝原因 x。"
  },
  {
    "id": 391,
    "question": "输出的是什么？\n\nPromise.race([\n  new Promise(r => setTimeout(() => r(\"timer\"), 0)),\n  Promise.resolve(\"now\")\n]).then(v => console.log(v));",
    "options": [
      "now",
      "timer",
      "now timer",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "调用 race 时，Promise.resolve 已经完成。它的微任务结算发生在定时器任务之前，因此它胜出。"
  },
  {
    "id": 392,
    "question": "输出的是什么？\n\nPromise.race([\n  new Promise((_, rej) => setTimeout(() => rej(\"late\"), 50)),\n  Promise.reject(\"early\")\n]).catch(e => console.log(e));",
    "options": [
      "late",
      "late early",
      "undefined",
      "early"
    ],
    "correctIndex": 3,
    "explanation": "Promise.reject 已经立即结算，而定时器仍在等待中。race 以 early 拒绝，之后发生的拒绝不再相关。"
  },
  {
    "id": 393,
    "question": "输出的是什么？\n\nPromise.allSettled([Promise.resolve(1), Promise.reject(\"x\")])\n  .then(r => console.log(r.map(x => x.status).join(\",\")));",
    "options": [
      "fulfilled,fulfilled",
      "fulfilled,rejected",
      "rejected,fulfilled",
      "rejected,rejected"
    ],
    "correctIndex": 1,
    "explanation": "allSettled 会等待所有 Promise，不会因拒绝而提前结束。每个结果对象按输入顺序带有 status。"
  },
  {
    "id": 394,
    "question": "输出的是什么？\n\nPromise.allSettled([Promise.reject(\"x\"), Promise.resolve(4)])\n  .then(r => console.log(r[0].reason, r[1].value));",
    "options": [
      "undefined 4",
      "x undefined",
      "x 4",
      "4 x"
    ],
    "correctIndex": 2,
    "explanation": "已完成的结果暴露 value，被拒绝的结果暴露 reason。第一项的 reason 是 x，第二项的 value 是 4。"
  },
  {
    "id": 395,
    "question": "输出的是什么？\n\nPromise.any([\n  Promise.reject(\"a\"),\n  Promise.resolve(\"b\"),\n  Promise.resolve(\"c\")\n]).then(v => console.log(v));",
    "options": [
      "b",
      "c",
      "a",
      "AggregateError"
    ],
    "correctIndex": 0,
    "explanation": "Promise.any 忽略拒绝，并以第一个已完成的值完成。b 对应的 Promise 在 c 之前完成。"
  },
  {
    "id": 396,
    "question": "输出的是什么？\n\nPromise.any([Promise.reject(\"a\"), Promise.reject(\"b\")])\n  .catch(e => console.log(e.constructor.name));",
    "options": [
      "a",
      "b",
      "Error",
      "AggregateError"
    ],
    "correctIndex": 3,
    "explanation": "Promise.any 只有在所有输入都被拒绝时才会拒绝。拒绝原因是一个包含这些错误的 AggregateError。"
  },
  {
    "id": 397,
    "question": "输出的是什么？\n\nasync function f() {\n  const v = await Promise.resolve(3);\n  return v + 1;\n}\nf().then(console.log);",
    "options": [
      "3",
      "4",
      "undefined",
      "Promise { 4 }"
    ],
    "correctIndex": 1,
    "explanation": "await 将已解析的 Promise 解包为 3，异步函数返回 4。对返回的 Promise 调用 then 会输出 4。"
  },
  {
    "id": 398,
    "question": "按顺序输出的是什么？\n\nconsole.log(\"A\");\nasync function f() {\n  console.log(\"B\");\n  await 0;\n  console.log(\"C\");\n}\nf();\nconsole.log(\"D\");",
    "options": [
      "A B C D",
      "A D B C",
      "A B D C",
      "A D C B"
    ],
    "correctIndex": 2,
    "explanation": "异步函数在 await 之前同步执行，所以 B 在 D 之前输出。await 之后的续体是微任务，所以 C 在 D 之后输出。"
  },
  {
    "id": 399,
    "question": "输出的是什么？\n\nasync function f() {\n  throw new Error(\"boom\");\n}\nf().catch(e => console.log(e.message));",
    "options": [
      "boom",
      "Error",
      "nothing",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "在异步函数中抛出错误会使其返回的 Promise 被拒绝。catch 接收到该 Error 并输出其消息。"
  },
  {
    "id": 400,
    "question": "按顺序输出的是什么？\n\nasync function f() {\n  try { await Promise.reject(\"bad\"); }\n  catch (e) { console.log(\"caught\", e); }\n  return \"done\";\n}\nf().then(v => console.log(v));",
    "options": [
      "done caught bad",
      "caught done bad",
      "bad done",
      "caught bad done"
    ],
    "correctIndex": 3,
    "explanation": "await 的拒绝在本地被捕获，因此先输出 caught bad。随后函数以 done 完成，最后的 then 输出它。"
  },
  {
    "id": 401,
    "question": "按顺序输出的是什么？\n\nasync function f() {\n  try { await Promise.reject(\"bad\"); }\n  finally { console.log(\"finally\"); }\n}\nf().catch(e => console.log(e));",
    "options": [
      "bad finally",
      "finally bad",
      "finally",
      "bad"
    ],
    "correctIndex": 1,
    "explanation": "即使 await 的 Promise 被拒绝，finally 也会执行。它在调用方的 catch 收到拒绝原因 bad 之前输出 finally。"
  },
  {
    "id": 402,
    "question": "输出的是什么？\n\nasync function inner() { await null; return 1; }\nasync function outer() {\n  const v = await inner();\n  console.log(v + 1);\n}\nouter();",
    "options": [
      "1",
      "undefined",
      "2",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "await inner 会等待其返回的 Promise 并解包出 1。加 1 后得到输出值 2。"
  },
  {
    "id": 403,
    "question": "按顺序输出的是什么？\n\nconst d = (v, ms) => new Promise(r => setTimeout(() => { console.log(v); r(v); }, ms));\nasync function f() {\n  const a = d(\"A\", 20);\n  const b = d(\"B\", 1);\n  await Promise.all([a, b]);\n}\nf();",
    "options": [
      "B A",
      "A B",
      "A B B A",
      "nothing"
    ],
    "correctIndex": 0,
    "explanation": "两个延迟都在 await 之前开始，因此并发运行。1 毫秒的定时器先输出 B，20 毫秒的定时器后输出 A。"
  },
  {
    "id": 404,
    "question": "输出的是什么？\n\nconst d = v => new Promise(r => setTimeout(() => r(v), 10));\nasync function seq() {\n  const a = await d(\"A\");\n  const b = await d(\"B\");\n  return a + b;\n}\nseq().then(console.log);",
    "options": [
      "BA",
      "A",
      "B",
      "AB"
    ],
    "correctIndex": 3,
    "explanation": "第二个 await 只有在第一个 Promise 解析后才开始，所以这些调用是顺序执行的。返回的字符串拼接为 AB。"
  },
  {
    "id": 405,
    "question": "输出的是什么？\n\n(async () => {\n  const v = await Promise.resolve(2);\n  console.log(v * 3);\n})();",
    "options": [
      "2",
      "6",
      "undefined",
      "Promise { 6 }"
    ],
    "correctIndex": 1,
    "explanation": "异步 IIFE 立即开始执行。await 解包出 2，乘以 3 后输出 6。"
  },
  {
    "id": 406,
    "question": "输出的是什么？\n\nconst thenable = { then(resolve) { resolve(\"thenable\"); } };\n(async () => {\n  console.log(await thenable);\n})();",
    "options": [
      "undefined",
      "[object Object]",
      "thenable",
      "0"
    ],
    "correctIndex": 2,
    "explanation": "await 不仅接受真正的 Promise，也接受 thenable。它会调用 then，并用传给 resolve 的值恢复执行。"
  },
  {
    "id": 407,
    "question": "输出的是什么？\n\nasync function f() { return 5; }\nPromise.resolve(1)\n  .then(() => f())\n  .then(v => console.log(v));",
    "options": [
      "5",
      "1",
      "undefined",
      "Promise { 5 }"
    ],
    "correctIndex": 0,
    "explanation": "then 回调返回 f 的 Promise。下一个 then 会等待它，并接收到已完成的值 5。"
  },
  {
    "id": 408,
    "question": "按顺序输出的是什么？\n\nPromise.resolve()\n  .then(() => { throw \"one\"; })\n  .catch(e => { console.log(e); return \"fallback\"; })\n  .then(v => console.log(v));",
    "options": [
      "fallback",
      "one",
      "one one",
      "one fallback"
    ],
    "correctIndex": 3,
    "explanation": "抛出的字符串使链被拒绝，catch 输出 one。catch 返回 fallback 会让派生 Promise 完成，供下一个 then 使用。"
  },
  {
    "id": 409,
    "question": "输出的是什么？\n\nconst p = new Promise(() => { throw new Error(\"bad\"); });\np.catch(e => console.log(e.message));",
    "options": [
      "nothing",
      "bad",
      "Error: bad",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "执行器中抛出错误会自动拒绝新建的 Promise。catch 接收到该 Error 并输出 bad。"
  },
  {
    "id": 410,
    "question": "输出的是什么？\n\nPromise.resolve(Promise.reject(\"x\"))\n  .catch(e => console.log(e));",
    "options": [
      "Promise { x }",
      "undefined",
      "x",
      "resolve"
    ],
    "correctIndex": 2,
    "explanation": "Promise.resolve 会采用传入的 Promise，而不是将其包装。拒绝原因 x 到达 catch。"
  },
  {
    "id": 411,
    "question": "输出的是什么？\n\nPromise.reject(\"x\")\n  .then(null, e => e + \"!\")\n  .then(v => console.log(v));",
    "options": [
      "x!",
      "x",
      "undefined",
      "x1"
    ],
    "correctIndex": 0,
    "explanation": "then 的第二个参数处理拒绝。返回 e 加一个感叹号会以 x! 完成派生 Promise。"
  },
  {
    "id": 412,
    "question": "输出的是什么？\n\nPromise.reject(\"x\")\n  .then(null, e => { throw e + \"1\"; })\n  .catch(e => console.log(e));",
    "options": [
      "x",
      "x!",
      "undefined",
      "x1"
    ],
    "correctIndex": 3,
    "explanation": "拒绝处理函数抛出 x1，使派生 Promise 被拒绝。后面的 catch 输出这个新的拒绝原因。"
  },
  {
    "id": 413,
    "question": "按顺序输出的是什么？\n\nconsole.log(\"1\");\nPromise.resolve().then(() => console.log(\"2\"));\nasync function f() { await null; console.log(\"3\"); }\nf();\nconsole.log(\"4\");",
    "options": [
      "1 2 3 4",
      "1 4 2 3",
      "1 4 3 2",
      "1 2 4 3"
    ],
    "correctIndex": 1,
    "explanation": "同步代码先输出 1 和 4。随后微任务按队列顺序执行，而 then 任务在 await 续体之前就已入队。"
  },
  {
    "id": 414,
    "question": "按顺序输出的是什么？\n\nsetTimeout(() => console.log(\"timer\"), 0);\nPromise.resolve()\n  .then(() => Promise.resolve())\n  .then(() => console.log(\"micro\"));",
    "options": [
      "timer micro",
      "timer",
      "micro timer",
      "nothing"
    ],
    "correctIndex": 2,
    "explanation": "链式 then 回调都是微任务，包括在采用已解析 Promise 后安排的那个。微任务会在定时器任务之前清空。"
  },
  {
    "id": 415,
    "question": "按顺序输出的是什么？\n\nsetTimeout(() => {\n  console.log(\"timer\");\n  Promise.resolve().then(() => console.log(\"inner\"));\n}, 0);\nPromise.resolve().then(() => console.log(\"outer\"));",
    "options": [
      "outer timer inner",
      "timer outer inner",
      "outer inner timer",
      "timer inner outer"
    ],
    "correctIndex": 0,
    "explanation": "外层 Promise 的微任务在定时器回调之前运行。内层微任务在定时器内部入队，并在该回调结束后运行。"
  },
  {
    "id": 416,
    "question": "按顺序输出的是什么？\n\nconsole.log(\"A\");\nqueueMicrotask(() => console.log(\"B\"));\nPromise.resolve().then(() => console.log(\"C\"));\nsetTimeout(() => console.log(\"D\"), 0);\nconsole.log(\"E\");",
    "options": [
      "A B C D E",
      "A E C B D",
      "A E B D C",
      "A E B C D"
    ],
    "correctIndex": 3,
    "explanation": "A 和 E 是同步的。queueMicrotask 和 Promise then 是按调度顺序执行的微任务，定时器在它们之后运行。"
  },
  {
    "id": 417,
    "question": "输出的是什么？\n\nasync function a() { return Promise.reject(\"x\"); }\nasync function b() {\n  try { await a(); }\n  catch (e) { console.log(e); }\n}\nb();",
    "options": [
      "nothing",
      "x",
      "Error: x",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "异步函数会采用其返回的被拒绝 Promise。await a 在 b 中抛出拒绝，因此 catch 输出 x。"
  },
  {
    "id": 418,
    "question": "输出的是什么？\n\nasync function f() {\n  return { then(resolve) { resolve(42); } };\n}\nf().then(v => console.log(v));",
    "options": [
      "undefined",
      "[object Object]",
      "42",
      "Promise { 42 }"
    ],
    "correctIndex": 2,
    "explanation": "异步函数的返回值会像 Promise 一样被解析，从而同化 thenable。该 thenable 用 42 调用 resolve，所以链输出 42。"
  },
  {
    "id": 419,
    "question": "输出的是什么？\n\nconst p = Promise.reject(\"x\");\nPromise.resolve().then(() => p.catch(e => console.log(e)));",
    "options": [
      "x",
      "nothing",
      "undefined",
      "Error: x"
    ],
    "correctIndex": 0,
    "explanation": "catch 处理函数在同一轮次的微任务中被附加。它在运行时将其视为未处理之前就处理了该拒绝。"
  },
  {
    "id": 420,
    "question": "输出的是什么？\n\nconst d = (v, ms) => new Promise(r => setTimeout(() => r(v), ms));\nPromise.all([d(\"A\", 30), d(\"B\", 5)])\n  .then(v => console.log(v.join(\" \")));",
    "options": [
      "B A",
      "A",
      "B",
      "A B"
    ],
    "correctIndex": 3,
    "explanation": "第二个定时器先完成，但 Promise.all 保持输入顺序。输出的数组值是先 A 后 B。"
  },
  {
    "id": 421,
    "question": "输出的是什么？\n\nconst d = (v, ms) => new Promise(r => setTimeout(() => r(v), ms));\nPromise.race([d(\"slow\", 50), d(\"fast\", 5)])\n  .then(v => console.log(v));",
    "options": [
      "slow",
      "fast",
      "slow fast",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Promise.race 以最先结算的 Promise 结算。5 毫秒的定时器在 50 毫秒的定时器之前完成。"
  },
  {
    "id": 422,
    "question": "输出的是什么？\n\nPromise.allSettled([\n  Promise.reject(\"x\"),\n  new Promise(r => setTimeout(() => r(9), 0))\n]).then(r => console.log(r[1].value));",
    "options": [
      "undefined",
      "x",
      "9",
      "fulfilled"
    ],
    "correctIndex": 2,
    "explanation": "allSettled 在拒绝后不会停止。它会等待定时器的 Promise，其已完成结果的 value 是 9。"
  },
  {
    "id": 423,
    "question": "按顺序输出的是什么？\n\nasync function f() {\n  for (const n of [1, 2]) {\n    const v = await Promise.resolve(n);\n    console.log(v);\n  }\n}\nf();",
    "options": [
      "1 2",
      "2 1",
      "1",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "每次循环迭代都会在 await 处暂停后再继续。因此这些值按顺序输出为 1 然后 2。"
  },
  {
    "id": 424,
    "question": "按顺序输出的是什么？\n\nPromise.resolve(1)\n  .then(v => { console.log(v); })\n  .then(v => console.log(v));",
    "options": [
      "1 1",
      "undefined undefined",
      "1",
      "1 undefined"
    ],
    "correctIndex": 3,
    "explanation": "第一个 then 输出 1，但没有 return 语句。没有返回值的 then 回调会以 undefined 完成派生 Promise。"
  },
  {
    "id": 425,
    "question": "按顺序输出的是什么？\n\nPromise.reject(\"x\")\n  .catch(e => \"recovered\")\n  .finally(() => console.log(\"done\"))\n  .then(v => console.log(v));",
    "options": [
      "recovered",
      "done recovered",
      "done x",
      "x done"
    ],
    "correctIndex": 1,
    "explanation": "catch 将拒绝转换为 recovered。finally 输出 done 而不改变值，因此 recovered 到达最后的 then。"
  },
  {
    "id": 426,
    "question": "输出的是什么？\n\nPromise.resolve(1)\n  .then(() => Promise.reject(\"x\"))\n  .then(() => console.log(\"success\"))\n  .catch(e => console.log(e));",
    "options": [
      "success",
      "success x",
      "x",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "从 then 返回被拒绝的 Promise 会使派生 Promise 被拒绝。后面的成功处理函数被跳过，catch 输出 x。"
  },
  {
    "id": 427,
    "question": "按顺序输出的是什么？\n\nPromise.reject(\"a\")\n  .catch(e => { console.log(e); return Promise.reject(\"b\"); })\n  .catch(e => console.log(e));",
    "options": [
      "a b",
      "b a",
      "a",
      "b"
    ],
    "correctIndex": 0,
    "explanation": "第一个 catch 输出 a 并返回一个被拒绝的 Promise。这个新的拒绝由第二个 catch 处理，它输出 b。"
  },
  {
    "id": 428,
    "question": "输出的是什么？\n\nasync function f() {\n  try {\n    const v = await Promise.reject(\"x\");\n    console.log(v);\n  } catch (e) { console.log(\"caught\", e); }\n}\nf();",
    "options": [
      "x",
      "caught",
      "x caught",
      "caught x"
    ],
    "correctIndex": 3,
    "explanation": "await 被拒绝的 Promise 会把拒绝原因抛入异步函数。catch 处理它并输出 caught 和 x。"
  },
  {
    "id": 429,
    "question": "按顺序输出的是什么？\n\nsetTimeout(() => console.log(\"timer\"), 0);\nnew Promise((res, rej) => rej(\"x\"))\n  .catch(e => console.log(e));",
    "options": [
      "timer x",
      "x timer",
      "timer",
      "x"
    ],
    "correctIndex": 1,
    "explanation": "执行器同步拒绝，但 Promise 回调作为微任务运行。catch 回调在定时器任务之前输出 x。"
  },
  {
    "id": 430,
    "question": "输出的是什么？\n\nconst t = v => new Promise(r => setTimeout(() => r(v), 0));\n(async () => {\n  const [a, b] = await Promise.all([t(1), t(2)]);\n  console.log(a + b);\n})();",
    "options": [
      "0",
      "1 2",
      "3",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all 等待两个定时器并返回 [1, 2]。解构得到 a 和 b，它们的和是 3。"
  },
  {
    "id": 431,
    "question": "输出是什么？\nfunction make() {\n  let n = 1;\n  return { inc: () => ++n, value: () => n };\n}\nconst x = make();\nx.inc();\nconsole.log(x.value());",
    "options": [
      "0",
      "1",
      "2",
      "ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "两个方法都闭包捕获同一个 n 绑定。inc 把它从 1 改为 2，value 读取更新后的值。"
  },
  {
    "id": 432,
    "question": "输出是什么？\nconst fns = [];\nfor (var i = 0; i < 3; i++) {\n  fns.push(() => i);\n}\nconsole.log(fns[1]());",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "var 为 i 创建的是函数作用域的单一绑定。循环结束后 i 为 3，所以每个箭头函数都读取到 3。"
  },
  {
    "id": 433,
    "question": "输出是什么？\nconst fns = [];\nfor (let i = 0; i < 3; i++) {\n  fns.push(() => i);\n}\nconsole.log(fns[1]());",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 1,
    "explanation": "let 为每次循环迭代创建新的绑定。第二次迭代保存的箭头函数保留该次迭代的值 1。"
  },
  {
    "id": 434,
    "question": "输出是什么？\nconst obj = { x: 2, f: function (a) { return this.x + a; } };\nconsole.log(obj.f.call({ x: 5 }, 3));",
    "options": [
      "5",
      "8",
      "10",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "call 把 this 设为第一个参数，并将 3 作为 a 传入。因此表达式为 5 + 3。"
  },
  {
    "id": 435,
    "question": "输出是什么？\nconst obj = { x: 10 };\nfunction f(a, b) { return this.x + a + b; }\nconsole.log(f.apply(obj, [1, 2]));",
    "options": [
      "3",
      "11",
      "12",
      "13"
    ],
    "correctIndex": 3,
    "explanation": "apply 调用 f 时把 this 设为 obj，并将数组展开为参数。结果是 10 + 1 + 2。"
  },
  {
    "id": 436,
    "question": "输出是什么？\nfunction f() { return this.n; }\nconst g = f.bind({ n: 4 });\nconsole.log(g.call({ n: 9 }));",
    "options": [
      "4",
      "9",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "bind 为 g 永久固定了 this。之后的 call 无法替换已绑定的对象，所以 this.n 是 4。"
  },
  {
    "id": 437,
    "question": "输出是什么？\nfunction F(n) { this.n = n; }\nconst B = F.bind(null, 7);\nconsole.log(new B().n);",
    "options": [
      "7",
      "null",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "当绑定函数与 new 一起使用时，绑定的 this 会被忽略，而是使用新创建的实例。绑定的参数 7 仍会被前置传入。"
  },
  {
    "id": 438,
    "question": "输出是什么，还是会抛出异常？\n\"use strict\";\nfunction run(cb) { return cb(); }\nconst o = { v: 4, f() { return this.v; } };\nconsole.log(run(o.f));",
    "options": [
      "4",
      "undefined",
      "null",
      "TypeError"
    ],
    "correctIndex": 3,
    "explanation": "提取出来的方法丢失了接收者。在严格模式下普通调用会把 this 设为 undefined，因此读取 this.v 会抛出 TypeError。"
  },
  {
    "id": 439,
    "question": "输出是什么？\nconst o = { v: 5, f() { return [1].map(() => this.v); } };\nconsole.log(o.f()[0]);",
    "options": [
      "0",
      "1",
      "5",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "箭头函数回调从外围的 f 方法捕获 this，此时 this 是 o。map 返回 [5]，所以第一个元素是 5。"
  },
  {
    "id": 440,
    "question": "输出是什么？\nconst o = { v: 5, f() { return [1].map(function () { return this.v; }, this); } };\nconsole.log(o.f()[0]);",
    "options": [
      "undefined",
      "1",
      "5",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "map 的第二个参数会成为普通回调中的 this。由于 f 是在 o 上调用的，this.v 为 5。"
  },
  {
    "id": 441,
    "question": "输出是什么？\nfunction P(n) { this.n = n; return { n: 9 }; }\nconsole.log(new P(2).n);",
    "options": [
      "2",
      "9",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "构造函数如果返回一个对象，就会取代新创建的实例。返回的对象中 n 等于 9。"
  },
  {
    "id": 442,
    "question": "输出是什么？\nfunction P(n) { this.n = n; return 7; }\nconsole.log(new P(2).n);",
    "options": [
      "2",
      "7",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "构造函数返回原始值会被忽略。新实例保留函数体中赋值的 n 属性。"
  },
  {
    "id": 443,
    "question": "输出是什么？\nfunction A() {}\nA.prototype.x = 1;\nconst a = new A();\nA.prototype.x = 2;\nconsole.log(a.x);",
    "options": [
      "1",
      "2",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "实例没有自己的 x 属性。属性查找在访问时沿原型链进行，找到更新后的原型值 2。"
  },
  {
    "id": 444,
    "question": "输出是什么？\nfunction A() {}\nA.prototype.x = 1;\nconst a = new A();\na.x = 3;\ndelete a.x;\nconsole.log(a.x);",
    "options": [
      "1",
      "3",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "赋值会在 a 上创建自己的 x 属性。删除它后原型属性再次显现，因此查找返回 1。"
  },
  {
    "id": 445,
    "question": "输出是什么？\nconst proto = { x: 1 };\nconst o = Object.create(proto);\no.x = 2;\nconsole.log([proto.x, o.x].join(\"-\"));",
    "options": [
      "1-1",
      "1-2",
      "2-2",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "o 委托给 proto，但给 o.x 赋值会创建自有属性。自有值 2 遮蔽了原型值 1。"
  },
  {
    "id": 446,
    "question": "输出是什么？\nconst o = Object.create(null);\nconsole.log(o.toString);",
    "options": [
      "Object",
      "[object Object]",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "Object.create(null) 创建一个没有原型的对象。它不继承 Object.prototype.toString，所以查找返回 undefined。"
  },
  {
    "id": 447,
    "question": "输出是什么？\nfunction A() {}\nconst a = new A();\nA.prototype = {};\nconsole.log(a instanceof A);",
    "options": [
      "true",
      "false",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "a 保留原有的内部原型链接。重新给 A.prototype 赋值只影响之后的实例，因此 instanceof 不再匹配。"
  },
  {
    "id": 448,
    "question": "输出是什么？\nclass A { f() { return 1; } }\nconst a = new A();\nconsole.log(a.hasOwnProperty(\"f\"));",
    "options": [
      "true",
      "false",
      "1",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "类方法放在 A.prototype 上，而不是每个实例上。实例通过原型委托访问 f，所以 hasOwnProperty 返回 false。"
  },
  {
    "id": 449,
    "question": "输出是什么？\nclass A { static f() { return this.n; } }\nA.n = 3;\nconst B = class extends A {};\nB.n = 4;\nconsole.log(B.f());",
    "options": [
      "3",
      "4",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "静态方法会被子类继承。调用 B.f 时 this 是 B 构造函数，因此方法读取 B.n，其值为 4。"
  },
  {
    "id": 450,
    "question": "输出是什么？\nclass A { static n = 2; static f() { return this.n; } }\nclass B extends A {}\nB.n = 6;\nconsole.log(B.f());",
    "options": [
      "2",
      "4",
      "6",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "B 同时继承了静态字段和静态方法。继承的方法使用 this（即 B），而 B.n 已被改为 6。"
  },
  {
    "id": 451,
    "question": "输出是什么？\nclass A {\n  #x = 1;\n  get x() { return this.#x; }\n  inc() { return ++this.#x; }\n}\nconst a = new A();\na.inc();\nconsole.log(a.x);",
    "options": [
      "0",
      "1",
      "2",
      "SyntaxError"
    ],
    "correctIndex": 2,
    "explanation": "私有字段只能在类内部访问。inc 把它从 1 增加到 2，getter 返回该值。"
  },
  {
    "id": 452,
    "question": "输出是什么？\nclass A {\n  #x = 1;\n  has(o) { return #x in o; }\n}\nconst a = new A();\nconsole.log(a.has(a));",
    "options": [
      "true",
      "false",
      "undefined",
      "SyntaxError"
    ],
    "correctIndex": 0,
    "explanation": "private-in 检查判断 o 是否带有 #x 的私有字段标记。实例 a 带有该标记，所以结果为 true。"
  },
  {
    "id": 453,
    "question": "输出是什么？\nconst o = { _v: 1, get v() { return this._v * 2; }, set v(x) { this._v = x + 1; } };\no.v = 4;\nconsole.log(o.v);",
    "options": [
      "4",
      "5",
      "8",
      "10"
    ],
    "correctIndex": 3,
    "explanation": "setter 把 _v 改为 5。随后读取 v 会触发 getter，将 5 翻倍得到 10。"
  },
  {
    "id": 454,
    "question": "输出是什么？\nconst p = { set v(x) { this._v = x; }, get v() { return this._v + 1; } };\nconst o = Object.create(p);\no.v = 4;\nconsole.log(o.v);",
    "options": [
      "4",
      "5",
      "NaN",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "继承的 setter 以 o 为 this 执行并创建 o._v。继承的 getter 随后读取该值并加 1。"
  },
  {
    "id": 455,
    "question": "输出是什么？\nclass A { f() { return 1; } }\nclass B extends A { f() { return super.f() + 2; } }\nconsole.log(new B().f());",
    "options": [
      "1",
      "2",
      "3",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "super.f 以 B 实例作为 this 调用 A.prototype 上的方法。它返回 1，B 再加上 2。"
  },
  {
    "id": 456,
    "question": "输出是什么？\nclass A { constructor() { this.x = 1; } }\nclass B extends A { constructor() { super(); this.y = 2; } }\nconsole.log(Object.keys(new B()).join(\"-\"));",
    "options": [
      "x-y",
      "y-x",
      "x,y",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "super 先执行父类构造函数，添加 x。子类构造函数随后添加 y，所以插入顺序是 x 然后 y。"
  },
  {
    "id": 457,
    "question": "输出是什么？\nclass A { x = 1; f() { return this.x; } }\nclass B extends A { x = 2; }\nconsole.log(new B().f());",
    "options": [
      "1",
      "2",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "方法是继承的，但 this 是 B 实例。B 的类字段把自己的 x 设为 2，覆盖了 A 的值。"
  },
  {
    "id": 458,
    "question": "输出是什么？\nclass A { f() { return \"A\"; } }\nclass B extends A { f() { return super.f() + \"B\"; } }\nclass C extends B { f() { return super.f() + \"C\"; } }\nconsole.log(new C().f());",
    "options": [
      "A",
      "ABC",
      "CBA",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "C 通过 super 调用 B，B 又通过 super 调用 A。字符串按 A、B、C 的顺序拼接。"
  },
  {
    "id": 459,
    "question": "输出是什么？\nfunction once(fn) {\n  let done = false, value;\n  return () => {\n    if (!done) { done = true; value = fn(); }\n    return value;\n  };\n}\nlet n = 0;\nconst f = once(() => ++n);\nf(); f();\nconsole.log(n);",
    "options": [
      "0",
      "1",
      "2",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "返回的函数闭包捕获 done 和 value。只有第一次调用会执行 fn，所以 n 只增加一次。"
  },
  {
    "id": 460,
    "question": "输出是什么？\nconst memo = new Map();\nfunction fib(n) {\n  if (n < 2) return n;\n  if (memo.has(n)) return memo.get(n);\n  const v = fib(n - 1) + fib(n - 2);\n  memo.set(n, v);\n  return v;\n}\nconsole.log(fib(5));",
    "options": [
      "3",
      "5",
      "8",
      "RangeError"
    ],
    "correctIndex": 1,
    "explanation": "Map 缓存每个计算出的斐波那契值。fib(5) 等于 fib(4) 加 fib(3)，即 3 加 2。"
  },
  {
    "id": 461,
    "question": "输出是什么？\nconst f = function g(n) { return n === 0 ? 1 : n * g(n - 1); };\nconst alias = f;\nconsole.log(alias(3));",
    "options": [
      "1",
      "3",
      "6",
      "ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "命名函数表达式有自己的内部名称 g。通过 alias 递归仍然有效，计算 3 乘以 2 乘以 1。"
  },
  {
    "id": 462,
    "question": "输出是什么？\nconst o = (function () {\n  let n = 0;\n  return { inc() { return ++n; }, dec() { return --n; } };\n})();\no.inc();\nconsole.log(o.dec());",
    "options": [
      "0",
      "1",
      "2",
      "ReferenceError"
    ],
    "correctIndex": 0,
    "explanation": "IIFE 创建一个私有的 n，由两个方法共享。inc 使 n 等于 1，随后 dec 把它减回 0。"
  },
  {
    "id": 463,
    "question": "输出是什么？\nfunction add(a, b, c) { return a + b + c; }\nconst add5 = add.bind(null, 5);\nconsole.log(add5(2, 3));",
    "options": [
      "5",
      "7",
      "10",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "bind 会在后续参数前预先加上 5。之后传入的 2 和 3 填充 b 和 c，因此和为 10。"
  },
  {
    "id": 464,
    "question": "输出是什么？\nfunction sum() { return Array.prototype.reduce.call(arguments, (a, b) => a + b, 0); }\nconsole.log(sum(1, 2, 3));",
    "options": [
      "0",
      "3",
      "6",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "arguments 是类数组对象，因此 reduce 需要 length 和带索引的元素。call 提供 arguments 作为 this，reduce 将 1、2、3 相加。"
  },
  {
    "id": 465,
    "question": "输出是什么？\nclass A { constructor() { this.n = 2; this.f = () => this.n; } }\nconst g = new A().f;\nconsole.log(g());",
    "options": [
      "0",
      "2",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "构造函数中赋值的箭头函数从那次构造调用中捕获 this。把它提取出来不会改变已捕获的 this。"
  },
  {
    "id": 466,
    "question": "输出是什么，还是会抛出异常？\nclass A { constructor() { this.n = 2; } f() { return this.n; } }\nconst g = new A().f;\nconsole.log(g());",
    "options": [
      "0",
      "2",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 3,
    "explanation": "类方法是严格的，不会捕获 this。分离调用使 this 为 undefined，因此读取 this.n 会抛出 TypeError。"
  },
  {
    "id": 467,
    "question": "输出是什么？\nfunction A(n) { this.n = n; }\nA.prototype.f = function () { return this.n; };\nconst o = { n: 9 };\nconsole.log(A.prototype.f.call(o));",
    "options": [
      "0",
      "2",
      "9",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "call 提供 o 作为 this，即使该函数来自 A.prototype。表达式返回 o.n，即 9。"
  },
  {
    "id": 468,
    "question": "输出是什么？\nfunction A() {}\nA.prototype.arr = [];\nconst a = new A(), b = new A();\na.arr.push(1);\nconsole.log(b.arr.length);",
    "options": [
      "0",
      "1",
      "2",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "两个实例都没有自己的 arr，因此都委托给 A.prototype 上的同一个数组。通过 a 调用 push 会修改这个共享数组。"
  },
  {
    "id": 469,
    "question": "输出是什么？\nclass A {\n  static [Symbol.hasInstance](x) { return x && x.tag === \"A\"; }\n}\nconsole.log({ tag: \"A\" } instanceof A);",
    "options": [
      "true",
      "false",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "instanceof 会调用 A 上自定义的 Symbol.hasInstance 方法。该对象的 tag 为 A，所以方法返回 true。"
  },
  {
    "id": 470,
    "question": "输出是什么？\nconst o = Object.create(null);\nconsole.log(o instanceof Object);",
    "options": [
      "true",
      "false",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "instanceof 沿左操作数的原型链查找 Object.prototype。原型为 null 的对象没有这样的链接。"
  },
  {
    "id": 471,
    "question": "输出是什么？\nconst o = { get x() { throw new Error(\"boom\"); } };\ntry { o.x; } catch (e) { console.log(e.message); }",
    "options": [
      "boom",
      "Error",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "读取 x 会调用 getter。getter 抛出一条消息为 boom 的 Error，catch 块打印该消息。"
  },
  {
    "id": 472,
    "question": "输出是什么？\nconst o = { set x(v) { this.y = v + 1; } };\no.x = 4;\nconsole.log(o.x);",
    "options": [
      "4",
      "5",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "赋值会触发 setter，把 y 设为 5。x 没有 getter，所以读取 x 返回 undefined。"
  },
  {
    "id": 473,
    "question": "输出是什么？\nclass A {\n  #double(x) { return x * 2; }\n  value(x) { return this.#double(x); }\n}\nconsole.log(new A().value(3));",
    "options": [
      "3",
      "6",
      "undefined",
      "SyntaxError"
    ],
    "correctIndex": 1,
    "explanation": "私有方法只能在声明它的类内部调用。value 把 3 传给 #double，后者返回 6。"
  },
  {
    "id": 474,
    "question": "输出是什么？\nclass A {\n  static #n = 1;\n  static get n() { return this.#n; }\n  static inc() { return ++this.#n; }\n}\nA.inc();\nconsole.log(A.n);",
    "options": [
      "1",
      "2",
      "3",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "静态私有字段存储类级别的状态。inc 把它从 1 改为 2，静态 getter 读取到 2。"
  },
  {
    "id": 475,
    "question": "输出是什么？\nfunction method(name) { return function () { return this[name]; }; }\nconst o = { x: 7, getX: method(\"x\") };\nconsole.log(o.getX());",
    "options": [
      "7",
      "\"x\"",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "工厂返回的是一个具有动态 this 的普通函数。以 o.getX 调用时 this 为 o，所以 this[name] 是 7。"
  },
  {
    "id": 476,
    "question": "输出是什么？\nfunction make() { let n = 0; return { inc: () => ++n, value: () => n }; }\nconst a = make(), b = make();\na.inc();\nconsole.log([a.value(), b.value()].join(\"-\"));",
    "options": [
      "1-0",
      "1-1",
      "0-0",
      "2-0"
    ],
    "correctIndex": 0,
    "explanation": "每次调用 make 都会创建一个独立的 n 绑定。只有 a 被增加，所以 a 看到 1，b 仍是 0。"
  },
  {
    "id": 477,
    "question": "输出是什么？\nfunction A() {}\nconst a = new A();\nconsole.log(a.constructor === A);",
    "options": [
      "true",
      "false",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "默认的 A.prototype 对象有一个指回 A 的 constructor 属性。实例通过原型链找到它。"
  },
  {
    "id": 478,
    "question": "输出是什么？\nclass A { get label() { return \"A\"; } }\nclass B extends A { get label() { return super.label + \"B\"; } }\nconsole.log(new B().label);",
    "options": [
      "A",
      "AB",
      "B",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "子类的 getter 覆盖了父类的 getter，但用 super 调用了它。父类返回 A，子类再追加 B。"
  },
  {
    "id": 479,
    "question": "输出是什么？\nfunction memoize(f) {\n  const cache = new Map();\n  return n => cache.has(n) ? cache.get(n) : (cache.set(n, f(n)), cache.get(n));\n}\nlet calls = 0;\nconst sq = memoize(n => { calls++; return n * n; });\nsq(4);\nsq(4);\nconsole.log(calls);",
    "options": [
      "0",
      "1",
      "2",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "返回的函数闭包捕获一个以参数为键的缓存。第二次以 4 调用时找到缓存值，不会执行 f。"
  },
  {
    "id": 480,
    "question": "输出是什么？\nfunction A(n) { this.n = n; }\nA.prototype.f = function () { return this.n * 2; };\nconst o = Object.create(A.prototype);\no.n = 5;\nconsole.log(o.f());",
    "options": [
      "5",
      "10",
      "NaN",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Object.create 让 o 可以访问 A.prototype 而不调用 A。委托的方法读取 o 自身的 n 属性并将其翻倍。"
  },
  {
    "id": 481,
    "question": "输出是什么？\n\ntry {\n  throw new TypeError(\"bad\");\n} catch (e) {\n  console.log(e.name);\n} finally {\n  console.log(\"done\");\n}",
    "options": [
      "仅 TypeError",
      "TypeError\ndone",
      "done",
      "ReferenceError\ndone"
    ],
    "correctIndex": 1,
    "explanation": "抛出的 TypeError 被捕获，因此首先输出它的 name。finally 块之后总会执行，所以接着输出 done。"
  },
  {
    "id": 482,
    "question": "输出是什么？\n\nfunction f() {\n  try {\n    return 1;\n  } finally {\n    return 2;\n  }\n}\nconsole.log(f());",
    "options": [
      "1",
      "2 然后 1",
      "undefined",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "try 块开始返回 1，但 finally 块在函数真正退出前执行。finally 中的 return 会用 2 替换待返回的值。"
  },
  {
    "id": 483,
    "question": "输出是什么？\n\ntry {\n  try {\n    throw new Error(\"x\");\n  } catch {\n    throw new RangeError(\"y\");\n  }\n} catch (e) {\n  console.log(e instanceof RangeError, e.message);\n}",
    "options": [
      "true y",
      "false y",
      "RangeError y",
      "Error x"
    ],
    "correctIndex": 0,
    "explanation": "内层 catch 捕获第一个错误并抛出一个 RangeError。外层 catch 收到这个新错误，因此 instanceof 检查为 true，消息是 y。"
  },
  {
    "id": 484,
    "question": "输出是什么？\n\nclass HttpError extends Error {\n  constructor(status) {\n    super(\"HTTP \" + status);\n    this.name = \"HttpError\";\n  }\n}\ntry { throw new HttpError(404); } catch (e) { console.log(e.name + \":\" + e.message); }",
    "options": [
      "Error:HTTP 404",
      "HttpError:404",
      "HttpError:HTTP 404",
      "TypeError:HTTP 404"
    ],
    "correctIndex": 2,
    "explanation": "super 将消息设为 HTTP 404。给 this.name 赋值把错误名称改为 HttpError，因此拼接后的输出是 HttpError:HTTP 404。"
  },
  {
    "id": 485,
    "question": "输出是什么？\n\ntry {\n  throw 0;\n} catch (e) {\n  console.log(e, typeof e);\n}",
    "options": [
      "0 object",
      "0 number",
      "undefined number",
      "0 undefined"
    ],
    "correctIndex": 1,
    "explanation": "JavaScript 可以抛出任意值，而不仅限于 Error 对象。捕获到的值是数字 0，所以 typeof e 是 number。"
  },
  {
    "id": 486,
    "question": "输出是什么？\n\nconst s = '{\"a\":1,\"b\":2}';\nconst o = JSON.parse(s, (k, v) => k === \"b\" ? v * 10 : v);\nconsole.log(o.b);",
    "options": [
      "1",
      "2",
      "10",
      "20"
    ],
    "correctIndex": 3,
    "explanation": "JSON.parse 会为每个属性调用 reviver 函数。当键是 b 时，值 2 乘以 10，得到 20。"
  },
  {
    "id": 487,
    "question": "输出是什么？\n\nconsole.log(JSON.stringify({\n  a: undefined,\n  b: () => 1,\n  c: null\n}));",
    "options": [
      "{\"c\":null}",
      "{\"a\":null,\"b\":null,\"c\":null}",
      "{}",
      "{\"c\":null,\"a\":undefined}"
    ],
    "correctIndex": 0,
    "explanation": "JSON.stringify 会省略值为 undefined 或函数的对象属性。null 是合法的 JSON 值，因此只剩 c。"
  },
  {
    "id": 488,
    "question": "输出是什么？\n\nconsole.log(JSON.stringify([\n  undefined,\n  function () {},\n  null,\n  NaN\n]));",
    "options": [
      "[undefined,null,null,NaN]",
      "[null,null,null,NaN]",
      "[null,null,null,null]",
      "[]"
    ],
    "correctIndex": 2,
    "explanation": "在数组中，JSON.stringify 会把 undefined、函数和 NaN 转换为 null。原有的 null 仍是 null，因此四个条目都变成 null。"
  },
  {
    "id": 489,
    "question": "输出是什么？\n\ntry {\n  JSON.parse('{bad}');\n} catch (e) {\n  console.log(e.name);\n}",
    "options": [
      "TypeError",
      "SyntaxError",
      "JSONError",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "这段文本不是合法的 JSON，所以 JSON.parse 抛出 SyntaxError。catch 块输出错误名称。"
  },
  {
    "id": 490,
    "question": "输出是什么？\n\nconst o = { a: 1, b: 2, c: 3 };\nconsole.log(JSON.stringify(o, [\"b\", \"c\"]));",
    "options": [
      "{\"a\":1,\"b\":2,\"c\":3}",
      "{\"a\":1}",
      "{}",
      "{\"b\":2,\"c\":3}"
    ],
    "correctIndex": 3,
    "explanation": "数组形式的 replacer 相当于属性名的白名单。结果 JSON 字符串中只包含 b 和 c。"
  },
  {
    "id": 491,
    "question": "输出是什么？\n\nconst o = {\n  t: 1,\n  toJSON() { return { t: this.t + 1 }; }\n};\nconsole.log(JSON.stringify(o));",
    "options": [
      "{\"t\":2}",
      "{\"t\":1}",
      "{\"toJSON\":2}",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "JSON.stringify 在序列化对象前会先调用它的 toJSON 方法。返回的对象中 t 为 2，因此被序列化的就是它。"
  },
  {
    "id": 492,
    "question": "输出是什么？\n\nconsole.log(\n  parseInt(\"0x10\"),\n  parseInt(\"0x10\", 10),\n  parseInt(\"11\", 2)\n);",
    "options": [
      "16 16 3",
      "0 16 3",
      "16 0 3",
      "16 10 3"
    ],
    "correctIndex": 2,
    "explanation": "不指定基数时，parseInt 能识别 0x 前缀并返回 16。指定基数 10 时解析在 x 处停止，结果为 0；二进制 11 是 3。"
  },
  {
    "id": 493,
    "question": "输出是什么？\n\nconsole.log(\n  Number(\"\"),\n  Number(\"   \"),\n  Number(\"12px\")\n);",
    "options": [
      "NaN NaN NaN",
      "0 0 NaN",
      "0 0 0",
      "undefined undefined NaN"
    ],
    "correctIndex": 1,
    "explanation": "Number 会把空字符串或仅含空白的字符串转换为 0。带有非数字尾随字符的字符串不是合法数字，因此变成 NaN。"
  },
  {
    "id": 494,
    "question": "输出是什么？\n\nconsole.log(\n  Number(true),\n  Number(false),\n  Number(null),\n  Number([2])\n);",
    "options": [
      "1 0 undefined 2",
      "true false NaN 2",
      "1 0 NaN 2",
      "1 0 0 2"
    ],
    "correctIndex": 3,
    "explanation": "Number 把 true 转为 1、false 转为 0、null 转为 0。单元素数组会转换为其元素的字符串形式，所以 [2] 变成数字 2。"
  },
  {
    "id": 495,
    "question": "输出是什么？\n\nconsole.log(\"a-a-a\".replace(\"a\", \"x\"));",
    "options": [
      "x-a-a",
      "x-x-x",
      "a-a-a",
      "x"
    ],
    "correctIndex": 0,
    "explanation": "使用字符串模式时 replace 只替换第一个匹配项。第一个 a 变为 x，字符串其余部分保持不变。"
  },
  {
    "id": 496,
    "question": "输出是什么？\n\nconsole.log(\"a-a-a\".replaceAll(\"a\", \"x\"));",
    "options": [
      "x-a-a",
      "a-a-a",
      "x-x-x",
      "xxx"
    ],
    "correctIndex": 2,
    "explanation": "replaceAll 会替换所有匹配的子串。三个 a 都被替换为 x，连字符保留。"
  },
  {
    "id": 497,
    "question": "输出是什么？\n\nconsole.log(\"a,b,c,\".split(\",\").join(\"|\"));",
    "options": [
      "a|b|c",
      "a|b|c|",
      "a,b,c,",
      "a||b||c||"
    ],
    "correctIndex": 1,
    "explanation": "split 会为末尾的逗号保留一个空的尾随字段，产生四部分。用竖线连接后得到 a|b|c|。"
  },
  {
    "id": 498,
    "question": "输出是什么？\n\nconsole.log(\"abcdef\".slice(-3, -1));",
    "options": [
      "cde",
      "cd",
      "def",
      "de"
    ],
    "correctIndex": 3,
    "explanation": "slice 的负数索引从末尾开始计数。范围从 d 开始，在最后一个字符之前结束，因此结果是 de。"
  },
  {
    "id": 499,
    "question": "输出是什么？\n\nconst s = \"abcabc\";\nconsole.log(s.indexOf(\"bc\", 2));",
    "options": [
      "4",
      "2",
      "5",
      "-1"
    ],
    "correctIndex": 0,
    "explanation": "indexOf 从索引 2 开始搜索，因此索引 1 处较早的匹配被忽略。下一个 bc 从索引 4 开始。"
  },
  {
    "id": 500,
    "question": "输出是什么？\n\nconsole.log(\"abcabc\".includes(\"bc\", 3));",
    "options": [
      "false",
      "undefined",
      "true",
      "0"
    ],
    "correctIndex": 2,
    "explanation": "includes 从索引 3 开始检查。子串 bc 出现在索引 4，因此方法返回 true。"
  },
  {
    "id": 501,
    "question": "输出是什么？\n\nconst s = \"Level\";\nconst r = s.split(\"\").reverse().join(\"\");\nconsole.log(s.toLowerCase() === r.toLowerCase());",
    "options": [
      "false",
      "true",
      "throw",
      "Level"
    ],
    "correctIndex": 1,
    "explanation": "反转后的字符串是 leveL。两边转为小写后都是 level，所以严格相等检查为 true。"
  },
  {
    "id": 502,
    "question": "输出是什么？\n\nconst a = [3, 1, 3, 2, 1];\nconsole.log([...new Set(a)].sort((x, y) => x - y).join(\"\"));",
    "options": [
      "1323",
      "1123",
      "1233",
      "123"
    ],
    "correctIndex": 3,
    "explanation": "Set 只保留唯一值，即 3、1 和 2。数值排序将它们排列为 1、2、3，join 产生 123。"
  },
  {
    "id": 503,
    "question": "输出是什么？\n\nconst a = [1, 2, 3, 4, 5];\nconsole.log(a.filter(n => n % 2 === 0).length);",
    "options": [
      "2",
      "3",
      "5",
      "4"
    ],
    "correctIndex": 0,
    "explanation": "filter 保留能被 2 整除的值，即 2 和 4。结果数组的长度为 2。"
  },
  {
    "id": 504,
    "question": "输出是什么？\n\nconsole.log([1, [2, [3]]].flat(2).join(\"-\"));",
    "options": [
      "1-2",
      "1-2-3-4",
      "1-2-3",
      "4-3-2-1"
    ],
    "correctIndex": 2,
    "explanation": "深度为 2 的 flat 会展开两层嵌套数组。用连字符连接展平后的值得到 1-2-3。"
  },
  {
    "id": 505,
    "question": "输出是什么？\n\nconst users = [\n  { n: \"A\", active: false },\n  { n: \"B\", active: true }\n];\nconsole.log(users.find(u => u.active).n);",
    "options": [
      "A",
      "B",
      "undefined",
      "active"
    ],
    "correctIndex": 1,
    "explanation": "find 返回第一个 active 属性为 true 的对象。该对象的 n 等于 B。"
  },
  {
    "id": 506,
    "question": "输出是什么？\n\nconsole.log([].every(Boolean), [].some(Boolean));",
    "options": [
      "false false",
      "true true",
      "false true",
      "true false"
    ],
    "correctIndex": 3,
    "explanation": "对于空数组，every 返回 true，因为没有元素未通过测试。some 返回 false，因为没有元素通过测试。"
  },
  {
    "id": 507,
    "question": "输出是什么？\n\nconsole.log([10, 2, 1].sort().join(\",\"));",
    "options": [
      "1,10,2",
      "1,2,10",
      "10,2,1",
      "2,10,1"
    ],
    "correctIndex": 0,
    "explanation": "没有比较函数时，sort 会把元素转换为字符串并按字典序排列。按此顺序 10 排在 2 之前。"
  },
  {
    "id": 508,
    "question": "输出是什么？\n\nconsole.log([10, 2, 1].sort((a, b) => a - b).join(\",\"));",
    "options": [
      "1,10,2",
      "10,2,1",
      "1,2,10",
      "2,1,10"
    ],
    "correctIndex": 2,
    "explanation": "比较函数返回数值差，因此数组按数值升序排序。连接后得到 1,2,10。"
  },
  {
    "id": 509,
    "question": "输出是什么？\n\nconsole.log(Array.from(\"abc\", c => c.charCodeAt(0)).join(\"-\"));",
    "options": [
      "a-b-c",
      "97-98-99",
      "0-1-2",
      "97,98,99"
    ],
    "correctIndex": 1,
    "explanation": "Array.from 把字符串视为可迭代对象，并通过回调函数映射每个字符。字符编码分别是 97、98 和 99。"
  },
  {
    "id": 510,
    "question": "输出是什么？\n\nconsole.log([1, 2, 3, 4].reduce((a, b) => a + b, 0));",
    "options": [
      "0",
      "9",
      "undefined",
      "10"
    ],
    "correctIndex": 3,
    "explanation": "初始累加器为 0，每个元素依次累加到它上面。最终的累加值是 10。"
  },
  {
    "id": 511,
    "question": "输出是什么？\n\nconst counts = [\"a\", \"b\", \"a\"].reduce(\n  (acc, x) => (acc[x] = (acc[x] || 0) + 1, acc),\n  {}\n);\nconsole.log(counts.a, counts.b);",
    "options": [
      "2 1",
      "1 2",
      "2 2",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "累加器初始为空对象，并在每次调用时被修改。逗号运算符返回 acc 使归约继续，最终得到计数 2 和 1。"
  },
  {
    "id": 512,
    "question": "输出是什么？\n\nconsole.log([\"a\", \"b\", \"c\"].reduceRight((acc, x) => acc + x));",
    "options": [
      "abc",
      "acb",
      "cba",
      "bac"
    ],
    "correctIndex": 2,
    "explanation": "reduceRight 从右到左访问元素。没有初始值时，c 作为累加器的起点，随后追加 a 和 b，得到 cba。"
  },
  {
    "id": 513,
    "question": "输出是什么？\n\nconsole.log([4, 9, 2].reduce(\n  (m, n) => n > m ? n : m,\n  -Infinity\n));",
    "options": [
      "2",
      "9",
      "-Infinity",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "回调函数保留累加器与当前元素中较大的一个。从负无穷开始，使 9 成为最终的最大值。"
  },
  {
    "id": 514,
    "question": "输出是什么？\n\nconsole.log([1, 2, 3].reduce((s, n) => s + \":\" + n, \"v\"));",
    "options": [
      "1:2:3",
      "v1:2:3",
      "v:1:2",
      "v:1:2:3"
    ],
    "correctIndex": 3,
    "explanation": "字符串 v 是初始累加器。每个数字都以冒号开头追加，得到 v:1:2:3。"
  },
  {
    "id": 515,
    "question": "输出是什么？\n\nfunction f(n) {\n  return n <= 1 ? 1 : n * f(n - 1);\n}\nconsole.log(f(5));",
    "options": [
      "120",
      "24",
      "125",
      "15"
    ],
    "correctIndex": 0,
    "explanation": "这个递归函数计算阶乘。计算链是 5 * 4 * 3 * 2 * 1，结果为 120。"
  },
  {
    "id": 516,
    "question": "输出是什么？\n\nfunction fib(n) {\n  return n < 2 ? n : fib(n - 1) + fib(n - 2);\n}\nconsole.log(fib(6));",
    "options": [
      "5",
      "6",
      "8",
      "13"
    ],
    "correctIndex": 2,
    "explanation": "这个递归定义在 n 为 0 和 1 时返回 n，之后返回前两项之和。fib(6) 是 8。"
  },
  {
    "id": 517,
    "question": "输出是什么？\n\nfunction c(n) {\n  console.log(n);\n  return n === 0 ? \"end\" : c(n - 1);\n}\nconsole.log(c(2));",
    "options": [
      "2\n1\n0",
      "2\n1\n0\nend",
      "0\n1\n2\nend",
      "end"
    ],
    "correctIndex": 1,
    "explanation": "每次递归调用在调用更小的值之前先输出 n。当 n 到达 0 时函数返回 end，外层 console.log 随后将其打印。"
  },
  {
    "id": 518,
    "question": "输出是什么？\n\nfunction sum(a, i = 0) {\n  return i === a.length ? 0 : a[i] + sum(a, i + 1);\n}\nconsole.log(sum([1, 2, 3]));",
    "options": [
      "0",
      "3",
      "5",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "基准情况在最后一个索引之后返回 0。回溯时依次加上 3、2、1，总和为 6。"
  },
  {
    "id": 519,
    "question": "输出是什么？\n\nfunction rev(s) {\n  return s ? rev(s.slice(1)) + s[0] : \"\";\n}\nconsole.log(rev(\"abc\"));",
    "options": [
      "cba",
      "abc",
      "acb",
      "bca"
    ],
    "correctIndex": 0,
    "explanation": "该函数移除第一个字符，反转剩余部分，然后把第一个字符追加到末尾。反转 abc 得到 cba。"
  },
  {
    "id": 520,
    "question": "输出是什么？\n\nfunction once(fn) {\n  let done = false;\n  return (...args) => done ? undefined : (done = true, fn(...args));\n}\nconst f = once(x => x * 2);\nconsole.log(f(3), f(4));",
    "options": [
      "6 8",
      "6 6",
      "6 undefined",
      "undefined undefined"
    ],
    "correctIndex": 2,
    "explanation": "闭包在多次调用之间保留 done。第一次调用运行 fn 并返回 6，第二次调用不调用 fn，直接返回 undefined。"
  },
  {
    "id": 521,
    "question": "输出是什么？\n\nfunction throttle(fn) {\n  let last = 0;\n  return x => x - last >= 2 ? (last = x, fn(x)) : undefined;\n}\nconst f = throttle(x => x * 10);\nconsole.log(f(1), f(2), f(3));",
    "options": [
      "10 20 30",
      "undefined 20 undefined",
      "10 undefined 20",
      "undefined 20 20"
    ],
    "correctIndex": 1,
    "explanation": "参数为 1 的调用离 last 的 0 太近，因此返回 undefined。参数为 2 的调用通过并更新 last 为 2，使得参数为 3 的调用又太近。"
  },
  {
    "id": 522,
    "question": "输出是什么？\n\nfunction debounce(fn) {\n  let timer, last;\n  return {\n    call(x) { last = x; clearTimeout(timer); timer = setTimeout(() => fn(last), 0); },\n    flush() { clearTimeout(timer); fn(last); }\n  };\n}\nlet out = \"\";\nconst d = debounce(x => out += x);\nd.call(\"a\"); d.call(\"b\"); d.flush(); console.log(out);",
    "options": [
      "ab",
      "a",
      "空字符串",
      "b"
    ],
    "correctIndex": 3,
    "explanation": "每次调用都会取消待执行的定时器并保存最新的值。flush 取消定时器，只用最新的值 b 运行 fn。"
  },
  {
    "id": 523,
    "question": "输出是什么？\n\nfunction memo(fn) {\n  const cache = {};\n  return x => x in cache ? cache[x] : (cache[x] = fn(x));\n}\nconst f = memo(x => x * x);\nconsole.log(f(3), f(3));",
    "options": [
      "9 9",
      "9 undefined",
      "undefined 9",
      "3 3"
    ],
    "correctIndex": 0,
    "explanation": "第一次调用把结果以键 3 存入闭包缓存。第二次调用找到该键，直接返回缓存值 9，不再重新计算。"
  },
  {
    "id": 524,
    "question": "输出是什么？\n\nconst features = { structuredClone: undefined };\nconsole.log(\"structuredClone\" in features ? \"listed\" : \"missing\");",
    "options": [
      "missing",
      "undefined",
      "listed",
      "throw"
    ],
    "correctIndex": 2,
    "explanation": "in 运算符检查对象上是否存在某个属性键。值为 undefined 的属性仍然存在，因此结果是 listed。"
  },
  {
    "id": 525,
    "question": "输出是什么？\n\ndocument.querySelector(\"#btn\").addEventListener(\"click\", e => {\n  console.log(e.target.id, e.currentTarget.id);\n});\n// click #btn",
    "options": [
      "btn undefined",
      "btn btn",
      "#btn #btn",
      "undefined btn"
    ],
    "correctIndex": 1,
    "explanation": "当按钮本身被点击时，event.target 和 event.currentTarget 都指向该按钮。它的 id 是 btn。"
  },
  {
    "id": 526,
    "question": "输出是什么？\n\ndocument.querySelector(\"#child\").addEventListener(\"click\", () => console.log(\"child\"));\ndocument.querySelector(\"#parent\").addEventListener(\"click\", () => console.log(\"parent\"));\n// click #child",
    "options": [
      "parent",
      "child",
      "parent\nchild",
      "child\nparent"
    ],
    "correctIndex": 3,
    "explanation": "子元素上的处理器在目标阶段运行。点击随后冒泡到父元素，因此 parent 第二个被输出。"
  },
  {
    "id": 527,
    "question": "输出是什么？\n\nlocalStorage.setItem(\"count\", 2);\nconsole.log(localStorage.getItem(\"count\"), typeof localStorage.getItem(\"count\"));",
    "options": [
      "2 string",
      "2 number",
      "null string",
      "\"2\" object"
    ],
    "correctIndex": 0,
    "explanation": "Web Storage 以字符串形式存储值。getItem 返回字符串 2，因此 typeof 是 string。"
  },
  {
    "id": 528,
    "question": "输出是什么？\n\nconst response = {\n  ok: true,\n  json: () => Promise.resolve({ items: [1, 2] })\n};\nresponse.json().then(data => console.log(data.items.length));",
    "options": [
      "0",
      "undefined",
      "2",
      "1"
    ],
    "correctIndex": 2,
    "explanation": "response.json 解析为带有 items 数组的对象。该数组有两个元素，因此长度为 2。"
  },
  {
    "id": 529,
    "question": "输出是什么？\n\n// lib.js\nexport const step = 2;\nexport default 10;\n// main.js\nimport base, { step as delta } from \"./lib.js\";\nconsole.log(base + delta);",
    "options": [
      "10",
      "12",
      "2",
      "102"
    ],
    "correctIndex": 1,
    "explanation": "默认导出被导入为 base，具名导出 step 被重命名为 delta。10 加 2 得到 12。"
  },
  {
    "id": 530,
    "question": "输出是什么？\n\nconst a = { n: 1, nested: { ok: true } };\nconst b = structuredClone(a);\nb.nested.ok = false;\nconsole.log(a.nested.ok, b.nested.ok, a === b);",
    "options": [
      "true true false",
      "false false true",
      "true false true",
      "true false false"
    ],
    "correctIndex": 3,
    "explanation": "structuredClone 会深拷贝对象，包括嵌套对象。修改 b.nested.ok 不影响 a，两个根对象也是不同的引用。"
  }
];
