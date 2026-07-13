import { useCallback, useState } from 'react'

interface CsvUploaderProps {
  onFileSelect: (file: File) => void
  disabled?: boolean
}

export function CsvUploader({ onFileSelect, disabled }: CsvUploaderProps) {
  const [isDragging, setIsDragging] = useState(false)

  const handleFiles = useCallback(
    (files: FileList | null) => {
      const file = files?.[0]
      if (!file) return
      if (!file.name.toLowerCase().endsWith('.csv')) {
        alert('Please upload a .csv file')
        return
      }
      onFileSelect(file)
    },
    [onFileSelect],
  )

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      if (disabled) return
      handleFiles(e.dataTransfer.files)
    },
    [disabled, handleFiles],
  )

  return (
    <div
      className={`uploader ${isDragging ? 'uploader--dragging' : ''} ${disabled ? 'uploader--disabled' : ''}`}
      onDragOver={(e) => {
        e.preventDefault()
        if (!disabled) setIsDragging(true)
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={onDrop}
    >
      <div className="uploader__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 16V4m0 0L8 8m4-4 4 4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2" strokeLinecap="round" />
        </svg>
      </div>
      <p className="uploader__title">Drop your CSV file here</p>
      <p className="uploader__hint">or click to browse</p>
      <input
        type="file"
        accept=".csv,text/csv"
        className="uploader__input"
        disabled={disabled}
        onChange={(e) => handleFiles(e.target.files)}
      />
    </div>
  )
}
