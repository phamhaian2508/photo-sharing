import { useState, useEffect } from "react";
import {
  Typography,
  Paper,
  Box,
  Divider,
  Link as MuiLink,
} from "@mui/material";
import { Link, useParams } from "react-router-dom";
import "./styles.css";

function UserPhotos({ user, reloaded }) {
  const { userId } = useParams();

  const [userDetail, setUserDetail] = useState({});
  const [photo, setPhoto] = useState([]);
  const [comments, setComments] = useState({});
  const [reload, setReload] = useState(0);

  useEffect(() => {
    const connect = async () => {
      const res = await fetch(`https://7x76lf-3001.csb.app/user/${userId}`);
      const data = await res.json();
      setUserDetail(data);
    };
    connect();
  }, [userId]);

  useEffect(() => {
    const connect = async () => {
      const res = await fetch(
        `https://7x76lf-3001.csb.app/photosOfUser/${userId}`
      );
      const data = await res.json();
      console.log("Photos API data:", data);
      setPhoto(data);
    };
    connect();
  }, [userId, reload, reloaded]);

  const handleComment = async (photoId) => {
    const res = await fetch(
      `https://7x76lf-3001.csb.app/commentsOfPhoto/${photoId}`,
      {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ comment: comments[photoId], user_id: user._id }),
      }
    );
    if (res.ok) {
      alert("Comment successfully");
      setComments((prev) => ({ ...prev, [photoId]: "" }));
      setReload((prev) => prev + 1); //làm prev thay đổi để reload
    } else {
      alert("Comment failed");
    }
  };

  if (!userDetail) {
    return (
      <Typography variant="h6" color="error">
        User not found!
      </Typography>
    );
  }

  if (!photo || photo.length === 0) {
    return (
      <Typography variant="h6">
        {userDetail.first_name} {userDetail.last_name} chưa có ảnh nào
      </Typography>
    );
  }

  return (
    <Box className="user-photos-container">
      <Typography variant="h4" gutterBottom>
        Photos of {userDetail.last_name}
      </Typography>

      {photo.map((photo) => (
        <Paper key={photo._id} elevation={2} className="photo-container">
          <Box className="photo-wrapper">
            <img
              src={`https://7x76lf-3001.csb.app/images/${photo.file_name}`}
              alt={photo.file_name}
              className="photo-image"
            />
          </Box>

          <Typography variant="body2" color="textSecondary" gutterBottom>
            Đăng vào: {new Date(photo.date_time).toLocaleString("vi-VN")}
          </Typography>

          <Divider className="divider" />

          <Typography variant="h6" gutterBottom>
            Bình luận ({(photo.comments && photo.comments.length) || 0})
          </Typography>

          {photo.comments && photo.comments.length > 0 ? (
            photo.comments.map((comment) => (
              <Box key={comment._id} className="comment-container">
                <Typography variant="body2" color="textSecondary">
                  {new Date(comment.date_time).toLocaleString("vi-VN")}
                </Typography>

                <Typography variant="body1">
                  <MuiLink
                    component={Link}
                    to={`/user/${comment.user._id}`}
                    className="comment-author"
                  >
                    {comment.user.first_name} {comment.user.last_name}
                  </MuiLink>
                  : {comment.comment}
                </Typography>
              </Box>
            ))
          ) : (
            <Typography variant="body2" color="textSecondary">
              Chưa có bình luận nào
            </Typography>
          )}
          <h4>Comments:</h4>
          <textarea
            placeholder="Comment..."
            className="comment-area"
            value={comments[photo._id] || ""}
            onChange={(e) =>
              setComments({ ...comments, [photo._id]: e.target.value })
            }
          />
          <button
            className="btn-send "
            onClick={() => handleComment(photo._id)}
          >
            Send
          </button>
        </Paper>
      ))}
    </Box>
  );
}

export default UserPhotos;
