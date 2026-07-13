import { useState } from 'react'
import { CsvTable } from './components/CsvTable'
import { CsvUploader } from './components/CsvUploader'
import type { CsvData } from './types'
import { createEmptyCsv, downloadCsv, parseCsvFile } from './utils/csv'
import './App.css'

function App() {
  const [csvData, setCsvData] = useState<CsvData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleFileSelect = async (file: File) => {
    setLoading(true)
    setError(null)
    try {
      const data = await parseCsvFile(file)
      setCsvData(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to parse CSV file')
    } finally {
      setLoading(false)
    }
  }

  const addRow = () => {
    if (!csvData) return
    const emptyRow = csvData.headers.map(() => '')
    setCsvData({ ...csvData, rows: [...csvData.rows, emptyRow] })
  }

  const addColumn = () => {
    if (!csvData) return
    const newIndex = csvData.headers.length + 1
    setCsvData({
      ...csvData,
      headers: [...csvData.headers, `Column ${newIndex}`],
      rows: csvData.rows.map((row) => [...row, '']),
    })
  }

  const handleExport = () => {
    if (!csvData) return
    downloadCsv(csvData)
  }

  const handleClear = () => {
    setCsvData(null)
    setError(null)
  }

  const handleNewSheet = () => {
    setCsvData(createEmptyCsv())
    setError(null)
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header__content">
          <h1 className="header__title">CSV Editor</h1>
          <p className="header__subtitle">
            Upload, edit, and export CSV files — all in your browser
          </p>
        </div>
      </header>

      <main className="main">
        {!csvData ? (
          <section className="upload-section">
            <CsvUploader onFileSelect={handleFileSelect} disabled={loading} />
            {loading && <p className="status status--loading">Parsing CSV…</p>}
            {error && <p className="status status--error">{error}</p>}
            <div className="upload-section__divider">
              <span>or</span>
            </div>
            <button type="button" className="btn btn--secondary" onClick={handleNewSheet}>
              Start with a blank sheet
            </button>
          </section>
        ) : (
          <section className="editor-section">
            <div className="toolbar">
              <div className="toolbar__info">
                <span className="toolbar__filename">{csvData.fileName}</span>
                <span className="toolbar__meta">
                  {csvData.rows.length} rows × {csvData.headers.length} columns
                </span>
              </div>
              <div className="toolbar__actions">
                <button type="button" className="btn btn--secondary btn--sm" onClick={addRow}>
                  + Row
                </button>
                <button type="button" className="btn btn--secondary btn--sm" onClick={addColumn}>
                  + Column
                </button>
                <button type="button" className="btn btn--primary btn--sm" onClick={handleExport}>
                  Export CSV
                </button>
                <button type="button" className="btn btn--ghost btn--sm" onClick={handleClear}>
                  Upload new file
                </button>
              </div>
            </div>

            <CsvTable data={csvData} onChange={setCsvData} />
          </section>
        )}
      </main>

      <footer className="footer">
        <p>Data stays in your browser — nothing is uploaded to a server.</p>
      </footer>
    </div>
  )
}

export default App
