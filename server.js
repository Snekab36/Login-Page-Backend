const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(bodyParser.json());

// Mock User (Static Credential)
const USER = {
  email: process.env.USER_EMAIL,
  password: process.env.USER_PASSWORD,
};


// Login API
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || password !== USER.password || email !== USER.email) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  res.json({ message: "Login successful", token: "dummy_token_123" });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

