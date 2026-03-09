export interface Complaint {
  id: string;
  title: string;
  description: string;
  category: string;
  status: "PENDING" | "IN_PROGRESS" | "RESOLVED" | "REJECTED";
  priority: "Low" | "Medium" | "High";
  location?: string;
  latitude?: number | null;
  longitude?: number | null;
  assignedOfficer?: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "CITIZEN" | "OFFICER" | "ADMIN";
}