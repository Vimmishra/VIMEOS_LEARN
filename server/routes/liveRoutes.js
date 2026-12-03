const express = require("express");
const router = express.Router();
const {
  startLiveClass,
  getAllLiveClasses,
  getLiveClassById,
  endLiveClass,
} = require("../controllers/liveController");
const authenticate = require("../middleware/auth-middleware");

// Routes
router.post("/start", authenticate, startLiveClass);        
router.get("/", getAllLiveClasses);                        
router.get("/:id", getLiveClassById);                       
router.post("/end", authenticate, endLiveClass);            

module.exports = router;
 