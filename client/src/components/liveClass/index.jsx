/*

import { useState } from "react";
import axios from "axios";

const InstructorLivePanel = ({ userId }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [liveClass, setLiveClass] = useState(null);
  const [error, setError] = useState(null);

  const getToken = () => JSON.parse(sessionStorage.getItem("accessToken"));
  const token = getToken();

  const startLiveClass = async () => {
    if (!token) {
      setError("You are not authorized to start a live class");
      return;
    }

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_SERVER_URL}/api/live/start`,
        { title, description },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setLiveClass(response.data);
      console.log("Live class started:", response.data);
    } catch (err) {
      console.error("Error starting live class:", err);
      setError("Failed to start live class");
    }
  };

  const stopLiveClass = async () => {
    if (!liveClass) {
      setError("No active live class");
      return;
    }

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_SERVER_URL}/api/live/end`,
        { classId: liveClass._id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log("Live class ended:", response.data);
      setLiveClass(null); // Clear state
    } catch (err) {
      console.error("Error ending live class:", err);
      setError("Failed to end live class");
    }
  };

  return (
    <div>
      <h2>Start Live Class</h2>
      <input
        type="text"
        placeholder="Class Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Class Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button onClick={startLiveClass}>Start Class</button>

      {liveClass && (
        <button onClick={stopLiveClass} className="ml-4 bg-red-500 text-white px-3 py-1 rounded">
          Stop Class
        </button>
      )}

      {error && <div className="text-red-500 mt-2">{error}</div>}

      {liveClass && (
        <div className="mt-4">
          <h3>Live Class Started!</h3>
          <p>Class ID: {liveClass._id}</p>
          <p>Title: {liveClass.title}</p>
          <p>Description: {liveClass.description}</p>
          <div className="mt-4">
            <iframe
              src={`https://meet.jit.si/${liveClass.jitsiRoom}`}
              allow="camera; microphone; fullscreen; display-capture"
              style={{ width: "100%", height: "500px", border: 0 }}
              title="Jitsi Live Class"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default InstructorLivePanel;
*/



import { useState } from "react";
import axios from "axios";
import { Video, StopCircle } from "lucide-react";

const InstructorLivePanel = ({ userId }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [liveClass, setLiveClass] = useState(null);
  const [error, setError] = useState(null);

  const getToken = () => JSON.parse(sessionStorage.getItem("accessToken"));
  const token = getToken();

  const startLiveClass = async () => {
    setError(null);
    if (!token) {
      setError("You are not authorized to start a live class");
      return;
    }

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_SERVER_URL}/api/live/start`,
        { title, description },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setLiveClass(response.data);
      setTitle("");
      setDescription("");
    } catch (err) {
      setError("Failed to start live class");
    }
  };

  const stopLiveClass = async () => {
    if (!liveClass) return;

    try {
      await axios.post(
        `${import.meta.env.VITE_SERVER_URL}/api/live/end`,
        { classId: liveClass._id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setLiveClass(null);
    } catch (err) {
      setError("Failed to end live class");
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-xl rounded-2xl">
      <h2 className="text-2xl font-bold mb-6 text-center text-blue-700">Instructor Live Class Panel</h2>

      {!liveClass && (
        <>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Enter class title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <textarea
              placeholder="Enter class description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <button
              onClick={startLiveClass}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
            >
              <Video size={18} /> Start Live Class
            </button>
            {error && <p className="text-red-500">{error}</p>}
          </div>
        </>
      )}

      {liveClass && (
        <div className="mt-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-green-600">Live Class is Active!</h3>
              <p className="text-gray-700">Title: {liveClass.title}</p>
              <p className="text-gray-600">Description: {liveClass.description}</p>
            </div>
            <button
              onClick={stopLiveClass}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
            >
              <StopCircle size={18} /> Stop Class
            </button>
          </div>

          <div className="w-full aspect-video rounded-lg overflow-hidden shadow">
            <iframe
              src={`https://meet.jit.si/${liveClass.jitsiRoom}`}
              allow="camera; microphone; fullscreen; display-capture"
              className="w-full h-full border-0"
              title="Live Class Video"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default InstructorLivePanel;
