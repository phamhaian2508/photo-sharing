import { Paper } from "@mui/material";
import { Outlet } from "react-router-dom";
import UserList from "./UserList";
import "../styles.css";

export default function MainLayout() {
  return (
    <>
      <div className="main-topbar-buffer" />

      <Paper className="main-container">
        <div className="sidebar">
          <UserList />
        </div>

        <div className="content">
          <Outlet />
        </div>
      </Paper>
    </>
  );
}
