export const getStatusColor = (status: string) => {
  switch (status) {
    case "Resolved":
      return "bg-green-100 text-green-700"

    case "In Progress":
      return "bg-yellow-100 text-yellow-700"

    case "Assigned":
      return "bg-blue-100 text-blue-700"

    case "Submitted":
      return "bg-gray-100 text-gray-700"

    default:
      return "bg-gray-100 text-gray-700"
  }
}