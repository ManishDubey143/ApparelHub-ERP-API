const authService = require("../services/auth.service");

/**
 * POST /api/auth/register
 */
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    const user = await authService.registerUser({ name, email, password });

    res.status(201).json({
      message: "User created successfully",
      user
    });
  } catch (error) {
    console.error("AUTH ERROR:", error);

    if (error.message === "EMAIL_EXISTS") {
      return res.status(400).json({ message: "Email already exists" });
    }

    res.status(500).json({ message: "Server error" });
  }
};

/**
 * POST /api/auth/login
 */
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const data = await authService.loginUser({ email, password });

    res.status(200).json({
      message: "Login successful",
      token: data.token,
      user: data.user
    });
  } catch (error) {
    console.error("AUTH ERROR:", error);

    if (error.message === "INVALID_CREDENTIALS") {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.status(500).json({ message: "Server error" });
  }
};