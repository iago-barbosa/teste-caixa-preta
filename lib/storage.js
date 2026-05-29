import sampleData from "../data/finance.json";

const STORAGE_KEY = "finance-control-data";

export function loadData() {
  if (typeof window === "undefined") {
    return sampleData;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (error) {
    console.error("Falha ao carregar dados locais:", error);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleData));
  return sampleData;
}

export function saveData(data) {
  if (typeof window === "undefined") {
    return;
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Falha ao salvar dados locais:", error);
  }
}
