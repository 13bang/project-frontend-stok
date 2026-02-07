export default function SummaryCard({ title, value }) {
  return (
    <div className="bg-white shadow rounded p-4">
      <p className="text-gray-500">{title}</p>
      <p className="text-2xl font-bold">
        {Number(value).toLocaleString('id-ID')}
      </p>
    </div>
  )
}
