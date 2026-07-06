import { useEffect, useState } from "react";

export default function ManageCommitee() {
  const [CommitteeList, setCommitteeList] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(""); 

  const fetchCommittee = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:8000/api/V1/committee");
      const data = await res.json();

      // API may return an object like { data: [...] } or an array.
      const list = Array.isArray(data) ? data : data?.data;
      setCommitteeList(Array.isArray(list) ? list : []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch data from API (once)
  useEffect(() => {
    fetchCommittee();
  
  }, []);


  const handleDelete = async (id) => {
  
  const confirmed = window.confirm("Are you sure you want to delete this Commitee?");
  if (!confirmed) return; 
  try {
        const res = await fetch(`http://localhost:8000/api/V1/committee/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    });

    if (res.ok) {
   
     
      setMessage("✅ Committee deleted successfully!");
      
      setTimeout(() => setMessage(""), 3000);
       fetchCommittee();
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

    const payload = { name: title, description: description };

    try {
      if (isEdit) {
        // Update API
        const res = await fetch(`http://127.0.0.1:8000/api/V1/committee/${editId}`, {
          method: "PUT", 
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();

        await fetchCommittee();
        setMessage("✅ Committee Updated successfully");
        setTimeout(() => setMessage(""), 3000);
      } else {
        // Add API
        const res = await fetch("http://127.0.0.1:8000/api/V1/committee", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();

        // Refetch from backend so the card list updates right away
        await fetchCommittee();
        setMessage("✅ Committee Added successfully!");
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
    setTitle(item.name ??  "");
    setDescription(item.description  ?? "");
  };

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">Manage Committee</h1>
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
            placeholder="Name"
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
          [...Array(6)].map((_, idx) => (
            <div key={idx} className="bg-white p-4 rounded-lg shadow-md">
              <div className="h-5 w-3/4 bg-gray-200 rounded animate-pulse mb-2" />
              <div className="h-4 w-full bg-gray-200 rounded animate-pulse mb-3" />
              <div className="flex gap-2">
                <div className="h-10 w-20 bg-blue-200 rounded animate-pulse" />
                <div className="h-10 w-20 bg-red-200 rounded animate-pulse" />
              </div>
            </div>
          ))
        ) : (
          CommitteeList.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-lg shadow-md">
              <h3 className="font-bold text-lg">{item.name ?? ""}</h3>
              <p className="text-gray-700 mb-2">{item.description ?? ""}</p>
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
