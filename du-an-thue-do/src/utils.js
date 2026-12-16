// Closure: biến current chỉ truy cập được qua hàm trả về
export function createIdGenerator(prefix, start = 0) {
  let current = start;
  return () => `${prefix}${++current}`;
}

export const formatMoney = (amount) => `${amount.toLocaleString("vi-VN")}đ`;

export function toPositiveInteger(value, fieldName) {
  const number = Number(value);
  if (!Number.isInteger(number) || number <= 0) {
    throw new Error(`${fieldName} phải là số nguyên dương`);
  }
  return number;
}

export function requireText(value, fieldName) {
  const text = value?.trim() ?? "";
  if (!text) throw new Error(`${fieldName} không được để trống`);
  return text;
}

export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
