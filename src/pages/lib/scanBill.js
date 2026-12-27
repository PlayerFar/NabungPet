import { createWorker } from "tesseract.js";

export async function scanBill(file) {
  const worker = await createWorker("ind");
  const { data } = await worker.recognize(file);
  await worker.terminate();

  console.log(data.text); // shows what Tesseract read
  return { ...parseBill(data.text), confidence: data.confidence };
}

export function parseBill(text) {
  const months = { jan: 1, feb: 2, mar: 3, apr: 4, mei: 5, may: 5, jun: 6, jul: 7,
    agu: 8, agt: 8, aug: 8, sep: 9, okt: 10, oct: 10, nov: 11, des: 12, dec: 12 };
  const toNumber = (s) => Number(s.replace(/,\d{2}$/, "").replace(/\D/g, ""));

  // amount
  const totalLine = text
    .split("\n")
    .filter((l) => /\b(total|jumlah)\b/i.test(l) && !/sub\s*-?\s*total/i.test(l))
    .pop();
  const money = totalLine?.match(/\d[\d.,]*/g)?.pop();
  const amount = money ? toNumber(money) : null;

  // date (year is optional for "23 Des" and "23-12")
  const d =
    text.match(/\b(\d{1,2})[ \/.-]*(jan|feb|mar|apr|mei|may|jun|jul|agu|agt|aug|sep|okt|oct|nov|des|dec)[a-z]*(?:[ \/.-]*(20\d{2}))?/i) ||
    text.match(/\b(\d{1,2})[ \/.-](\d{1,2})[ \/.-](20\d{2})\b/) ||
    text.match(/(?<![\d.,\/-])(\d{1,2})[\/-](\d{1,2})(?![\d\/-]|[.,]\d)/);

  let date = null;
  if (d) {
    const month = Number(months[d[2].toLowerCase()] ?? d[2]);
    const format = (y) => `${y}-${String(month).padStart(2, "0")}-${d[1].padStart(2, "0")}`;

    const now = new Date();
    let result = format(d[3] ?? now.getFullYear());

    // no year and the date is in the future, so it must be last year
    if (!d[3] && new Date(`${result}T00:00:00`) > now) result = format(now.getFullYear() - 1);

    const check = new Date(result);
    if (!isNaN(check) && check.toISOString().startsWith(result)) date = result;
  }

  return { amount, date };
}