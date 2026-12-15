# Tổng hợp kiến thức cơ bản JavaScript

Tài liệu đi theo 3 phần. Mỗi mục có **ví dụ** và **giải thích** ngay bên dưới. Ví dụ chạy được bằng Node.js (`node file.js`) hoặc dán vào Console của trình duyệt (F12). Ví dụ có `await` nằm ngoài hàm chạy được trong Console hoặc trong file `.mjs`.

- **Phần 1 – Nền tảng:** cú pháp, hàm, mảng, object
- **Phần 2 – Cơ chế ngôn ngữ:** scope, closure, `this`, class, module
- **Phần 3 – Bất đồng bộ:** callback, Promise, async/await

---

## Mục lục

1. [Cú pháp cơ bản](#1-cú-pháp-cơ-bản)
2. [Hàm](#2-hàm)
3. [Mảng](#3-mảng)
4. [Object](#4-object)
5. [Scope](#5-scope)
6. [Closure](#6-closure)
7. [this](#7-this)
8. [Class](#8-class)
9. [Module](#9-module)
10. [Bất đồng bộ và callback](#10-bất-đồng-bộ-và-callback)
11. [Promise](#11-promise)
12. [async/await](#12-asyncawait)
13. [Bảng tóm tắt nhanh](#13-bảng-tóm-tắt-nhanh)

---

# PHẦN 1 – NỀN TẢNG

## 1. Cú pháp cơ bản

### 1.1. Khai báo biến: `const`, `let`, `var`

```js
const PI = 3.14;
let count = 0;
count = count + 1;
console.log(count); // 1

// PI = 3;          // ❌ TypeError: Assignment to constant variable.

const user = { name: "An" };
user.name = "Bình"; // ✅ được phép
console.log(user);  // { name: 'Bình' }
```

**Giải thích:**
- `const`: không gán lại được biến. Dùng mặc định cho mọi thứ.
- `let`: gán lại được. Chỉ dùng khi giá trị thật sự cần thay đổi (bộ đếm, biến trong vòng lặp).
- `const user` chỉ khóa **tham chiếu** (biến `user` luôn trỏ tới cùng một object), không khóa **nội dung** bên trong object. Vì vậy `user.name = "Bình"` vẫn hợp lệ, còn `user = {}` thì lỗi.
- `var` là cách cũ, có phạm vi theo hàm và bị hoisting (xem mục 5). Không nên dùng trong code mới.

| | `var` | `let` | `const` |
|---|---|---|---|
| Phạm vi | Hàm | Khối `{}` | Khối `{}` |
| Gán lại | Có | Có | Không |
| Dùng trước khai báo | `undefined` | Lỗi | Lỗi |

#### Ví dụ thực tế: khi nào dùng `const`, `let`, `var`

```js
// ---- CONST: dùng mặc định cho mọi thứ ----

const API_URL = "http://localhost:5000/api";
// Lý do: URL cố định, không bao giờ gán lại. const ngăn gán nhầm.

const user = { name: "An", role: "admin" };
user.role = "member";   // ✅ sửa nội dung được
// user = {};            // ❌ TypeError — không gán lại biến được
// Lý do: user luôn trỏ cùng một object. Dùng const để đảm bảo
// không ai vô tình viết user = khácObject, gây mất dữ liệu.

const scores = [9, 7, 8];
scores.push(10);         // ✅ [9, 7, 8, 10]
scores.sort((a, b) => a - b); // ✅ [7, 8, 9, 10]
// scores = [];           // ❌ TypeError
// Lý do: mảng vẫn là mảng đó, chỉ nội dung thay đổi. const bảo vệ
// biến không bị gán thành thứ khác (số, null, mảng mới…).

const handleClick = () => console.log("Clicked");
// Lý do: hàm gán vào biến thì hầu như không bao giờ gán lại.
// Dùng const để chắc chắn handleClick luôn là hàm này.


// ---- LET: chỉ khi giá trị thật sự cần thay đổi ----

let count = 0;
count++;                 // 1
count++;                 // 2
// Lý do: bộ đếm tăng dần, cần gán lại nhiều lần → let.

let isLoading = true;
// ... gọi API ...
isLoading = false;
// Lý do: trạng thái chuyển từ true sang false → let.

let result = null;
if (Math.random() > 0.5) {
  result = "Thắng";
} else {
  result = "Thua";
}
// Lý do: giá trị phụ thuộc điều kiện, gán ở nhiều nhánh → let.
// (Có thể viết gọn hơn bằng const + ternary:
//   const result = Math.random() > 0.5 ? "Thắng" : "Thua";
//  Khi viết được bằng const thì nên ưu tiên const.)

for (let i = 0; i < 5; i++) {
  console.log(i); // 0 1 2 3 4
}
// Lý do: biến vòng lặp thay đổi mỗi lượt → let.
// Nếu dùng const ở đây sẽ lỗi vì i++ gán lại giá trị.


// ---- VAR: không nên dùng trong code mới ----

function oldCode() {
  if (true) {
    var secret = "abc";  // var KHÔNG tôn trọng block scope
  }
  console.log(secret);   // "abc" — lọt ra ngoài khối if!
}
// Lý do KHÔNG dùng var:
// 1. Phạm vi theo hàm, không theo khối → biến lọt ra ngoài if/for.
// 2. Hoisting thành undefined → đọc trước khi gán không lỗi, che giấu bug.
// 3. Trong vòng lặp chỉ có MỘT biến dùng chung → gây bug với setTimeout
//    (xem mục 5.3 để thấy ví dụ cụ thể).
// Chỉ gặp var khi đọc code cũ (trước ES6/2015). Code mới dùng const/let.
```

**Tóm lại — quy tắc chọn:**

1. **Mặc định dùng `const`** — kể cả object và mảng (chỉ khóa tham chiếu, không khóa nội dung).
2. **Đổi sang `let`** khi trình biên dịch hoặc logic buộc phải gán lại (bộ đếm, cờ trạng thái, biến vòng lặp, giá trị tính ở nhiều nhánh if/else).
3. **Không dùng `var`** — `let` làm mọi thứ `var` làm, nhưng an toàn hơn nhờ block scope và TDZ.

### 1.2. Kiểu dữ liệu

```js
console.log(typeof "hello");    // "string"
console.log(typeof 42);         // "number"
console.log(typeof 3.14);       // "number"
console.log(typeof true);       // "boolean"
console.log(typeof undefined);  // "undefined"
console.log(typeof null);       // "object"   ← lỗi lịch sử của JS
console.log(typeof 10n);        // "bigint"
console.log(typeof Symbol());   // "symbol"
console.log(typeof {});         // "object"
console.log(typeof []);         // "object"
console.log(typeof function(){}); // "function"
console.log(Array.isArray([])); // true
```

**Giải thích:**
- JS có **7 kiểu nguyên thủy** (primitive): `string`, `number`, `bigint`, `boolean`, `undefined`, `null`, `symbol`. Mọi thứ còn lại là **object** (kể cả mảng và hàm).
- Chỉ có một kiểu `number` cho cả số nguyên và số thực.
- `typeof null` trả về `"object"` là lỗi từ phiên bản đầu của JS, giữ lại để không phá code cũ. Kiểm tra null bằng `x === null`.
- `typeof []` cũng là `"object"`, nên để kiểm tra mảng phải dùng `Array.isArray()`.
- `undefined` = biến chưa được gán. `null` = lập trình viên cố ý gán "không có giá trị".

### 1.3. So sánh `==` và `===`

```js
console.log(1 == "1");          // true
console.log(1 === "1");         // false
console.log(0 == "");           // true
console.log(null == undefined); // true
console.log(null === undefined);// false
console.log(NaN === NaN);       // false
```

**Giải thích:**
- `==` **ép kiểu** hai vế về cùng kiểu rồi mới so sánh: `"1"` bị đổi thành số `1`, `""` bị đổi thành `0`. Kết quả khó đoán.
- `===` so sánh **cả kiểu lẫn giá trị**, không ép kiểu. **Luôn dùng `===` và `!==`.**
- `NaN` (Not a Number) là giá trị duy nhất không bằng chính nó. Kiểm tra bằng `Number.isNaN(x)`.

### 1.4. Truthy và falsy

```js
const values = [0, "", null, undefined, NaN, false, "0", [], {}];
for (const v of values) {
  console.log(JSON.stringify(v), "→", v ? "truthy" : "falsy");
}
// 0 → falsy
// "" → falsy
// null → falsy
// undefined → falsy   (JSON.stringify in ra undefined)
// null → falsy        (NaN được JSON.stringify in thành null)
// false → falsy
// "0" → truthy
// [] → truthy
// {} → truthy
```

**Giải thích:**
- Khi đặt một giá trị vào `if (...)`, JS đổi nó sang boolean.
- **8 giá trị falsy:** `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`. Mọi giá trị khác đều **truthy**.
- Bẫy hay gặp: chuỗi `"0"`, mảng rỗng `[]` và object rỗng `{}` đều là truthy. Muốn kiểm tra mảng rỗng phải viết `if (arr.length === 0)`.

### 1.5. Toán tử `||`, `??`, `?.`

```js
const input = 0;

const a = input || 10;  // 10
const b = input ?? 10;  // 0

const user = { profile: null };
console.log(user.profile?.avatar);  // undefined (không lỗi)
// console.log(user.profile.avatar); // ❌ TypeError: Cannot read properties of null
```

**Giải thích:**
- `a || b`: lấy `b` khi `a` là **falsy**. Vì `0` là falsy nên `a = 10`. Đây thường là lỗi nếu `0` là giá trị hợp lệ (số lượng, giá tiền).
- `a ?? b` (nullish coalescing): chỉ lấy `b` khi `a` là `null` hoặc `undefined`. Vì vậy `b = 0` giữ đúng giá trị.
- `?.` (optional chaining): nếu vế trái là `null`/`undefined` thì dừng và trả về `undefined`, thay vì ném lỗi.

### 1.6. Chuỗi và template literal

```js
const name = "An";
const age = 20;

const s1 = "Xin chào " + name + ", bạn " + age + " tuổi";
const s2 = `Xin chào ${name}, năm sau bạn ${age + 1} tuổi`;

console.log(s2);                       // Xin chào An, năm sau bạn 21 tuổi
console.log("JavaScript".slice(0, 4)); // "Java"
console.log("a,b,c".split(","));       // [ 'a', 'b', 'c' ]
console.log("  hi  ".trim());          // "hi"
console.log("5" + 1);                  // "51"
console.log("5" - 1);                  // 4
```

**Giải thích:**
- Template literal dùng dấu backtick `` ` ``, chèn biểu thức bằng `${...}` và viết được nhiều dòng. Dễ đọc hơn cộng chuỗi bằng `+`.
- `"5" + 1` cho ra `"51"` vì khi một vế là chuỗi, `+` là **nối chuỗi**. Còn `-` chỉ có nghĩa với số nên `"5"` bị ép thành số 5.

### 1.7. Điều kiện và vòng lặp

```js
const score = 7;

if (score >= 8) {
  console.log("Giỏi");
} else if (score >= 5) {
  console.log("Đạt");      // ← in ra dòng này
} else {
  console.log("Chưa đạt");
}

const label = score >= 5 ? "Qua môn" : "Học lại"; // "Qua môn"

const fruits = ["táo", "cam", "xoài"];
for (let i = 0; i < fruits.length; i++) console.log(i, fruits[i]);
for (const f of fruits) console.log(f);           // duyệt GIÁ TRỊ

const user = { name: "An", age: 20 };
for (const key in user) console.log(key, user[key]); // duyệt KEY
```

**Giải thích:**
- Toán tử ba ngôi `điều_kiện ? A : B` dùng khi cần **chọn một giá trị**, gọn hơn if/else.
- `for...of` duyệt **giá trị** của mảng, chuỗi, Map, Set.
- `for...in` duyệt **key** của object. Không dùng `for...in` cho mảng vì thứ tự và kiểu key (chuỗi) dễ gây lỗi.

---

## 2. Hàm

### 2.1. Ba cách khai báo hàm

```js
// 1. Function declaration
function add(a, b) {
  return a + b;
}

// 2. Function expression
const subtract = function (a, b) {
  return a - b;
};

// 3. Arrow function
const multiply = (a, b) => a * b;
const square = x => x * x;
const makeUser = name => ({ name, createdAt: Date.now() });

console.log(add(2, 3));      // 5
console.log(multiply(2, 3)); // 6
console.log(square(4));      // 16
```

**Giải thích:**
- **Declaration** được hoisting (đưa lên đầu scope), nên có thể gọi `add()` ở dòng phía trên chỗ khai báo.
- **Expression** và **arrow** gán hàm vào biến `const`, nên phải khai báo trước khi gọi.
- Arrow function viết trên một dòng thì **tự return** kết quả biểu thức. Có một tham số thì bỏ được ngoặc `()`.
- Muốn arrow function trả về object phải bọc trong `()`: `=> ({ name })`. Nếu không, JS hiểu `{` là mở thân hàm.
- Khác biệt quan trọng nhất: arrow function **không có `this` riêng** (xem mục 7).

### 2.2. Tham số: mặc định, rest, destructuring

```js
function greet(name = "Khách") {
  return `Chào ${name}`;
}
console.log(greet());     // "Chào Khách"
console.log(greet("An")); // "Chào An"

function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}
console.log(sum(1, 2, 3, 4)); // 10

function createProduct({ name, price, stock = 0 }) {
  return `${name}: ${price}đ, còn ${stock}`;
}
console.log(createProduct({ name: "Áo", price: 200 })); // "Áo: 200đ, còn 0"
```

**Giải thích:**
- `name = "Khách"`: giá trị mặc định, dùng khi không truyền hoặc truyền `undefined`.
- `...numbers` (rest parameter): gom **tất cả tham số còn lại** thành một mảng, nên `sum` nhận được bao nhiêu số cũng được.
- `{ name, price, stock = 0 }`: tách thuộc tính của object truyền vào ngay trong tham số. Cách này phổ biến khi hàm nhận nhiều tùy chọn: người gọi không phải nhớ thứ tự tham số.

### 2.3. Hàm là giá trị: callback và hàm bậc cao

```js
function calculate(a, b, operation) {
  return operation(a, b);
}
console.log(calculate(10, 5, (x, y) => x + y)); // 15
console.log(calculate(10, 5, (x, y) => x * y)); // 50

function createMultiplier(factor) {
  return x => x * factor;
}
const double = createMultiplier(2);
const triple = createMultiplier(3);
console.log(double(5)); // 10
console.log(triple(5)); // 15
```

**Giải thích:**
- Trong JS, hàm là **giá trị** như số hay chuỗi: gán được vào biến, truyền làm tham số, trả về từ hàm khác.
- `operation` là **callback**: hàm truyền vào để hàm khác gọi. `calculate` không cần biết phép tính cụ thể là gì.
- `createMultiplier` là **hàm bậc cao** (higher-order function) vì nó trả về một hàm. `double` "nhớ" `factor = 2` nhờ closure (mục 6).

---

## 3. Mảng

### 3.1. Tạo, truy cập, thêm, xóa

```js
const nums = [10, 20, 30];

console.log(nums[0]);     // 10
console.log(nums.at(-1)); // 30
console.log(nums.length); // 3

nums.push(40);    // [10, 20, 30, 40]
nums.pop();       // [10, 20, 30]     → trả về 40
nums.unshift(5);  // [5, 10, 20, 30]
nums.shift();     // [10, 20, 30]     → trả về 5
nums.splice(1, 1);// [10, 30]         → xóa 1 phần tử tại vị trí 1
console.log(nums);
```

**Giải thích:**
- Chỉ số bắt đầu từ **0**. `at(-1)` lấy phần tử cuối, gọn hơn `nums[nums.length - 1]`.
- `push`/`pop` làm việc ở **cuối** mảng, `unshift`/`shift` ở **đầu** mảng.
- `splice(vị_trí, số_lượng)` xóa (hoặc chèn) tại vị trí bất kỳ.
- Các phương thức này **thay đổi mảng gốc**. `nums` khai báo bằng `const` vẫn sửa được nội dung, như đã giải thích ở mục 1.1.

### 3.2. `map`, `filter`, `reduce`, `find`

```js
const products = [
  { name: "Áo",   price: 200, inStock: true  },
  { name: "Quần", price: 350, inStock: false },
  { name: "Mũ",   price: 100, inStock: true  },
];

const names = products.map(p => p.name);
console.log(names); // [ 'Áo', 'Quần', 'Mũ' ]

const available = products.filter(p => p.inStock);
console.log(available.length); // 2

const total = products.reduce((sum, p) => sum + p.price, 0);
console.log(total); // 650

const cheap = products.find(p => p.price < 150);
console.log(cheap); // { name: 'Mũ', price: 100, inStock: true }

console.log(products.some(p => p.price > 300));  // true
console.log(products.every(p => p.price > 50));  // true
```

**Giải thích:**
- `map(fn)`: **biến đổi** từng phần tử, trả về mảng mới **cùng độ dài**.
- `filter(fn)`: **giữ lại** phần tử mà `fn` trả về `true`, trả về mảng mới.
- `reduce(fn, giá_trị_đầu)`: **gộp** cả mảng thành một giá trị. Chạy từng bước như sau:
  - Bắt đầu `sum = 0`
  - Áo: `0 + 200 = 200`
  - Quần: `200 + 350 = 550`
  - Mũ: `550 + 100 = 650`
- `find(fn)`: trả về **phần tử đầu tiên** thỏa điều kiện, hoặc `undefined` nếu không có.
- `some`: có **ít nhất một** phần tử thỏa. `every`: **tất cả** đều thỏa.
- Cả nhóm này **không thay đổi mảng gốc**, nên an toàn hơn và dễ đoán hơn.

### 3.3. Nối chuỗi phương thức và `sort`

```js
const totalInStock = products
  .filter(p => p.inStock)  // [Áo, Mũ]
  .map(p => p.price)       // [200, 100]
  .reduce((a, b) => a + b, 0);
console.log(totalInStock); // 300

console.log([10, 9, 1].sort());                // [ 1, 10, 9 ]  ← sai
console.log([10, 9, 1].sort((a, b) => a - b)); // [ 1, 9, 10 ]  ← đúng

const byPrice = [...products].sort((a, b) => a.price - b.price);
console.log(byPrice.map(p => p.name)); // [ 'Mũ', 'Áo', 'Quần' ]
```

**Giải thích:**
- Mỗi phương thức trả về mảng mới, nên có thể nối liên tiếp như một dây chuyền xử lý.
- `sort()` mặc định **so sánh dạng chuỗi**: `"10"` đứng trước `"9"` vì ký tự `"1"` nhỏ hơn `"9"`. Với số, luôn truyền hàm so sánh `(a, b) => a - b`: kết quả âm thì `a` đứng trước, dương thì `b` đứng trước.
- `sort` **thay đổi mảng gốc**, nên ví dụ cuối sao chép bằng `[...products]` trước khi sắp xếp.

### 3.4. Destructuring và spread với mảng

```js
const [first, second, ...rest] = [1, 2, 3, 4, 5];
console.log(first, second, rest); // 1 2 [ 3, 4, 5 ]

let x = 1, y = 2;
[x, y] = [y, x];
console.log(x, y); // 2 1

const a = [1, 2];
const b = [3, 4];
const merged = [...a, ...b, 5];        // [1, 2, 3, 4, 5]
const unique = [...new Set([1, 1, 2, 3, 3])]; // [1, 2, 3]
console.log(Math.max(...merged));      // 5
```

**Giải thích:**
- **Destructuring** lấy phần tử ra biến **theo vị trí**. `...rest` gom phần còn lại.
- `[x, y] = [y, x]` hoán đổi hai biến mà không cần biến tạm.
- **Spread** `...` trải các phần tử của mảng ra: dùng để gộp mảng, sao chép, hoặc truyền mảng làm danh sách tham số (`Math.max(...merged)` tương đương `Math.max(1, 2, 3, 4, 5)`).
- `new Set(...)` tự loại phần tử trùng, spread lại thành mảng để có mảng không trùng.

---

## 4. Object

### 4.1. Tạo và truy cập

```js
const field = "email";

const user = {
  name: "An",
  age: 20,
  "full name": "Nguyễn Văn An",
  [field]: "an@example.com",
  greet() {
    return `Xin chào, tôi là ${this.name}`;
  },
};

console.log(user.name);         // "An"
console.log(user["full name"]); // "Nguyễn Văn An"
console.log(user.email);        // "an@example.com"
console.log(user.greet());      // "Xin chào, tôi là An"

user.phone = "0901234567";      // thêm thuộc tính
delete user.age;                // xóa thuộc tính
console.log("age" in user);     // false
console.log(user.address);      // undefined
```

**Giải thích:**
- Object là tập hợp các cặp **key: value**.
- Truy cập bằng **dấu chấm** (`user.name`) khi biết tên key, bằng **ngoặc vuông** (`user["full name"]`) khi key có ký tự đặc biệt hoặc nằm trong biến.
- `[field]: ...` là **computed key**: key lấy từ giá trị của biến `field`, tức là `"email"`.
- `greet() {...}` là cách viết gọn của method. Bên trong, `this` trỏ tới `user` khi gọi bằng `user.greet()`.
- Đọc thuộc tính không tồn tại trả về `undefined`, không báo lỗi.

### 4.2. Shorthand, destructuring, spread

```js
const name = "Bình";
const age = 22;
const student = { name, age };   // { name: 'Bình', age: 22 }

const { name: studentName, age: studentAge, school = "Chưa có" } = student;
console.log(studentName, studentAge, school); // Bình 22 Chưa có

const updated = { ...student, age: 23, city: "Hà Nội" };
console.log(updated);  // { name: 'Bình', age: 23, city: 'Hà Nội' }
console.log(student);  // { name: 'Bình', age: 22 }  ← không đổi
```

**Giải thích:**
- `{ name, age }` là shorthand của `{ name: name, age: age }`, dùng khi tên key trùng tên biến.
- Destructuring object lấy theo **tên key**, không theo thứ tự. `name: studentName` nghĩa là "lấy key `name`, đặt vào biến `studentName`". `school = "Chưa có"` là giá trị mặc định vì key `school` không tồn tại.
- `{ ...student, age: 23 }` sao chép mọi thuộc tính của `student`, rồi **ghi đè** `age`. Key đứng sau thắng. Object gốc giữ nguyên, nên đây là cách cập nhật dữ liệu trong React/Redux.

### 4.3. Tham chiếu: sao chép nông và sâu

```js
const original = { name: "An", address: { city: "Huế" } };

const sameRef = original;
sameRef.name = "Bình";
console.log(original.name); // "Bình"

const shallow = { ...original };
shallow.address.city = "Đà Nẵng";
console.log(original.address.city); // "Đà Nẵng"

const deep = structuredClone(original);
deep.address.city = "Hà Nội";
console.log(original.address.city); // "Đà Nẵng" ← không bị ảnh hưởng
```

**Giải thích:**
- Biến object chỉ lưu **địa chỉ** (tham chiếu) tới object. `sameRef = original` sao chép địa chỉ, nên hai biến trỏ cùng một object.
- Spread tạo object mới nhưng chỉ sao chép **tầng ngoài cùng**. `address` bên trong vẫn là cùng một object, nên sửa `shallow.address` cũng làm đổi `original.address`.
- `structuredClone()` sao chép **sâu** mọi tầng, tạo bản độc lập hoàn toàn.

### 4.4. Duyệt và biến đổi object

```js
const prices = { ao: 200, quan: 350, mu: 100 };

console.log(Object.keys(prices));    // [ 'ao', 'quan', 'mu' ]
console.log(Object.values(prices));  // [ 200, 350, 100 ]
console.log(Object.entries(prices)); // [ ['ao', 200], ['quan', 350], ['mu', 100] ]

for (const [item, price] of Object.entries(prices)) {
  console.log(`${item}: ${price}đ`);
}

const discounted = Object.fromEntries(
  Object.entries(prices).map(([k, v]) => [k, v * 0.9])
);
console.log(discounted); // { ao: 180, quan: 315, mu: 90 }

const json = JSON.stringify(prices); // '{"ao":200,"quan":350,"mu":100}'
const back = JSON.parse(json);       // object như cũ
```

**Giải thích:**
- Object không có `map`/`filter`. Cách làm chuẩn: `Object.entries()` biến object thành mảng các cặp `[key, value]`, xử lý bằng phương thức mảng, rồi `Object.fromEntries()` ghép lại thành object.
- `JSON.stringify` biến object thành chuỗi JSON (để gửi qua API, lưu localStorage). `JSON.parse` làm ngược lại.

---

# PHẦN 2 – CƠ CHẾ NGÔN NGỮ

## 5. Scope

Scope (phạm vi) là vùng code mà một biến **có thể được truy cập**.

### 5.1. Các loại scope và scope chain

```js
const appName = "RentMate";          // global scope

function outer() {
  const outerVar = "ngoài";          // function scope của outer

  function inner() {
    const innerVar = "trong";        // function scope của inner
    console.log(appName, outerVar, innerVar); // RentMate ngoài trong
  }

  inner();
  // console.log(innerVar);          // ❌ ReferenceError
}
outer();

if (true) {
  const blockVar = "khối";           // block scope
  var oldVar = "var";                // var bỏ qua khối
}
// console.log(blockVar);            // ❌ ReferenceError
console.log(oldVar);                 // "var"
```

**Giải thích:**
- **Global scope:** khai báo ngoài mọi hàm và khối, dùng được ở khắp nơi.
- **Function scope:** biến khai báo trong hàm chỉ dùng được trong hàm đó.
- **Block scope:** `let`/`const` khai báo trong `{ }` (if, for, while) chỉ sống trong khối đó. `var` **không** tôn trọng block scope, nên `oldVar` lọt ra ngoài khối `if`.
- **Scope chain:** khi dùng một biến, JS tìm ở scope hiện tại trước, không thấy thì tìm dần ra các scope bao ngoài cho đến global. Vì vậy `inner` thấy được `outerVar` và `appName`, nhưng `outer` không thấy được `innerVar` (chỉ tìm ra ngoài, không tìm vào trong).
- JS dùng **lexical scope**: scope được quyết định theo **vị trí viết code**, không theo nơi hàm được gọi.

### 5.2. Hoisting

```js
console.log(a);  // undefined
var a = 5;

// console.log(b); // ❌ ReferenceError: Cannot access 'b' before initialization
let b = 5;

sayHi();          // "Hi!"
function sayHi() { console.log("Hi!"); }

// sayBye();      // ❌ ReferenceError
const sayBye = () => console.log("Bye!");
```

**Giải thích:**
- Trước khi chạy, JS "đưa" các khai báo lên đầu scope. Đó là **hoisting**.
- `var a` được hoist và gán sẵn `undefined`, nên đọc trước khi gán không lỗi mà ra `undefined`. Điều này dễ che giấu bug.
- `let`/`const` cũng được hoist nhưng nằm trong **TDZ** (Temporal Dead Zone, vùng chết tạm thời) cho đến dòng khai báo. Truy cập sớm sẽ lỗi, giúp phát hiện bug ngay.
- Function declaration được hoist **cả thân hàm**, nên gọi trước được. Arrow function gán vào `const` thì theo luật của `const`.

### 5.3. Bẫy kinh điển: `var` trong vòng lặp

```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var:", i), 100);
}
// var: 3  var: 3  var: 3

for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("let:", j), 100);
}
// let: 0  let: 1  let: 2
```

**Giải thích:**
- `var i` chỉ có **một biến duy nhất** cho cả vòng lặp (function scope). Khi các callback chạy sau 100ms, vòng lặp đã kết thúc và `i = 3`, nên cả ba in ra 3.
- `let j` tạo **một biến mới cho mỗi lượt lặp** (block scope). Mỗi callback giữ đúng `j` của lượt mình: 0, 1, 2.

---

## 6. Closure

**Closure** là khi một hàm **nhớ và truy cập được biến của scope nơi nó được tạo ra**, kể cả khi scope đó đã chạy xong.

### 6.1. Ví dụ cơ bản: bộ đếm

```js
function createCounter() {
  let count = 0;

  return {
    increment() { count++; return count; },
    decrement() { count--; return count; },
    getValue()  { return count; },
  };
}

const counterA = createCounter();
console.log(counterA.increment()); // 1
console.log(counterA.increment()); // 2
console.log(counterA.decrement()); // 1

const counterB = createCounter();
console.log(counterB.increment()); // 1  ← độc lập với counterA

console.log(counterA.count);       // undefined
```

**Giải thích:**
1. Gọi `createCounter()` tạo ra biến `count = 0` và ba hàm.
2. `createCounter` chạy xong và return. Bình thường `count` sẽ bị xóa khỏi bộ nhớ.
3. Nhưng ba hàm trả về vẫn **tham chiếu** tới `count`, nên JS giữ `count` lại. Ba hàm cùng với biến `count` mà chúng nhớ tạo thành **closure**.
4. Mỗi lần gọi `createCounter()` tạo một `count` **mới**, nên `counterA` và `counterB` không ảnh hưởng nhau.
5. Bên ngoài không có cách nào đọc hay sửa trực tiếp `count` (`counterA.count` là `undefined`). Chỉ được thay đổi qua `increment`/`decrement`. Đây là cách tạo **biến private** trong JS.

### 6.2. Function factory

```js
function createGreeting(greeting) {
  return function (name) {
    return `${greeting}, ${name}!`;
  };
}

const sayHello = createGreeting("Hello");
const sayXinChao = createGreeting("Xin chào");

console.log(sayHello("An"));   // "Hello, An!"
console.log(sayXinChao("An")); // "Xin chào, An!"
```

**Giải thích:**
- `createGreeting` là một "nhà máy" sản xuất hàm. Mỗi hàm được tạo ra **nhớ** giá trị `greeting` riêng của nó.
- `sayHello` nhớ `"Hello"`, `sayXinChao` nhớ `"Xin chào"`, dù `createGreeting` đã chạy xong từ lâu.

### 6.3. Ứng dụng thực tế: cache kết quả (memoize)

```js
function memoize(fn) {
  const cache = {};
  return function (n) {
    if (n in cache) {
      console.log(`Lấy từ cache: ${n}`);
      return cache[n];
    }
    console.log(`Tính mới: ${n}`);
    const result = fn(n);
    cache[n] = result;
    return result;
  };
}

const slowSquare = n => n * n;
const fastSquare = memoize(slowSquare);

fastSquare(5); // Tính mới: 5      → 25
fastSquare(5); // Lấy từ cache: 5  → 25
fastSquare(6); // Tính mới: 6      → 36
```

**Giải thích:**
- `cache` nằm trong closure của hàm trả về. Nó **tồn tại qua nhiều lần gọi** nhưng không lộ ra ngoài.
- Lần đầu gọi với `5` thì tính rồi lưu vào `cache`. Lần sau gọi lại với `5` thì lấy kết quả có sẵn, không tính lại.

### 6.4. Ứng dụng thực tế: debounce

```js
function debounce(fn, delay) {
  let timerId;
  return function (...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delay);
  };
}

const search = debounce(keyword => console.log("Tìm:", keyword), 300);
search("j");
search("ja");
search("jav");  // chỉ dòng này thực sự chạy sau 300ms → "Tìm: jav"
```

**Giải thích:**
- `timerId` được closure giữ lại giữa các lần gọi `search`.
- Mỗi lần gọi, hẹn giờ cũ bị hủy (`clearTimeout`) và hẹn giờ mới được đặt. Vì vậy chỉ lần gọi **cuối cùng** sau khi ngừng gõ 300ms mới chạy.
- Dùng cho ô tìm kiếm: không gửi request mỗi lần gõ phím.

---

## 7. `this`

`this` là object "đang gọi" hàm. Với **function thường**, `this` được quyết định **lúc gọi hàm**, không phải lúc viết hàm.

### 7.1. Các quy tắc xác định `this`

```js
"use strict";

const user = {
  name: "An",
  greet() {
    return `Tôi là ${this.name}`;
  },
};

// 1. Gọi qua object → this = object trước dấu chấm
console.log(user.greet()); // "Tôi là An"

// 2. Tách hàm ra rồi gọi trơn → this = undefined (strict mode)
const greetFn = user.greet;
// greetFn();              // ❌ TypeError: Cannot read properties of undefined

// 3. Gắn sang object khác
const admin = { name: "Admin", greet: user.greet };
console.log(admin.greet()); // "Tôi là Admin"

// 4. new → this = object mới được tạo
function Person(name) {
  this.name = name;
}
const p = new Person("Bình");
console.log(p.name); // "Bình"
```

**Giải thích:**
- Cùng một hàm `greet` nhưng `this` khác nhau tùy **cách gọi**:
  - `user.greet()`: `this` là `user`.
  - `admin.greet()`: `this` là `admin`, dù hàm được định nghĩa trong `user`.
  - `greetFn()` gọi trơn, không có object đứng trước: `this` là `undefined` trong strict mode (module và class luôn ở strict mode), hoặc object toàn cục ở chế độ thường.
  - `new Person()`: JS tạo object rỗng mới, gán làm `this`, chạy hàm, rồi trả về object đó.

| Cách gọi | `this` là |
|---|---|
| `obj.method()` | `obj` |
| `fn()` | `undefined` (strict) / global |
| `new Fn()` | Object mới |
| `fn.call(obj)` / `fn.apply(obj)` / `fn.bind(obj)` | `obj` |
| Arrow function | `this` của scope bao ngoài |

### 7.2. Arrow function không có `this` riêng

```js
const timer = {
  seconds: 0,

  startWrong() {
    setTimeout(function () {
      this.seconds++;            // this KHÔNG phải timer
      console.log(this.seconds); // NaN hoặc lỗi
    }, 100);
  },

  startRight() {
    setTimeout(() => {
      this.seconds++;            // this = timer
      console.log(this.seconds); // 1
    }, 100);
  },
};

timer.startRight();
```

**Giải thích:**
- Trong `startWrong`, callback là function thường và được `setTimeout` gọi **trơn** (không qua `timer.`), nên `this` không còn là `timer`.
- Trong `startRight`, arrow function **không có `this` riêng**. Nó lấy `this` của scope bao ngoài, tức là của `startRight()`, mà `startRight` được gọi bằng `timer.startRight()` nên `this = timer`.
- **Quy tắc thực hành:** method của object/class viết bằng cú pháp thường `method() {}`; callback **bên trong** method viết bằng arrow function.

### 7.3. Arrow function làm method: sai

```js
const product = {
  name: "Áo",
  show: () => `Sản phẩm: ${this?.name}`,
};
console.log(product.show()); // "Sản phẩm: undefined"
```

**Giải thích:**
- Arrow function lấy `this` từ scope bao ngoài **object literal** (global/module), không phải `product`. Dấu `{}` của object literal **không tạo scope**.
- Vì vậy **không dùng arrow function làm method** của object.

### 7.4. `call`, `apply`, `bind`

```js
function introduce(greeting, punctuation) {
  return `${greeting}, tôi là ${this.name}${punctuation}`;
}

const an = { name: "An" };

console.log(introduce.call(an, "Xin chào", "!"));    // "Xin chào, tôi là An!"
console.log(introduce.apply(an, ["Hello", "."]));    // "Hello, tôi là An."

const introduceAn = introduce.bind(an, "Hi");
console.log(introduceAn("?"));                       // "Hi, tôi là An?"
```

**Giải thích:**
- Cả ba đều **chỉ định `this`** một cách tường minh.
- `call(this, a, b)`: gọi hàm **ngay**, tham số truyền rời từng cái.
- `apply(this, [a, b])`: gọi **ngay**, tham số truyền dạng **mảng**.
- `bind(this, a)`: **không gọi**, trả về **hàm mới** có `this` (và tham số đầu nếu truyền) được cố định vĩnh viễn. Hay dùng khi truyền method làm callback: `button.onclick = obj.handle.bind(obj)`.

---

## 8. Class

`class` (từ ES6) là cú pháp gọn hơn cho cơ chế **prototype** có sẵn của JS, dùng để tạo nhiều object có cùng cấu trúc và hành vi.

### 8.1. Khai báo class

```js
class Product {
  static count = 0;   // thuộc tính tĩnh
  #price;             // thuộc tính private

  constructor(name, price) {
    this.name = name;
    this.#price = price;
    Product.count++;
  }

  get price() {
    return this.#price;
  }

  set price(value) {
    if (value < 0) throw new Error("Giá không được âm");
    this.#price = value;
  }

  describe() {
    return `${this.name}: ${this.#price}đ`;
  }

  static compare(a, b) {
    return a.price - b.price;
  }
}

const ao = new Product("Áo", 200);
const mu = new Product("Mũ", 100);

console.log(ao.describe());            // "Áo: 200đ"
console.log(ao.price);                 // 200   (gọi getter)
ao.price = 250;                        //       (gọi setter)
// ao.price = -1;                      // ❌ Error: Giá không được âm
// console.log(ao.#price);             // ❌ SyntaxError: private field
console.log(Product.count);            // 2
console.log([ao, mu].sort(Product.compare).map(p => p.name)); // [ 'Mũ', 'Áo' ]
```

**Giải thích:**
- `constructor` chạy tự động khi gọi `new Product(...)`, dùng để khởi tạo dữ liệu cho object mới.
- `#price`: thuộc tính **private**, chỉ truy cập được bên trong class. Bên ngoài viết `ao.#price` là lỗi cú pháp.
- `get price()` và `set price(v)`: **getter/setter**. Bên ngoài dùng như thuộc tính thường (`ao.price`, `ao.price = 250`), nhưng thực chất là gọi hàm, nên có thể kiểm tra dữ liệu trước khi gán.
- `describe()`: method thường, mọi object tạo từ class dùng chung (nằm trên `Product.prototype`).
- `static`: thuộc về **class**, không thuộc từng object. Gọi bằng `Product.count`, `Product.compare(...)`, không gọi bằng `ao.count`.

### 8.2. Kế thừa với `extends` và `super`

```js
class RentalItem extends Product {
  constructor(name, price, deposit) {
    super(name, price);
    this.deposit = deposit;
  }

  describe() {
    return `${super.describe()} (cọc ${this.deposit}đ)`;
  }
}

const camera = new RentalItem("Máy ảnh", 500, 2000);
console.log(camera.describe());           // "Máy ảnh: 500đ (cọc 2000đ)"
console.log(camera.price);                // 500   (kế thừa getter)
console.log(camera instanceof RentalItem);// true
console.log(camera instanceof Product);   // true
```

**Giải thích:**
- `extends Product`: `RentalItem` **kế thừa** mọi method, getter/setter của `Product`.
- `super(name, price)`: gọi constructor của lớp cha. **Bắt buộc** gọi trước khi dùng `this` trong constructor lớp con, nếu không sẽ lỗi.
- `describe()` ở lớp con **ghi đè** (override) method cùng tên của lớp cha. `super.describe()` vẫn gọi được bản gốc của lớp cha để tái sử dụng.
- `instanceof` kiểm tra object có thuộc class (hoặc lớp cha của nó) không.

### 8.3. Class thực chất là prototype

```js
console.log(typeof Product); // "function"
console.log(Object.getPrototypeOf(camera) === RentalItem.prototype);          // true
console.log(Object.getPrototypeOf(RentalItem.prototype) === Product.prototype); // true
```

**Giải thích:**
- Class thực chất là một **hàm**. Method được đặt trên `Class.prototype`.
- Khi gọi `camera.describe()`, JS tìm `describe` trên chính `camera`, không có thì tìm lên `RentalItem.prototype`, rồi `Product.prototype`… Chuỗi này gọi là **prototype chain**.
- Khác với function declaration, class **không** được hoisting để dùng trước (nằm trong TDZ như `let`).

---

## 9. Module

Module cho phép **chia code thành nhiều file**. Mỗi file có scope riêng và chỉ chia sẻ ra ngoài những gì được `export`.

### 9.1. ES Modules (chuẩn hiện đại)

```js
// 📄 math.js
export const PI = 3.14159;

export function add(a, b) {
  return a + b;
}

export default function multiply(a, b) {
  return a * b;
}
```

```js
// 📄 main.js
import multiply, { PI, add } from "./math.js";
import { add as plus } from "./math.js";
import * as MathUtils from "./math.js";

console.log(add(2, 3));             // 5
console.log(multiply(2, 3));        // 6
console.log(plus(1, 1));            // 2
console.log(MathUtils.PI);          // 3.14159
console.log(MathUtils.default(2, 5)); // 10
```

**Giải thích:**
- **Named export** (`export const`, `export function`): một file có thể có nhiều. Khi import phải dùng **đúng tên** và đặt trong `{ }`.
- **Default export** (`export default`): mỗi file tối đa **một**. Khi import không cần `{ }` và **tự đặt tên** tùy ý (`multiply` ở đây có thể đặt là `nhan`).
- `as` để đổi tên khi import, tránh trùng tên.
- `import * as MathUtils` gom tất cả export vào một object. Default export nằm ở `MathUtils.default`.
- Chạy được ở:
  - Trình duyệt: `<script type="module" src="main.js"></script>`
  - Node.js: thêm `"type": "module"` vào `package.json`, hoặc đặt đuôi file `.mjs`.

### 9.2. Dynamic import

```js
const button = document.querySelector("#chart-btn");
button.addEventListener("click", async () => {
  const { drawChart } = await import("./chart.js");
  drawChart();
});
```

**Giải thích:**
- `import()` dạng hàm trả về một **Promise**. Module chỉ được tải **khi cần**, ở đây là khi người dùng bấm nút.
- Giúp trang tải ban đầu nhẹ hơn (code splitting).

### 9.3. CommonJS (Node.js kiểu cũ)

```js
// 📄 math.js
function add(a, b) { return a + b; }
module.exports = { add };

// 📄 main.js
const { add } = require("./math");
console.log(add(2, 3)); // 5
```

**Giải thích:**
- `module.exports` để xuất, `require()` để nhập. Vẫn gặp nhiều trong dự án Node.js cũ và thư viện npm.

| | ES Modules | CommonJS |
|---|---|---|
| Cú pháp | `import` / `export` | `require` / `module.exports` |
| Nạp | Phân tích trước khi chạy | Khi chạy tới dòng `require` |
| `await` ở cấp cao nhất file | Có | Không |
| Dùng ở | Trình duyệt, React, Vite, Node mới | Node.js cũ |

**Lưu ý:** một module chỉ **chạy một lần**, dù được import ở nhiều nơi. Các lần import sau dùng lại kết quả đã có.

---

# PHẦN 3 – BẤT ĐỒNG BỘ

## 10. Bất đồng bộ và callback

### 10.1. Vì sao cần bất đồng bộ?

```js
console.log("1. Bắt đầu");

setTimeout(() => {
  console.log("3. Sau 1 giây");
}, 1000);

console.log("2. Kết thúc");

// Kết quả:
// 1. Bắt đầu
// 2. Kết thúc
// 3. Sau 1 giây
```

**Giải thích:**
- JS chạy **đơn luồng**: mỗi lúc chỉ làm một việc. Nếu phải **đứng chờ** 1 giây (hoặc chờ gọi API, đọc file), cả trang web sẽ bị đơ.
- Vì vậy các việc cần chờ được **giao cho môi trường** (trình duyệt/Node.js) xử lý ngầm. JS chạy tiếp các dòng phía sau, nên "2. Kết thúc" in ra trước.
- Khi việc chờ xong, hàm callback được xếp vào hàng đợi. **Event loop** đưa nó vào chạy khi JS rảnh.

### 10.2. Event loop: microtask chạy trước macrotask

```js
console.log("A");

setTimeout(() => console.log("B - setTimeout"), 0);

Promise.resolve().then(() => console.log("C - Promise"));

console.log("D");

// Kết quả: A, D, C - Promise, B - setTimeout
```

**Giải thích:** thứ tự chạy của event loop:
1. Chạy hết code **đồng bộ** trước: in `A`, `D`.
2. Chạy toàn bộ **microtask queue**: callback của Promise (`.then`, `await`). In `C`.
3. Lấy một **macrotask**: `setTimeout`, `setInterval`, sự kiện click, I/O. In `B`.
4. Lặp lại bước 2.

Vì vậy dù `setTimeout` có delay `0`, callback Promise vẫn chạy trước.

### 10.3. Callback

```js
function fetchUser(id, callback) {
  setTimeout(() => {
    if (id <= 0) {
      callback(new Error("ID không hợp lệ"), null);
    } else {
      callback(null, { id, name: "An" });
    }
  }, 500);
}

fetchUser(1, (err, user) => {
  if (err) {
    console.error("Lỗi:", err.message);
    return;
  }
  console.log("User:", user); // User: { id: 1, name: 'An' }
});
```

**Giải thích:**
- `fetchUser` giả lập gọi API mất 500ms. Nó không thể `return` kết quả ngay, nên nhận một **callback** và gọi callback khi có kết quả.
- Đây là quy ước **error-first** của Node.js: tham số đầu là lỗi (`null` nếu thành công), tham số thứ hai là dữ liệu. Người gọi luôn phải kiểm tra `err` trước.

### 10.4. Callback hell

```js
fetchUser(1, (err, user) => {
  if (err) return console.error(err);
  fetchRentals(user.id, (err, rentals) => {
    if (err) return console.error(err);
    fetchItem(rentals[0].itemId, (err, item) => {
      if (err) return console.error(err);
      fetchOwner(item.ownerId, (err, owner) => {
        if (err) return console.error(err);
        console.log("Chủ đồ:", owner.name);
      });
    });
  });
});
```

**Giải thích:**
- Khi các bước **phụ thuộc nhau** (cần user rồi mới lấy được rentals, cần rentals mới lấy được item…), callback phải lồng vào nhau, tạo thành "kim tự tháp" thụt lề ngày càng sâu.
- Nhược điểm: khó đọc, **mỗi tầng phải tự xử lý lỗi**, khó thêm bước hoặc chạy song song.
- **Promise** và **async/await** ra đời để giải quyết vấn đề này.

---

## 11. Promise

**Promise** là một object đại diện cho **kết quả sẽ có trong tương lai** của một thao tác bất đồng bộ.

Một Promise có 3 trạng thái:
- **pending**: đang chờ
- **fulfilled**: thành công, có giá trị
- **rejected**: thất bại, có lý do lỗi

Đã chuyển từ pending sang fulfilled hoặc rejected thì **không đổi nữa**.

### 11.1. Tạo Promise

```js
function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id <= 0) {
        reject(new Error("ID không hợp lệ"));
      } else {
        resolve({ id, name: "An" });
      }
    }, 500);
  });
}

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
```

**Giải thích:**
- `new Promise((resolve, reject) => {...})`: hàm bên trong chạy **ngay lập tức** và nhận hai hàm:
  - `resolve(giá_trị)`: báo **thành công**, Promise chuyển sang fulfilled.
  - `reject(lỗi)`: báo **thất bại**, Promise chuyển sang rejected.
- So với bản callback ở 10.3: `fetchUser` không cần nhận callback nữa mà **trả về** một Promise. Người gọi tự quyết định làm gì với kết quả.
- `wait(ms)` là tiện ích hay dùng: một Promise tự resolve sau `ms` mili giây.

### 11.2. Dùng Promise: `then`, `catch`, `finally`

```js
fetchUser(1)
  .then(user => {
    console.log("User:", user.name);
    return user.id * 10;
  })
  .then(value => {
    console.log("Giá trị:", value); // 10
  })
  .catch(err => {
    console.error("Lỗi:", err.message);
  })
  .finally(() => {
    console.log("Xong");
  });

fetchUser(-1)
  .then(user => console.log(user))           // bị bỏ qua
  .catch(err => console.error(err.message)); // "ID không hợp lệ"
```

**Giải thích:**
- `.then(fn)`: chạy khi Promise **thành công**, `fn` nhận giá trị đã resolve.
- Giá trị mà `.then` **return** sẽ được truyền cho `.then` tiếp theo (`user.id * 10` thành `value = 10`). Mỗi `.then` trả về một Promise mới, nên nối được thành chuỗi.
- `.catch(fn)`: bắt lỗi của **bất kỳ bước nào phía trên**. Khi có lỗi, các `.then` còn lại bị bỏ qua và nhảy thẳng tới `.catch`.
- `.finally(fn)`: luôn chạy dù thành công hay thất bại, dùng để tắt loading, đóng kết nối.

### 11.3. Thoát callback hell bằng Promise chaining

```js
fetchUser(1)
  .then(user => fetchRentals(user.id))
  .then(rentals => fetchItem(rentals[0].itemId))
  .then(item => fetchOwner(item.ownerId))
  .then(owner => console.log("Chủ đồ:", owner.name))
  .catch(err => console.error("Lỗi:", err.message));
```

**Giải thích:**
- Cùng logic với ví dụ callback hell ở 10.4 nhưng code **phẳng**, đọc từ trên xuống.
- Khi `.then` **return một Promise**, `.then` kế tiếp sẽ **chờ** Promise đó xong rồi mới chạy, với giá trị của nó.
- Chỉ cần **một** `.catch` ở cuối để xử lý lỗi cho cả chuỗi.
- Lỗi hay gặp: quên `return` trong `.then` thì bước sau không chờ, và nhận `undefined`.

### 11.4. Chạy nhiều Promise cùng lúc

```js
const p1 = wait(300).then(() => "A");
const p2 = wait(100).then(() => "B");
const p3 = Promise.reject(new Error("C lỗi"));

Promise.all([p1, p2]).then(results => console.log(results));
// [ 'A', 'B' ]  sau ~300ms, đúng thứ tự truyền vào

Promise.all([p1, p3]).catch(err => console.log(err.message));
// "C lỗi"  ← chỉ cần 1 cái lỗi là cả nhóm lỗi

Promise.allSettled([p1, p3]).then(results => console.log(results));
// [ { status: 'fulfilled', value: 'A' },
//   { status: 'rejected', reason: Error: C lỗi } ]

Promise.race([p1, p2]).then(first => console.log(first));
// "B"  ← cái nào xong trước thì lấy cái đó

Promise.any([p3, p1]).then(firstOk => console.log(firstOk));
// "A"  ← cái THÀNH CÔNG đầu tiên
```

**Giải thích:**

| Hàm | Xong khi | Kết quả | Khi có lỗi |
|---|---|---|---|
| `Promise.all` | Tất cả thành công | Mảng giá trị, đúng thứ tự | Lỗi ngay khi có 1 cái lỗi |
| `Promise.allSettled` | Tất cả kết thúc | Mảng `{status, value/reason}` | Không bao giờ lỗi |
| `Promise.race` | Cái đầu tiên kết thúc | Giá trị hoặc lỗi của cái đó | Theo cái đầu tiên |
| `Promise.any` | Cái đầu tiên thành công | Giá trị đó | Lỗi khi tất cả đều lỗi |

- `Promise.all` hay dùng nhất: gọi nhiều API **độc lập** cùng lúc. Tổng thời gian bằng thời gian của request chậm nhất, thay vì cộng dồn.
- `Promise.allSettled` dùng khi muốn biết kết quả của từng cái, kể cả cái lỗi.
- `Promise.race` hay dùng để đặt **timeout** cho request.

---

## 12. async/await

`async/await` là cú pháp viết Promise **trông như code đồng bộ**, dễ đọc nhất trong ba cách.

### 12.1. Cú pháp cơ bản

```js
async function showUser() {
  const user = await fetchUser(1);
  console.log("User:", user.name);
  return user.name;
}

showUser().then(name => console.log("Trả về:", name));

const getNumber = async () => 42;
getNumber().then(n => console.log(n)); // 42
```

**Giải thích:**
- `async` đặt trước hàm thì hàm đó **luôn trả về Promise**. `return 42` thực chất là `return Promise.resolve(42)`, nên bên ngoài phải dùng `.then` hoặc `await` để lấy giá trị.
- `await promise`: **tạm dừng hàm async** cho đến khi Promise xong, rồi trả về giá trị đã resolve. Nếu Promise reject, `await` sẽ **ném lỗi** tại dòng đó.
- `await` chỉ tạm dừng **hàm async đó**, không làm đơ cả chương trình. Trong lúc chờ, JS vẫn xử lý việc khác.
- Chỉ dùng `await` được **bên trong hàm `async`**, hoặc ở cấp cao nhất của ES module.

### 12.2. So sánh ba cách viết cùng một logic

```js
// Callback
fetchUserCb(1, (err, user) => {
  if (err) return console.error(err);
  fetchRentalsCb(user.id, (err, rentals) => {
    if (err) return console.error(err);
    console.log(rentals);
  });
});

// Promise
fetchUser(1)
  .then(user => fetchRentals(user.id))
  .then(rentals => console.log(rentals))
  .catch(err => console.error(err));

// async/await
async function showRentals() {
  try {
    const user = await fetchUser(1);
    const rentals = await fetchRentals(user.id);
    console.log(rentals);
  } catch (err) {
    console.error(err);
  }
}
```

**Giải thích:**
- Ba đoạn làm **cùng một việc**: lấy user rồi lấy danh sách thuê của user đó.
- Bản async/await đọc từ trên xuống như code đồng bộ bình thường, có biến trung gian rõ ràng (`user`, `rentals`), và xử lý lỗi bằng `try/catch` quen thuộc.
- async/await **không thay thế** Promise mà là **cú pháp viết Promise gọn hơn**. Bên dưới vẫn là Promise.

### 12.3. Xử lý lỗi với `try/catch/finally`

```js
async function loadUser(id) {
  console.log("Đang tải...");
  try {
    const user = await fetchUser(id);
    console.log("Thành công:", user.name);
    return user;
  } catch (err) {
    console.error("Thất bại:", err.message);
    return null;
  } finally {
    console.log("Tắt loading");
  }
}

await loadUser(1);
// Đang tải...  →  Thành công: An  →  Tắt loading

await loadUser(-1);
// Đang tải...  →  Thất bại: ID không hợp lệ  →  Tắt loading
```

**Giải thích:**
- Khi `fetchUser(-1)` reject, `await` ném lỗi, nên code nhảy thẳng vào `catch`. Dòng "Thành công" không chạy.
- `finally` luôn chạy, phù hợp để tắt loading hay đóng kết nối.
- **Nếu không có `try/catch`**, lỗi sẽ làm Promise của hàm async bị reject. Người gọi phải `.catch()`, nếu không sẽ gặp cảnh báo "Unhandled promise rejection".

### 12.4. Tuần tự và song song

```js
async function sequential() {
  console.time("tuần tự");
  const a = await wait(1000).then(() => "A");
  const b = await wait(1000).then(() => "B");
  console.timeEnd("tuần tự"); // ~2000ms
  return [a, b];
}

async function parallel() {
  console.time("song song");
  const [a, b] = await Promise.all([
    wait(1000).then(() => "A"),
    wait(1000).then(() => "B"),
  ]);
  console.timeEnd("song song"); // ~1000ms
  return [a, b];
}
```

**Giải thích:**
- Trong `sequential`, `await` thứ hai chỉ bắt đầu sau khi `await` thứ nhất xong, nên tổng thời gian là 1s + 1s = **2s**.
- Trong `parallel`, cả hai Promise được tạo và **chạy cùng lúc**, `Promise.all` chờ cả hai, nên tổng chỉ còn **1s**.
- **Quy tắc:**
  - Các bước **phụ thuộc nhau** (cần user để lấy rentals): `await` tuần tự.
  - Các bước **độc lập** (lấy danh sách user và danh sách sản phẩm): `Promise.all`.

### 12.5. Bẫy: `await` trong `forEach`

```js
const ids = [1, 2, 3];

// ❌ Sai: forEach không chờ
ids.forEach(async id => {
  const user = await fetchUser(id);
  console.log(user.id);
});
console.log("Xong?"); // in ra TRƯỚC các user

// ✅ Tuần tự: for...of
async function loadSequential() {
  for (const id of ids) {
    const user = await fetchUser(id);
    console.log(user.id); // 1, 2, 3 lần lượt
  }
  console.log("Xong thật");
}

// ✅ Song song: map + Promise.all
async function loadParallel() {
  const users = await Promise.all(ids.map(id => fetchUser(id)));
  console.log(users.map(u => u.id)); // [1, 2, 3]
}
```

**Giải thích:**
- `forEach` **không biết** callback là hàm async. Nó gọi callback rồi đi tiếp ngay, không chờ Promise. Vì vậy "Xong?" in ra trước.
- Muốn chờ **lần lượt**, dùng `for...of` với `await` bên trong.
- Muốn chạy **song song** và chờ tất cả, dùng `map` tạo mảng Promise rồi `await Promise.all(...)`.

### 12.6. Ví dụ thực tế: gọi API bằng `fetch`

```js
async function getItems() {
  try {
    const response = await fetch("http://localhost:5000/api/items");

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.error("Không tải được danh sách:", err.message);
    return [];
  }
}

const items = await getItems();
console.log(items);
```

**Giải thích:**
- `fetch()` trả về Promise của **response**, nên cần `await` lần thứ nhất.
- `response.json()` đọc và parse body, cũng trả về Promise, nên cần `await` lần thứ hai.
- `fetch` **không reject khi server trả lỗi** HTTP (404, 500). Nó chỉ reject khi lỗi mạng. Vì vậy phải tự kiểm tra `response.ok` và `throw` để nhảy vào `catch`.
- Khi lỗi, hàm trả về mảng rỗng để giao diện vẫn hiển thị được, thay vì làm hỏng cả trang.

---

## 13. Bảng tóm tắt nhanh

| Chủ đề | Ghi nhớ một dòng |
|---|---|
| Biến | `const` mặc định, `let` khi cần gán lại, bỏ `var` |
| So sánh | Luôn dùng `===` |
| Falsy | `false 0 -0 0n "" null undefined NaN`; `[]` và `{}` là truthy |
| `??` và `\|\|` | `??` chỉ thay khi `null`/`undefined`; `\|\|` thay cả khi `0`, `""` |
| Hàm | Arrow function cho callback, không có `this` riêng |
| Mảng | `map` biến đổi, `filter` lọc, `reduce` gộp, `find` tìm; `sort` số cần `(a, b) => a - b` |
| Object | Biến lưu tham chiếu; `{...obj}` sao chép nông, `structuredClone` sao chép sâu |
| Scope | `let`/`const` theo khối, `var` theo hàm; tìm biến từ trong ra ngoài |
| Closure | Hàm nhớ biến nơi nó được tạo; dùng làm biến private, factory, cache, debounce |
| `this` | Do **cách gọi** quyết định; arrow lấy `this` bên ngoài; `bind` để cố định |
| Class | `constructor`, `#private`, `get`/`set`, `static`, `extends` + `super()` |
| Module | `export`/`import`; named cần `{}` và đúng tên, default tự đặt tên |
| Callback | Hàm gọi lại khi xong; lồng sâu thành callback hell |
| Promise | pending → fulfilled/rejected; `.then` nối chuỗi, một `.catch` cho cả chuỗi |
| async/await | `await` chờ Promise trong hàm `async`; lỗi bắt bằng `try/catch` |
| Song song | Độc lập: `Promise.all`; phụ thuộc: `await` lần lượt; không `await` trong `forEach` |
| Event loop | Đồng bộ → microtask (Promise) → macrotask (`setTimeout`) |
