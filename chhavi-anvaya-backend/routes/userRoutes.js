const express = require("express");
const router = express.Router();
const authenticateToken = require("../middleware/authenticateToken");

const {
  pingElastic,
  createUser,
  searchUsers,
} = require("../controllers/userControllerelastic");

const {
  getSearchUser,
  changePassword,
  editProfileDetails,
} = require("../controllers/userController");

// User routes
router.post("/change_password", authenticateToken, changePassword);
router.post("/edit_profile", authenticateToken, editProfileDetails);
router.get("/search", authenticateToken, getSearchUser);

// Elasticsearch routes
router.get("/ping", pingElastic);       // Check ES connection
router.post("/users", createUser);      // Index new user
router.get("/search_elastic", searchUsers); // Search via Elasticsearch

module.exports = router;
