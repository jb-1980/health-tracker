import { Dialog, DialogTitle } from "@mui/material"
import { verifySession } from "@/auth/verify-session"
import { Navigate } from "@/components/navigate"
import { AddBSEntryForm } from "./components/add-bs-form"

export default async function AddBSEntry() {
  const session = await verifySession()
  if (!session.isAuth) {
    return <Navigate to="/login" />
  }

  return (
    <Dialog open>
      <DialogTitle>Add Blood Sugar</DialogTitle>
      <AddBSEntryForm userId={session.user.id} />
    </Dialog>
  )
}
