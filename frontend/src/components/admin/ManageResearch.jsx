import { useEffect, useState } from "react";

const API_URL = "http://localhost:8000/api/V1/research";

export default function ManageResearch() {
  /* ===================== STATE ===================== */
  const [research, setResearch] = useState([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(null);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    author_name: "",
    publish_date: "",
  });

  const [imgFile, setImgFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  /* ===================== NOTIFICATION ===================== */
  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  /* ===================== FETCH ===================== */
  const fetchResearch = async (pageNumber = 1) => {
    try {
      setLoading(true);

      const res = await fetch(`${API_URL}?page=${pageNumber}`, {
        headers: { Accept: "application/json" },
      });

      if (!res.ok) throw new Error("Failed to fetch");

      const json = await res.json();

      setResearch(Array.isArray(json.data) ? json.data : []);
      setPage(json.meta.current_page);
      setLastPage(json.meta.last_page);
    } catch {
      showNotification("Failed to load research", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResearch();
  }, []);

  /* ===================== FORM ===================== */
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImgFile(file);
    if (file) setImagePreview(URL.createObjectURL(file));
  };

  const resetForm = () => {
    setEditId(null);
    setForm({
      title: "",
      description: "",
      author_name: "",
      publish_date: "",
    });
    setImgFile(null);
    setImagePreview(null);
  };

  /* ===================== CREATE / UPDATE ===================== */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    Object.entries(form).forEach(([k, v]) => formData.append(k, v));

    if (imgFile) formData.append("img_url", imgFile);
    if (editId) formData.append("_method", "PUT");

    try {
      const res = await fetch(
        editId ? `${API_URL}/${editId}` : API_URL,
        {
          method: "POST",
          headers: { Accept: "application/json" },
          body: formData,
        }
      );

      if (!res.ok) throw new Error();

      showNotification(
        editId
          ? "Research updated successfully"
          : "Research added successfully"
      );

      resetForm();
      fetchResearch(page);
    } catch {
      showNotification("Operation failed", "error");
    }
  };

  /* ===================== EDIT ===================== */
  const handleEdit = (item) => {
    setEditId(item.id);
    setForm({
      title: item.title || "",
      description: item.description || "",
      author_name: item.author_name || "",
      publish_date: item.publish_date || "",
    });
    setImagePreview(item.img_url || null);
    setImgFile(null);
  };

  /* ===================== DELETE ===================== */
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;

    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: { Accept: "application/json" },
      });

      if (!res.ok) throw new Error();

      showNotification("Research deleted successfully");
      fetchResearch(page);
    } catch {
      showNotification("Delete failed", "error");
    }
  };

  /* ===================== UI ===================== */
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Manage Research</h1>

      {/* Notification */}
      {notification && (
        <div
          className={`mb-4 p-3 rounded text-white ${
            notification.type === "error" ? "bg-red-500" : "bg-green-500"
          }`}
        >
          {notification.message}
        </div>
      )}

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded shadow mb-6 grid grid-cols-2 gap-4"
      >
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Title"
          className="border p-2"
          required
        />

        <input
          name="author_name"
          value={form.author_name}
          onChange={handleChange}
          placeholder="Author Name"
          className="border p-2"
          required
        />

        <input
          type="date"
          name="publish_date"
          value={form.publish_date}
          onChange={handleChange}
          className="border p-2"
          required
        />

        <input type="file" onChange={handleImageChange} />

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
          className="border p-2 col-span-2"
          required
        />

        <button className="bg-green-600 text-white py-2 col-span-2 rounded">
          {editId ? "Update Research" : "Add Research"}
        </button>
      </form>

      {/* Table / Mobile cards */}
      <div className="bg-white shadow rounded overflow-hidden">
        {/* Desktop */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-2">Image</th>
                <th className="p-2">Title</th>
                <th className="p-2">Author</th>
                <th className="p-2">Publish Date</th>
                <th className="p-2">Description</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                [...Array(5)].map((_, index) => (
                  <tr key={index} className="border-t">
                    <td className="p-2">
                      <div className="w-16 h-12 bg-gray-200 rounded animate-pulse" />
                    </td>
                    <td className="p-2">
                      <div className="h-4 w-40 bg-gray-200 rounded animate-pulse" />
                    </td>
                    <td className="p-2">
                      <div className="h-4 w-32 bg-gray-200 rounded animate-pulse" />
                    </td>
                    <td className="p-2">
                      <div className="h-4 w-28 bg-gray-200 rounded animate-pulse" />
                    </td>
                    <td className="p-2">
                      <div className="h-4 w-full max-w-xs bg-gray-200 rounded animate-pulse" />
                    </td>
                    <td className="p-2 space-x-2">
                      <div className="flex gap-2">
                        <div className="h-8 w-20 bg-blue-200 rounded animate-pulse" />
                        <div className="h-8 w-20 bg-red-200 rounded animate-pulse" />
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <>
                  {research.length === 0 && (
                    <tr>
                      <td colSpan="6" className="text-center p-4">No research found</td>
                    </tr>
                  )}

                  {research.map((item) => (
                    <tr key={item.id} className="border-t">
                      <td className="p-2">
                        {item.img_url && (
                          <img
                            src={item.img_url}
                            className="w-16 h-12 object-cover rounded"
                            alt=""
                          />
                        )}
                      </td>
                      <td className="p-2">{item.title}</td>
                      <td className="p-2">{item.author_name}</td>
                      <td className="p-2">{item.publish_date}</td>
                      <td className="p-2">{item.description}</td>
                      <td className="p-2 space-x-2">
                        <button
                          onClick={() => handleEdit(item)}
                          className="bg-blue-500 text-white px-2 py-1 rounded"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="bg-red-500 text-white px-2 py-1 rounded"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden p-4">
          {research.length || loading ? (
            <div className="space-y-3">
              {loading && !research.length && (
                <div className="p-4 text-center text-gray-600">Loading...</div>
              )}

              {research.map((item) => (
                <div key={item.id} className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
                  <div className="w-full h-40 bg-gray-100 flex items-center justify-center border-b">
                    {item.img_url ? (
                      <img src={item.img_url} alt={item.title} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-xs text-gray-400">No image</span>
                    )}
                  </div>

                  <div className="p-3">
                    <p className="font-semibold text-gray-900 truncate">{item.title}</p>

                    <div className="mt-2 text-sm space-y-1">
                      <div className="flex justify-between gap-3">
                        <span className="text-gray-500">Author</span>
                        <span className="text-gray-800 font-medium text-right">{item.author_name}</span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="text-gray-500">Date</span>
                        <span className="text-gray-800 font-medium text-right">{item.publish_date}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Description</span>
                        <p className="text-gray-700 font-medium line-clamp-3">{item.description}</p>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-col gap-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="w-full bg-blue-500 text-white px-3 py-2 rounded-md hover:bg-blue-600"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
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
            <div className="p-4 text-center text-gray-600">No research found</div>
          )}
        </div>
      </div>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 mt-4">
        <button
          disabled={page === 1}
          onClick={() => fetchResearch(page - 1)}
          className="w-full sm:w-auto px-3 py-1 border rounded disabled:opacity-50"
        >
          Prev
        </button>
        <span className="px-3 py-1 text-center sm:text-left bg-gray-50 border border-gray-200 rounded sm:rounded-none">
          {page} / {lastPage}
        </span>
        <button
          disabled={page === lastPage}
          onClick={() => fetchResearch(page + 1)}
          className="w-full sm:w-auto px-3 py-1 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>


      {loading && <p className="text-center mt-2">Loading...</p>}
    </div>
  );
}
