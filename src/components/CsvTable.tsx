import type { CsvData } from '../types'

interface CsvTableProps {
  data: CsvData
  onChange: (data: CsvData) => void
}

export function CsvTable({ data, onChange }: CsvTableProps) {
  const updateHeader = (colIndex: number, value: string) => {
    const headers = [...data.headers]
    headers[colIndex] = value
    onChange({ ...data, headers })
  }

  const updateCell = (rowIndex: number, colIndex: number, value: string) => {
    const rows = data.rows.map((row, ri) =>
      ri === rowIndex ? row.map((cell, ci) => (ci === colIndex ? value : cell)) : row,
    )
    onChange({ ...data, rows })
  }

  const deleteRow = (rowIndex: number) => {
    onChange({ ...data, rows: data.rows.filter((_, i) => i !== rowIndex) })
  }

  const deleteColumn = (colIndex: number) => {
    if (data.headers.length <= 1) return
    onChange({
      ...data,
      headers: data.headers.filter((_, i) => i !== colIndex),
      rows: data.rows.map((row) => row.filter((_, i) => i !== colIndex)),
    })
  }

  return (
    <div className="table-wrapper">
      <table className="csv-table">
        <thead>
          <tr>
            <th className="csv-table__row-num">#</th>
            {data.headers.map((header, colIndex) => (
              <th key={colIndex}>
                <div className="csv-table__header-cell">
                  <input
                    type="text"
                    value={header}
                    onChange={(e) => updateHeader(colIndex, e.target.value)}
                    aria-label={`Header column ${colIndex + 1}`}
                  />
                  <button
                    type="button"
                    className="csv-table__delete-col"
                    onClick={() => deleteColumn(colIndex)}
                    title="Delete column"
                    disabled={data.headers.length <= 1}
                  >
                    ×
                  </button>
                </div>
              </th>
            ))}
            <th className="csv-table__actions-header" />
          </tr>
        </thead>
        <tbody>
          {data.rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              <td className="csv-table__row-num">{rowIndex + 1}</td>
              {row.map((cell, colIndex) => (
                <td key={colIndex}>
                  <input
                    type="text"
                    value={cell}
                    onChange={(e) => updateCell(rowIndex, colIndex, e.target.value)}
                    aria-label={`Row ${rowIndex + 1}, column ${colIndex + 1}`}
                  />
                </td>
              ))}
              <td className="csv-table__actions">
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => deleteRow(rowIndex)}
                  title="Delete row"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
