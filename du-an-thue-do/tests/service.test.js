import test from "node:test";
import assert from "node:assert/strict";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { rm } from "node:fs/promises";
import { RentalService } from "../src/service.js";
import { ElectronicItem } from "../src/models.js";
import { seedData } from "../src/seed.js";
import { loadData, saveData } from "../src/storage.js";

const createService = () => new RentalService(seedData);

test("thuê đồ tính đúng tiền và khóa đồ", () => {
  const service = createService();
  const rental = service.rent("I1", "An", "2");
  assert.equal(rental.total, 160000);
  assert.equal(service.findItem("I1").available, false);
});

test("không thuê được đồ đang cho thuê", () => {
  const service = createService();
  service.rent("I1", "An", 1);
  assert.throws(() => service.rent("I1", "Bình", 1), /đang được thuê/);
});

test("trả đồ một lần, lần hai báo lỗi", () => {
  const service = createService();
  const { id } = service.rent("I1", "An", 1);
  service.returnRental(id);
  assert.equal(service.findItem("I1").available, true);
  assert.throws(() => service.returnRental(id), /đã trả/);
});

test("từ chối dữ liệu sai", () => {
  const service = createService();
  assert.throws(() => service.rent("I1", "  ", 1), /Tên khách/);
  assert.throws(() => service.rent("I1", "An", 0), /Số ngày/);
  assert.throws(() => service.rent("I1", "An", "abc"), /Số ngày/);
  assert.throws(() => service.addItem({ name: "Loa", pricePerDay: -5 }), /Giá thuê/);
});

test("sắp xếp không đổi danh sách gốc", () => {
  const service = createService();
  assert.deepEqual(service.sortByPrice().map((i) => i.id), ["I3", "I1", "I2"]);
  assert.deepEqual(service.listItems().map((i) => i.id), ["I1", "I2", "I3"]);
});

test("thống kê cộng theo khách", () => {
  const service = createService();
  service.rent("I1", "An", 1);
  service.rent("I3", "An", 2);
  assert.deepEqual(service.getStats().byCustomer, { An: 180000 });
});

test("lưu rồi đọc lại giữ nguyên dữ liệu và kiểu đối tượng", async () => {
  const path = join(tmpdir(), `thue-do-test-${process.pid}.json`);
  const service = createService();
  service.rent("I2", "An", 1);
  await saveData(service, path);
  const restored = new RentalService(await loadData(path));
  await rm(path);

  assert.ok(restored.findItem("I2") instanceof ElectronicItem);
  assert.equal(restored.findItem("I2").available, false);
  assert.equal(restored.listRentals().length, 1);
});
