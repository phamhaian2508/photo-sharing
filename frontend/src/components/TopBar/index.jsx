import { AppBar, Toolbar, Typography, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

import "./styles.css";

function TopBar({ user, onLogout, onUploaded }) {
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = useState(false);
  const [preview, setPreview] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);
    if (file) setPreview(URL.createObjectURL(file));
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      alert("Please select a file.");
      return;
    }

    const fd = new FormData();
    fd.append("photo", selectedFile); // field "photo"
    fd.append("user_id", user._id); // dùng chính user._id

    try {
      const res = await fetch("https://7x76lf-3001.csb.app/photosOfUser/new", {
        method: "POST",
        body: fd,
        credentials: "include",
      });

      if (res.ok) {
        setSelectedFile(null);
        setPreview(null);
        setShowPopup(false);
        alert("Upload successfully!");
        onUploaded();
      } else {
        alert("Upload failed");
      }
    } catch (err) {
      console.error("Upload error:", err);
    }
  };

  if (!user) {
    return (
      <AppBar className="topbar-appBar">
        <Toolbar>
          <Typography variant="h4" className="login-title">
            Please login
          </Typography>
        </Toolbar>
      </AppBar>
    );
  }
  const onClickLogout = async () => {
    await onLogout();
    navigate("/login");
  };
  return (
    <>
      <AppBar className="topbar-appBar" position="absolute">
        <Toolbar>
          <Box className="topbar-left">
            <Typography variant="h5" color="inherit">
              Phạm Hải An
            </Typography>
          </Box>
          <Box>
            <Typography variant="h6">Hi {user.first_name}</Typography>
          </Box>
          <Box>
            <button
              className="add-photo-btn"
              onClick={() => setShowPopup(true)}
            >
              Add Photo
            </button>
          </Box>
          <Box className="topbar-logout">
            <button onClick={onClickLogout}>Log out</button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Tạo popup */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <button
              className="popup-close-btn"
              onClick={() => {
                setShowPopup(false);
                setPreview(null);
              }}
            >
              ✕
            </button>

            <h3>Upload Photo</h3>

            <input type="file" onChange={handleFileChange} />

            {preview && (
              <>
                <img src={preview} className="popup-preview" alt="preview" />
                <button className="popup-add-btn" onClick={handleUpload}>
                  Add
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default TopBar;
