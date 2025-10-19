import XLSX from 'xlsx';
import path from 'path';
import { fileURLToPath } from 'url';

// Fix for __dirname not available in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function readExcelData(filePath, sheetName) {
  // Build absolute path to your Excel file
  const absolutePath = path.resolve(__dirname, '..', 'data', filePath);

  // Read the workbook using the default import
  const workbook = XLSX.readFile(absolutePath);

  // Pick the sheet by name
  const sheet = workbook.Sheets[sheetName];

  // Convert sheet to JSON
  const jsonData = XLSX.utils.sheet_to_json(sheet);

  return jsonData;
}
