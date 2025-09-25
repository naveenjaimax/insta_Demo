const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User, Follow } = require("../models");

const signUp = async (req, res) => {
  const { email, username, password, mobile, fullName } = req.body;
  console.log("[DEBUG] Request Body:", { email, username, password, mobile, fullName });

  try {
    // Check if email exists
    console.log("[DEBUG] Checking if email exists...");
    const existingUser = await User.findOne({ where: { email } });
    console.log("[DEBUG] existingUser (email):", existingUser);
    if (existingUser) {
      console.log("[DEBUG] Email already in use.");
      return res.status(400).json({ message: "Email ID already in use." });
    }

    // Check if username exists
    console.log("[DEBUG] Checking if username exists...");
    const existingUsername = await User.findOne({ where: { username } });
    console.log("[DEBUG] existingUsername:", existingUsername);
    if (existingUsername) {
      console.log("[DEBUG] Username already in use.");
      return res.status(400).json({ message: "Username already in use." });
    }

    // Validate password strength
    console.log("[DEBUG] Validating password strength...");
    const passwordStrengthRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&]{6,}$/;
    if (!passwordStrengthRegex.test(password)) {
      console.log("[DEBUG] Password does not meet strength requirements.");
      return res.status(400).json({
        message: "Password must be at least 6 characters long and contain letters and numbers",
      });
    }

    // Hash password
    console.log("[DEBUG] Hashing password...");
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log("[DEBUG] Password hashed successfully.");

    // Create new user
    console.log("[DEBUG] Creating new user...");
    const newUser = await User.create({
      email,
      username,
      password: hashedPassword,
      mobile,
      name: fullName,
    });
    console.log("[DEBUG] New user created:", newUser);

    // Default follow
    console.log("[DEBUG] Finding default user to follow...");
    const defaultToFollow = await User.findOne({
      where: { username: "chhavi_anvaya" },
      attributes: ["id"],
    });
    console.log("[DEBUG] Default user to follow:", defaultToFollow);

    if (defaultToFollow) {
      console.log("[DEBUG] Creating follow relation...");
      await Follow.create({
        follower_id: newUser.id,
        following_id: defaultToFollow.id,
      });
      console.log("[DEBUG] Follow relation created successfully.");
    } else {
      console.log("[DEBUG] Default user to follow not found.");
    }

    console.log("[DEBUG] Sign up successful, sending response...");
    res.status(201).json({ success: true, user: newUser });
  } catch (error) {
    console.error("[DEBUG] Error in signUp:", error);
    res.status(500).json({ message: "Something went wrong." });
  }
};

const signIn = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ where: { email } });

    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = generateJwtToken({ id: user.id, username: user.username });

    res.cookie("token", token, {
      httpOnly: true, // Prevents client-side JS from accessing the cookie
      secure: process.env.NODE_ENV === "production" ? true : false, // Should be true in production (HTTPS)
      sameSite: "Strict", // Prevents CSRF attacks
      maxAge: 3600000, // Set cookie expiration (1 hour)
    });

    return res.status(200).json({
      success: true,
      message: "Signed in successfully",
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
      },
      token: token,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

const generateJwtToken = (user) => {
  const token = jwt.sign(
    { userId: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );
  return token;
};

module.exports = { signUp, signIn };
