const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(bodyParser.json());

// Mock User (Static Credential)
const USER = {
  email: "test@example.com",
  password: "123456"
};

// Login API
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  if (email === USER.email && password === USER.password) {
    return res.json({ message: "Login successful", token: "dummy_token_123" });
  }

  return res.status(401).json({ message: "Invalid email or password" });
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running on " + PORT));


// Start Server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
