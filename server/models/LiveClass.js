const mongoose = require("mongoose");

const liveClassSchema = new mongoose.Schema({
  title: String,
  description: String,
  instructor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  jitsiRoom: String,
  startTime: Date,
  endedAt: Date,
  isLive: {
    type: Boolean,
    default: false,
  },
});

module.exports = mongoose.model("LiveClass", liveClassSchema);
