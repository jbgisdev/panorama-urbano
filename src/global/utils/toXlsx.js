import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export const exportToExcel = (
  data,
  fileName = "reporte.xlsx",
  columns = null
) => {
  if (!Array.isArray(data) || data.length === 0) {
    console.warn("No hay datos para exportar.");
    return;
  }

  let worksheetData;

  if (columns) {
    worksheetData = data.map((row) => {
      const newRow = {};
      columns.forEach(({ key, label }) => {
        newRow[label] = row[key] !== undefined ? row[key] : "";
      });
      return newRow;
    });
  } else {
    worksheetData = data;
  }

  const worksheet = XLSX.utils.json_to_sheet(worksheetData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Datos");

  const excelBuffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });

  const blob = new Blob([excelBuffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  saveAs(blob, fileName);
};
