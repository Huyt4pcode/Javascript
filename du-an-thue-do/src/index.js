import { createInterface } from "node:readline";
import { RentalService } from "./service.js";
import { seedData } from "./seed.js";
import { loadData, saveData } from "./storage.js";
import { formatMoney } from "./utils.js";

const rl = createInterface({ input: process.stdin });
const lines = rl[Symbol.asyncIterator]();

async function ask(question) {
  process.stdout.write(question);
  const { value, done } = await lines.next();
  return done ? null : value.trim();
}

const printItems = (items) => {
  if (items.length === 0) return console.log("Không có đồ nào.");
  items.forEach((item) => console.log(item.describe()));
};

const data = (await loadData()) ?? seedData;
const service = new RentalService(data, (message) => console.log(`✔ ${message}`));

// Object ánh xạ lựa chọn -> hàm xử lý, thay cho chuỗi if/else dài
const actions = {
  1: async () => printItems(service.listItems()),
  2: async () => {
    const name = await ask("Tên đồ: ");
    const pricePerDay = await ask("Giá thuê mỗi ngày: ");
    const deposit = await ask("Tiền cọc (bỏ trống nếu không phải đồ điện tử): ");
    service.addItem({ name, pricePerDay, deposit });
  },
  3: async () => {
    printItems(service.listItems({ onlyAvailable: true }));
    const itemId = (await ask("Mã đồ: "))?.toUpperCase();
    const customer = await ask("Tên khách: ");
    const days = await ask("Số ngày: ");
    const rental = service.rent(itemId, customer, days);
    console.log(`Mã phiếu ${rental.id}, tổng tiền ${formatMoney(rental.total)}`);
  },
  4: async () => {
    const rentalId = (await ask("Mã phiếu thuê: "))?.toUpperCase();
    service.returnRental(rentalId);
  },
  5: async () => printItems(service.search((await ask("Từ khóa: ")) ?? "")),
  6: async () => printItems(service.sortByPrice()),
  7: async () => {
    const { totalItems, renting, revenue, byCustomer } = service.getStats();
    console.log(`Số đồ: ${totalItems}, đang thuê: ${renting}`);
    console.log(`Doanh thu: ${formatMoney(revenue)}`);
    for (const [customer, total] of Object.entries(byCustomer)) {
      console.log(`  ${customer}: ${formatMoney(total)}`);
    }
  },
};

const MENU = `
===== CHO THUÊ ĐỒ =====
1. Xem danh sách    2. Thêm đồ
3. Thuê đồ          4. Trả đồ
5. Tìm kiếm         6. Xếp theo giá
7. Thống kê         0. Thoát
Chọn: `;

while (true) {
  const choice = await ask(MENU);
  if (choice === null || choice === "0") break;

  const action = actions[choice];
  if (!action) {
    console.log("Lựa chọn không hợp lệ");
    continue;
  }

  try {
    await action();
    await saveData(service);
  } catch (err) {
    console.log(`Lỗi: ${err.message}`);
  }
}

rl.close();
console.log("Tạm biệt!");
