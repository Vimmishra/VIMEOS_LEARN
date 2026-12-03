
import { useEffect, useState } from "react";
import axios from "axios";
import { ArrowLeft, Search } from "lucide-react";

const StudentLiveClasses = () => {
  const [liveClasses, setLiveClasses] = useState([]);
  const [filteredClasses, setFilteredClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchLiveClasses();
  }, []);

  useEffect(() => {
    handleSearch(searchTerm);
  }, [liveClasses, searchTerm]);

  const fetchLiveClasses = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_SERVER_URL}/api/live`);
      const ongoing = response.data.filter((cls) => cls.isLive);
      setLiveClasses(ongoing);
    } catch (error) {
      console.error("Failed to load live classes", error);
    }
  };

  const handleSearch = (term) => {
    const filtered = liveClasses.filter((cls) =>
      cls.title.toLowerCase().includes(term.toLowerCase())
    );
    setFilteredClasses(filtered);
  };

  return (
    <div className="p-6 mt-16 mb-16">
      {!selectedClass ? (
        <>
          <h2 className="text-2xl font-bold mb-6 text-center"> Our Live Classes for Interview preprations are 24/7 to make you job ready!</h2>

          <div className="mb-6 flex justify-center">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by title..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {filteredClasses.length === 0 ? (
            <p className="text-center text-gray-600">No matching live classes found.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredClasses.map((cls) => (
                <div
                  key={cls._id}
                  className="bg-white rounded-2xl shadow-lg p-5 transition-transform transform hover:scale-105 hover:shadow-xl cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-blue-700">{cls.title}</h3>
                    <p className="text-sm text-gray-600 mt-2 line-clamp-3">{cls.description}</p>
                  </div>
                  <button
                    onClick={() => setSelectedClass(cls)}
                    className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition duration-300"
                  >
                    Join Class
                  </button>
                </div>
              ))}
            </div>
          )}
        </>
      ) : (
        <div>
          <button
            onClick={() => setSelectedClass(null)}
            className="flex items-center gap-2 mb-4 text-blue-600 hover:underline"
          >
            <ArrowLeft size={20} /> Back to Live Classes
          </button>

          <h3 className="text-xl font-semibold text-center mb-4">
            You are joining: <span className="text-blue-700">{selectedClass.title}</span>
          </h3>
          <div className="w-full aspect-video">
            <iframe
              src={`https://meet.jit.si/${selectedClass.jitsiRoom}`}
              allow="camera; microphone; fullscreen; display-capture"
              className="w-full h-full border-0 rounded-lg shadow"
              title="Live Class Video"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentLiveClasses;
