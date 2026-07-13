import Papa from 'papaparse'
import type { CsvData } from '../types'

export function parseCsvFile(file: File): Promise<CsvData> {
  return new Promise((resolve, reject) => {
    Papa.parse<string[]>(file, {
      skipEmptyLines: true,
      complete: (results) => {
        if (results.errors.length > 0) {
          reject(new Error(results.errors[0].message))
          return
        }

        const data = results.data
        if (data.length === 0) {
          reject(new Error('CSV file is empty'))
          return
        }

        const [headerRow, ...bodyRows] = data
        const columnCount = headerRow.length

        resolve({
          headers: headerRow.map((cell, i) => cell.trim() || `Column ${i + 1}`),
          rows: bodyRows.map((row) =>
            Array.from({ length: columnCount }, (_, i) => row[i] ?? ''),
          ),
          fileName: file.name,
        })
      },
      error: (error) => reject(error),
    })
  })
}

export function exportCsv(data: CsvData): string {
  return Papa.unparse({
    fields: data.headers,
    data: data.rows,
  })
}

export function downloadCsv(data: CsvData): void {
  const csv = exportCsv(data)
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  const baseName = data.fileName.replace(/\.csv$/i, '') || 'export'
  link.href = url
  link.download = `${baseName}-edited.csv`
  link.click()
  URL.revokeObjectURL(url)
}

export function createEmptyCsv(): CsvData {
  return {
    headers: ['Column 1', 'Column 2', 'Column 3'],
    rows: [['', '', '']],
    fileName: 'new.csv',
  }
}
