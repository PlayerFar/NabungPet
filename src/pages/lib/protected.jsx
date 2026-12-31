import { Navigate, Outlet } from "react-router-dom";

{/*Func that makes user need to login to access some page*/}
export default function Protected() {
  return (localStorage.getItem("access_token") ? <Outlet /> : <Navigate to="/auth" replace />);
}