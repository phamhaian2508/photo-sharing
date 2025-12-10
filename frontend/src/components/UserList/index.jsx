import React, { useEffect, useState } from "react";

import fetchModel from "../../lib/fetchModelData";

import "./styles.css";
import { Link } from "react-router-dom";

function UserList() {
  const [users, setUser] = useState([]);
  // const [followInfo, setFollowInfo] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      const data = await fetchModel(`https://7x76lf-3001.csb.app/user/list`);
      // setUser(data);
      setUser(data ?? []);
      console.log(data);
    };

    fetchData();
  }, []);

  return (
    <div className="user-list">
      <ul>
        {users.map((user) => (
          <li key={user._id}>
            <Link to={`/user/${user._id}`} className="user-link">
              {user.first_name} {user.last_name}
            </Link>
            {/* <button
              className="follow-button"
              onClick={() => handleFollow(user._id)}
            >
              {followInfo[user._id]?.isFollowing ? "Unfollow" : "Follow"} (
              {followInfo[user._id]?.followerCount || 0})
            </button> */}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
