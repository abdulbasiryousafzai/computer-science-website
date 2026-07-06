import { useEffect, useState } from "react";

const API_URL = "http://localhost:8000/api/V1/subjects";
const CLASSES_API = "http://localhost:8000/api/V1/classes";
const SEMESTERS_API = "http://localhost:8000/api/V1/semesters";
const truncateWords = (text, numWords) => {
  const words = text.split(" ");
  if (words.length <= numWords) return text;
  return words.slice(0, numWords).join(" ") + "...";
};

export default function UpdateCourses() {
  const [subjects, setSubjects] = useState([]);
  const [classes, setClasses] = useState([]);
  const [semesters, setSemesters] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [previewImage, setPreviewImage] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ current_page: 1, last_page: 1 });

  const [form, setForm] = useState({
    subject_name: "",
    classes_id: "",
    semester_id: "",
    short_description: "",
    image_url: null,
  });

  /* ================= FETCH DATA ================= */
  const fetchSubjects = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}?page=${page}`);
      const data = await res.json();

      setSubjects(data.data ?? data);
      setPagination({
        current_page: data.meta?.current_page ?? 1,
        last_page: data.meta?.last_page ?? 1,
      });
    } catch (err) {
      console.error(err);
      setSubjects([]);
      setError("Failed to fetch subjects");
    } finally {
      setLoading(false);
    }
  };

  const fetchClasses = async () => {
    try {
      const res = await fetch(CLASSES_API);
      const data = await res.json();
      setClasses(Array.isArray(data.data) ? data.data : data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchSemesters = async () => {
    try {
      const res = await fetch(SEMESTERS_API);
      const data = await res.json();
      setSemesters(Array.isArray(data.data) ? data.data : data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchClasses();
    fetchSemesters();
  }, []);

  useEffect(() => {
    fetchSubjects();
  }, [page]);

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
      subject_name: "",
      classes_id: "",
      semester_id: "",
      short_description: "",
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

    let url = API_URL;
    let successMessage = "Course added!";
    if (editingId) {
      url = `${API_URL}/${editingId}`;
      formData.append("_method", "PUT");
      successMessage = "Course updated!";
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
      setPage(1); // reset to first page after add/update
      fetchSubjects();
      setMessage(successMessage);
      setTimeout(() => setMessage(""), 3000);
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };
  console.log(subjects)

  /* ================= EDIT ================= */
  const handleEdit = (subject) => {
    setEditingId(subject.id);
    setForm({
      subject_name: subject.subject_name,
      classes_id: subject.class?.id || "",
      semester_id: subject.semester?.id || "",
      short_description: subject.short_description || "",
      image_url: null,
    });

    setPreviewImage(subject.image_url ? `http://localhost:8000/storage/${subject.image_url}` : "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* ================= DELETE ================= */
  const handleDelete = async (id) => {
    if (!confirm("Delete this course?")) return;

    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE", headers: { Accept: "application/json" } });
      await res.json();
      fetchSubjects();
      setMessage("Course deleted!");
      setTimeout(() => setMessage(""), 3000);
    } catch {
      setError("Failed to delete course");
    }
  };

  /* ================= UI ================= */
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">University Courses</h1>

      {/* ===== FORM ===== */}
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4 bg-white p-4 rounded shadow mb-6">
        <input
          name="subject_name"
          placeholder="Course Name"
          value={form.subject_name}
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
            <option key={c.id} value={c.id}>{c.name ?? c.name}</option>
          ))}
        </select>

        <select
          name="semester_id"
          value={form.semester_id}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        >
          <option value="">Select Semester</option>
          {semesters.map((s) => (
            <option key={s.id} value={s.id}>{s.semester_name}</option>
          ))}
        </select>

        <input type="file" name="image_url" onChange={handleChange} className="border p-2 rounded" />

        {previewImage && (
          <div className="col-span-2 mt-2">
            <p className="text-sm text-gray-600 mb-1">Image Preview:</p>
            <img src={previewImage} alt="Preview" className="w-28 h-28 object-cover rounded border" />
          </div>
        )}

        <textarea
          name="short_description"
          placeholder="Description"
          value={form.short_description}
          onChange={handleChange}
          className="border p-2 rounded col-span-2"
        />

        {error && <div className="col-span-2 text-red-600 text-sm">{error}</div>}

        <div className="col-span-2 flex gap-3">
          <button disabled={loading} className="bg-green-600 text-white px-4 py-2 rounded">
            {editingId ? "Update Course" : "Add Course"}
          </button>

          {editingId && (
            <button type="button" onClick={resetForm} className="bg-gray-400 text-white px-4 py-2 rounded">
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* ===== MESSAGE ===== */}
      {message && <div className="mb-4 rounded bg-green-100 text-green-800 px-4 py-2">{message}</div>}

      {/* ===== TABLE (responsive) ===== */}
      <div className="md:block hidden">
        <table className="w-full bg-white rounded shadow">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 text-left">Image</th>
              <th className="p-2 text-left">Name</th>
              <th className="p-2 text-left">Class</th>
              <th className="p-2 text-left">Semester</th>
              <th className="p-2 text-left">Description</th>
              <th className="p-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(6)].map((_, idx) => (
                <tr key={idx} className="border-t">
                  <td className="p-2">
                    <div className="h-10 w-10 rounded bg-gray-200 animate-pulse" />
                  </td>
                  <td className="p-2">
                    <div className="h-4 w-40 bg-gray-200 animate-pulse rounded" />
                  </td>
                  <td className="p-2">
                    <div className="h-4 w-28 bg-gray-200 animate-pulse rounded" />
                  </td>
                  <td className="p-2">
                    <div className="h-4 w-28 bg-gray-200 animate-pulse rounded" />
                  </td>
                  <td className="p-2">
                    <div className="h-4 w-full bg-gray-200 animate-pulse rounded" />
                  </td>
                  <td className="p-2 flex gap-2">
                    <div className="h-7 w-20 bg-blue-200 animate-pulse rounded" />
                    <div className="h-7 w-20 bg-red-200 animate-pulse rounded" />
                  </td>
                </tr>
              ))
            ) : subjects.length ? (
              subjects.map((s) => (
                <tr key={s.id} className="border-t">
                  <td className="p-2">
                    {s.image_url && (
                      <img
                        src={s.image_url.startsWith("http") ? s.image_url : `http://localhost:8000/storage/${s.image_url}`}
                        className="h-10 w-10 object-cover rounded"
                        alt={s.subject_name}
                      />
                    )}
                  </td>
                  <td className="p-2">{s.subject_name}</td>
                  <td className="p-2">{s.class?.name}</td>
                  <td className="p-2">{s.semester?.name}</td>
                  <td className="p-2">{truncateWords(s.short_description, 4)}</td>
                  <td className="p-2 flex gap-2">
                    <button onClick={() => handleEdit(s)} className="bg-blue-500 text-white px-3 py-1 rounded">Edit</button>
                    <button onClick={() => handleDelete(s.id)} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="p-4 text-center">No courses found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden">
        {loading ? (
          <div className="p-4 text-center text-gray-600">Loading...</div>
        ) : subjects.length ? (
          <div className="space-y-3">
            {subjects.map((s) => (
              <div key={s.id} className="border border-gray-200 rounded-lg p-3 bg-white shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    {s.image_url ? (
                      <img
                        src={s.image_url.startsWith("http") ? s.image_url : `http://localhost:8000/storage/${s.image_url}`}
                        className="h-12 w-12 object-cover rounded bg-gray-100"
                        alt={s.subject_name}
                      />
                    ) : (
                      <div className="h-12 w-12 rounded bg-gray-100" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-gray-900 truncate">{s.subject_name}</p>

                    <div className="mt-2 text-sm space-y-1">
                      <div className="flex justify-between gap-3">
                        <span className="text-gray-500">Class</span>
                        <span className="text-gray-800 font-medium text-right">{s.class?.name}</span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="text-gray-500">Semester</span>
                        <span className="text-gray-800 font-medium text-right">{s.semester?.name}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Description</span>
                        <p className="text-gray-800 font-medium">{truncateWords(s.short_description, 4)}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-col gap-2">
                  <button
                    onClick={() => handleEdit(s)}
                    className="w-full text-center bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 px-3 py-2 rounded-md text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(s.id)}
                    className="w-full text-center bg-red-50 text-red-700 hover:bg-red-100 border border-red-200 px-3 py-2 rounded-md text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-4 text-center text-gray-600">No courses found</div>
        )}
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

