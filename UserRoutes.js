const express = require("express");
const {
  createUser,
  getUsers,
  getUser,
  updateUser,
  deleteUser
} = require("./Controllers/UserController");

const authMiddleware = require("./Controllers/Middleware/authMiddleware");

const router = express.Router();

// Authentication middleware apply
router.use(authMiddleware);

// CRUD API endpoints
router.post("/", createUser);       // POST /api/users
router.get("/", getUsers);          // GET /api/users
router.get("/:id", getUser);        // GET /api/users/:id
router.put("/:id", updateUser);     // PUT /api/users/:id
router.delete("/:id", deleteUser);  // DELETE /api/users/:id

module.exports = router;
