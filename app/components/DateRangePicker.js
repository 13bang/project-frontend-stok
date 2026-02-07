export default function DateRangePicker({ onChange }) {
  return (
    <div className="flex gap-4 mb-6">
      <input
        type="date"
        className="border p-2 rounded"
        onChange={e => onChange('start', e.target.value)}
      />
      <input
        type="date"
        className="border p-2 rounded"
        onChange={e => onChange('end', e.target.value)}
      />
    </div>
  )
}
