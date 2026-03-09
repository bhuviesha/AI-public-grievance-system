"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

type ComplaintForm = {
  title: string
  category: string
  location: string
  priority: string
  description: string
}

export default function SubmitComplaint() {

  const router = useRouter()

  const [form,setForm] = useState<ComplaintForm>({
    title:"",
    category:"",
    location:"",
    priority:"Medium",
    description:""
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    })

  }

  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault()

    try{

      const res = await fetch(
        "http://localhost:5000/api/citizen/complaints",
        {
          method:"POST",
          headers:{
            "Content-Type":"application/json"
          },
          body:JSON.stringify(form)
        }
      )

      if(!res.ok){
        throw new Error("Submission failed")
      }

      alert("Complaint submitted successfully")

      router.push("/citizen/track-complaints")

    }catch(err){

      console.error(err)
      alert("Error submitting complaint")

    }

  }

  return(

    <div className="min-h-screen bg-gray-100 flex justify-center py-10">

      <div className="bg-white w-full max-w-2xl shadow-lg rounded-lg">

        {/* Header */}

        <div className="bg-blue-900 text-white p-5 rounded-t-lg">
          <h1 className="text-xl font-semibold">
            Public Grievance Registration
          </h1>
        </div>

        {/* Notice */}

        <div className="bg-yellow-100 border border-yellow-300 m-6 p-4 rounded">
          Please ensure all information provided is accurate.
          You will receive a grievance ID after submission.
        </div>

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="p-6 space-y-5"
        >

          <div>
            <label className="block font-medium mb-1">
              Complaint Title *
            </label>

            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              className="w-full border p-3 rounded"
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-1">
              Category *
            </label>

            <input
              type="text"
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full border p-3 rounded"
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-1">
              Location *
            </label>

            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              className="w-full border p-3 rounded"
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-1">
              Priority
            </label>

            <select
              name="priority"
              value={form.priority}
              onChange={handleChange}
              className="w-full border p-3 rounded"
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>

          <div>
            <label className="block font-medium mb-1">
              Description *
            </label>

            <textarea
              name="description"
              rows={4}
              value={form.description}
              onChange={handleChange}
              className="w-full border p-3 rounded"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-900 text-white p-3 rounded hover:bg-blue-800"
          >
            Submit Grievance
          </button>

        </form>

      </div>

    </div>

  )

}
