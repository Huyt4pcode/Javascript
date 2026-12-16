import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const DATA_FILE = fileURLToPath(new URL("../data/data.json", import.meta.url));

export async function loadData(path = DATA_FILE) {
  try {
    return JSON.parse(await readFile(path, "utf8"));
  } catch (err) {
    if (err.code === "ENOENT") return null; // lần chạy đầu chưa có file
    throw err;
  }
}

export async function saveData(data, path = DATA_FILE) {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, JSON.stringify(data, null, 2), "utf8");
}
