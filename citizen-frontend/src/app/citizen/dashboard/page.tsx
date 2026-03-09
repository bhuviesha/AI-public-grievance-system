"use client"

import { useEffect, useState } from "react"
import { Complaint } from "@/types"
import { getCitizenComplaints } from "@/services/api"

export default function CitizenDashboard() {

  const [complaints, setComplaints] = useState<Complaint[]>([])
  const citizenId = "1"

  useEffect(() => {

    const loadComplaints = async () => {
      try {

        const data: Complaint[] = await getCitizenComplaints(citizenId)

        setComplaints(data)

      } catch (error) {
        console.error("Error loading complaints:", error)
      }
    }

    loadComplaints()

  }, [])

  return (

    <div className="p-8">

      <h1 className="text-3xl font-bold mb-6">
        My Complaints
      </h1>

      {complaints.map((c) => (

        <div
          key={c.id}
          className="bg-white shadow p-6 rounded-lg mb-4"
        >

          <h2 className="text-xl font-semibold">
            {c.title}
          </h2>

          <p className="text-gray-600 mb-2">
            {c.description}
          </p>

          <div className="flex gap-4 text-sm">

            <span>Status: {c.status}</span>

            <span>Priority: {c.priority}</span>

          </div>

        </div>

      ))}

    </div>
  )
}