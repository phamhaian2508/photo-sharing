import "./styles.css";
import { useState } from "react";
import { Grid, Paper } from "@mui/material";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";

import TopBar from "./components/TopBar";
import UserDetail from "./components/UserDetail";
import UserPhotos from "./components/UserPhotos";
import LoginRegister from "./components/LoginRegister";
import MainLayout from "./components/MainLayout";
import ProtectedRoutes from "./components/ProtectedRoutes";
import api from "./lib/api";

const App = () => {
  const [user, setUser] = useState(null);
  const [reloaded, setReload] = useState(0);

  const handleLogout = () => {
    api.post("/user/logout").finally(() => setUser(null));
  };

  const handleUploaded = () => {
    setReload((c) => c + 1);
  };
  return (
    <Router>
      <Grid item xs={12}>
        <TopBar
          user={user}
          onLogout={handleLogout}
          onUploaded={handleUploaded}
        />
      </Grid>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginRegister onLogin={setUser} />} />
        <Route element={<ProtectedRoutes user={user} />}>
          <Route element={<MainLayout />}>
            <Route path="/user/:userId" element={<UserDetail />} />
            <Route
              path="/photos/:userId"
              element={<UserPhotos user={user} reloaded={reloaded} />}
            />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
