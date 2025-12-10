import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./styles.css";
import { useForm } from "react-hook-form";

export default function LoginRegister({ onLogin }) {
  const [login_name, setLoginName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [signUp, setSignUp] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();
  const navigate = useNavigate();

  async function onSubmit(data) {
    if (data.password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    console.log("Form submitted:", data);
    const res = await fetch("https://7x76lf-3001.csb.app/user/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
      credentials: "include",
    });
    if (res.ok) {
      alert("Register succesfully");
      setSignUp(false);
      reset();
    } else {
      const err = await res.text();
      alert(err);
    }
  }

  async function handleLogin() {
    if (!login_name || !password) {
      alert("Please fill username and password!");
      return;
    }
    const response = await fetch("https://7x76lf-3001.csb.app/user/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ login_name: login_name, password: password }),
      credentials: "include",
    });
    if (response.ok) {
      const userData = await response.json();
      onLogin(userData);
      navigate(`/user/${userData._id}`);
    } else {
      const err = await response.text();
      alert(err);
    }
  }

  function handleRegister() {
    setSignUp(true);
  }

  function backLogin() {
    setSignUp(false);
  }

  if (signUp) {
    return (
      <>
        <form onSubmit={handleSubmit(onSubmit)} className="login-container">
          <div>
            <label>First name:</label>
            <input
              type="text"
              placeholder="First name"
              {...register("first_name", { required: true })}
            />
            {errors.first_name && <p>First name is required</p>}
          </div>

          <div>
            <label>Last name:</label>
            <input
              type="text"
              placeholder="Last name"
              {...register("last_name", { required: true })}
            />
            {errors.last_name && <p>Last name is required</p>}
          </div>

          <div>
            <label>Location:</label>
            <input
              type="text"
              placeholder="Location"
              {...register("location", { required: true })}
            />
            {errors.location && <p>Location is required</p>}
          </div>

          <div>
            <label>Description:</label>
            <input
              type="text"
              placeholder="Description"
              {...register("description", { required: true })}
            />
            {errors.description && <p>Description is required</p>}
          </div>

          <div>
            <label>Occupation:</label>
            <input
              type="text"
              placeholder="Occupation"
              {...register("occupation", { required: true })}
            />
            {errors.occupation && <p>Occupation is required</p>}
          </div>

          <div>
            <label>Login name:</label>
            <input
              type="text"
              placeholder="Login name"
              {...register("login_name", { required: true })}
            />
            {errors.login_name && <p>Login name is required</p>}
          </div>

          <div>
            <label>Password:</label>
            <input
              type="password"
              placeholder="Password"
              {...register("password", { required: true })}
            />
            {errors.password && <p>Password is required</p>}
          </div>

          <div>
            <label>Check password again:</label>
            <input
              type="password"
              placeholder="Repeat password"
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit">Register Me</button>
          <button type="button" onClick={backLogin}>
            Already registered
          </button>
        </form>
      </>
    );
  }

  return (
    <div className="login-container">
      <span>Username</span>
      <input
        type="text"
        className="login"
        onChange={(e) => setLoginName(e.target.value)}
      />
      <span>Password</span>
      <input
        type="password"
        className="login"
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button onClick={handleLogin}>Login</button>
      <button onClick={handleRegister}>Register</button>
    </div>
  );
}
