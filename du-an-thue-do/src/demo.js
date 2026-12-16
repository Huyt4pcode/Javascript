// Chạy một kịch bản có sẵn, không ghi file
import { RentalService } from "./service.js";
import { seedData } from "./seed.js";
import { formatMoney, wait } from "./utils.js";

const service = new RentalService(seedData, (message) => console.log(`  ✔ ${message}`));

console.log("1. Danh sách ban đầu");
service.listItems().forEach((item) => console.log("  " + item.describe()));

console.log("2. Thuê và trả");
const rental = service.rent("I2", "An", 3);
console.log(`  Tổng tiền: ${formatMoney(rental.total)}`);
try {
  service.rent("I2", "Bình", 1);
} catch (err) {
  console.log(`  Lỗi đúng như mong đợi: ${err.message}`);
}
service.returnRental(rental.id);

console.log("3. Xếp theo giá:", service.sortByPrice().map((i) => i.name).join(", "));
console.log("4. Thống kê:", service.getStats());

console.log("5. Thứ tự event loop");
setTimeout(() => console.log("  C - setTimeout (macrotask)"), 0);
Promise.resolve().then(() => console.log("  B - Promise (microtask)"));
console.log("  A - đồng bộ");

await wait(10);

console.log("6. Chạy song song");
const sendNotice = async (name) => {
  await wait(300);
  if (!name) throw new Error("thiếu tên khách");
  return `Đã nhắc ${name}`;
};

console.time("  thời gian");
const results = await Promise.allSettled(["An", "Bình", ""].map(sendNotice));
console.timeEnd("  thời gian");
results.forEach(({ status, value, reason }) =>
  console.log(`  ${status}: ${value ?? reason.message}`)
);
