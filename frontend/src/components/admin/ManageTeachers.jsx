import { useEffect, useRef, useState } from "react";

const TEACHER_API = "http://localhost:8000/api/V1/teachers";
const DEPT_API = "http://localhost:8000/api/V1/departments";

export default function ManageTeachers() {
  // DATA
  const [teachers, setTeachers] = useState([]);
  const [departments, setDepartments] = useState([]);
const fileInputRef = useRef(null);

  // FORM
  const [form, setForm] = useState({
    name: "",
    shortInfo: "",
    department_id: "",
  });

  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  // UI STATES
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  // SEARCH & PAGINATION
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);

  // MESSAGE
  const [statusMsg, setStatusMsg] = useState(null);

  /* ------------------ FETCH TEACHERS ------------------ */
  const fetchTeachers = async (page = 1, keyword = search) => {
    setLoading(true);
    try {
      const res = await fetch(
        `${TEACHER_API}?page=${page}&search=${keyword}`
      );
      const data = await res.json();

      setTeachers(data.data);
      setCurrentPage(data.meta.current_page);
      setLastPage(data.meta.last_page);
    } catch {
      showMessage("error", "Failed to load teachers");
    }
    setLoading(false);
  };

  /* ------------------ FETCH DEPARTMENTS ------------------ */
  const fetchDepartments = async () => {
    const res = await fetch(DEPT_API);
    const data = await res.json();
    setDepartments(data.data ?? data);
  };

  useEffect(() => {
    fetchTeachers();
    fetchDepartments();
  }, []);

  /* ------------------ HELPERS ------------------ */
  const showMessage = (type, text) => {
    setStatusMsg({ type, text });
    setTimeout(() => setStatusMsg(null), 3000);
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);
    setImagePreview(file ? URL.createObjectURL(file) : null);
  };

  const resetForm = () => {
  setForm({ name: "", shortInfo: "", department_id: "" });
  setSelectedFile(null);
  setImagePreview(null);
  if (fileInputRef.current) {
    fileInputRef.current.value = null; // <-- clear file input
  }
  setIsEditing(false);
  setEditingId(null);
};


  /* ------------------ ADD / UPDATE ------------------ */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("shortInfo", form.shortInfo);
    formData.append("department_id", form.department_id);
    if (selectedFile) formData.append("image", selectedFile);

    try {
      let res;
      if (isEditing) {
        res = await fetch(`${TEACHER_API}/${editingId}?_method=PUT`, {
          method: "POST",
          body: formData,
        });
      } else {
        res = await fetch(TEACHER_API, {
          method: "POST",
          body: formData,
        });
      }

      if (!res.ok) throw new Error();

      showMessage(
        "success",
        isEditing ? "Teacher updated successfully" : "Teacher added successfully"
      );

      resetForm();
      fetchTeachers(currentPage);
    } catch {
      showMessage("error", "Operation failed");
    }
  };

  /* ------------------ EDIT ------------------ */
  const handleEdit = (teacher) => {
    setIsEditing(true);
    setEditingId(teacher.id);
    setForm({
      name: teacher.name,
      shortInfo: teacher.shortInfo,
      department_id: teacher.department_id,
    });

    setImagePreview(
      teacher.image
        ? `http://localhost:8000/storage/${teacher.image}`
        : null
    );
    setSelectedFile(null);
  };

  /* ------------------ DELETE ------------------ */
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this teacher?")) return;

    try {
      await fetch(`${TEACHER_API}/${id}`, { method: "DELETE" });
      showMessage("success", "Teacher deleted");
      fetchTeachers(currentPage);
    } catch {
      showMessage("error", "Delete failed");
    }
  };

  /* ------------------ PAGINATION ------------------ */
  const renderPagination = () => (
    <div className="flex justify-center gap-2 mt-6">
      <button
        disabled={currentPage === 1}
        onClick={() => fetchTeachers(currentPage - 1)}
        className="px-3 py-1 border rounded disabled:opacity-50"
      >
        Prev
      </button>

      {[...Array(lastPage)].map((_, i) => (
        <button
          key={i}
          onClick={() => fetchTeachers(i + 1)}
          className={`px-3 py-1 border rounded ${
            currentPage === i + 1
              ? "bg-indigo-500 text-white"
              : ""
          }`}
        >
          {i + 1}
        </button>
      ))}

      <button
        disabled={currentPage === lastPage}
        onClick={() => fetchTeachers(currentPage + 1)}
        className="px-3 py-1 border rounded disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-3xl font-bold mb-6">Manage Teachers</h1>

   
      {/* FORM */}
      <div className="bg-white p-4 rounded shadow mb-8">
        <h2 className="text-xl font-bold mb-4">
          {isEditing ? "Edit Teacher" : "Add Teacher"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
          encType="multipart/form-data"
        >
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Name"
            className="border p-2 rounded"
            required
          />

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

          <textarea
            name="shortInfo"
            value={form.shortInfo}
            onChange={handleChange}
            placeholder="Short Info"
            rows="3"
            className="border p-2 rounded md:col-span-2"
          />

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="border p-2 rounded w-full file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
          />

          {imagePreview && (
            <img
              src={imagePreview}
              className="w-20 h-20 rounded-full object-cover"
            />
          )}

          <div className="md:col-span-2 flex gap-2">
            <button className="bg-indigo-600 text-white px-4 py-2 rounded">
              {isEditing ? "Update" : "Add"}
            </button>
            {isEditing && (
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
      </div>

      {/* SEARCH */}
      <input
        placeholder="Search teachers..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          fetchTeachers(1, e.target.value);
        }}
        className="border px-3 py-2 rounded mb-4 w-full md:w-64"
      />
   {/* MESSAGE */}
      {statusMsg && (
        <div
          className={`mb-4 p-3 rounded ${
            statusMsg.type === "success"
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {statusMsg.text}
        </div>
      )}

      {/* TABLE / Mobile cards */}
      <div className="bg-white p-4 sm:p-6 rounded-lg shadow-lg">
        {/* Desktop */}
        <div className="hidden md:block overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gradient-to-r from-indigo-50 to-purple-50">
              <tr>
                <th className="px-6 py-3 text-left text-lg font-semibold text-gray-600 uppercase tracking-wider">Image</th>
                <th className="px-6 py-3 text-left text-lg font-semibold text-gray-600 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-lg font-semibold text-gray-600 uppercase tracking-wider">Department</th>
                <th className="px-6 py-3 text-left text-lg font-semibold text-gray-600 uppercase tracking-wider">Short Info</th>
                <th className="px-6 py-3 text-left text-lg font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading
                ? [...Array(6)].map((_, index) => (
                    <tr
                      key={index}
                      className={`${index % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-indigo-50 transition-colors duration-200`}

                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="w-12 h-12 rounded-full bg-gray-200 animate-pulse" />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="h-4 w-32 bg-gray-200 animate-pulse rounded" />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="h-4 w-28 bg-gray-200 animate-pulse rounded" />
                      </td>
                      <td className="px-6 py-4">
                        <div className="h-4 w-full max-w-xs bg-gray-200 animate-pulse rounded" />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex space-x-2">
                          <div className="w-10 h-7 rounded bg-gray-200 animate-pulse" />
                          <div className="w-10 h-7 rounded bg-gray-200 animate-pulse" />
                        </div>
                      </td>
                    </tr>
                  ))
                : teachers.map((t, index) => (
                    <tr
                      key={t.id}
                      className={`${index % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-indigo-50 transition-colors duration-200`}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <img
                          src={
                            t.image
                              ? `http://localhost:8000/storage/${t.image}`
                              : "https://via.placeholder.com/50"
                          }
                          className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
                          alt={t.name}
                        />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{t.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{t.department?.title}</td>
                      <td
                        className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate"
                        title={t.shortInfo}
                      >
                        {t.shortInfo}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEdit(t)}
                            className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                          >
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                              />
                            </svg>
                          </button>
                          <button
                            onClick={() => handleDelete(t.id)}
                            className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors duration-200"
                          >
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden">
          {loading ? (
            <div className="space-y-3">
              {[...Array(4)].map((_, index) => (
                <div
                  key={index}
                  className="rounded-xl border overflow-hidden bg-white shadow-sm"
                >
                  <div className="w-full h-36 bg-gray-100 flex items-center justify-center border-b">
                    <div className="w-full h-full bg-gray-200 animate-pulse" />
                  </div>
                  <div className="p-3">
                    <div className="h-4 w-3/4 bg-gray-200 animate-pulse rounded" />
                    <div className="mt-2 text-sm space-y-2">
                      <div className="flex justify-between gap-3">
                        <div className="h-3 w-24 bg-gray-200 animate-pulse rounded" />
                        <div className="h-3 w-24 bg-gray-200 animate-pulse rounded" />
                      </div>
                      <div>
                        <div className="h-3 w-28 bg-gray-200 animate-pulse rounded" />
                        <div className="mt-2 h-3 w-11/12 bg-gray-200 animate-pulse rounded" />
                      </div>
                    </div>

                    <div className="mt-3 flex flex-col gap-2">
                      <div className="w-full h-10 rounded-md bg-indigo-200 animate-pulse" />
                      <div className="w-full h-10 rounded-md bg-red-200 animate-pulse" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : teachers.length ? (
            <div className="space-y-3">
              {teachers.map((t, index) => (
                <div
                  key={t.id}
                  className={`rounded-xl border overflow-hidden bg-white shadow-sm ${index % 2 === 0 ? "" : ""}`}
                >
                  <div className="w-full h-36 bg-gray-100 flex items-center justify-center border-b">
                    <img
                      src={
                        t.image
                          ? `http://localhost:8000/storage/${t.image}`
                          : "https://via.placeholder.com/120"
                      }
                      className="w-full h-full object-cover"
                      alt={t.name}
                    />
                  </div>
                  <div className="p-3">
                    <p className="font-semibold text-gray-900 truncate">{t.name}</p>
                    <div className="mt-2 text-sm space-y-1">
                      <div className="flex justify-between gap-3">
                        <span className="text-gray-500">Department</span>
                        <span className="text-gray-800 font-medium text-right">
                          {t.department?.title}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Short Info</span>
                        <p className="text-gray-700 font-medium line-clamp-2">{t.shortInfo}</p>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-col gap-2">
                      <button
                        onClick={() => handleEdit(t)}
                        className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
                      >
                        <span className="text-sm">Edit</span>
                      </button>
                      <button
                        onClick={() => handleDelete(t.id)}
                        className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-md bg-red-600 text-white hover:bg-red-700"
                      >
                        <span className="text-sm">Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-4 text-center text-gray-600">No teachers found</div>
          )}
        </div>

        {renderPagination()}
      </div>

    </div>
  );
}

