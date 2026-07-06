import React, { useState, useEffect } from "react";
import { FaPlus, FaEdit, FaTrash, FaSave, FaTimes } from "react-icons/fa";

const API_URL = "http://localhost:8000/api/V1/departments";

const truncateWords = (text, numWords) => {
  const words = text.split(" ");
  if (words.length <= numWords) return text;
  return words.slice(0, numWords).join(" ") + "...";
};

export default function ManageDepartments() {
  const [departmentsList, setDepartmentsList] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [msg, setMsg] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    detailedDescription: "",
    imageUrl: "",
  });

  // Fetch departments on component mount
  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setDepartmentsList(data.data || []); // Laravel resources return {data: [...]}
    } catch (error) {
      console.error("Error fetching departments:", error);
    }
  };

  const handleAdd = () => {
    setIsAdding(true);
    setEditingIndex(null);
    setFormData({
      title: "",
      description: "",
      detailedDescription: "",
      imageUrl: "",
    });
    setSelectedFile(null);
  };  

  const handleEdit = (index) => {
    setEditingIndex(index);
    const dept = departmentsList[index];
    setFormData({
      title: dept.title,
      description: dept.description,
      detailedDescription: dept.detailedDescription,
      imageUrl: dept.image_url || "",
    });
    setSelectedFile(null);
    setIsAdding(false);
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingIndex(null);
    setFormData({
      title: "",
      description: "",
      detailedDescription: "",
      imageUrl: "",
    });
    setSelectedFile(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
   
    setFormData((prev) => ({ ...prev, [name]: value }));
   
  };

  const handleSave = async () => {
    const payload = new FormData();
    payload.append("title", formData.title);
    payload.append("description", formData.description);
    payload.append("detailedDescription", formData.detailedDescription);
    if (selectedFile) {
      payload.append("image", selectedFile);
    }

    // If updating, Laravel expects PUT method
    if (editingIndex !== null) {
      const deptId = departmentsList[editingIndex].id;
      payload.append("_method", "PUT");
      try {
        const response = await fetch(`${API_URL}/${deptId}`, {
          method: "POST",
          body: payload,
        });
       
        if (!response.ok) throw new Error("Failed to update department");
      } catch (error) {
        console.error(error);
      }
        setMsg(" Department Edited!");
    setTimeout(() => setMsg(""), 3000);
    } else {
      // Creating new department
      try {
        const response = await fetch(API_URL, {
          method: "POST",
          body: payload,
        });
          setMsg(" Department Added!");
    setTimeout(() => setMsg(""), 3000);
        if (!response.ok) throw new Error("Failed to create department");
      } catch (error) {
        console.error(error);
      }
    }

    await fetchDepartments();
    handleCancel();
  
  };

  const handleDelete = async (index) => {
    const deptId = departmentsList[index].id;
    if (window.confirm("Are you sure you want to delete this department?")) {
      try {
        const response = await fetch(`${API_URL}/${deptId}`, {
          method: "DELETE",
        });
        if (!response.ok) throw new Error("Failed to delete department");
        fetchDepartments();
         setMsg(" Department Deleted!");
    setTimeout(() => setMsg(""), 3000);
      } catch (error) {
        console.error(error);
      }
    }
  };

  return (
    <div className="p-4 md:p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 md:mb-6 gap-4">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800">Manage Departments</h2>
        <button
          onClick={handleAdd}
          className="bg-blue-500 text-white px-3 md:px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center text-sm md:text-base"
        >
          <FaPlus className="mr-2" />
          Add Department
        </button>
      </div>
      
      {msg ? 
        <div
          className={` font-semibold mb-4 p-3 rounded-md bg-green-100 text-green-900 text-center text-lg}`}
        >
          {msg}
        </div>
      : ""}
      {/* Form for Add/Edit */}
      {(isAdding || editingIndex !== null) && (
        <div className="bg-white p-4 md:p-6 rounded-lg shadow-md mb-4 md:mb-6">
          <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">
            {isAdding ? "Add New Department" : "Edit Department"}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Upload Image</label>
              <div className="mt-1">
                <label
                  htmlFor="department-image-upload"
                  className="cursor-pointer bg-gray-100 hover:bg-gray-200 px-3 md:px-4 py-2 rounded-md border inline-block transition-colors duration-200 text-sm"
                >
                  Choose Image
                </label>
                <input
                  id="department-image-upload"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setSelectedFile(e.target.files[0])}
                />
                <span className="ml-2 text-xs md:text-sm text-gray-600">
                  {selectedFile ? selectedFile.name : "No file chosen"}
                </span>
              </div>
              {(selectedFile || formData.imageUrl) && (
                <div className="mt-2">
                  <img
                    src={selectedFile ? URL.createObjectURL(selectedFile) : formData.imageUrl}
                    alt="Preview"
                    className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-md border"
                  />
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm md:text-base"
                placeholder="Enter department title"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows="3"
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm md:text-base"
                placeholder="Enter department description"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Detailed Description</label>
              <textarea
                name="detailedDescription"
                value={formData.detailedDescription}
                onChange={handleInputChange}
                rows="5"
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm md:text-base"
                placeholder="Enter detailed department description"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-end mt-4 space-y-2 sm:space-y-0 sm:space-x-2">
            <button
              onClick={handleSave}
              className="bg-green-500 text-white px-3 md:px-4 py-2 rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center text-sm md:text-base"
            >
              <FaSave className="mr-2" />
              Save
            </button>
            <button
              onClick={handleCancel}
              className="bg-gray-500 text-white px-3 md:px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors flex items-center justify-center text-sm md:text-base"
            >
              <FaTimes className="mr-2" />
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Departments Table / Mobile cards */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {/* Desktop */}
        <div className="hidden md:block">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 table-fixed">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-lg font-medium text-gray-500 uppercase">Image</th>
                  <th className="px-4 py-3 text-left text-lg font-medium text-gray-500 uppercase">Title</th>
                  <th className="px-4 py-3 text-left text-lg font-medium text-gray-500 uppercase">Description</th>
                  <th className="px-4 py-3 text-left text-lg font-medium text-gray-500 uppercase">Detailed Description</th>
                  <th className="px-4 py-3 text-right text-lg font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {departmentsList.length ? (
                  departmentsList.map((department, index) => (
                    <tr key={department.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <img
                          src={department.image_url}
                          alt={department.title}
                          className="w-20 h-12 object-cover rounded-md border"
                        />
                      </td>
                      <td className="px-4 py-3 align-top">{department.title}</td>
                      <td className="px-4 py-3 align-top">{truncateWords(department.description, 3)}</td>
                      <td className="px-4 py-3 align-top">{truncateWords(department.detailedDescription, 5)}</td>
                      <td className="px-4 py-3 text-right align-top">
                        <div className="inline-flex items-center space-x-2">
                          <button
                            onClick={() => handleEdit(index)}
                            className="text-blue-500 hover:text-blue-700 p-2 rounded-md"
                          >
                            <FaEdit />
                          </button>
                          <button
                            onClick={() => handleDelete(index)}
                            className="text-red-500 hover:text-red-700 p-2 rounded-md"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  [...Array(6)].map((_, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <div className="w-20 h-12 rounded-md bg-gray-200 animate-pulse" />
                      </td>
                      <td className="px-4 py-3 align-top">
                        <div className="h-4 w-32 bg-gray-200 animate-pulse rounded" />
                      </td>
                      <td className="px-4 py-3 align-top">
                        <div className="h-4 w-full max-w-xs bg-gray-200 animate-pulse rounded" />
                      </td>
                      <td className="px-4 py-3 align-top">
                        <div className="h-4 w-full max-w-sm bg-gray-200 animate-pulse rounded" />
                      </td>
                      <td className="px-4 py-3 text-right align-top">
                        <div className="inline-flex items-center space-x-2">
                          <div className="w-10 h-8 rounded-md bg-gray-200 animate-pulse" />
                          <div className="w-10 h-8 rounded-md bg-gray-200 animate-pulse" />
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
          {departmentsList.length ? (
            <div className="space-y-3">
              {departmentsList.map((department, index) => (
                <div
                  key={department.id}
                  className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm"
                >
                  <div className="w-full h-40 bg-gray-100 flex items-center justify-center border-b">
                    {department.image_url ? (
                      <img
                        src={department.image_url}
                        alt={department.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-xs text-gray-400">No image</span>
                    )}
                  </div>

                  <div className="p-3">
                    <p className="font-semibold text-gray-900 truncate">{department.title}</p>
                    <p className="mt-2 text-sm text-gray-600">
                      {truncateWords(department.description, 3)}
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      {truncateWords(department.detailedDescription, 5)}
                    </p>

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
            <div className="space-y-3">
              {[...Array(4)].map((_, index) => (
                <div
                  key={index}
                  className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm"
                >
                  <div className="w-full h-40 bg-gray-100 flex items-center justify-center border-b">
                    <div className="w-full h-full bg-gray-200 animate-pulse" />
                  </div>
                  <div className="p-3">
                    <div className="h-5 w-3/4 bg-gray-200 animate-pulse rounded mb-3" />
                    <div className="h-4 w-full bg-gray-200 animate-pulse rounded mb-2" />
                    <div className="h-4 w-full bg-gray-200 animate-pulse rounded mb-3" />
                    <div className="mt-3 flex flex-col gap-2">
                      <div className="w-full h-10 rounded-md bg-blue-200 animate-pulse" />
                      <div className="w-full h-10 rounded-md bg-red-200 animate-pulse" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>


    </div>
  );
}
