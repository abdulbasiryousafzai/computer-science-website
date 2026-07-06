import React, { useEffect, useState } from "react";
import { FaPlus, FaFilePdf } from "react-icons/fa";

const API = "http://localhost:8000/api/V1";

export default function ManageResults() {
  /* ================= STATES ================= */
  const [results, setResults] = useState([]);
  const [classes, setClasses] = useState([]);
  const [semesters, setSemesters] = useState([]);
  const [subjects, setSubjects] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    classes_id: "",
    semester_id: "",
    subject_id: "",
    result_file: null,
  });

  /* ================= HELPERS ================= */
  const normalize = (res) =>
    Array.isArray(res?.data) ? res.data : Array.isArray(res) ? res : [];

  /* ================= FETCH DATA ================= */
  useEffect(() => {
    fetch(`${API}/classes`)
      .then((res) => res.json())
      .then((data) => setClasses(normalize(data)))
      .catch(() => setClasses([]));

    fetch(`${API}/semesters`)
      .then((res) => res.json())
      .then((data) => setSemesters(normalize(data)))
      .catch(() => setSemesters([]));

    fetch(`${API}/subjects`)
      .then((res) => res.json())
      .then((data) => setSubjects(normalize(data)))
      .catch(() => setSubjects([]));

    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API}/results`);
      const data = await res.json();
      setResults(normalize(data));
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  /* ================= HANDLERS ================= */
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, result_file: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.result_file) return alert("Please select a PDF file.");

    const fd = new FormData();
    fd.append("classes_id", formData.classes_id);
    fd.append("semester_id", formData.semester_id);
    fd.append("subject_id", formData.subject_id);
    fd.append("result_file", formData.result_file);

    setLoading(true);
    try {
      const res = await fetch(`${API}/results`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: fd
      });
      if (!res.ok) {
        const err = await res.json();
        alert(err.message || "Failed to upload result.");
      } else {
        setShowForm(false);
        setFormData({ classes_id: "", semester_id: "", subject_id: "", result_file: null });
        fetchResults();
      }
    } catch (error) {
      alert("Failed to upload result.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this result?")) return;
    try {
      const res = await fetch(`${API}/results/${id}`, { method: "DELETE" });
      if (res.ok) fetchResults();
      else alert("Failed to delete result.");
    } catch {
      alert("Failed to delete result.");
    }
  };

  /* ================= GROUP RESULTS ================= */
  const groupedResults = results.reduce((acc, r) => {
    const className = r?.classes?.name || "Unknown Class";
    const subjectName = r?.subject?.name || "General";

    acc[className] = acc[className] || {};
    acc[className][subjectName] = acc[className][subjectName] || [];
    acc[className][subjectName].push(r);

    return acc;
  }, {});

  /* ================= JSX ================= */
  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold">Manage Results</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <FaPlus /> Add Result
        </button>
      </div>

      {/* MODAL */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-full max-w-md z-50">
            <h2 className="text-xl font-bold mb-4">Upload Result</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <select
                name="classes_id"
                value={formData.classes_id}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                required
              >
                <option value="">Select Class</option>
                {Array.isArray(classes) &&
                  classes.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
              </select>

              <select
                name="semester_id"
                value={formData.semester_id}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                required
              >
                <option value="">Select Semester</option>
                {Array.isArray(semesters) &&
                  semesters.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.semester_name}
                    </option>
                  ))}
              </select>

              <select
                name="subject_id"
                value={formData.subject_id}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                required
              >
                <option value="">Select Subject</option>
                {Array.isArray(subjects) &&
                  subjects.map((sub) => (
                    <option key={sub.id} value={sub.id}>
                      {sub.subject_name}
                    </option>
                  ))}
              </select>

              <input
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="w-full border p-2 rounded"
                required
              />

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-blue-600 text-white w-full py-2 rounded"
                >
                  {loading ? "Uploading..." : "Save"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="bg-gray-500 text-white w-full py-2 rounded"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* RESULTS */}
      {loading ? (
        <div className="space-y-4">
          {[...Array(2)].map((_, idx) => (
            <div key={idx} className="bg-white p-6 rounded shadow mb-6">
              <div className="h-6 w-48 bg-gray-200 rounded animate-pulse mb-4" />
              <div className="border-l-4 border-blue-500 pl-4 mb-4">
                <div className="h-5 w-56 bg-gray-200 rounded animate-pulse mb-3" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[...Array(3)].map((__, j) => (
                    <div key={j} className="bg-gray-50 p-4 rounded relative">
                      <div className="absolute top-2 right-2 h-4 w-4 bg-gray-200 rounded animate-pulse" />
                      <div className="h-4 w-3/4 bg-gray-200 rounded animate-pulse mb-2" />
                      <div className="h-3 w-2/3 bg-gray-200 rounded animate-pulse mb-3" />
                      <div className="h-3 w-28 bg-gray-200 rounded animate-pulse" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          {Object.keys(groupedResults).length === 0 && (
            <p className="text-gray-500">No results available.</p>
          )}
        </>
      )}


      {Object.keys(groupedResults).map((className) => (
        <div key={className} className="bg-white p-6 rounded shadow mb-6">
          <h2 className="text-2xl font-bold mb-4">{className}</h2>

          {Object.keys(groupedResults[className]).map((subjectName) => (
            <div key={subjectName} className="border-l-4 border-blue-500 pl-4 mb-4">
              <h3 className="font-semibold mb-3">{subjectName}</h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {groupedResults[className][subjectName].map((r) => (
                  <div key={r.id} className="bg-gray-50 p-4 rounded relative">
                    <button
                      onClick={() => handleDelete(r.id)}
                      className="absolute top-2 right-2 text-red-500"
                    >
                      ✕
                    </button>

                    <div className="flex items-center mb-2">
                      <FaFilePdf className="text-red-500 mr-2" />
                      <span>{r.subject?.name}</span>
                    </div>

                    <p className="text-sm text-gray-600">{r.semester?.semester_name}</p>

                    <button
                      onClick={() => window.open(`${API}/results/${r.id}/view`, "_blank")}
                      className="text-blue-600 underline text-sm"
                    >
                      View PDF
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
