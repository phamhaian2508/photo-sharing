import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoutes({ user }) {
  if (user === undefined) {
    return <div>Loading...</div>;
  }
  if (user === null) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}
