// app/services/api.js
const BASE_URL = 'http://localhost:8800'

export async function getReport(start, end) {
  const res = await fetch(
    `${BASE_URL}/report?start=${start}&end=${end}`
  )

  if (!res.ok) {
    throw new Error('Gagal ambil report')
  }

  return res.json()
}
