const getUserModel = require("../schema/User");

const registerUser = async (req, res) => {
  try {
    const User = getUserModel(req.userDBConnection);

    const { name, email, subject, message } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const user = new User({ name, email, subject, message });
    await user.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  registerUser, // ✅ Export as named export
};
