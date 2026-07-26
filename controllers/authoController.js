const Admin = require("../models/Admin");
const Staff = require("../models/Staff");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Generate JWT Token
const generateToken = (id, role) => {
  return jwt.sign(
    { id, role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
};

// ==============================
// ADMIN REGISTER
// ==============================

const registerAdmin = async (req, res) => {
  console.log("========== REGISTER ADMIN ==========");
  console.log(req.body);

  try {
    const { name, email, password } = req.body || {};

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please provide name, email and password",
      });
    }

    const adminExists = await Admin.findOne({ email });

    if (adminExists) {
      return res.status(400).json({
        message: "Admin already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await Admin.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "Admin Registered Successfully",
      admin,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// ==============================
// ADMIN LOGIN
// ==============================

const loginAdmin = async (req, res) => {
  console.log("========== ADMIN LOGIN ==========");
  console.log(req.body);

  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({
        message: "Please provide email and password",
      });
    }

    const admin = await Admin.findOne({ email });

    if (!admin) {
      return res.status(404).json({
        message: "Admin Not Found",
      });
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid Password",
      });
    }

    const token = generateToken(admin._id, "admin");

    res.status(200).json({
      message: "Login Successful",
      token,
      admin,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// ==============================
// STAFF REGISTER
// ==============================

const registerStaff = async (req, res) => {
  console.log("========== REGISTER STAFF ==========");
  console.log(req.body);

  try {
    const { name, email, password, phone } = req.body || {};

    if (!name || !email || !password || !phone) {
      return res.status(400).json({
        message: "Please fill all fields",
      });
    }

    const staffExists = await Staff.findOne({ email });

    if (staffExists) {
      return res.status(400).json({
        message: "Staff already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const staff = await Staff.create({
      name,
      email,
      password: hashedPassword,
      phone,
    });

    res.status(201).json({
      message: "Staff Registered Successfully",
      staff,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// ==============================
// STAFF LOGIN
// ==============================

const loginStaff = async (req, res) => {
  console.log("========== STAFF LOGIN ==========");
  console.log(req.body);

  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({
        message: "Please provide email and password",
      });
    }

    const staff = await Staff.findOne({ email });

    if (!staff) {
      return res.status(404).json({
        message: "Staff Not Found",
      });
    }

    const isMatch = await bcrypt.compare(password, staff.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid Password",
      });
    }

    const token = generateToken(staff._id, "staff");

    res.status(200).json({
      message: "Login Successful",
      token,
      staff,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

const getAllStaff = async (req, res) => {
  try {

    const staff = await Staff.find().select("-password");

    res.status(200).json(staff);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};
const deleteStaff = async (req, res) => {
  try {

    const staff = await Staff.findByIdAndDelete(req.params.id);

    if (!staff) {
      return res.status(404).json({
        message: "Staff not found",
      });
    }

    res.status(200).json({
      message: "Staff Deleted Successfully",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

module.exports = {
  registerAdmin,
  loginAdmin,
  registerStaff,
  loginStaff,
  getAllStaff,
  deleteStaff,
};