import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus, FaEdit, FaTrash, FaCloudUploadAlt, FaTimes } from "react-icons/fa";

const API_URL = "http://localhost:8000/api/V1/finalyearprojects";
const DEPT_API = "http://localhost:8000/api/V1/departments";

const rowAnim = { hidden: { opacity: 0, y: -6 }, visible: { opacity: 1, y: 0 } };
const modalAnim = { hidden: { opacity: 0, scale: 0.96 }, visible: { opacity: 1, scale: 1 } };

function truncateWords(text, numWords) {
  const words = (text || "").split(" ");
  if (words.length <= numWords) return text;
  return words.slice(0, numWords).join(" ") + "...";
}

export default function ReviewProjectsTable() {
  const [projects, setProjects] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const initialForm = {
    id: null,
    title: "",
    students_names: "",
    description: "",
    project_year: "",
    department_id: "",
    image_url: null, // File or null
    old_image: null, // string URL for preview of existing image
  };

  const [form, setForm] = useState(initialForm);
  const [previewImage, setPreviewImage] = useState(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);

  useEffect(() => {
    fetchInitial();
  }, []);

  async function fetchInitial() {
    setLoading(true);
    try {
      const [pRes, dRes] = await Promise.all([fetch(API_URL), fetch(DEPT_API)]);
      const pJson = await pRes.json();
      const dJson = await dRes.json();
      setProjects(pJson.data || []);
      setDepartments(dJson.data || []);
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to load data.");
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setForm(initialForm);
    setPreviewImage(null);
  }

  function handleInput(e) {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  }

  function handleFileChange(e) {
    const file = e.target.files[0] || null;
    setForm((s) => ({ ...s, image_url: file }));
    setPreviewImage(file ? URL.createObjectURL(file) : null);
  }

  // Open Add modal
  function openAdd() {
    resetForm();
    setIsAddOpen(true);
  }

  // Open Edit modal with project data
  function openEdit(project) {
    setForm({
      id: project.id,
      title: project.title || "",
      students_names: project.students_names || "",
      description: project.description || "",
      project_year: project.project_year || "",
      department_id: project.department_id || "",
      image_url: null, // new file will replace
      old_image: project.image_url || null,
    });
    setPreviewImage(project.image_url || null);
    setIsEditOpen(true);
  }

  // POST create
  async function handleAdd(e) {
    e.preventDefault();
    setSaving(true);
    setErrorMsg("");
    try {
      const fd = new FormData();
      fd.append("title", form.title);
      fd.append("students_names", form.students_names);
      fd.append("description", form.description);
      fd.append("project_year", form.project_year);
      fd.append("department_id", form.department_id);
      if (form.image_url) fd.append("image_url", form.image_url);

      const res = await fetch(API_URL, { method: "POST", body: fd });
      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "Unknown error" }));
        throw err;
      }
      await fetchInitial();
      setIsAddOpen(false);
      resetForm();
      setErrorMsg("Project added Successfully!");
      setTimeout(()=> setErrorMsg(""), 3000)
    } catch (err) {
      console.error(err);
      setErrorMsg(err?.error || JSON.stringify(err));
    } finally {
      setSaving(false);
    }
  }

  // PUT update (via FormData + _method=PUT)
  async function handleUpdate(e) {
    e.preventDefault();
    if (!form.id) return;
    setSaving(true);
    setErrorMsg("");
    try {
      const fd = new FormData();
      fd.append("title", form.title);
      fd.append("students_names", form.students_names);
      fd.append("description", form.description);
      fd.append("project_year", form.project_year);
      fd.append("department_id", form.department_id);

      // If user selected a new file, append it. Otherwise do not append file.
      if (form.image_url) fd.append("image_url", form.image_url);

      // For Laravel: use _method=PUT
      fd.append("_method", "PUT");

      const res = await fetch(`${API_URL}/${form.id}`, { method: "POST", body: fd });
      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "Unknown error" }));
        throw err;
      }
      await fetchInitial();
      setIsEditOpen(false);
      resetForm();
      setErrorMsg("Project Updated!");
      setTimeout(() => setErrorMsg(""), 3000);
    } catch (err) {
      console.error(err);
      setErrorMsg(err?.error || JSON.stringify(err));
    } finally {
      setSaving(false);
    }
  }

  // Delete
  async function handleDelete(id) {
    if (!window.confirm("Delete this project?")) return;
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      await fetchInitial();
       setErrorMsg("Project Deleted!");
      setTimeout(() => setErrorMsg(""), 3000);
    } catch (err) {
      console.error(err);
      alert("Failed to delete project.");
    }
  }

  return (
    <div className="p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Final Year Projects</h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={openAdd}
            className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg shadow w-full sm:w-auto"
          >
            <FaPlus /> <span className="hidden sm:inline">Add Project</span>
          </button>
        </div>
      </div>


      {/* Error */}
      {errorMsg && (
        <div className="mb-4 p-3 bg-red-50 text-red-700 rounded">{errorMsg}</div>
      )}

      {/* Table / Mobile cards */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {/* Desktop table */}
        <div className="hidden md:block">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-lg font-medium text-gray-500 uppercase">Project</th>
                  <th className="px-4 py-3 text-left text-lg font-medium text-gray-500 uppercase">Students</th>
                  <th className="px-4 py-3 text-left text-lg font-medium text-gray-500 uppercase">Department</th>
                  <th className="px-4 py-3 text-left text-lg font-medium text-gray-500 uppercase">Year</th>
                  <th className="px-4 py-3 text-left text-lg font-medium text-gray-500 uppercase">Description</th>
                  <th className="px-4 py-3 text-right text-lg font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                <AnimatePresence>
                  {loading ? (
                    [...Array(6)].map((_, idx) => (
                      <motion.tr
                        key={idx}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        variants={rowAnim}
                        transition={{ duration: 0.18 }}
                        className="hover:bg-gray-50"
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-16 h-12 rounded overflow-hidden bg-gray-200 animate-pulse" />
                            <div className="h-4 w-56 bg-gray-200 animate-pulse rounded" />
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="h-4 w-52 bg-gray-200 animate-pulse rounded" />
                        </td>
                        <td className="px-4 py-3">
                          <div className="h-4 w-40 bg-gray-200 animate-pulse rounded" />
                        </td>
                        <td className="px-4 py-3">
                          <div className="h-4 w-28 bg-gray-200 animate-pulse rounded" />
                        </td>
                        <td className="px-4 py-3">
                          <div className="h-4 w-full bg-gray-200 animate-pulse rounded" />
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="inline-flex items-center gap-2">
                            <div className="h-8 w-10 bg-gray-200 animate-pulse rounded" />
                            <div className="h-8 w-10 bg-gray-200 animate-pulse rounded" />
                          </div>
                        </td>
                      </motion.tr>
                    ))
                  ) : projects.length === 0 ? (
                    <tr><td colSpan="6" className="p-6 text-center text-gray-500">No projects found.</td></tr>
                  ) : (
                    projects.map((p) => (
                      <motion.tr
                        key={p.id}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        variants={rowAnim}
                        transition={{ duration: 0.18 }}
                        className="hover:bg-gray-50"
                      >
                        <td className="px-4 py-3 flex items-center gap-3">
                          <div className="w-16 h-12 rounded overflow-hidden bg-gray-100 flex items-center justify-center border">
                            {p.image_url ? (
                              <img src={p.image_url} alt={p.title} className="w-full h-full object-cover" />
                            ) : (
                              <span className="text-xs text-gray-400">No image</span>
                            )}
                          </div>
                          <div>
                            <div className=" text-gray-900">{p.title}</div>
                          </div>
                        </td>

                        <td className="px-4 py-3 text-sm text-gray-700">{p.students_names}</td>

                        <td className="px-4 py-3 text-sm text-gray-700">{p.department?.title || "-"}</td>

                        <td className="px-4 py-3 text-sm text-gray-700">{p.project_year || "-"}</td>

                        <td className="px-4 py-3 text-sm text-gray-600">{truncateWords(p.description, 8)}</td>

                        <td className="px-4 py-3 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              onClick={() => openEdit(p)}
                              className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border rounded text-indigo-600 hover:bg-indigo-50"
                              title="Edit"
                            >
                              <FaEdit />
                            </button>

                            <button
                              onClick={() => handleDelete(p.id)}
                              className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border rounded text-red-600 hover:bg-red-50"
                              title="Delete"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden p-4">
          {loading ? (
            <div className="p-4 text-center text-gray-500">Loading projects...</div>
          ) : projects.length === 0 ? (
            <div className="p-4 text-center text-gray-500">No projects found.</div>
          ) : (
            <div className="space-y-3">
              {projects.map((p) => (
                <div key={p.id} className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
                  {/* image on top */}
                  <div className="w-full h-40 bg-gray-100 flex items-center justify-center border-b">
                    {p.image_url ? (
                      <img src={p.image_url} alt={p.title} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-xs text-gray-400">No image</span>
                    )}
                  </div>

                  <div className="p-3">
                    <p className="font-semibold text-gray-900 truncate">{p.title}</p>

                    <div className="mt-2 text-sm space-y-2">
                      <div className="flex justify-between gap-3">
                        <span className="text-gray-500">Students</span>
                        <span className="text-gray-800 font-medium text-right">{p.students_names}</span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="text-gray-500">Department</span>
                        <span className="text-gray-800 font-medium text-right">{p.department?.title || "-"}</span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="text-gray-500">Year</span>
                        <span className="text-gray-800 font-medium text-right">{p.project_year || "-"}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Description</span>
                        <p className="text-gray-700 font-medium">{truncateWords(p.description, 8)}</p>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-col gap-2">
                      <button
                        onClick={() => openEdit(p)}
                        className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
                      >
                        <FaEdit />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-md bg-red-600 text-white hover:bg-red-700"
                      >
                        <FaTrash />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>


      {/* Add Modal */}
      <AnimatePresence>
        {isAddOpen && (
          <motion.div
            key="add-modal"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={modalAnim}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="absolute inset-0 bg-black opacity-40" onClick={() => setIsAddOpen(false)} />

            <motion.div
              variants={modalAnim}
              className="relative bg-white rounded-lg shadow-xl w-full max-w-2xl p-6 z-20"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Add Final Year Project</h3>
                <button className="p-2 rounded hover:bg-gray-100" onClick={() => setIsAddOpen(false)}>
                  <FaTimes />
                </button>
              </div>

              <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  name="title"
                  value={form.title}
                  onChange={handleInput}
                  placeholder="Project title"
                  className="border p-2 rounded"
                  required
                />
                <input
                  name="students_names"
                  value={form.students_names}
                  onChange={handleInput}
                  placeholder="Student names (comma separated)"
                  className="border p-2 rounded"
                  required
                />
                <input
                  name="project_year"
                  type="number"
                  value={form.project_year}
                  onChange={handleInput}
                  placeholder="Project year"
                  className="border p-2 rounded"
                />
                <select
                  name="department_id"
                  value={form.department_id}
                  onChange={handleInput}
                  className="border p-2 rounded"
                  required
                >
                  <option value="">Select department</option>
                  {departments.map((d) => (
                    <option key={d.id} value={d.id}>{d.title}</option>
                  ))}
                </select>

                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-600 mb-1">Description</label>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleInput}
                    rows="4"
                    className="border p-2 rounded w-full"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded border cursor-pointer">
                    <FaCloudUploadAlt />
                    <span className="text-sm">Upload image</span>
                    <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                  </label>
                  {previewImage && (
                    <div className="w-20 h-20 rounded overflow-hidden border">
                      <img src={previewImage} alt="preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>

                <div className="md:col-span-2 flex justify-end gap-3 mt-2">
                  <button type="button" onClick={() => { setIsAddOpen(false); resetForm(); }} className="px-4 py-2 rounded bg-gray-100">Cancel</button>
                  <button type="submit" disabled={saving} className="px-4 py-2 rounded bg-indigo-600 text-white">{saving ? "Saving..." : "Save Project"}</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit Modal */}
      <AnimatePresence>
        {isEditOpen && (
          <motion.div
            key="edit-modal"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={modalAnim}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="absolute inset-0 bg-black opacity-40" onClick={() => { setIsEditOpen(false); resetForm(); }} />

            <motion.div variants={modalAnim} className="relative bg-white rounded-lg shadow-xl w-full max-w-2xl p-6 z-20">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Edit Project</h3>
                <button className="p-2 rounded hover:bg-gray-100" onClick={() => { setIsEditOpen(false); resetForm(); }}>
                  <FaTimes />
                </button>
              </div>

              <form onSubmit={handleUpdate} className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  name="title"
                  value={form.title}
                  onChange={handleInput}
                  placeholder="Project title"
                  className="border p-2 rounded"
                  required
                />
                <input
                  name="students_names"
                  value={form.students_names}
                  onChange={handleInput}
                  placeholder="Student names (comma separated)"
                  className="border p-2 rounded"
                  required
                />
                <input
                  name="project_year"
                  type="number"
                  value={form.project_year}
                  onChange={handleInput}
                  placeholder="Project year"
                  className="border p-2 rounded"
                />
                <select
                  name="department_id"
                  value={form.department_id}
                  onChange={handleInput}
                  className="border p-2 rounded"
                  required
                >
                  <option value="">Select department</option>
                  {departments.map((d) => (
                    <option key={d.id} value={d.id}>{d.title}</option>
                  ))}
                </select>

                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-600 mb-1">Description</label>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleInput}
                    rows="4"
                    className="border p-2 rounded w-full"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded border cursor-pointer">
                    <FaCloudUploadAlt />
                    <span className="text-sm">Replace image</span>
                    <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                  </label>

                  {/* show current or preview */}
                  {previewImage ? (
                    <div className="w-20 h-20 rounded overflow-hidden border">
                      <img src={previewImage} alt="preview" className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div className="w-20 h-20 rounded overflow-hidden border flex items-center justify-center text-xs text-gray-400">
                      No image
                    </div>
                  )}
                </div>

                <div className="md:col-span-2 flex justify-end gap-3 mt-2">
                  <button type="button" onClick={() => { setIsEditOpen(false); resetForm(); }} className="px-4 py-2 rounded bg-gray-100">Cancel</button>
                  <button type="submit" disabled={saving} className="px-4 py-2 rounded bg-indigo-600 text-white">{saving ? "Updating..." : "Update Project"}</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
