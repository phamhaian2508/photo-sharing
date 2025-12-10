import { useState, useEffect } from "react";
import { Typography, Button, Paper, Box } from "@mui/material";
import { Link, useParams } from "react-router-dom";
import "./styles.css";

function UserDetail() {
  const { userId } = useParams();
  const [userDetail, setUserDetail] = useState({});

  useEffect(() => {
    const connect = async () => {
      const res = await fetch(`https://7x76lf-3001.csb.app/user/${userId}`);
      const data = await res.json();
      setUserDetail(data);
    };
    connect();
  }, [userId]);

  return (
    <Paper elevation={3} className="user-detail-container">
      <Typography variant="h4" gutterBottom>
        {userDetail.first_name} {userDetail.last_name}
      </Typography>

      <Box className="user-info">
        <Typography variant="body1">
          <strong>Location:</strong> {userDetail.location}
        </Typography>
        <Typography variant="body1">
          <strong>Occupation:</strong> {userDetail.occupation}
        </Typography>
        <Typography variant="body1" className="description">
          <strong>Description:</strong> {userDetail.description}
        </Typography>
      </Box>

      <Button
        variant="contained"
        color="primary"
        component={Link}
        to={`/photos/${userDetail._id}`}
        className="view-photos-btn"
      >
        Xem ảnh của {userDetail.first_name}
      </Button>
    </Paper>
  );
}

export default UserDetail;
