'use client'

import { useState, useEffect } from 'react'

// 🔹 SERVICE API
import { getReport } from './services/api'

// 🔹 COMPONENTS
import DateRangePicker from './components/DateRangePicker'
import SummaryCard from './components/SummaryCard'
import SalesTable from './components/SalesTable'

export default function Page() {
  const [range, setRange] = useState({
    start: '',
    end: ''
  })
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleChange = (key, value) => {
    setRange(prev => ({
      ...prev,
      [key]: value
    }))
  }

  useEffect(() => {
    if (!range.start || !range.end) return

    async function loadReport() {
      try {
        setLoading(true)
        const data = await getReport(range.start, range.end)
        setReport(data)
      } catch (err) {
        console.error('Gagal ambil report:', err)
      } finally {
        setLoading(false)
      }
    }

    loadReport()
  }, [range.start, range.end])

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">📊 Laporan Penjualan</h1>

      {/* DATE RANGE */}
      <DateRangePicker onChange={handleChange} />

      {loading && <p className="mt-4">Loading data...</p>}

      {report && !loading && (
        <>
          {/* SUMMARY */}
          <div className="grid grid-cols-2 gap-4 my-6">
            <SummaryCard
              title="Total Transaksi"
              value={report.sales.summary.total_transaksi}
            />
            <SummaryCard
              title="Total Penjualan"
              value={Number(
                report.sales.summary.total_penjualan
              ).toLocaleString('id-ID')}
            />
          </div>

          {/* TABLE */}
          <SalesTable data={report.sales.data} />
        </>
      )}
    </div>
  )
}
