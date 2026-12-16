# Báo cáo dự án: Ứng dụng quản lý cho thuê đồ bằng JavaScript

## 1. Mục tiêu

Xây dựng một ứng dụng nhỏ chạy trên dòng lệnh để áp dụng các kiến thức JavaScript đã học: cú pháp, hàm, mảng, object, scope, closure, `this`, class, module và bất đồng bộ.

## 2. Chức năng

| Chức năng | Mô tả |
|---|---|
| Xem danh sách | Tên, giá mỗi ngày, trạng thái, tiền cọc (đồ điện tử) |
| Thêm đồ | Nhập tên, giá, tiền cọc nếu là đồ điện tử |
| Thuê đồ | Tính tiền theo số ngày, không cho thuê đồ đang được thuê |
| Trả đồ | Mở lại trạng thái, không cho trả hai lần |
| Tìm kiếm, xếp theo giá | Tìm theo tên, không phân biệt hoa thường |
| Thống kê | Số đồ, số phiếu đang thuê, doanh thu, tiền theo từng khách |
| Lưu dữ liệu | Ghi vào `data/data.json`, mở lại vẫn còn |

## 3. Cách chạy

Cần Node.js (đã chạy thử trên v26.15.0). Không cần cài thư viện ngoài.

```bash
cd du-an-thue-do
npm start       # ứng dụng có menu
npm run demo    # kịch bản mẫu, không ghi file
npm test        # chạy kiểm thử
```

## 4. Cấu trúc và lý do chia file

```
du-an-thue-do/
├── src/
│   ├── index.js    giao diện menu
│   ├── service.js  nghiệp vụ thuê, trả, thống kê
│   ├── models.js   class Item, ElectronicItem
│   ├── storage.js  đọc, ghi file JSON
│   ├── utils.js    hàm tiện ích
│   ├── seed.js     dữ liệu mẫu
│   └── demo.js     kịch bản minh họa
└── tests/service.test.js
```

Mỗi file làm một việc. `service.js` không đọc bàn phím và không ghi file, nên kiểm thử được mà không cần giao diện.

Luồng xử lý một lần thuê:

```
Người dùng nhập → index.js → service.rent() → item.calculateCost()
                                   ↓
                     saveData() ghi data.json
```

## 5. Kiến thức đã áp dụng

### 5.1. Biến, kiểu dữ liệu, toán tử

- Dùng `const` cho hầu hết biến. `let` chỉ dùng khi phải gán lại (biến `current` trong `createIdGenerator`). Không dùng `var`.
- So sánh bằng `===`.
- Dữ liệu nhập từ bàn phím luôn là **chuỗi**, nên `toPositiveInteger` đổi bằng `Number()` rồi mới kiểm tra.
- `value?.trim() ?? ""`: nếu `value` là `undefined` thì không lỗi mà nhận chuỗi rỗng.
- `deposit ? ... : ...`: bỏ trống tiền cọc là chuỗi rỗng (falsy), nên tạo đồ thường.

### 5.2. Hàm

- Arrow function cho hàm ngắn và callback.
- Tham số mặc định: `listItems({ onlyAvailable = false } = {})`.
- Rest và destructuring: `constructor({ deposit, ...rest })` tách tiền cọc, phần còn lại chuyển cho lớp cha.
- Callback: `RentalService` nhận hàm `onChange`. Lớp nghiệp vụ chỉ báo "có thay đổi", còn in ra thế nào do nơi gọi quyết định.

### 5.3. Mảng và object

| Phương thức | Dùng để |
|---|---|
| `filter` | Lọc đồ còn trống, tìm theo từ khóa |
| `find` | Tìm đồ hoặc phiếu theo mã |
| `map` | Dựng object từ dữ liệu JSON |
| `reduce` | Tính doanh thu và tổng theo khách |
| `sort` | Xếp theo giá, trên bản sao `[...items]` để không đổi thứ tự gốc |

`listRentals()` trả về `structuredClone(...)` để code bên ngoài không sửa được dữ liệu bên trong.

Trong `index.js`, object `actions` ánh xạ lựa chọn menu sang hàm xử lý, thay cho chuỗi `if/else` dài.

### 5.4. Scope và closure

```js
export function createIdGenerator(prefix, start = 0) {
  let current = start;
  return () => `${prefix}${++current}`;
}
```

`current` vẫn tồn tại sau khi `createIdGenerator` chạy xong vì hàm trả về còn tham chiếu tới nó. Bên ngoài không sửa được. Mã đồ (`I1`, `I2`) và mã phiếu (`R1`) có bộ đếm riêng.

### 5.5. `this` và class

- `Item` giữ giá trong trường private `#pricePerDay`. Setter kiểm tra giá phải là số nguyên dương, nên không thể gán giá âm.
- `ElectronicItem extends Item` thêm tiền cọc, gọi `super(rest)` và ghi đè `describe()`.
- `this` trong method là object đang gọi: `item.describe()` cho ra mô tả của đúng món đó.
- `Item.fromJSON` là method `static`: tạo đúng loại object từ dữ liệu đã lưu.

Cùng lời gọi `item.describe()` nhưng đồ điện tử in thêm tiền cọc. Đây là **đa hình**.

### 5.6. Module

Các file dùng `import`/`export` (ES Modules), khai báo `"type": "module"` trong `package.json`.

### 5.7. Bất đồng bộ

- `loadData` và `saveData` dùng `async/await` với `fs/promises`.
- `loadData` bắt lỗi `ENOENT` (chưa có file) và trả `null`, khi đó chương trình dùng dữ liệu mẫu nhờ `??`. Lỗi khác (ví dụ file JSON hỏng) được ném tiếp để không âm thầm ghi đè dữ liệu.
- Hàm `ask` dùng async iterator của `readline` để `await` từng dòng người dùng nhập mà không chặn chương trình.
- `demo.js` minh họa event loop: in ra `A` (đồng bộ), `B` (Promise), `C` (`setTimeout`).
- `demo.js` gửi 3 lời nhắc song song bằng `Promise.allSettled`: tổng khoảng 300ms thay vì 900ms, và một lời nhắc lỗi không làm hỏng hai lời nhắc kia.

## 6. Một vấn đề đáng chú ý khi lưu dữ liệu

Trường private **không tự xuất hiện** khi `JSON.stringify`, nên giá thuê sẽ bị mất khi lưu. Cách xử lý là viết `toJSON()` trong `Item`. Khi đọc lại, object JSON không còn method, nên `Item.fromJSON` dựng lại thành `Item` hoặc `ElectronicItem`. Có kiểm thử riêng cho việc này.

## 7. Xử lý lỗi

Lớp nghiệp vụ `throw new Error(...)` khi dữ liệu sai. `index.js` bắt bằng một `try/catch` chung, in thông báo và quay lại menu, chương trình không bị dừng.

## 8. Kết quả kiểm thử

`npm test`: **7/7 đạt**.

1. Thuê đồ tính đúng tiền và khóa đồ
2. Không thuê được đồ đang cho thuê
3. Trả đồ một lần, lần hai báo lỗi
4. Từ chối tên trống, số ngày sai, giá âm
5. Sắp xếp không đổi danh sách gốc
6. Thống kê cộng đúng theo khách
7. Lưu rồi đọc lại giữ nguyên dữ liệu và loại đối tượng

Đã chạy thử menu bằng dữ liệu nhập sẵn: thuê, thuê trùng, nhập giá sai, chọn sai mục, thoát, mở lại và trả đồ.

## 9. Hạn chế và hướng phát triển

- Giao diện dòng lệnh, chưa có giao diện web.
- Lưu bằng file JSON, chưa phù hợp khi nhiều người dùng cùng lúc.
- Chưa sửa, xóa đồ. Nếu thêm chức năng xóa, cần đổi cách sinh mã vì hiện mã dựa trên số lượng phần tử.
- Tiền cọc mới được hiển thị, chưa tính vào quy trình thuê và trả.

Hướng tiếp theo: làm API bằng Express, giao diện web gọi bằng `fetch`, và dùng cơ sở dữ liệu.
