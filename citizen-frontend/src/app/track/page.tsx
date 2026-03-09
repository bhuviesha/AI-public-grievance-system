"use client"

import { useState } from "react"

type Complaint = {
  id: string
  title: string
  category: string
  location: string
  priority: string
  status: string
  description: string
  createdAt: string
}

export default function TrackComplaint(){

  const [id,setId] = useState("")
  const [complaint,setComplaint] = useState<Complaint | null>(null)

  const handleSearch = async () => {

    if(!id){
      alert("Enter Complaint ID")
      return
    }

    try{

      const res = await fetch(
        `http://localhost:5000/api/citizen/complaints/${id}`
      )

      if(!res.ok){
        alert("Complaint not found")
        return
      }

      const data: Complaint = await res.json()

      setComplaint(data)

    }catch(err){

      console.error(err)
      alert("Error fetching complaint")

    }

  }

  return(

    <div className="min-h-screen bg-gray-100 flex justify-center py-10">

      <div className="bg-white w-full max-w-2xl shadow-lg rounded-lg p-6">

        <h1 className="text-xl font-semibold mb-6">
          Track Public Grievance
        </h1>

        <div className="flex gap-3 mb-6">

          <input
            type="text"
            placeholder="Enter Complaint ID"
            value={id}
            onChange={(e)=>setId(e.target.value)}
            className="border p-3 rounded w-full"
          />

          <button
            onClick={handleSearch}
            className="bg-blue-900 text-white px-5 rounded"
          >
            Track
          </button>

        </div>

        {complaint && (

          <div className="border rounded p-4 space-y-3">

            <p><b>ID:</b> {complaint.id}</p>
            <p><b>Title:</b> {complaint.title}</p>
            <p><b>Category:</b> {complaint.category}</p>
            <p><b>Location:</b> {complaint.location}</p>
            <p><b>Priority:</b> {complaint.priority}</p>

            <p>
              <b>Status:</b>
              <span className="ml-2 px-3 py-1 bg-red-500 text-white rounded">
                {complaint.status}
              </span>
            </p>

            <p>
              <b>Submitted:</b>{" "}
              {new Date(complaint.createdAt).toLocaleString()}
            </p>

          </div>

        )}

      </div>

    </div>

  )

}