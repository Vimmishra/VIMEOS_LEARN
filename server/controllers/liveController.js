const LiveClass = require("../models/LiveClass");
const jwt = require("jsonwebtoken");

// Start a live class
exports.startLiveClass = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "No token provided" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id;

    const { title, description } = req.body;

    // Create unique Jitsi room name
    const jitsiRoom = `class_${userId}_${Date.now()}`;

    const newLiveClass = new LiveClass({
      title,
      description,
      instructor: userId,
      jitsiRoom,
      startTime: new Date(),
      isLive: true,
    });

    await newLiveClass.save();
    res.status(200).json(newLiveClass);
  } catch (error) {
    console.error("Error starting live class:", error);
    res.status(500).json({ message: "Error starting live class" });
  }
};

// Get all live classes (students use this)
exports.getAllLiveClasses = async (req, res) => {
  try {
    const classes = await LiveClass.find().populate("instructor", "name email");
    res.json(classes);
  } catch (error) {
    console.error("Error fetching live classes:", error);
    res.status(500).json({ message: "Failed to fetch live classes" });
  }
};

// Get a specific live class by ID
exports.getLiveClassById = async (req, res) => {
  try {
    const { id } = req.params;

    const liveClass = await LiveClass.findById(id).populate("instructor", "name email");
    if (!liveClass) {
      return res.status(404).json({ message: "Live class not found" });
    }

    res.json(liveClass);
  } catch (error) {
    console.error("Error fetching live class by ID:", error);
    res.status(500).json({ message: "Failed to fetch live class" });
  }
};

// End a live class manually
exports.endLiveClass = async (req, res) => {
  try {
    const { classId } = req.body;

    const liveClass = await LiveClass.findById(classId);
    if (!liveClass) {
      return res.status(404).json({ message: "Live class not found" });
    }

    liveClass.isLive = false;
    liveClass.endedAt = new Date();
    await liveClass.save();

    res.json({ message: "Live class ended", liveClass });
  } catch (error) {
    console.error("Error ending live class:", error);
    res.status(500).json({ message: "Failed to end live class" });
  }
};
