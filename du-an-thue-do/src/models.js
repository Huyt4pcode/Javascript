import { formatMoney, requireText, toPositiveInteger } from "./utils.js";

export class Item {
  #pricePerDay;

  constructor({ id, name, pricePerDay, available = true }) {
    this.id = id;
    this.name = requireText(name, "Tên đồ");
    this.pricePerDay = pricePerDay; // gọi setter để kiểm tra
    this.available = available;
  }

  get pricePerDay() {
    return this.#pricePerDay;
  }

  set pricePerDay(value) {
    this.#pricePerDay = toPositiveInteger(value, "Giá thuê");
  }

  calculateCost(days) {
    return this.#pricePerDay * toPositiveInteger(days, "Số ngày");
  }

  describe() {
    const status = this.available ? "còn" : "đang cho thuê";
    return `[${this.id}] ${this.name} - ${formatMoney(this.#pricePerDay)}/ngày (${status})`;
  }

  // Trường private không tự xuất hiện trong JSON nên phải khai báo ở đây
  toJSON() {
    return {
      type: "item",
      id: this.id,
      name: this.name,
      pricePerDay: this.#pricePerDay,
      available: this.available,
    };
  }

  static fromJSON(data) {
    return data.type === "electronic" ? new ElectronicItem(data) : new Item(data);
  }
}

export class ElectronicItem extends Item {
  constructor({ deposit, ...rest }) {
    super(rest);
    this.deposit = toPositiveInteger(deposit, "Tiền cọc");
  }

  describe() {
    return `${super.describe()}, cọc ${formatMoney(this.deposit)}`;
  }

  toJSON() {
    return { ...super.toJSON(), type: "electronic", deposit: this.deposit };
  }
}
