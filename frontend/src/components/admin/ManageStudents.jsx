import { useEffect, useState } from "react";

const API_URL = "http://localhost:8000/api/V1/top-students";
const CLASSES_API = "http://localhost:8000/api/V1/classes";
const DEPT_API = "http://localhost:8000/api/V1/departments";

export default function ManageTopStudents() {
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [previewImage, setPreviewImage] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ current_page: 1, last_page: 1 });
  const [form, setForm] = useState({
    name: "",
    classes_id: "",
    department_id: "",
    image: null,
  });

  /* ================= FETCH DATA ================= */
  const fetchStudents = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}?page=${page}&search=${search}`);
      const data = await res.json();
      const studentsData = data.data || data;
      const meta = data.meta || { current_page: 1, last_page: 1 };

      setStudents(studentsData);
      setPagination({
        current_page: meta.current_page,
        last_page: meta.last_page,
      });
    } catch (err) {
      console.error(err);
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchClasses = async () => {
    const res = await fetch(CLASSES_API);
    const data = await res.json();
    setClasses(Array.isArray(data) ? data : data.data);
  };

  const fetchDepartments = async () => {
    const res = await fetch(DEPT_API);
    const data = await res.json();
    setDepartments(data.data || []);
  };

  useEffect(() => {
    fetchClasses();
    fetchDepartments();
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [page, search]);

  /* ================= FORM HANDLERS ================= */
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image" && files && files[0]) {
      setPreviewImage(URL.createObjectURL(files[0]));
      setSelectedFile(files[0]);
    }

    setForm({
      ...form,
      [name]: files ? files[0] : value,
    });
  };

  const resetForm = () => {
    setForm({ name: "", classes_id: "", department_id: "", image: null });
    setEditingId(null);
    setError("");
    setPreviewImage("");
    setSelectedFile(null);

    const fileInput = document.querySelector('input[name="image"]');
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
    if (editingId) {
      url = `${API_URL}/${editingId}`;
      formData.append("_method", "PUT");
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

      setMessage(editingId ? "Student updated successfully ✅" : "Student added successfully ✅");
      resetForm();
      setPage(1);
      fetchStudents();

      setTimeout(() => setMessage(""), 3000);
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  /* ================= EDIT ================= */
  const handleEdit = (student) => {
    setEditingId(student.id);
    setForm({
      name: student.name,
      classes_id: student.class?.id || "",
      department_id: student.department?.id || "",
      image: null,
    });
    setPreviewImage(student.image || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* ================= DELETE ================= */
  const handleDelete = async (id) => {
    if (!confirm("Delete this student?")) return;
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });

    setMessage("Student deleted successfully 🗑");
    fetchStudents();
    setTimeout(() => setMessage(""), 3000);
  };

  /* ================= UI ================= */
  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 md:mb-8">Manage Top Students</h1>

    

      {/* ===== SEARCH ===== */}
      <input
        type="text"
        placeholder="Search top students..."
        value={search}
        onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        className="border p-2 mb-4 w-full rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      {/* ===== FORM ===== */}
      <div className="mt-6 md:mt-8 bg-white mb-8 md:mb-10 p-4 md:p-6 rounded-lg shadow-lg border border-gray-200">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
            <select
              name="classes_id"
              value={form.classes_id}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
              required
            >
              <option value="">Select Class</option>
              {classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
            <select
              name="department_id"
              value={form.department_id}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
              required
            >
              <option value="">Select Department</option>
              {departments.map((d) => <option key={d.id} value={d.id}>{d.title}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Upload Image</label>
            <div className="mt-1 flex items-center">
              <label
                htmlFor="image-upload"
                className="cursor-pointer bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-md border border-gray-300 text-sm md:text-base transition-colors"
              >
                Choose Image
              </label>
              <input
                id="image-upload"
                type="file"
                name="image"
                accept="image/*"
                className="hidden"
                onChange={handleChange}
              />
              <span className="ml-2 text-xs md:text-sm text-gray-600">{selectedFile ? selectedFile.name : 'No file chosen'}</span>
            </div>
          </div>

          {previewImage && (
            <div className="md:col-span-2 mt-2">
              <p className="text-sm text-gray-600 mb-1">Image Preview:</p>
              <img src={previewImage} alt="Preview" className="w-28 h-28 object-cover rounded border" />
            </div>
          )}

          <div className="md:col-span-2">
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors duration-300 text-sm md:text-base"
            >
              {editingId ? "Update Student" : "Add Top Student"}
            </button>
          </div>
        </form>
      </div>
  {/* ===== SUCCESS / ERROR MESSAGE ===== */}
      {message && (
        <div className="mb-4 p-3 rounded bg-green-100 text-green-800 animate-fade">
          {message}
        </div>
      )}
      {error && (
        <div className="mb-4 p-3 rounded bg-red-100 text-red-800 animate-fade">
          {error}
        </div>
      )}
      {/* ===== TABLE ===== */}
      <div className="bg-white p-4 md:p-6 rounded-lg shadow-lg border border-gray-200">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">Top Students List</h2>

        {/* Desktop table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="min-w-full table-auto border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-2 text-left text-lg font-medium text-gray-500 uppercase tracking-wider border-b">#</th>
                <th className="px-4 py-2 text-left text-lg font-medium text-gray-500 uppercase tracking-wider border-b">Name</th>
                <th className="px-4 py-2 text-left text-lg font-medium text-gray-500 uppercase tracking-wider border-b">Class</th>
                <th className="px-4 py-2 text-left text-lg font-medium text-gray-500 uppercase tracking-wider border-b">Department</th>
                <th className="px-4 py-2 text-left text-lg font-medium text-gray-500 uppercase tracking-wider border-b">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                [...Array(6)].map((_, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-4 py-3 text-xs md:text-sm text-gray-500">
                      <div className="h-3 w-10 bg-gray-200 rounded animate-pulse" />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center">
                        <div className="h-10 w-10 rounded bg-gray-200 animate-pulse" />
                        <div className="ml-2 h-4 w-24 bg-gray-200 rounded animate-pulse" />
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">
                      <div className="h-4 w-28 bg-gray-200 rounded animate-pulse" />
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">
                      <div className="h-4 w-32 bg-gray-200 rounded animate-pulse" />
                    </td>
                    <td className="px-4 py-3 flex space-x-2">
                      <div className="h-4 w-16 bg-blue-200 rounded animate-pulse" />
                      <div className="h-4 w-16 bg-red-200 rounded animate-pulse" />
                    </td>
                  </tr>
                ))
              ) : students.length ? (
                students.map((student, index) => (
                  <tr key={student.id} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-4 py-3 text-xs md:text-sm text-gray-500">{index + 1 + (page - 1) * 10}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center">
                        <img className="h-10 w-10 rounded object-cover" src={student.image} alt={student.name} />
                        <span className="ml-2 text-sm md:text-base">{student.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">{student.class?.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-500">{student.department?.title}</td>
                    <td className="px-4 py-3 flex space-x-2">
                      <button onClick={() => handleEdit(student)} className="text-blue-600 hover:text-blue-900">Edit</button>
                      <button onClick={() => handleDelete(student.id)} className="text-red-600 hover:text-red-900">Delete</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="p-4 text-center">No students found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile card list */}
        <div className="md:hidden">
          {loading ? (
            <div className="p-4 text-center text-gray-600">Loading...</div>
          ) : students.length ? (
            <div className="space-y-3">
              {students.map((student, index) => (
                <div key={student.id} className="border border-gray-200 rounded-lg p-3 bg-white shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0">
                      <img
                        className="h-12 w-12 rounded object-cover bg-gray-100"
                        src={student.image}
                        alt={student.name}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-gray-900 truncate">{student.name}</p>
                        <span className="text-xs text-gray-500">#{index + 1 + (page - 1) * 10}</span>
                      </div>

                      <div className="mt-2 space-y-1 text-sm">
                        <div className="flex justify-between gap-3">
                          <span className="text-gray-500">Class</span>
                          <span className="text-gray-800 font-medium text-right">{student.class?.name}</span>
                        </div>
                        <div className="flex justify-between gap-3">
                          <span className="text-gray-500">Department</span>
                          <span className="text-gray-800 font-medium text-right">{student.department?.title}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-col gap-2">
                    <button
                      onClick={() => handleEdit(student)}
                      className="w-full text-center bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 px-3 py-2 rounded-md text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(student.id)}
                      className="w-full text-center bg-red-50 text-red-700 hover:bg-red-100 border border-red-200 px-3 py-2 rounded-md text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-4 text-center text-gray-600">No students found</div>
          )}
        </div>
      </div>


      {/* ===== PAGINATION ===== */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 mt-4">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="w-full sm:w-auto px-4 py-2 bg-gray-200 rounded disabled:opacity-50 hover:bg-gray-300 transition"
        >
          Prev
        </button>
        <span className="px-4 py-2 text-center sm:text-left bg-gray-50 border border-gray-200 rounded sm:rounded-none">
          Page {pagination.current_page} of {pagination.last_page}
        </span>
        <button
          disabled={page === pagination.last_page}
          onClick={() => setPage(page + 1)}
          className="w-full sm:w-auto px-4 py-2 bg-gray-200 rounded disabled:opacity-50 hover:bg-gray-300 transition"
        >
          Next
        </button>
      </div>

    </div>
  );
}
