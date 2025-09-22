// client/src/routes.tsx
import { Routes, Route, Navigate } from "react-router-dom"
import LoginRegister from "./pages/LoginRegister"
import Tasks from "./pages/Tasks"
import ProtectedRoute from "./auth/ProtectedRoute"

export default function RoutesDef(){
  return (
    <Routes>
      <Route path="/login" element={<LoginRegister />} />
      <Route
        path="/tasks"
        element={
          <ProtectedRoute>
            <Tasks />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/tasks" />} />
    </Routes>
  )
}
