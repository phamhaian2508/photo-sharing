const express = require("express");
const User = require("../db/userModel");
const router = express.Router();

function requireAuth(req, res, next) {
  if (!req.session?.userId) return res.sendStatus(401);
  next();
}

router.post("/register", async (request, response) => {
  try {
    const {
      first_name,
      last_name,
      location,
      description,
      occupation,
      login_name,
      password,
    } = request.body;
    if (!first_name || !last_name || !login_name || !password) {
      return response.status(400).json({ message: "Missing required fields" });
    }
    const existingUser = await User.findOne({ login_name });
    if (existingUser) {
      return response.status(400).json({ message: "User already exists" });
    }
    const newUser = new User({
      first_name,
      last_name,
      location,
      description,
      occupation,
      login_name,
      password,
    });
    await newUser.save();

    response.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.error("Error registering user:", error);
    response.status(500).json({ message: "Error registering user" });
  }
});

router.post("/login", async (request, response) => {
  try {
    const { login_name, password } = request.body;
    const user = await User.findOne({ login_name });
    if (!user) {
      return response.status(401).json({ message: "User not found" });
    }
    if (user.password !== password) {
      return response.status(401).json({ message: "Incorrect password" });
    }
    request.session.userId = user._id; // Store user ID in session
    const userResponse = {
      _id: user._id,
      first_name: user.first_name,
      last_name: user.last_name,
      login_name: user.login_name,
    };
    response.status(200).json(userResponse); // Return user data without password
  } catch (error) {
    console.error("Error logging in user:", error);
    response.status(500).json({ message: "Error logging in user" });
  }
});

// router.get("/me", requireAuth, async (req, res) => {
//   try {
//     const user = await User.findById(req.session.userId, "-password");
//     if (!user) return res.sendStatus(401); // user bị xoá
//     res.json(user); // 200 ✓
//   } catch (err) {
//     console.error("GET /user/me err:", err);
//     res.sendStatus(500);
//   }
// });
router.post("/logout", (request, response) => {
  if (!request.session) {
    return response.status(200).json({ message: "No session to destroy" });
  }

  request.session.destroy((err) => {
    if (err) {
      return response.status(500).json({ message: "Error logging out" });
    }

    response.clearCookie("connect.sid");

    return response.status(200).json({ message: "Logged out successfully" });
  });
});

router.get("/list", async (request, response) => {
  try {
    const users = await User.find();
    response.json(users);
  } catch (error) {
    response.status(500).send(error);
  }
});

router.get("/:id", async (request, response) => {
  try {
    const user = await User.findById(request.params.id);
    if (!user) {
      return response.status(400).json({ message: "User not found" });
    }
    response.json(user);
  } catch (error) {
    response.status(500).send(error);
  }
});

module.exports = router;
