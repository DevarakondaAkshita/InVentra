const express = require("express");
const router = express.Router();

const {
  registerAdmin,
  loginAdmin,
  registerStaff,
  loginStaff,
  getAllStaff,
  deleteStaff,
} = require("../controllers/authoController");


router.post("/admin/register", registerAdmin);

router.post("/admin/login", loginAdmin);

router.post("/staff/register", registerStaff);

router.post("/staff/login", loginStaff);

router.get("/staff/getAll", getAllStaff);
router.delete("/staff/:id", deleteStaff);
module.exports = router;