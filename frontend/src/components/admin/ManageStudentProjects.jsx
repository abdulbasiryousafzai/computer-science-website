import { useEffect, useState } from "react";

const API_URL = "http://localhost:8000/api/V1/student-projects";
const CLASSES_API = "http://localhost:8000/api/V1/classes";
const DEPT_API = "http://localhost:8000/api/V1/departments";

export default function ManageStudentProjects() {
  const [projects, setProjects] = useState([]);
  const [classes, setClasses] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [previewImage, setPreviewImage] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ current_page: 1, last_page: 1 });

  const [form, setForm] = useState({
    student_name: "",
    title: "",
    description: "",
    classes_id: "",
    department_id: "",
    image_url: null,
  });
  /* ================= FETCH DATA ================= */
  const fetchProjects = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}?page=${page}&search=${search}`);
      const data = await res.json();

      setProjects(data.data || []);
      setPagination({
        current_page: data.meta?.current_page || 1,
        last_page: data.meta?.last_page || 1,
      });
    } catch (err) {
      console.error(err);
      setProjects([]);
    } finally {
      setLoading(false);
    }
  };
  console.log(projects)

  const fetchClasses = async () => {
    const res = await fetch(CLASSES_API);
    const data = await res.json();
    setClasses(Array.isArray(data.data) ? data.data : data);
  };

  const fetchDepartments = async () => {
    const res = await fetch(DEPT_API);
    const data = await res.json();
    setDepartments(Array.isArray(data.data) ? data.data : data);
  };

  useEffect(() => {
    fetchClasses();
    fetchDepartments();
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [page, search]);

  /* ================= FORM HANDLERS ================= */
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image_url" && files && files[0]) {
      setPreviewImage(URL.createObjectURL(files[0]));
    }

    setForm({
      ...form,
      [name]: files ? files[0] : value,
    });
  };

  const resetForm = () => {
    setForm({
      title: "",
      student_name: "",
      description: "",
      classes_id: "",
      department_id: "",
      image_url: null,
    });
    setEditingId(null);
    setError("");
    setPreviewImage("");

    const fileInput = document.querySelector('input[name="image_url"]');
    if (fileInput) fileInput.value = "";
  };

  /* ================= CREATE / UPDATE ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData();
    Object.keys(form).forEach((key) => {
      if (form[key]) formData.append(key, form[key]);
    });
    setMessage("Project Added!");

    let url = API_URL;
    if (editingId) {
      url = `${API_URL}/${editingId}`;
      formData.append("_method", "PUT");
      setMessage("Project updated!");
    }

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        setError(JSON.stringify(data.errors || data.message || "Something went wrong"));
        return;
      }


      resetForm();
      setPage(1);
      fetchProjects();

      setTimeout(() => setMessage(""), 3000);
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  /* ================= EDIT ================= */
  const handleEdit = (project) => {
    setEditingId(project.id);
    setForm({
      title: project.title,
      student_name: project.student_name,
      description: project.description,
      classes_id: project.class?.id || "",
      department_id: project.department?.id || "",
      image_url: null,
    });

    setPreviewImage(project.image_url || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* ================= DELETE ================= */
  const handleDelete = async (id) => {
    if (!confirm("Delete this project?")) return;

    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    const data = await res.json();

    setMessage("Project Deleted");
    fetchProjects();

    setTimeout(() => setMessage(""), 3000);
  };

  /* ================= UI ================= */
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Student Projects</h1>



      {/* ===== SEARCH ===== */}
      <input
        type="text"
        placeholder="Search projects..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
        className="border p-2 mb-4 w-full rounded"
      />

      {/* ===== FORM ===== */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-2 gap-4 bg-white p-4 rounded shadow mb-6"
      >
        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          name="student_name"
          placeholder="Student Name"
          value={form.student_name}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <select
          name="classes_id"
          value={form.classes_id}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        >
          <option value="">Select Class</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          name="department_id"
          value={form.department_id}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        >
          <option value="">Select Department</option>
          {departments.map((d) => (
            <option key={d.id} value={d.id}>
              {d.title}
            </option>
          ))}
        </select>

        <input
          type="file"
          name="image_url"
          onChange={handleChange}
          className="border p-2 rounded"
        />

        {/* ===== IMAGE PREVIEW ===== */}
        {previewImage && (
          <div className="col-span-2 mt-2">
            <p className="text-sm text-gray-600 mb-1">Image Preview:</p>
            <img
              src={previewImage}
              alt="Preview"
              className="w-28 h-28 object-cover rounded border"
            />
          </div>
        )}

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="border p-2 rounded col-span-2"
        />

        {error && <div className="col-span-2 text-red-600 text-sm">{error}</div>}

        <div className="col-span-2 flex gap-3">
          <button
            disabled={loading}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            {editingId ? "Update Project" : "Add Project"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="bg-gray-400 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
      {/* ===== MESSAGE ===== */}
      {message && (
        <div className="mb-4 rounded bg-green-100 text-green-800 px-4 py-2">
          {message}
        </div>
      )}
      {/* ===== TABLE (responsive) ===== */}
      <div className="bg-white rounded shadow">
        {/* Desktop table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 text-left">Image</th>
                <th className="p-2 text-left">Title</th>
                <th className="p-2 text-left">Student Name</th>
                <th className="p-2 text-left">Class</th>
                <th className="p-2 text-left">Department</th>
                <th className="p-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                [...Array(6)].map((_, idx) => (
                  <tr key={idx} className="border-t">
                    <td className="p-3">
                      <div className="w-14 h-14 bg-gray-200 rounded animate-pulse" />
                    </td>
                    <td className="p-3">
                      <div className="h-4 w-40 bg-gray-200 rounded animate-pulse" />
                    </td>
                    <td className="p-3">
                      <div className="h-4 w-36 bg-gray-200 rounded animate-pulse" />
                    </td>
                    <td className="p-3">
                      <div className="h-4 w-24 bg-gray-200 rounded animate-pulse" />
                    </td>
                    <td className="p-3">
                      <div className="h-4 w-32 bg-gray-200 rounded animate-pulse" />
                    </td>
                    <td className="p-3 flex gap-2">
                      <div className="h-8 w-16 bg-blue-200 rounded animate-pulse" />
                      <div className="h-8 w-16 bg-red-200 rounded animate-pulse" />
                    </td>
                  </tr>
                ))
              ) : projects.length ? (
                projects.map((p) => (
                  <tr key={p.id} className="border-t">
                    <td className="p-3">
                      {p.image_url && (
                        <img
                          src={
                            p.image_url.startsWith("http")
                              ? p.image_url
                              : `http://localhost:8000/storage/${p.image_url}`
                          }
                          className="w-14 h-14 object-cover rounded"
                          alt={p.title}
                        />
                      )}
                    </td>
                    <td className="p-3">{p.title}</td>
                    <td className="p-3">{p.student_name}</td>
                    <td className="p-3">{p.class?.name}</td>
                    <td className="p-3">{p.department?.title}</td>
                    <td className="p-3 flex gap-2">
                      <button onClick={() => handleEdit(p)} className="bg-blue-500 text-white px-3 py-1 rounded">Edit</button>
                      <button onClick={() => handleDelete(p.id)} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="p-4 text-center">No projects found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden p-4">
          {loading ? (
            <div className="p-4 text-center text-gray-600">Loading...</div>
          ) : projects.length ? (
            <div className="space-y-3">
              {projects.map((p) => (
                <div key={p.id} className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
                  {/* image on top */}
                  <div className="w-full h-44 bg-gray-100 flex items-center justify-center border-b">
                    {p.image_url ? (
                      <img
                        src={
                          p.image_url.startsWith("http")
                            ? p.image_url
                            : `http://localhost:8000/storage/${p.image_url}`
                        }
                        className="w-full h-full object-cover"
                        alt={p.title}
                      />
                    ) : (
                      <span className="text-xs text-gray-400">No image</span>
                    )}
                  </div>

                  <div className="p-3">
                    <p className="font-semibold text-gray-900 truncate">{p.title}</p>

                    <div className="mt-2 text-sm space-y-1">
                      <div className="flex justify-between gap-3">
                        <span className="text-gray-500">Student</span>
                        <span className="text-gray-800 font-medium text-right">{p.student_name}</span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="text-gray-500">Class</span>
                        <span className="text-gray-800 font-medium text-right">{p.class?.name}</span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="text-gray-500">Department</span>
                        <span className="text-gray-800 font-medium text-right">{p.department?.title}</span>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-col gap-2">
                      <button
                        onClick={() => handleEdit(p)}
                        className="w-full inline-flex items-center justify-center bg-blue-500 text-white px-3 py-2 rounded-md hover:bg-blue-600"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="w-full inline-flex items-center justify-center bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-4 text-center text-gray-600">No projects found</div>
          )}
        </div>
      </div>

      {/* ===== PAGINATION ===== */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 mt-4">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="w-full sm:w-auto px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Prev
        </button>
        <span className="px-4 py-2 text-center sm:text-left bg-gray-50 border border-gray-200 rounded sm:rounded-none">
          Page {pagination.current_page} of {pagination.last_page}
        </span>
        <button
          disabled={page === pagination.last_page}
          onClick={() => setPage(page + 1)}
          className="w-full sm:w-auto px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>

    </div>
  );
}
