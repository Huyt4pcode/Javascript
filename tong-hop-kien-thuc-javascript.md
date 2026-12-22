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

### 1.8. Chuyển đổi kiểu dữ liệu

```js
// Sang số
console.log(Number("42"));         // 42
console.log(Number("42px"));       // NaN
console.log(parseInt("42px", 10)); // 42
console.log(Number(""));           // 0
console.log(Number(null));         // 0
console.log(Number(undefined));    // NaN
console.log(Number(true));         // 1

// Sang chuỗi
console.log(String(123));          // "123"
console.log(String(null));         // "null"
console.log((3.14159).toFixed(2)); // "3.14"

// Sang boolean
console.log(Boolean("0"));         // true
console.log(!!0);                  // false

// Số thực không chính xác tuyệt đối
console.log(0.1 + 0.2 === 0.3);    // false
```

**Giải thích:**
- `Number(x)` đòi **toàn bộ** chuỗi phải là số, sai một ký tự là ra `NaN`. `parseInt` đọc từ trái sang và dừng ở ký tự không phải số.
- `Number("")` và `Number(null)` ra `0` chứ không phải `NaN`. Vì vậy phải kiểm tra ô nhập bị bỏ trống **trước** khi đổi sang số.
- Dữ liệu lấy từ ô input, URL hoặc bàn phím luôn là **chuỗi**. Quên đổi kiểu thì `"5" + 1` ra `"51"`.
- `toFixed` trả về **chuỗi**, không phải số.
- Số thực lưu ở hệ nhị phân nên `0.1 + 0.2` ra `0.30000000000000004` (Java cũng vậy). Khi tính tiền, nên lưu bằng số nguyên (đồng, xu).

### 1.9. `while`, `do...while`, `break`, `continue`, `switch`

```js
let money = 100;
let days = 0;
while (money >= 30) {
  money -= 30;
  days++;
}
console.log(days, money); // 3 10

let n = 10;
do {
  n++;
} while (n < 5);
console.log(n); // 11

const picked = [];
for (let i = 0; i < 10; i++) {
  if (i % 2 === 0) continue; // bỏ qua số chẵn
  if (i > 7) break;          // dừng hẳn vòng lặp
  picked.push(i);
}
console.log(picked); // [ 1, 3, 5, 7 ]

function dayType(day) {
  switch (day) {
    case "T7":
    case "CN":
      return "Cuối tuần";
    case "T2":
      return "Đầu tuần";
    default:
      return "Ngày thường";
  }
}
console.log(dayType("CN")); // "Cuối tuần"
console.log(dayType("T4")); // "Ngày thường"
```

**Giải thích:**
- `while` kiểm tra điều kiện **trước**, có thể không chạy lần nào. `do...while` chạy **trước** rồi mới kiểm tra, nên luôn chạy ít nhất một lần (`n` thành 11 dù `10 < 5` sai).
- `continue` bỏ qua lượt hiện tại, `break` thoát hẳn vòng lặp. Cả hai **không dùng được trong `forEach`**.
- `switch` so sánh bằng `===`. Thiếu `break` hoặc `return` thì chương trình **chạy tiếp xuống `case` dưới**. Ở trên, `"T7"` cố ý dùng điều này để chung kết quả với `"CN"`.

| Nhu cầu | Nên dùng |
|---|---|
| Biết số lần lặp, cần chỉ số | `for` |
| Lặp đến khi điều kiện sai | `while` |
| Duyệt giá trị của mảng, chuỗi, Map, Set | `for...of` |
| Duyệt object | `for...of` với `Object.entries()` |
| Tạo mảng mới từ mảng cũ | `map`, `filter` |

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

### 2.4. `return` và cách một lời gọi hàm hoạt động

```js
function checkAge(age) {
  if (age < 0) return "Tuổi không hợp lệ"; // thoát sớm
  if (age < 18) return "Chưa đủ tuổi";
  return "Đủ tuổi";
}
console.log(checkAge(-1)); // "Tuổi không hợp lệ"
console.log(checkAge(20)); // "Đủ tuổi"

function noReturn() {
  const x = 1 + 1;
}
console.log(noReturn()); // undefined

function pair(a, b) {
  return [a, b];
}
console.log(pair(1));       // [ 1, undefined ]
console.log(pair(1, 2, 3)); // [ 1, 2 ]
```

**Giải thích:**
- `return` làm hai việc: trả giá trị về chỗ gọi và **kết thúc hàm ngay**. Kiểm tra trường hợp sai rồi `return` sớm giúp tránh if/else lồng nhau.
- Không có `return` thì hàm trả về `undefined`. `console.log` chỉ in ra màn hình, không phải là trả về.
- JS không kiểm tra số lượng đối số: thiếu thì tham số là `undefined`, thừa thì bị bỏ qua. Java sẽ báo lỗi biên dịch.
- Khi gọi `checkAge(20)`: JS tạo một vùng nhớ riêng cho lần gọi, gán `age = 20`, chạy thân hàm, trả kết quả rồi bỏ vùng nhớ đó (trừ khi còn closure giữ lại, xem mục 6).

### 2.5. Truyền giá trị và truyền object

```js
function change(num, obj) {
  num = 100;
  obj.name = "Bình";
}

let n = 1;
const user = { name: "An" };
change(n, user);
console.log(n);         // 1
console.log(user.name); // "Bình"

function replace(obj) {
  obj = { name: "Object mới" };
}
replace(user);
console.log(user.name); // "Bình"

const rename = (obj, name) => ({ ...obj, name });
const renamed = rename(user, "Chi");
console.log(user.name, renamed.name); // Bình Chi
```

**Giải thích:**
- Số, chuỗi, boolean được **sao chép**, nên sửa `num` không ảnh hưởng tới `n`.
- Với object và mảng, thứ được sao chép là **tham chiếu**. Hai biến cùng trỏ tới một object, nên sửa `obj.name` thì bên ngoài thấy ngay.
- Gán lại `obj = {...}` chỉ làm biến cục bộ trỏ sang chỗ khác, object bên ngoài vẫn nguyên. Quy tắc này giống hệt Java.
- `rename` trả về object mới thay vì sửa object nhận vào. Hàm như vậy gọi là **hàm thuần** (pure function): cùng đầu vào luôn cho cùng kết quả và không tác động ra ngoài, nên dễ đoán và dễ kiểm thử.

### 2.6. Đệ quy

```js
function factorial(n) {
  if (n <= 1) return 1;        // điều kiện dừng
  return n * factorial(n - 1); // tự gọi với bài toán nhỏ hơn
}
console.log(factorial(4)); // 24

const folder = {
  name: "src",
  children: [
    { name: "index.js" },
    { name: "utils", children: [{ name: "math.js" }, { name: "date.js" }] },
  ],
};

function countFiles(node) {
  if (!node.children) return 1;
  return node.children.reduce((sum, child) => sum + countFiles(child), 0);
}
console.log(countFiles(folder)); // 3
```

**Giải thích:**
- Hàm đệ quy cần **điều kiện dừng** và mỗi lần gọi phải tiến gần tới nó. Thiếu một trong hai sẽ gặp `RangeError: Maximum call stack size exceeded`.
- `factorial(4)` = `4 * factorial(3)` = `4 * 3 * factorial(2)` = `4 * 3 * 2 * 1` = 24.
- Đệ quy hợp nhất với dữ liệu **lồng nhau không biết trước độ sâu**: cây thư mục, bình luận có trả lời, menu nhiều cấp. Lặp đơn giản thì dùng `for` hoặc `reduce`.

### 2.7. Arrow function khác function thường ở đâu?

```js
const wrong = x => { x * 2 };
const right = x => { return x * 2; };
console.log(wrong(5), right(5)); // undefined 10

const count = (...args) => args.length;
console.log(count("a", "b", "c")); // 3

const Person = name => {};
console.log(Person.prototype); // undefined
// new Person("An");           // ❌ TypeError: Person is not a constructor
```

**Giải thích:**

| | Function thường | Arrow function |
|---|---|---|
| `this` | Do cách gọi quyết định | Lấy từ scope bao ngoài |
| `call`/`apply`/`bind` đổi `this` | Được | Không |
| `arguments` | Có | Không, dùng `...args` |
| Gọi bằng `new` | Được | Không |
| Hợp làm | Method, constructor | Callback, hàm ngắn |

- Các khác biệt trên cùng một gốc: arrow **không tạo `this` và `arguments` riêng**, cần thì tìm ra scope ngoài như một biến bình thường. Ví dụ về `this` ở mục 7.2.
- Đã mở `{ }` thì phải tự viết `return`. Đây là lỗi hay gặp nhất khi dùng với `map`.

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

### 3.5. Tìm kiếm, cắt, làm phẳng, tạo mảng

```js
const letters = ["a", "b", "c", "d"];

console.log(letters.includes("b"));  // true
console.log(letters.indexOf("z"));   // -1
console.log(letters.findIndex(x => x > "b")); // 2

console.log(letters.slice(1, 3));    // [ 'b', 'c' ]
console.log(letters.length);         // 4
console.log(letters.splice(1, 2));   // [ 'b', 'c' ]
console.log(letters);                // [ 'a', 'd' ]

console.log([1, [2, [3]]].flat());   // [ 1, 2, [ 3 ] ]
console.log(["a b", "c"].flatMap(s => s.split(" "))); // [ 'a', 'b', 'c' ]

console.log(Array.from({ length: 3 }, (_, i) => i + 1)); // [ 1, 2, 3 ]
console.log(["x", "y"].join("-"));   // "x-y"
```

**Giải thích:**
- `includes` trả về `true`/`false`. `indexOf` trả về vị trí, hoặc `-1` nếu không có. Hai hàm này so sánh bằng giá trị, còn tìm theo **điều kiện** thì dùng `find`, `findIndex`.
- `slice(đầu, cuối)` **sao chép** một đoạn, không lấy phần tử ở vị trí `cuối`, mảng gốc giữ nguyên. `splice(vị_trí, số_lượng)` **cắt khỏi** mảng gốc. Hai tên rất dễ nhầm.
- `flat()` làm phẳng một tầng, `flat(Infinity)` làm phẳng mọi tầng. `flatMap` là `map` rồi `flat()`.
- `Array.from({ length: n }, fn)` là cách nhanh để tạo dãy số.

### 3.6. Phương thức nào thay đổi mảng gốc?

| Thay đổi mảng gốc | Trả về mảng mới |
|---|---|
| `push`, `pop`, `shift`, `unshift` | `[...arr, x]`, `slice` |
| `splice` | `filter`, `toSpliced` |
| `sort` | `toSorted`, `[...arr].sort()` |
| `reverse` | `toReversed` |

```js
const scores = [7, 9, 5];
const sorted = scores.toSorted((a, b) => a - b);
console.log(scores); // [ 7, 9, 5 ]
console.log(sorted); // [ 5, 7, 9 ]

const cart = [
  { id: 1, qty: 1 },
  { id: 2, qty: 5 },
];
const added = [...cart, { id: 3, qty: 2 }];
const removed = cart.filter(item => item.id !== 1);
const updated = cart.map(item => (item.id === 2 ? { ...item, qty: 6 } : item));

console.log(added.length, removed.length); // 3 1
console.log(updated[1].qty, cart[1].qty);  // 6 5
```

**Giải thích:**
- `toSorted`, `toReversed`, `toSpliced` có từ ES2023 (Node 20 trở lên). Môi trường cũ hơn thì sao chép bằng `[...arr]` trước.
- Ba dòng `added`, `removed`, `updated` là mẫu **thêm, xóa, sửa không đụng mảng gốc**, dùng hằng ngày trong React.
- Lý do nên tránh sửa mảng gốc: nhiều nơi có thể đang giữ cùng tham chiếu, sửa ở một chỗ sẽ làm chỗ khác đổi theo mà không báo trước.

### 3.7. `reduce` nâng cao: đếm và gom nhóm

```js
const orders = [
  { customer: "An", total: 200 },
  { customer: "Bình", total: 150 },
  { customer: "An", total: 300 },
];

const byCustomer = orders.reduce((result, order) => {
  result[order.customer] = (result[order.customer] ?? 0) + order.total;
  return result;
}, {});
console.log(byCustomer); // { An: 500, 'Bình': 150 }

const grouped = Object.groupBy(orders, order => (order.total >= 200 ? "lon" : "nho"));
console.log(grouped.lon.length, grouped.nho.length); // 2 1
```

**Giải thích:**
- Giá trị khởi đầu của `reduce` không nhất thiết là số. Ở đây là `{}`, mỗi lượt cộng thêm vào key tương ứng.
- `result[...] ?? 0`: lần đầu gặp khách thì key chưa có (`undefined`), nên bắt đầu từ 0.
- Phải `return result` ở cuối mỗi lượt, quên thì lượt sau nhận `undefined` và báo lỗi.
- `Object.groupBy` (ES2024, Node 21 trở lên) gom nhóm sẵn, gọn hơn tự viết `reduce`.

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

### 4.5. So sánh và khóa object

```js
console.log({ a: 1 } === { a: 1 }); // false
const p = { a: 1 };
const q = p;
console.log(p === q);               // true

const config = Object.freeze({ host: "localhost", db: { port: 5432 } });
// config.host = "x";               // ❌ TypeError trong strict mode, ngoài strict mode thì bị bỏ qua
config.db.port = 1;
console.log(config.host, config.db.port); // localhost 1
```

**Giải thích:**
- `===` với object so sánh **tham chiếu**, không so sánh nội dung. Hai object giống hệt nhau vẫn là hai object khác nhau (giống `==` với object trong Java).
- `const` khóa **biến**, `Object.freeze` khóa **nội dung**. Nhưng `freeze` chỉ khóa tầng ngoài cùng, `db` bên trong vẫn sửa được.

### 4.6. `Map` và `Set`

```js
const stock = new Map([["áo", 5]]);
stock.set("quần", 3);
console.log(stock.get("áo"));  // 5
console.log(stock.has("mũ"));  // false
console.log(stock.size);       // 2
for (const [name, qty] of stock) console.log(name, qty);
// áo 5
// quần 3

const user = { id: 1 };
const lastLogin = new Map([[user, "hôm nay"]]);
console.log(lastLogin.get(user)); // "hôm nay"

const tags = new Set(["js", "web", "js"]);
tags.add("css");
console.log(tags.size);        // 3
console.log([...tags]);        // [ 'js', 'web', 'css' ]
```

**Giải thích:**
- `Map` giống `LinkedHashMap` của Java: cặp key - value, giữ thứ tự thêm vào. `Set` giống `LinkedHashSet`: tập giá trị **không trùng**.
- Với key là object, `Map` so sánh theo tham chiếu: `lastLogin.get({ id: 1 })` ra `undefined`.

| | Object | Map |
|---|---|---|
| Kiểu key | Chuỗi, symbol (số bị đổi thành chuỗi) | Bất kỳ, kể cả object |
| Số phần tử | `Object.keys(o).length` | `map.size` |
| Chuyển thành JSON | Trực tiếp | Phải đổi sang object hoặc mảng trước |
| Hợp với | Dữ liệu có cấu trúc cố định (user, sản phẩm) | Bảng tra cứu, thêm xóa key liên tục |

### 4.7. Những thứ bị mất khi chuyển sang JSON

```js
const data = {
  name: "An",
  note: undefined,
  greet() {},
  createdAt: new Date(0),
  score: NaN,
};
const json = JSON.stringify(data);
console.log(json); // {"name":"An","createdAt":"1970-01-01T00:00:00.000Z","score":null}

console.log(typeof JSON.parse(json).createdAt); // "string"
// JSON.parse("{name: 1}");                     // ❌ SyntaxError
```

**Giải thích:**
- Hàm và `undefined` bị **bỏ đi**, `NaN` thành `null`, `Date` thành **chuỗi** và không tự đổi lại khi `parse`. Vì vậy sao chép object bằng `JSON.parse(JSON.stringify(x))` có thể làm hỏng dữ liệu, nên dùng `structuredClone` (lưu ý: gặp hàm thì `structuredClone` báo lỗi).
- JSON bắt buộc key có dấu nháy kép. Dữ liệu từ bên ngoài có thể sai định dạng, nên đặt `JSON.parse` trong `try/catch`.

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

### 5.4. Biến trùng tên và biến toàn cục vô tình

```js
const name = "ngoài";

function show() {
  const name = "trong";  // che biến bên ngoài
  return name;
}
console.log(show(), name); // trong ngoài

let price = 100;
{
  // console.log(price);   // ❌ ReferenceError: Cannot access 'price' before initialization
  let price = 200;
  console.log(price);      // 200
}
console.log(price);        // 100

function save() {
  // total = 5;            // ❌ strict mode: ReferenceError: total is not defined
  const total = 5;
  return total;
}
console.log(save());       // 5
```

**Giải thích:**
- Khai báo trùng tên ở scope trong sẽ **che** (shadowing) biến bên ngoài, không ghi đè lên nó.
- Dòng bị comment trong khối `{ }` lỗi dù bên ngoài đã có `price`. Lý do: `let price` bên trong được hoist lên đầu **khối đó**, nên từ đầu khối đến dòng khai báo là TDZ. Đây là bằng chứng `let` có hoisting.
- Gán cho biến **chưa khai báo** (`total = 5`): ở chế độ thường JS âm thầm tạo biến toàn cục, ở strict mode thì báo lỗi. ES module và class luôn ở strict mode, file script thường thì thêm `"use strict";` ở đầu.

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

### 6.5. Closure nhớ biến, không nhớ giá trị

```js
let discount = 10;
const getDiscount = () => discount;
discount = 50;
console.log(getDiscount()); // 50

function createBadge(count) {
  const text = `Có ${count} thông báo`; // tính một lần, lúc tạo
  return {
    add() { count++; },
    getOld() { return text; },
    getNew() { return `Có ${count} thông báo`; },
  };
}
const badge = createBadge(1);
badge.add();
console.log(badge.getOld()); // "Có 1 thông báo"
console.log(badge.getNew()); // "Có 2 thông báo"
```

**Giải thích:**
- Closure giữ **chính biến đó**, không chụp lại giá trị lúc tạo. Vì vậy `getDiscount()` ra 50, giá trị mới nhất.
- `text` là chuỗi đã tính xong khi `count = 1`, nên `count` đổi thì `text` không đổi theo. Muốn luôn mới thì tính lại bên trong hàm như `getNew`.
- Khác với Java: lambda của Java chỉ dùng được biến cục bộ `final` hoặc không bị gán lại. JS không có giới hạn này.

### 6.6. Ứng dụng thực tế: hàm chỉ chạy một lần

```js
function once(fn) {
  let called = false;
  let result;
  return (...args) => {
    if (!called) {
      called = true;
      result = fn(...args);
    }
    return result;
  };
}

const connect = once(() => {
  console.log("Đang kết nối...");
  return "connection#1";
});
console.log(connect());
// Đang kết nối...
// connection#1
console.log(connect()); // connection#1
```

**Giải thích:**
- `called` và `result` nằm trong closure nên tồn tại giữa các lần gọi, mà bên ngoài không sửa được.
- Dùng cho việc chỉ được làm một lần: kết nối cơ sở dữ liệu, khởi tạo thư viện, chặn bấm nút thanh toán hai lần.
- **Lưu ý bộ nhớ:** closure còn được tham chiếu thì biến nó giữ chưa được giải phóng. Với `setInterval` hay sự kiện không dùng nữa, nhớ gọi `clearInterval` hoặc `removeEventListener`.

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

### 7.5. Mất `this` khi tách method khỏi object

```js
const user = {
  name: "An",
  greet() { return `Tôi là ${this?.name}`; },
};

const run = callback => callback(); // bên nhận chỉ có hàm, không có user

console.log(user.greet());                // "Tôi là An"
console.log(run(user.greet));             // "Tôi là undefined"
console.log(run(() => user.greet()));     // "Tôi là An"
console.log(run(user.greet.bind(user)));  // "Tôi là An"

const { greet } = user;
console.log(greet());                     // "Tôi là undefined"
```

**Giải thích:**
- Hàm không nhớ nó nằm trong object nào. Viết `user.greet` **không có `()`** là lấy riêng hàm ra, phần `user.` bị bỏ lại.
- `run` gọi `callback()`, không có gì đứng trước dấu chấm, nên mất `this`. `setTimeout(user.greet, 100)`, `arr.map(user.greet)` và destructuring đều gặp đúng lỗi này.
- Hai cách sửa: bọc bằng arrow để lời gọi vẫn là `user.greet()`, hoặc cố định bằng `bind`.

### 7.6. Thứ tự ưu tiên khi xác định `this`

Xét từ trên xuống, gặp trường hợp đúng thì dừng:

1. Là **arrow function**? `this` là của hàm bao ngoài, bỏ qua các bước dưới.
2. Gọi bằng **`new`**? `this` là object mới.
3. Có **`bind`/`call`/`apply`**? `this` là object được truyền vào.
4. Có dạng **`obj.fn()`**? `this` là `obj`.
5. Còn lại: `undefined` (strict mode) hoặc object toàn cục.

```js
function whoAmI() { return this?.name; }
const a = { name: "A", whoAmI };
const b = { name: "B" };

console.log(a.whoAmI());           // "A"
console.log(a.whoAmI.call(b));     // "B"
const bound = whoAmI.bind(a);
console.log(bound.call(b));        // "A"
```

**Giải thích:**
- `a.whoAmI.call(b)` vừa có `a.` vừa có `call`, và `call` thắng.
- Đã `bind` rồi thì `call` không đổi được nữa.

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

### 8.4. So sánh class của JavaScript và Java

Khác biệt gốc: Java **dựa trên class** (class là khuôn mẫu cố định, được kiểm tra lúc biên dịch), còn JavaScript **dựa trên prototype** (`class` là cú pháp gọn đặt lên cơ chế prototype ở mục 8.3). Vì vậy hai bên trông giống nhau nhưng chạy khác nhau.

#### Cùng class `Product` ở mục 8.1, viết bằng Java

```java
// Product.java
public class Product {
    public static int count = 0;
    public String name;
    private int price;

    public Product(String name, int price) {
        this.name = name;
        this.price = price;
        count++;
    }

    public Product(String name) {     // nạp chồng constructor
        this(name, 0);
    }

    public int getPrice() {
        return price;
    }

    public void setPrice(int value) {
        if (value < 0) throw new IllegalArgumentException("Giá không được âm");
        price = value;
    }

    public String describe() {
        return name + ": " + price + "đ";
    }

    public static int compare(Product a, Product b) {
        return a.price - b.price;
    }
}
```

**Giải thích:**

| Java | JavaScript |
|---|---|
| `private int price;` | `#price;` |
| `public String name;` | Không cần khai báo, gán `this.name = name` |
| `public Product(...)` (trùng tên class) | `constructor(...)` |
| `getPrice()`, `setPrice(250)` | `ao.price`, `ao.price = 250` (getter/setter) |
| Hai constructor (nạp chồng) | Một constructor với giá trị mặc định: `constructor(name, price = 0)` |

Các ví dụ dưới đây dùng tiếp class `Product` và object `ao` ở mục 8.1.

#### Thêm thuộc tính và method lúc chạy

```js
ao.color = "xanh";          // thêm thuộc tính cho riêng ao
console.log(ao.color);      // "xanh"

Product.prototype.rent = function () {
  return `Thuê ${this.name}`;
};
console.log(ao.rent());     // "Thuê Áo"
```

**Giải thích:**
- Java: thuộc tính và method được cố định trong class, viết `ao.color` khi chưa khai báo là lỗi biên dịch.
- JS: object thêm được thuộc tính bất cứ lúc nào. Method được tìm qua prototype chain **lúc gọi**, nên `ao` dù tạo từ trước vẫn có `rent()`. Trong dự án thật nên hạn chế, vì khó biết một object đang có những gì.

#### `this` có thể bị mất

```java
// Java (cần import java.util.function.Supplier)
Product ao = new Product("Áo", 250);
Supplier<String> f = ao::describe;
f.get();                    // "Áo: 250đ", vẫn gắn với ao
```

```js
const f = ao.describe;
// f();                     // ❌ TypeError: Cannot read properties of undefined (reading 'name')
const g = ao.describe.bind(ao);
console.log(g());           // "Áo: 250đ"
```

**Giải thích:** trong Java, `this` luôn là object hiện tại. Trong JS, `this` do **cách gọi** quyết định (mục 7), nên tách method ra khỏi object thì mất `this`. Dùng `bind` hoặc arrow function `() => ao.describe()` để giữ.

#### Bắt buộc viết `this.`

```js
class Shirt extends Product {
  wrongPrice() { return price; }        // tìm BIẾN price, không phải thuộc tính
  rightPrice() { return this.price; }
}
const s = new Shirt("Sơ mi", 300);
// s.wrongPrice();                      // ❌ ReferenceError: price is not defined
console.log(s.rightPrice());            // 300
```

**Giải thích:** Java cho phép viết `price` thay cho `this.price`. Trong JS, `price` đứng một mình là một biến trong scope. Nếu bên ngoài tình cờ có biến `price` thì code vẫn chạy nhưng ra sai giá trị, rất khó phát hiện.

#### Không nạp chồng phương thức

```js
class Printer {
  print()     { return "không tham số"; }
  print(text) { return `in: ${text}`; }  // ghi đè bản trên, không báo lỗi
}
console.log(new Printer().print());      // "in: undefined"
```

**Giải thích:** Java chọn method theo số lượng và kiểu tham số. JS chỉ phân biệt theo **tên**, method viết sau thay thế method viết trước. Riêng viết hai `constructor` thì báo `SyntaxError`. Cách thay thế là dùng tham số mặc định hoặc truyền một object.

#### Constructor và `super()`

```js
class Voucher extends Product {}          // không viết constructor
const v = new Voucher("Phiếu", 50);
console.log(v.describe());                // "Phiếu: 50đ"

class Broken extends Product {
  constructor(name) {
    this.name = name;                     // chưa gọi super()
  }
}
// new Broken("Lỗi");                     // ❌ ReferenceError: Must call super constructor...
```

**Giải thích:**
- JS: lớp con không viết constructor thì **dùng luôn constructor của lớp cha**. Java không kế thừa constructor, nên `class Voucher extends Product {}` ở trên sẽ lỗi biên dịch.
- JS: lớp con đã viết constructor thì **phải tự gọi `super()`** trước khi dùng `this`. Java tự chèn `super()` nếu bạn không viết (khi lớp cha có constructor không tham số).

#### Không có `interface`, `abstract`, `final`, `protected`

```js
class Shape {
  constructor() {
    if (new.target === Shape) throw new Error("Shape là lớp trừu tượng");
  }
  area() { throw new Error("Lớp con phải viết area()"); }
}

class Square extends Shape {
  constructor(side) { super(); this.side = side; }
  area() { return this.side ** 2; }
}

console.log(new Square(4).area());        // 16
// new Shape();                           // ❌ Error: Shape là lớp trừu tượng

const shapes = [new Square(2), { area: () => 10 }];
console.log(shapes.reduce((sum, shape) => sum + shape.area(), 0)); // 14
```

**Giải thích:**
- **Thay cho `interface`:** duck typing. Object nào có method `area()` là dùng được, kể cả object thường, không cần khai báo gì.
- **Thay cho `abstract`:** `new.target` là class đang được gọi bằng `new`, dùng để chặn tạo trực tiếp từ lớp cha.
- **`final`:** không có. Muốn thuộc tính chỉ đọc thì dùng `#field` kèm getter, không viết setter.
- **`protected`:** không có. Quy ước đặt tên `_name` để báo "chỉ dùng nội bộ và lớp con".

#### Bảng tóm tắt

| | Java | JavaScript |
|---|---|---|
| Nền tảng | Class | Prototype |
| Kiểu dữ liệu | Tĩnh, phải khai báo | Động |
| Cấu trúc object | Cố định | Thêm, xóa được lúc chạy |
| Phạm vi truy cập | `public`, `protected`, package, `private` | Công khai và `#private` |
| Nạp chồng | Có | Không |
| `this` | Luôn là object hiện tại | Tùy cách gọi |
| Dùng class trước dòng khai báo | Được | Không (TDZ) |
| Gọi `static` qua object | Được (không nên) | Không (`undefined`) |
| Sai tên, sai kiểu | Báo lúc biên dịch | Báo lúc chạy, hoặc im lặng |

Nếu muốn có kiểm tra kiểu, `interface` và `abstract` như Java, có thể học tiếp **TypeScript**.

### 8.5. Prototype hoạt động thế nào?

```js
const animal = {
  eats: true,
  walk() { return `${this.name} đang đi`; },
};
const dog = Object.create(animal); // prototype của dog là animal
dog.name = "Milu";

console.log(dog.eats);                    // true
console.log(dog.walk());                  // "Milu đang đi"
console.log(Object.hasOwn(dog, "name"));  // true
console.log(Object.hasOwn(dog, "eats"));  // false

dog.eats = false;
console.log(dog.eats, animal.eats);       // false true
```

**Giải thích:**
- Mỗi object có liên kết ẩn tới một object khác là **prototype** của nó. **Đọc** thuộc tính mà không thấy thì JS đi theo liên kết để tìm tiếp, hết chuỗi (`null`) thì trả về `undefined`.
- **Ghi** thì khác: `dog.eats = false` tạo thuộc tính riêng trên `dog`, không sửa `animal`.
- `this` trong `walk()` vẫn là `dog`, vì `dog` đứng trước dấu chấm, dù hàm nằm ở `animal`.
- `Object.hasOwn` cho biết thuộc tính nằm trên chính object hay được mượn từ prototype.

Chuỗi prototype của object `camera` ở mục 8.2:

```
camera { name, #price, deposit }     ← dữ liệu riêng
  ↓
RentalItem.prototype { describe }
  ↓
Product.prototype { price, describe }
  ↓
Object.prototype { toString, ... }
  ↓
null
```

Hai khái niệm dễ nhầm:

| | Nằm ở | Ý nghĩa |
|---|---|---|
| `Object.getPrototypeOf(camera)` | Mọi object | Prototype của object đó, nơi JS tìm tiếp |
| `RentalItem.prototype` | Class, function thường | Object sẽ làm prototype cho mọi object tạo bằng `new RentalItem()` |

### 8.6. Class lỗi riêng và `try/catch`

```js
class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

function parseAge(value) {
  const age = Number(value);
  if (!Number.isInteger(age)) throw new ValidationError("age", "Tuổi phải là số nguyên");
  return age;
}

function register(value) {
  try {
    return `Đã đăng ký, tuổi ${parseAge(value)}`;
  } catch (err) {
    if (err instanceof ValidationError) return `Sai ô ${err.field}: ${err.message}`;
    throw err; // lỗi lạ thì ném tiếp
  }
}

console.log(register("20"));  // "Đã đăng ký, tuổi 20"
console.log(register("abc")); // "Sai ô age: Tuổi phải là số nguyên"
```

**Giải thích:**
- `throw` dừng hàm ngay và đi ngược lên các hàm đã gọi, đến khi gặp `catch`. Không có `catch` nào thì chương trình dừng.
- Kế thừa `Error` để lỗi mang thêm thông tin (`field`) và phân biệt được bằng `instanceof`.
- Java viết được nhiều `catch` theo từng loại lỗi. JS chỉ có **một** `catch`, phải tự kiểm tra bên trong.
- Lỗi không biết cách xử lý thì **ném tiếp**. Để `catch` trống sẽ giấu mất bug.
- JS cho phép `throw "chuỗi"`, nhưng nên luôn ném `Error` để có `stack` chỉ ra dòng gây lỗi.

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

### 9.4. Module giữ trạng thái chung và gom export

```js
// 📄 counter.js
export let count = 0;
export function increment() { count++; }
```

```js
// 📄 services/index.js
export { increment, count } from "../counter.js";
export { default as multiply } from "../math.js";
```

```js
// 📄 main.js
import { count, increment } from "./services/index.js";

console.log(count); // 0
increment();
console.log(count); // 1
// count = 5;       // ❌ TypeError: Assignment to constant variable.
```

**Giải thích:**
- Import là **liên kết sống** tới biến của module gốc, không phải bản sao. Vì vậy `count` ở `main.js` đổi theo sau khi gọi `increment()`.
- Bên import **chỉ được đọc**. Muốn đổi thì phải gọi hàm mà module cung cấp.
- Module chỉ chạy một lần, nên mọi file import `counter.js` dùng chung một `count`. Có thể coi đây là singleton có sẵn.
- `export { ... } from "..."` gom nhiều file vào một `index.js`, nơi khác chỉ cần import từ một chỗ.

**Lỗi hay gặp:**

| Thông báo | Nguyên nhân |
|---|---|
| `Cannot use import statement outside a module` | Thiếu `"type": "module"` hoặc `<script type="module">` |
| `ERR_MODULE_NOT_FOUND` | Sai đường dẫn, hoặc thiếu đuôi `.js` (Node.js bắt buộc có) |
| `does not provide an export named 'x'` | Sai tên, hoặc nhầm giữa named và default export |
| `Cannot access 'x' before initialization` | Hai module import lẫn nhau (vòng tròn) |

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

#### Cái nào là microtask, cái nào là macrotask?

| Microtask (ưu tiên trước) | Macrotask (chạy sau) |
|---|---|
| Callback của `.then`, `.catch`, `.finally` | Callback của `setTimeout`, `setInterval` |
| Phần code **sau** `await` | Sự kiện do người dùng tạo ra (click, gõ phím) |
| `queueMicrotask(fn)` | I/O: đọc file, dữ liệu mạng về |
| `MutationObserver` (trình duyệt) | `setImmediate` (Node.js) |

- **Mẹo nhớ:** liên quan đến Promise hoặc `await` là microtask. Hẹn giờ, sự kiện và I/O là macrotask.
- Bản thân lời gọi `setTimeout(...)` và `.then(...)` chạy **đồng bộ**, chỉ callback bên trong mới được xếp vào hàng đợi.
- Ở bước 2, JS chạy **hết sạch** hàng đợi microtask, kể cả microtask mới sinh ra trong lúc chạy, rồi mới lấy một macrotask.

#### Hai chỗ dễ nhầm

```js
new Promise(resolve => {
  console.log("1");              // đồng bộ
  resolve();
}).then(() => console.log("3")); // microtask
console.log("2");
// Kết quả: 1, 2, 3
```

```js
async function f() {
  console.log("1"); // đồng bộ
  await null;
  console.log("3"); // microtask
}
f();
console.log("2");
// Kết quả: 1, 2, 3
```

**Giải thích:**
- Hàm truyền vào `new Promise(...)` chạy **ngay lập tức**, chỉ callback của `.then` mới là microtask.
- Hàm `async` chạy đồng bộ cho đến khi gặp `await` đầu tiên (kể cả biểu thức đứng sau `await`). Phần còn lại mới là microtask.

#### Tự kiểm tra

Thử đoán thứ tự in ra trước khi xem đáp án:

```js
setTimeout(() => console.log("1"), 0);
Promise.resolve()
  .then(() => console.log("2"))
  .then(() => console.log("3"));
queueMicrotask(() => console.log("4"));
console.log("5");
```

**Đáp án:** `5, 2, 4, 3, 1`
- `5` là code đồng bộ nên chạy đầu tiên.
- `2` và `4` đã nằm sẵn trong hàng đợi microtask theo đúng thứ tự đó.
- `3` chỉ được xếp vào sau khi `2` chạy xong, nên đứng sau `4`.
- `1` là macrotask nên chạy cuối cùng.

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

### 10.5. Kết quả bất đồng bộ chỉ có bên trong callback

```js
let data;
setTimeout(() => {
  data = "có dữ liệu";
  console.log("trong callback:", data);
}, 50);
console.log("ngay sau setTimeout:", data);
// ngay sau setTimeout: undefined
// trong callback: có dữ liệu

function getData() {
  setTimeout(() => {
    return "dữ liệu"; // trả về cho setTimeout, không phải cho getData
  }, 10);
}
console.log(getData()); // undefined
```

**Giải thích:**
- Code đồng bộ luôn chạy hết trước. Dòng `console.log` bên dưới chạy khi callback còn chưa bắt đầu.
- `return` trong callback chỉ thoát khỏi callback. Lúc đó `getData` đã kết thúc từ lâu.
- Muốn đưa kết quả ra ngoài thì nhận một callback (mục 10.3) hoặc trả về Promise (mục 11).

### 10.6. `try/catch` không bắt được lỗi trong callback bất đồng bộ

```js
function runLater(task, onError) {
  setTimeout(() => {
    try {
      task();
    } catch (err) {
      onError(err);
    }
  }, 10);
}
runLater(
  () => { throw new Error("hỏng"); },
  err => console.log("Bắt được:", err.message)
);
// Bắt được: hỏng

// ❌ Sai: chương trình vẫn dừng vì lỗi
// try {
//   setTimeout(() => { throw new Error("hỏng"); }, 10);
// } catch (err) { console.log("không bao giờ chạy tới đây"); }
```

**Giải thích:**
- Ở bản sai, `setTimeout` chỉ đăng ký callback rồi khối `try` kết thúc. 10ms sau lỗi mới xảy ra, khi không còn `try` nào bao quanh.
- Vì vậy phải đặt `try/catch` **bên trong** callback, hoặc báo lỗi qua tham số `err`. Promise và async/await sửa được bất tiện này.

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

### 11.5. Biến hàm callback thành Promise

```js
function loadScore(name, callback) {
  setTimeout(() => {
    if (name === "An") callback(null, 9);
    else callback(new Error(`Không có điểm của ${name}`));
  }, 10);
}

function loadScoreAsync(name) {
  return new Promise((resolve, reject) => {
    loadScore(name, (err, score) => {
      if (err) reject(err);
      else resolve(score);
    });
  });
}

loadScoreAsync("An")
  .then(score => {
    console.log("Điểm:", score);
    return loadScoreAsync("Bình");
  })
  .catch(err => console.log("Lỗi:", err.message));
// Điểm: 9
// Lỗi: Không có điểm của Bình
```

**Giải thích:**
- Đây là cách dùng chung thư viện kiểu callback cũ với `async/await`: có lỗi thì `reject`, thành công thì `resolve`.
- Với hàm theo quy ước error-first, Node.js có sẵn `util.promisify(loadScore)` làm đúng việc này.
- Hàm đã trả về Promise (như `fetch`) thì **không** bọc thêm `new Promise`, chỉ cần `return` thẳng.

### 11.6. Đặt giới hạn thời gian bằng `Promise.race`

```js
const wait = (ms, value) => new Promise(resolve => setTimeout(resolve, ms, value));

function withTimeout(promise, ms) {
  let timerId;
  const timeout = new Promise((_, reject) => {
    timerId = setTimeout(() => reject(new Error(`Quá ${ms}ms`)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timerId));
}

withTimeout(wait(10, "nhanh"), 200).then(v => console.log(v));
withTimeout(wait(400, "chậm"), 100).catch(err => console.log(err.message));
// nhanh
// Quá 100ms
```

**Giải thích:**
- `race` lấy Promise kết thúc trước: hoặc kết quả thật, hoặc lỗi hết giờ.
- `finally` hủy hẹn giờ khi đã có kết quả, tránh để nó chạy thừa.
- `race` **không hủy** công việc bị chậm, chỉ là không đợi nữa. Với `fetch`, dùng `fetch(url, { signal: AbortSignal.timeout(5000) })` để hủy thật.

### 11.7. Lỗi hay gặp với Promise

```js
const step = value => Promise.resolve(value);

step(1)
  .then(v => { step(v + 1); })       // ❌ quên return
  .then(v => console.log("quên return:", v))
  .then(() => step(1))
  .then(v => step(v + 1))            // ✅
  .then(v => console.log("có return:", v))
  .then(() => { throw new Error("X"); })
  .catch(err => `đã xử lý ${err.message}`)
  .then(v => console.log("sau catch:", v));
// quên return: undefined
// có return: 2
// sau catch: đã xử lý X
```

**Giải thích:**
- Quên `return`: bước sau không chờ và nhận `undefined`.
- `.catch` cũng trả về Promise mới. Nó xử lý xong và không ném lỗi nữa thì chuỗi **trở lại thành công**, nên `.then` phía sau vẫn chạy.
- Không có `.catch` nào thì Node.js báo `unhandledRejection` và **dừng chương trình**, trình duyệt thì in lỗi ra Console.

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

### 12.7. Quên `await`

```js
const getUser = async () => ({ name: "An" });
const fail = async () => { throw new Error("hỏng"); };

const user = getUser();
console.log(user instanceof Promise, user.name); // true undefined
console.log((await getUser()).name);             // "An"

async function withoutAwait() {
  try { return fail(); } catch { return "bắt bên trong"; }
}
async function withAwait() {
  try { return await fail(); } catch { return "bắt bên trong"; }
}
console.log(await withoutAwait().catch(() => "lọt ra ngoài")); // "lọt ra ngoài"
console.log(await withAwait());                                // "bắt bên trong"
```

**Giải thích:**
- Thiếu `await` thì nhận về **Promise**, không phải dữ liệu. Thấy `undefined` hoặc `Promise { <pending> }` thì kiểm tra điều này đầu tiên.
- `if (checkLogin())` với `checkLogin` là hàm async thì **luôn đúng**, vì Promise là object nên truthy. Đây là lỗi nguy hiểm khi kiểm tra quyền.
- Trong `try`, phải viết `return await`. Nếu chỉ `return fail()`, hàm đã rời khỏi `try` trước khi Promise bị reject, nên `catch` không bắt được.

### 12.8. Ví dụ thực tế: tự thử lại khi lỗi

```js
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

async function retry(task, times = 3, delay = 20) {
  for (let attempt = 1; attempt <= times; attempt++) {
    try {
      return await task();
    } catch (err) {
      console.log(`Lần ${attempt} lỗi: ${err.message}`);
      if (attempt === times) throw err;
      await wait(delay * attempt);
    }
  }
}

let calls = 0;
const unstable = async () => {
  calls++;
  if (calls < 3) throw new Error("mất mạng");
  return "dữ liệu";
};

console.log("Kết quả:", await retry(unstable));
// Lần 1 lỗi: mất mạng
// Lần 2 lỗi: mất mạng
// Kết quả: dữ liệu
```

**Giải thích:**
- `await` trong vòng `for` giúp chờ từng lần thử, điều rất khó viết gọn bằng callback.
- `return await task()` thoát ngay khi thành công. Hết lượt mà vẫn lỗi thì `throw err` để người gọi biết.
- Thời gian chờ tăng dần (`delay * attempt`) để không dồn dập vào server đang quá tải.
- `retry` nhận **hàm** `task` chứ không nhận Promise, vì Promise chỉ chạy một lần, muốn thử lại thì phải gọi lại hàm.
- Chỉ tự thử lại với thao tác lặp lại vẫn an toàn, như đọc dữ liệu. Thử lại lệnh thanh toán có thể trừ tiền hai lần.

---

## 13. Bảng tóm tắt nhanh

| Chủ đề | Ghi nhớ một dòng |
|---|---|
| Biến | `const` mặc định, `let` khi cần gán lại, bỏ `var` |
| So sánh | Luôn dùng `===` |
| Falsy | `false 0 -0 0n "" null undefined NaN`; `[]` và `{}` là truthy |
| Đổi kiểu | `Number("42px")` là `NaN`, `Number("")` là `0`; dữ liệu nhập vào luôn là chuỗi |
| `??` và `\|\|` | `??` chỉ thay khi `null`/`undefined`; `\|\|` thay cả khi `0`, `""` |
| Hàm | Arrow function cho callback, không có `this` riêng |
| Mảng | `map` biến đổi, `filter` lọc, `reduce` gộp, `find` tìm; `sort` số cần `(a, b) => a - b` |
| Object | Biến lưu tham chiếu; `{...obj}` sao chép nông, `structuredClone` sao chép sâu |
| Map, Set | `Map` cho key bất kỳ, `Set` cho giá trị không trùng |
| Scope | `let`/`const` theo khối, `var` theo hàm; tìm biến từ trong ra ngoài |
| Closure | Hàm nhớ biến nơi nó được tạo; dùng làm biến private, factory, cache, debounce |
| `this` | Do **cách gọi** quyết định; arrow lấy `this` bên ngoài; `bind` để cố định |
| Class | `constructor`, `#private`, `get`/`set`, `static`, `extends` + `super()` |
| Prototype | Đọc không thấy thì tìm lên prototype; ghi thì tạo thuộc tính trên chính object |
| Lỗi | `throw` một `Error`, `catch` rồi kiểm tra bằng `instanceof`, lỗi lạ thì ném tiếp |
| Module | `export`/`import`; named cần `{}` và đúng tên, default tự đặt tên |
| Callback | Hàm gọi lại khi xong; lồng sâu thành callback hell |
| Promise | pending → fulfilled/rejected; `.then` nối chuỗi, một `.catch` cho cả chuỗi |
| async/await | `await` chờ Promise trong hàm `async`; lỗi bắt bằng `try/catch` |
| Song song | Độc lập: `Promise.all`; phụ thuộc: `await` lần lượt; không `await` trong `forEach` |
| Event loop | Đồng bộ → microtask (Promise) → macrotask (`setTimeout`) |
