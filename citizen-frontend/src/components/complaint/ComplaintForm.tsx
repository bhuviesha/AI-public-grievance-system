"use client"

import { useState } from "react"

export default function ComplaintForm() {

  const [form, setForm] = useState({
    title: "",
    category: "",
    description: "",
    location: ""
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    console.log(form)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      <input
        type="text"
        name="title"
        placeholder="Complaint Title"
        onChange={handleChange}
        className="w-full border rounded px-3 py-2"
      />

      <select
        name="category"
        onChange={handleChange}
        className="w-full border rounded px-3 py-2"
      >
        <option value="">Select Category</option>
        <option>Water Supply</option>
        <option>Road Damage</option>
        <option>Garbage</option>
        <option>Electricity</option>
      </select>

      <textarea
        name="description"
        placeholder="Describe the issue"
        rows={4}
        onChange={handleChange}
        className="w-full border rounded px-3 py-2"
      />

      <input
        type="text"
        name="location"
        placeholder="Location"
        onChange={handleChange}
        className="w-full border rounded px-3 py-2"
      />

      <button
        type="submit"
        className="bg-blue-900 text-white px-4 py-2 rounded"
      >
        Submit Complaint
      </button>

    </form>
  )
}