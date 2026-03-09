import { Complaint } from "@/types"

const API = "http://localhost:5000/api"



export const getCitizenComplaints = async (
  citizenId: string
): Promise<Complaint[]> => {

  const res = await fetch(`${API}/complaints/citizen/${citizenId}`)

  if (!res.ok) {
    throw new Error("Failed to fetch complaints")
  }

  return res.json()
}
export const getOfficerComplaints = async (
  officerId: number
): Promise<Complaint[]> => {

  const res = await fetch(`${API}/complaints/officer/${officerId}`)

  return res.json()
}

export const getAllComplaints = async (): Promise<Complaint[]> => {

  const res = await fetch(`${API}/complaints`)

  return res.json()
}

export const updateComplaintStatus = async (
  id: number,
  status: string
) => {

  await fetch(`${API}/complaints/${id}/status`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status }),
  })

}