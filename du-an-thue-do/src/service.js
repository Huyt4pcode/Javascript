import { Item, ElectronicItem } from "./models.js";
import { createIdGenerator, requireText, toPositiveInteger } from "./utils.js";

export class RentalService {
  #items;
  #rentals;
  #nextItemId;
  #nextRentalId;
  #onChange;

  constructor({ items = [], rentals = [] } = {}, onChange = () => {}) {
    this.#items = items.map((data) => Item.fromJSON(data));
    this.#rentals = structuredClone(rentals);
    this.#nextItemId = createIdGenerator("I", this.#items.length);
    this.#nextRentalId = createIdGenerator("R", this.#rentals.length);
    this.#onChange = onChange;
  }

  addItem({ name, pricePerDay, deposit }) {
    const data = { id: this.#nextItemId(), name, pricePerDay };
    const item = deposit ? new ElectronicItem({ ...data, deposit }) : new Item(data);
    this.#items.push(item);
    this.#onChange(`Đã thêm ${item.name}`);
    return item;
  }

  listItems({ onlyAvailable = false } = {}) {
    return this.#items.filter((item) => !onlyAvailable || item.available);
  }

  search(keyword = "") {
    const lower = keyword.toLowerCase();
    return this.#items.filter((item) => item.name.toLowerCase().includes(lower));
  }

  sortByPrice() {
    return [...this.#items].sort((a, b) => a.pricePerDay - b.pricePerDay);
  }

  findItem(id) {
    const item = this.#items.find((i) => i.id === id);
    if (!item) throw new Error(`Không tìm thấy đồ có mã ${id}`);
    return item;
  }

  rent(itemId, customer, days) {
    const item = this.findItem(itemId);
    if (!item.available) throw new Error(`${item.name} đang được thuê`);

    const rental = {
      id: this.#nextRentalId(),
      itemId,
      customer: requireText(customer, "Tên khách"),
      days: toPositiveInteger(days, "Số ngày"),
      total: item.calculateCost(days),
      returned: false,
    };

    item.available = false;
    this.#rentals.push(rental);
    this.#onChange(`${rental.customer} thuê ${item.name}`);
    return { ...rental };
  }

  returnRental(rentalId) {
    const rental = this.#rentals.find((r) => r.id === rentalId);
    if (!rental) throw new Error(`Không tìm thấy phiếu thuê ${rentalId}`);
    if (rental.returned) throw new Error(`Phiếu ${rentalId} đã trả rồi`);

    rental.returned = true;
    this.findItem(rental.itemId).available = true;
    this.#onChange(`${rental.customer} đã trả đồ`);
    return { ...rental };
  }

  listRentals() {
    return structuredClone(this.#rentals);
  }

  getStats() {
    const revenue = this.#rentals.reduce((sum, r) => sum + r.total, 0);
    const renting = this.#rentals.filter((r) => !r.returned).length;
    const byCustomer = this.#rentals.reduce((result, { customer, total }) => {
      result[customer] = (result[customer] ?? 0) + total;
      return result;
    }, {});

    return { totalItems: this.#items.length, renting, revenue, byCustomer };
  }

  toJSON() {
    return { items: this.#items, rentals: this.#rentals };
  }
}
