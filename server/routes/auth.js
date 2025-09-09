const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require("../model/User.js");
const { authMiddleware } = require("../middleware/authorization.js");

const SECRET = "@tul2710Rawat"; // keep in .env in real project


router.post("/register", async (req, res) => {

  console.log("hello");
  const { name, email, password, address, phone } = req.body;
  if(!name || !email || !password || !address || !phone) {
    return res.status(400).json({ message:"All fields are required"});
  }

  const newUser = new User({  name, email, password, address, phone });
  await newUser.save();
  console.log("User registered:", newUser);
  
});

router.post("/login", async (req, res) => {
    console.log("hello");
   try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user || user.password !== password) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Generate JWT
    const token = jwt.sign({ id: user._id, email: user.email }, SECRET);

    // Send cookie
    res.cookie("token", token, {
      httpOnly: true, // secure cookie (frontend JS can’t access it)
      secure: false,  // true if using HTTPS
    });

    res.status(200).json({ message: "Login successful ✅" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: false, // true in production with https
    sameSite: "lax",
  });
  res.json({ success: true, message: "Logged out successfully" });
});

// Profile route (protected)
router.get("/profile", authMiddleware,async (req, res) => {
  // req.user is set in the middleware after verifying JWT
  const mail=req.user.email;

  const user= await User.findOne({email:mail})
  console.log(user);
  res.json({
    success: true,
    message: "User profile fetched successfully",
    user: user,
  });
});

router.get("/profile", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate("cart.product");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ user: safeUser(user, true) });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// UPDATE PROFILE (name/phone/address inline edits)
router.put("/profile", authMiddleware, async (req, res) => {
  try {
    const ALLOWED = ["name", "phone", "address"];
    const updates = {};
    for (const k of ALLOWED) if (req.body[k] !== undefined) updates[k] = req.body[k];

    if (!Object.keys(updates).length)
      return res.status(400).json({ message: "No valid fields to update" });

    const updated = await User.findByIdAndUpdate(
      req.user.id,
      { $set: updates },
      { new: true, runValidators: true }
    ).populate("cart.product");

    if (!updated) return res.status(404).json({ message: "User not found" });
    res.json({ user: safeUser(updated, true), message: "Profile updated" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// CHANGE PASSWORD (plain set)
router.put("/password", authMiddleware, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword)
      return res.status(400).json({ message: "Both currentPassword and newPassword are required" });

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    if (user.password !== currentPassword)
      return res.status(401).json({ message: "Current password is incorrect" });

    user.password = newPassword;
    await user.save();
    res.json({ message: "Password updated" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

function safeUser(u, includeCart = false) {
  return {
    _id: u._id,
    name: u.name,
    email: u.email,
    phone: u.phone,
    address: u.address,
    ...(includeCart ? { cart: u.cart } : {}),
    createdAt: u.createdAt,
    updatedAt: u.updatedAt,
  };
}



module.exports = router;  // ✅ export router