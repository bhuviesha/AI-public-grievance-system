interface Props {
  title: string
  value: number
}

export default function StatCard({ title, value }: Props) {
  return (
    <div className="bg-white shadow rounded-xl p-6">

      <h3 className="text-gray-600 text-sm">
        {title}
      </h3>

      <p className="text-3xl font-bold text-blue-900 mt-2">
        {value}
      </p>

    </div>
  )
}