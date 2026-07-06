import React, { useEffect, useState } from "react";
import { FaPlus, FaEdit, FaTrash, FaSave, FaTimes } from "react-icons/fa";

const API_URL = "http://localhost:8000/api/V1/news";

export default function ManageNews() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);

  const [isAdding, setIsAdding] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [formData, setFormData] = useState({ title: "", description: "" });
  const [successMessage, setSuccessMessage] = useState("");

  const truncateDescription = (text, wordLimit = 20) => {
    const words = (text || "").split(" ");
    return words.length > wordLimit
      ? words.slice(0, wordLimit).join(" ") + "..."
      : text;
  };

  const fetchNews = async (page = 1) => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}?page=${page}`);
      const data = await res.json();
      setNews(data.data || []);
      setCurrentPage(data.current_page ?? 1);
      setLastPage(data.last_page ?? 1);
    } catch (error) {
      console.error("Failed to fetch news:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      const form = new FormData();
      form.append("title", formData.title);
      form.append("description", formData.description);
      if (selectedFile) form.append("image", selectedFile);

      let res;
      if (isAdding) {
        res = await fetch(API_URL, { method: "POST", body: form });
      } else if (editingIndex !== null) {
        const newsItem = news[editingIndex];
        form.append("_method", "PUT");
        res = await fetch(`${API_URL}/${newsItem.id}`, { method: "POST", body: form });
      }

      const data = await res.json();
      if (!res.ok) {
        alert(data.message || "Error occurred!");
        return;
      }

      setSuccessMessage(isAdding ? "News added successfully!" : "News updated successfully!");
      setFormData({ title: "", description: "" });
      setSelectedFile(null);
      setIsAdding(false);
      setEditingIndex(null);
      fetchNews(currentPage);
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (error) {
      console.error(error);
      alert("An error occurred while saving news.");
    }
  };

  const handleDelete = async (index) => {
    try {
      const newsItem = news[index];
      const res = await fetch(`${API_URL}/${newsItem.id}`, { method: "DELETE" });
      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Failed to delete");
        return;
      }

      setSuccessMessage("News deleted successfully!");
      fetchNews(currentPage);
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (error) {
      console.error(error);
      alert("Error deleting news.");
    }
  };

  const handleEdit = (index) => {
    setEditingIndex(index);
    setFormData({ title: news[index].title, description: news[index].description });
    setSelectedFile(null);
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingIndex(null);
    setFormData({ title: "", description: "" });
    setSelectedFile(null);
  };

  const nextPage = () => currentPage < lastPage && fetchNews(currentPage + 1);
  const prevPage = () => currentPage > 1 && fetchNews(currentPage - 1);

  return (
    <div className="p-4 md:p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 md:mb-6 gap-4">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800">Manage News</h2>
        <button
          onClick={() => setIsAdding(true)}
          className="bg-blue-500 text-white px-3 md:px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center text-sm md:text-base"
        >
          <FaPlus className="mr-2" /> Add News
        </button>
      </div>

      {successMessage && (
        <div className="mb-4 p-2 bg-green-100 text-green-800 rounded">{successMessage}</div>
      )}

      {/* Add/Edit Form */}
      {(isAdding || editingIndex !== null) && (
        <div className="bg-white p-4 md:p-6 rounded-lg shadow-md mb-4 md:mb-6">
          <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">
            {isAdding ? "Add News" : "Edit News"}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Upload Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
              />
              {(selectedFile || (editingIndex !== null && news[editingIndex]?.image)) && (
                <img
                  src={
                    selectedFile
                      ? URL.createObjectURL(selectedFile)
                      : `http://localhost:8000/storage/${news[editingIndex].image}`
                  }
                  alt="Preview"
                  className="w-24 h-24 md:w-32 md:h-32 object-cover mt-2 rounded-md border"
                />
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="w-full p-2 border border-gray-300 rounded-md"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                className="w-full p-2 border border-gray-300 rounded-md"
              />
            </div>
          </div>

          <div className="flex justify-end mt-4 space-x-2">
            <button
              onClick={handleSave}
              className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
            >
              <FaSave className="inline mr-1" /> Save
            </button>
            <button
              onClick={handleCancel}
              className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600"
            >
              <FaTimes className="inline mr-1" /> Cancel
            </button>
          </div>
        </div>
      )}

      {/* News Table / Mobile cards */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {/* Desktop */}
        <div className="hidden md:block">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-lg font-medium text-gray-500 uppercase tracking-wider">
                    Image
                  </th>
                  <th className="px-6 py-3 text-left text-lg font-medium text-gray-500 uppercase tracking-wider">
                    Title
                  </th>
                  <th className="px-6 py-3 text-left text-lg font-medium text-gray-500 uppercase tracking-wider">
                    Description
                  </th>
                  <th className="px-6 py-3 text-left text-lg font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="bg-white divide-y divide-gray-200">
                {loading ? (
                  [...Array(6)].map((_, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="w-12 h-12 rounded bg-gray-200 animate-pulse" />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="h-4 w-40 bg-gray-200 animate-pulse rounded" />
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
                ) : (
                  news.map((item, index) => (
                    <tr key={item.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <img
                          src={
                            item.image
                              ? `http://localhost:8000/storage/${item.image}`
                              : "https://picsum.photos/50/50"
                          }
                          alt="News"
                          className="w-12 h-12 object-cover rounded"
                        />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {item.title}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {truncateDescription(item.description)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-lg font-medium">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEdit(index)}
                            className="text-center text-blue-600 hover:text-blue-900"
                          >
                            <FaEdit />
                          </button>
                          <button
                            onClick={() => handleDelete(index)}
                            className="text-red-600 hover:text-red-900"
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

        {/* Mobile */}
        <div className="md:hidden p-4">
          {loading ? (
            <div className="space-y-3">
              {[...Array(4)].map((_, index) => (
                <div key={index} className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
                  <div className="w-full h-44 bg-gray-100 flex items-center justify-center border-b">
                    <div className="w-full h-full bg-gray-200 animate-pulse" />
                  </div>
                  <div className="p-3">
                    <div className="h-4 w-3/4 bg-gray-200 animate-pulse rounded" />
                    <div className="mt-2 h-3 w-full bg-gray-200 animate-pulse rounded" />
                    <div className="mt-3 flex flex-col gap-2">
                      <div className="w-full h-10 rounded-md bg-blue-200 animate-pulse" />
                      <div className="w-full h-10 rounded-md bg-red-200 animate-pulse" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : news.length ? (
            <div className="space-y-3">
              {news.map((item, index) => (
                <div key={item.id} className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
                  <div className="w-full h-44 bg-gray-100 flex items-center justify-center border-b">
                    <img
                      src={
                        item.image
                          ? `http://localhost:8000/storage/${item.image}`
                          : "https://picsum.photos/400/200"
                      }
                      alt="News"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-3">
                    <p className="font-semibold text-gray-900 truncate">{item.title}</p>
                    <p className="mt-2 text-sm text-gray-600">{truncateDescription(item.description)}</p>

                    <div className="mt-3 flex flex-col gap-2">
                      <button
                        onClick={() => handleEdit(index)}
                        className="w-full bg-blue-500 text-white px-3 py-2 rounded-md hover:bg-blue-600 flex items-center justify-center gap-2"
                      >
                        <FaEdit />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(index)}
                        className="w-full bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-600 flex items-center justify-center gap-2"
                      >
                        <FaTrash />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-4 text-center text-gray-600">No news found</div>
          )}
        </div>
      </div>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 mt-4">
        <button
          onClick={prevPage}
          disabled={currentPage === 1}
          className="w-full sm:w-auto px-3 py-1 bg-gray-300 rounded hover:bg-gray-400 disabled:opacity-50"
        >
          Prev
        </button>
        <span className="px-3 py-1 text-center sm:text-left bg-gray-50 border border-gray-200 rounded sm:rounded-none">
          {currentPage} / {lastPage}
        </span>
        <button
          onClick={nextPage}
          disabled={currentPage === lastPage}
          className="w-full sm:w-auto px-3 py-1 bg-gray-300 rounded hover:bg-gray-400 disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}

