import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const LiveClassView = () => {
  const { classId } = useParams();
  const [liveClass, setLiveClass] = useState(null);

  useEffect(() => {
    const fetchLiveClass = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_SERVER_URL}/api/live/${classId}`);
        setLiveClass(res.data);
      } catch (err) {
        console.error("Error fetching live class:", err);
      }
    };
    fetchLiveClass();
  }, [classId]);

  if (!liveClass) return <p>Loading...</p>;

  return (
    <div className="p-4 mt-32">
      <h2 className="text-2xl mb-4">{liveClass.title}</h2>
      <p className="mb-4">{liveClass.description}</p>
      <iframe
        src={`https://meet.jit.si/${liveClass.roomName}`}
        allow="camera; microphone; fullscreen; display-capture"
        style={{ width: "100%", height: "80vh", border: "none" }}
        title="Student Live Class"
      />
    </div>
  );
};

export default LiveClassView;
