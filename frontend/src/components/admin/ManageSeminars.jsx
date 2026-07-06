import { useEffect, useState } from "react";

const API_URL = "http://localhost:8000/api/V1/seminars";

export default function ManageSeminars() {
  const [seminars, setSeminars] = useState([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    speaker: "",
    date: "",
    time: "",
    location: "",
  });

  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [editId, setEditId] = useState(null);

   const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  /* ============================
     FETCH SEMINARS (PAGINATED)
  ============================ */
  const fetchSeminars = async (pageNumber = 1) => {
    setLoading(true);
    const res = await fetch(`${API_URL}?page=${pageNumber}`);
    const json = await res.json();

    setSeminars(json.data);
    setPage(json.meta.current_page);
    setLastPage(json.meta.last_page);
    setLoading(false);
  };

  useEffect(() => {
    fetchSeminars();
  }, []);

  /* ============================
     HANDLE FORM
  ============================ */
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);

    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };
  /* ============================
     CREATE / UPDATE
  ============================ */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    Object.keys(form).forEach((key) => {
      formData.append(key, form[key]);
    });
    if (image) formData.append("image", image);

    const url = editId ? `${API_URL}/${editId}` : API_URL;
    const method = editId ? "POST" : "POST";

    if (editId) {
      formData.append("_method", "PUT");
    }

    await fetch(url, {
      method,
      body: formData,
    });
  showNotification(
        editId ? "Seminar updated successfully" : "Seminar added successfully"
      );
    resetForm();
    fetchSeminars(page);
  };

  /* ============================
     EDIT
  ============================ */
  const handleEdit = (seminar) => {
    setEditId(seminar.id);
    setForm({
      title: seminar.title,
      description: seminar.description,
      speaker: seminar.speaker,
      date: seminar.date,
      time: seminar.time,
      location: seminar.location,
    });
     setImagePreview(seminar.image);
    setImage(null);
  };

  /* ============================
     DELETE
  ============================ */
  const handleDelete = async (id) => {
    if (!confirm("Are you sure?")) return;

    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
      showNotification("Seminar deleted successfully");

    fetchSeminars(page);
  };

  const resetForm = () => {
    setEditId(null);
    setForm({
      title: "",
      description: "",
      speaker: "",
      date: "",
      time: "",
      location: "",
    });
    setImage(null);
    setImagePreview(null);
  };

  /* ============================
     UI
  ============================ */
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Manage Seminars</h1>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <input name="title" value={form.title}
          onChange={handleChange} placeholder="Title" className="border p-2" required />


        <input name="speaker" value={form.speaker}
          onChange={handleChange} placeholder="Speaker" className="border p-2" />
        
        <input type="date" name="date" value={form.date}
          onChange={handleChange} className="border p-2" />

        <input name="time" value={form.time}
          onChange={handleChange} placeholder="Time" className="border p-2" />
        
        <input name="location" value={form.location}
          onChange={handleChange} placeholder="Location" className="border p-2" />
        <input type="file" onChange={ handleImageChange}
        />
         {imagePreview && (
            <img
              src={imagePreview}
              alt="Preview"
              className="h-24 rounded border col-span-2"
            />
          )}
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          className="border p-2"
        />
        <button className="bg-green-600 text-white py-2 rounded">
          {editId ? "Update Seminar" : "Add Seminar"}
        </button>
      </form>
{/* ================= Notification ================= */}
      {notification && (
        <div
          className={`mb-4 p-3 rounded text-white ${
            notification.type === "error" ? "bg-red-500" : "bg-green-500"
          }`}
        >
          {notification.message}
        </div>
      )}
      {/* TABLE (responsive) */}
      <div className="mt-4 bg-white shadow rounded overflow-hidden">
        {/* Desktop */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-3">Title</th>
                <th className="text-left p-3">Speaker</th>
                <th className="text-left p-2">Date</th>
                <th className="text-left p-2">Time</th>
                <th className="text-left p-2">Location</th>
                <th className="text-left p-2">Image</th>
                <th className="text-left p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                [...Array(5)].map((_, idx) => (
                  <tr key={idx} className="border-t">
                    <td className="p-2">
                      <div className="h-4 w-32 bg-gray-200 animate-pulse rounded" />
                    </td>
                    <td className="p-2">
                      <div className="h-4 w-28 bg-gray-200 animate-pulse rounded" />
                    </td>
                    <td className="p-2">
                      <div className="h-4 w-24 bg-gray-200 animate-pulse rounded" />
                    </td>
                    <td className="p-2">
                      <div className="h-4 w-20 bg-gray-200 animate-pulse rounded" />
                    </td>
                    <td className="p-2">
                      <div className="h-4 w-28 bg-gray-200 animate-pulse rounded" />
                    </td>
                    <td className="p-2">
                      <div className="h-12 w-16 bg-gray-200 animate-pulse rounded" />
                    </td>
                    <td className="p-2 space-x-2">
                      <div className="inline-block h-7 w-16 bg-gray-200 animate-pulse rounded" />
                      <div className="inline-block h-7 w-16 bg-gray-200 animate-pulse rounded ml-2" />
                    </td>
                  </tr>
                ))
              ) : (
                seminars.map((s) => (
                  <tr key={s.id} className="border-t">
                    <td className="p-2">{s.title}</td>
                    <td className="p-2">{s.speaker}</td>
                    <td className="p-2">{s.date}</td>
                    <td className="p-2">{s.time}</td>
                    <td className="p-2">{s.location}</td>
                    <td className="p-2">
                      {s.image && (
                        <img src={s.image} alt="" className="w-16 h-12 object-cover rounded" />
                      )}
                    </td>
                    <td className="p-2 space-x-2">
                      <button onClick={() => handleEdit(s)} className="bg-blue-500 text-white px-2 py-1 rounded text-xs sm:text-sm">
                        Edit
                      </button>
                      <button onClick={() => handleDelete(s.id)} className="bg-red-500 text-white px-2 py-1 rounded text-xs sm:text-sm">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden p-4">
          {seminars.length ? (
            <div className="space-y-3">
              {seminars.map((s) => (
                <div key={s.id} className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
                  {/* image on top */}
                  <div className="w-full h-40 bg-gray-100 flex items-center justify-center border-b">
                    {s.image ? (
                      <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-xs text-gray-400">No image</span>
                    )}
                  </div>

                  <div className="p-3">
                    <p className="font-semibold text-gray-900 truncate">{s.title}</p>
                    <div className="mt-2 text-sm space-y-1">
                      <div className="flex justify-between gap-3">
                        <span className="text-gray-500">Speaker</span>
                        <span className="text-gray-800 font-medium text-right">{s.speaker}</span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="text-gray-500">Date</span>
                        <span className="text-gray-800 font-medium text-right">{s.date}</span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="text-gray-500">Time</span>
                        <span className="text-gray-800 font-medium text-right">{s.time}</span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="text-gray-500">Location</span>
                        <span className="text-gray-800 font-medium text-right">{s.location}</span>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-col gap-2">
                      <button
                        onClick={() => handleEdit(s)}
                        className="w-full bg-blue-500 text-white px-3 py-2 rounded-md hover:bg-blue-600"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(s.id)}
                        className="w-full bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-4 text-center text-gray-600">No seminars found</div>
          )}
        </div>
      </div>

      {/* PAGINATION */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 mt-4">
        <button
          disabled={page === 1}
          onClick={() => fetchSeminars(page - 1)}
          className="w-full sm:w-auto px-3 py-1 border rounded disabled:opacity-50"
        >
          Prev
        </button>
        <span className="px-3 py-1 text-center sm:text-left bg-gray-50 border border-gray-200 rounded sm:rounded-none">
          {page} / {lastPage}
        </span>
        <button
          disabled={page === lastPage}
          onClick={() => fetchSeminars(page + 1)}
          className="w-full sm:w-auto px-3 py-1 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>


      {loading && <p className="text-center mt-2">Loading...</p>}
    </div>
  );
}
