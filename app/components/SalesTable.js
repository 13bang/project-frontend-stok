export default function SalesTable({ data }) {
  return (
    <table className="w-full border mt-6">
      <thead className="bg-gray-100">
        <tr>
          <th className="border p-2">Tanggal</th>
          <th className="border p-2">No</th>
          <th className="border p-2">Customer</th>
          <th className="border p-2">Total</th>
        </tr>
      </thead>
      <tbody>
        {data.map(row => (
          <tr key={row.id}>
            <td className="border p-2">
              {row.doc_date.slice(0, 10)}
            </td>
            <td className="border p-2">{row.doc_no}</td>
            <td className="border p-2">{row.par_name}</td>
            <td className="border p-2 text-right">
              {Number(row.grand_total).toLocaleString('id-ID')}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
