import React, { useEffect, useMemo, useState } from "react";
import { FaPlus, FaEdit, FaTrash, FaSave, FaTimes, FaFilePdf } from "react-icons/fa";

function formatFileName(fileName) {
  if (!fileName) return "";
  return fileName.length > 28 ? `${fileName.slice(0, 20)}...${fileName.slice(-6)}` : fileName;
}

export default function ManageDocuments() {
  const API_BASE = "http://127.0.0.1:8000/api/V1";

  const [documents, setDocuments] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);

  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const livePreviewUrl = useMemo(() => {
    if (!selectedFile) return null;
    return URL.createObjectURL(selectedFile);
  }, [selectedFile]);

  const showMessage = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(""), 2500);
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setSelectedFile(null);
    setIsEditing(false);
    setEditingId(null);
  };

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/download`, { method: "GET" });
      const text = await res.text();

      let data = null;
      try {
        data = text ? JSON.parse(text) : null;
      } catch {
        data = null;
      }

      // Laravel pagination returns: { data: [...], meta: {...}, links: [...] }
      // In case backend returns a raw array, fall back to that.
      const list = Array.isArray(data?.data) ? data.data : (Array.isArray(data) ? data : []);
      setDocuments(list);
    } catch (err) {
      console.error(err);
      showMessage("Failed to load documents");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleEdit = (doc) => {
    setIsEditing(true);
    setEditingId(doc.id);
    setTitle(doc.title || "");
    setDescription(doc.description || "");
    setSelectedFile(null);
  };

  const handleCancel = () => {
    resetForm();
    showMessage("Edit canceled.");
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Delete this document? This action cannot be undone.");
    if (!confirmed) return;

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/download/${id}`, { method: "DELETE" });
      const text = await res.text();

      let body = null;
      try {
        body = text ? JSON.parse(text) : null;
      } catch {
        body = null;
      }

      if (!res.ok) {
        throw new Error(body?.message || `Delete failed (HTTP ${res.status})`);
      }

      showMessage("Document deleted.");
      if (editingId === id) resetForm();
      await load();
    } catch (err) {
      console.error(err);
      showMessage("Failed to delete document");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) return alert("Please enter a title.");
    if (!description.trim()) return alert("Please enter a description.");
    if (!isEditing && !selectedFile) return alert("Please choose a PDF file.");
    if (selectedFile && selectedFile.type !== "application/pdf") return alert("Only PDF files are allowed.");

    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("description", description.trim());
    if (selectedFile) formData.append("file", selectedFile);

    setLoading(true);
    try {
      if (isEditing) {
        const res = await fetch(`${API_BASE}/download/${editingId}`, {
          method: "PUT",
          body: formData,
        });

        const text = await res.text();
        let body = null;
        try {
          body = text ? JSON.parse(text) : null;
        } catch {
          body = null;
        }

        if (!res.ok) {
          throw body?.message || body || new Error(`Update failed (HTTP ${res.status})`);
        }

        showMessage("Document updated successfully!");
      } else {
        const res = await fetch(`${API_BASE}/download`, { 
          method: "POST",
          body: formData,
        });

        const text = await res.text();
        let body = null;
        try {
          body = text ? JSON.parse(text) : null;
        } catch {
          body = null;
        }

        if (!res.ok) {
          throw new Error(
            `Create failed (HTTP ${res.status}) | ${res.statusText} | url=${API_BASE}/download | response=${typeof body === "string" ? body.slice(0, 300) : JSON.stringify(body).slice(0, 300)}`
          );
        }

        showMessage("Document added successfully!");
      }

      resetForm();
      await load();
    } catch (err) {
      console.error(err);
      showMessage(`Operation failed: ${err?.message || "Unknown error"}`);
    } finally {
      setLoading(false);
    }
  };

  const currentDoc = useMemo(() => {
    if (!isEditing || !editingId) return null;
    return documents.find((d) => d.id === editingId) || null;
  }, [documents, isEditing, editingId]);

  return (
    <div className="p-4 md:p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 md:mb-6 gap-3">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800">Manage Documents</h2>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={loading}
            onClick={() => {
              resetForm();
              showMessage("");
            }}
            className="bg-gray-100 text-gray-700 px-3 md:px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-200 transition-colors text-sm md:text-base disabled:opacity-60"
          >
            Clear
          </button>
        </div>
      </div>

      {message && <div className="mb-4 p-3 bg-green-100 text-green-800 rounded">{message}</div>}

      <form onSubmit={handleSubmit} className="bg-white p-4 md:p-6 rounded-lg shadow-md mb-5 md:mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md"
              placeholder="Enter document title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Choose PDF</label>
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
              className="w-full p-2 border border-gray-300 rounded-md"
            />

            {isEditing && !selectedFile && editingId && (
              <p className="mt-2 text-xs text-gray-500">Tip: Leave PDF empty to keep the current file.</p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full p-2 border border-gray-300 rounded-md"
              placeholder="Enter document description"
            />
          </div>
        </div>

        <div className="mt-3">
          {selectedFile ? (
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <FaFilePdf className="text-red-600" />
              <span className="font-medium">Selected:</span>
              <span>{formatFileName(selectedFile.name)}</span>
            </div>
          ) : (
            isEditing && currentDoc?.file && (
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <FaFilePdf className="text-red-600" />
                <span className="font-medium">Current:</span>
                <span>{formatFileName(String(currentDoc.file).split("/").pop() || "current.pdf")}</span>
              </div>
            )
          )}
          {livePreviewUrl && null}
        </div>

        <div className="flex justify-end mt-4 gap-2">
          {isEditing ? (
            <>
              <button
                type="submit"
                disabled={loading}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2 disabled:opacity-60"
              >
                <FaSave /> Update
              </button>
              <button
                type="button"
                onClick={handleCancel}
                disabled={loading}
                className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 flex items-center gap-2 disabled:opacity-60"
              >
                <FaTimes /> Cancel
              </button>
            </>
          ) : (
            <button
              type="submit"
              disabled={loading}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center gap-2 disabled:opacity-60"
            >
              <FaPlus /> Add Document
            </button>
          )}
        </div>
      </form>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Title</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Description</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">View PDF</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {loading && documents.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-10 text-center text-gray-500">
                    Loading...
                  </td>
                </tr>
              ) : documents.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-10 text-center text-gray-500">
                    No documents yet. Add a PDF above.
                  </td>
                </tr>
              ) : (
                documents.map((doc) => (
                  <tr key={doc.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{doc.title}</td>
                    <td className="px-6 py-4 text-sm text-gray-600 max-w-[420px]">{doc.description}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <a
                        href={doc.file}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-blue-600 hover:underline"
                      >
                        <FaFilePdf className="text-red-600" />
                        View PDF
                      </a>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleEdit(doc)}
                          disabled={loading}
                          className="text-blue-600 hover:text-blue-900 disabled:opacity-60"
                          aria-label="Update document"
                        >
                          <FaEdit />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(doc.id)}
                          disabled={loading}
                          className="text-red-600 hover:text-red-900 disabled:opacity-60"
                          aria-label="Delete document"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

