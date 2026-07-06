import { useEffect, useState } from "react";

export default function ManageMissionVision() {
  const [missionVisionList, setMissionVisionList] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState(""); 
  const [loading, setLoading] = useState(false);

  // Fetch data from API
  useEffect(() => {
    const fetchMission = async () => {
      try {
        setLoading(true);
        const res = await fetch("http://localhost:8000/api/V1/mission");
        const data = await res.json();
        setMissionVisionList(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchMission();
  }, []);



const handleDelete = async (id) => {
  
  const confirmed = window.confirm("Are you sure you want to delete this item?");
  if (!confirmed) return; 
  try {
    const res = await fetch(`http://localhost:8000/api/V1/delete/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    });

    if (res.ok) {
      // setMissionVisionList(missionVisionList.filter(item => item.id !== id));
     
      setMessage("✅ Mission deleted successfully!");
      
      setTimeout(() => setMessage(""), 3000);
       fetchMission();
    } else {
      console.error("Failed to delete item");
    }
  } catch (error) {
    console.error("Error deleting item:", error);
  }
};
  // Add or Update function
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = { title, description };

    try {
      if (isEdit) {
        // Update API
        const res = await fetch(`http://localhost:8000/api/V1/update/${editId}`, {
          method: "PUT", // or POST if your Laravel uses POST
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();

        // Update the state immediately
        setMissionVisionList(
          missionVisionList.map((item) =>
            item.id === editId ? data : item
          )
        );
        setMessage("✅ Mission Updated successfully");
        setTimeout(() => setMessage(""), 3000);
      } else {
        // Add API
        const res = await fetch("http://localhost:8000/api/V1/store", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();

        // Append new item to state
        setMissionVisionList([...missionVisionList, data]);
        setMessage("✅ Mission Added successfully!");
        setTimeout(() => setMessage(""), 3000);
      }

      // Reset form
      setTitle("");
      setDescription("");
      setIsEdit(false);
      setEditId(null);

    } catch (error) {
      console.error("Error:", error);
    }
  };

  // Start editing an item
  const handleEdit = (item) => {
    setIsEdit(true);
    setEditId(item.id);
    setTitle(item.title);
    setDescription(item.description);
  };

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">Manage Mission & Vision</h1>
      {message && (
  <div className="bg-green-300 text-green-800 p-3 rounded mb-4">
    {message}
  </div>
)}


      {/* Form for Add / Update */}
      <div className="bg-white p-4 md:p-6 rounded-lg shadow-md mb-6">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border p-2 rounded"
            required
          />
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border p-2 rounded"
            rows={4}
            required
          />
          <button
            type="submit"
            className="bg-green-500 text-white px-4 py-2 rounded-md"
          >
            {isEdit ? "Update" : "Add"}
          </button>
        </form>
      </div>

      {/* List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? (
          [...Array(3)].map((_, index) => (
            <div
              key={index}
              className="bg-white p-4 rounded-lg shadow-md"
            >
              <div className="h-5 w-2/3 bg-gray-200 animate-pulse rounded mb-3" />
              <div className="h-3 w-full bg-gray-200 animate-pulse rounded mb-3" />
              <div className="flex gap-2">
                <div className="h-10 w-1/2 rounded bg-blue-200 animate-pulse" />
                <div className="h-10 w-1/2 rounded bg-red-200 animate-pulse" />
              </div>
            </div>
          ))
        ) : (
          missionVisionList.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-lg shadow-md">
              <h3 className="font-bold text-lg">{item.title}</h3>
              <p className="text-gray-700 mb-2">{item.description}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(item)}
                  className="bg-blue-500 text-white px-3 py-2 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="bg-red-500 text-white px-3 py-2 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>


    </div>
  );
}
