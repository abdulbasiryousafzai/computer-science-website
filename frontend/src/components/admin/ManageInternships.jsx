import React, { useEffect, useState } from "react";
import {
  Calendar,
  Users,
  Award,
  CheckCircle,
  Briefcase,
} from "lucide-react";

export default function ManageInternships() {
  const [internshipList, setInternshipList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [selectedFile, setSelectedFile] = useState(null);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  
  const [form, setForm] = useState({
    title: "",
    description: "",
    objective: "",
    duration: "",
    responsibilities: "",
    opportunities: "",
    supervisor: "",
    eligibility: "",
    benefits: "",
  });

  const API_URL = "http://localhost:8000/api/V1/internships";
// console.log("FILE:", selectedFile);

  // ----------------- Fetch Internships -----------------
  const fetchInternships = async () => {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Failed to fetch internships");
      const data = await res.json();
      setInternshipList(data);
    } catch (err) {
      console.error(err);
      setStatusMsg({ type: "error", text: "Failed to load internships." });
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchInternships();
  }, []);

  // ----------------- Handle Form Changes -----------------
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };
  const handleFileChange = (e) => {
  const file = e.target.files[0];
  setSelectedFile(file);
  setImagePreview(URL.createObjectURL(file));
};
  // ----------------- Handle Add/Edit -----------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormSubmitting(true);
    setStatusMsg(null);

    if (!isEditing && !selectedFile) {
      setStatusMsg({ type: "error", text: "Image is required." });
      setFormSubmitting(false);
      return;
    }

    try {

      const formData = new FormData();
Object.keys(form).forEach((key) => formData.append(key, form[key]));

if (selectedFile) {
  formData.append("img_url", selectedFile);
}
      let res;
      if (isEditing) {
        res = await fetch(`${API_URL}/${editingId}?_method=PUT`, {
          method: "POST",
          body: formData,
        });
      } else {
        res = await fetch(API_URL, {
          method: "POST",
          body: formData,
        });
      }

      if (!res.ok) throw new Error("Operation failed");
      const data = await res.json();

      setStatusMsg({
        type: "success",
        text: isEditing ? "Internship updated." : "Internship added.",
      });
      setTimeout(()=> setStatusMsg(""), 3000)

      // Reset form
      setForm({
        title: "",
        description: "",
        objective: "",
        duration: "",
        responsibilities: "",
        opportunities: "",
        supervisor: "",
        eligibility: "",
        benefits: "",
      });
      setSelectedFile(null);
      setImagePreview(null);
      setIsEditing(false);
      setEditingId(null);

      fetchInternships();
    } catch (err) {
      console.error(err);
      setStatusMsg({ type: "error", text: "Failed to save internship." });
    } finally {
      setFormSubmitting(false);
    }
  };

  // ----------------- Edit -----------------
  const handleEdit = (internship) => {
    setIsEditing(true);
    setEditingId(internship.id);
    setForm({
      title: internship.title,
      description: internship.description,
      objective: internship.objective,
      duration: internship.duration,
      responsibilities: internship.responsibilities,
      opportunities: internship.opportunities,
      supervisor: internship.supervisor,
      eligibility: internship.eligibility,
      benefits: internship.benefits,
    });
    setImagePreview(
      internship.img_url
        ? `http://localhost:8000/storage/${internship.img_url}`
        : null
    );
    setSelectedFile(null);
  };

  // ----------------- Delete -----------------
  const handleDelete = async (id) => {
    const confirm = window.confirm("Are you sure you want to delete this internship?");
    if (!confirm) return;

    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      setStatusMsg({ type: "success", text: "Internship deleted." });
      setTimeout(()=> setStatusMsg(""),3000)
      fetchInternships();
    } catch (err) {
      console.error(err);
      setStatusMsg({ type: "error", text: "Failed to delete internship." });
    }
  };

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">Manage Internships</h1>
      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded-md shadow-md mb-6 grid grid-cols-1 md:grid-cols-2 gap-4"
        encType="multipart/form-data"
      >
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleInputChange}
          className="border p-2 rounded"
          required
        />
        <input type="file" onChange={handleFileChange} />
        {imagePreview && (
          <img
            src={imagePreview}
            alt="preview"
            className="w-40 h-28 object-cover rounded border"
          />
        )}
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleInputChange}
          className="border p-2 rounded md:col-span-2"
          rows="2"
          required
        />
        <textarea
          name="objective"
          placeholder="Objective"
          value={form.objective}
          onChange={handleInputChange}
          className="border p-2 rounded md:col-span-2"
          rows="2"
        />
        <input
          name="duration"
          placeholder="Duration"
          value={form.duration}
          onChange={handleInputChange}
          className="border p-2 rounded"
        />
        <textarea
          name="responsibilities"
          placeholder="Responsibilities"
          value={form.responsibilities}
          onChange={handleInputChange}
          className="border p-2 rounded md:col-span-2"
        />
        <textarea
          name="opportunities"
          placeholder="Learning Opportunities"
          value={form.opportunities}
          onChange={handleInputChange}
          className="border p-2 rounded md:col-span-2"
        />
        <input
          name="supervisor"
          placeholder="Supervisor"
          value={form.supervisor}
          onChange={handleInputChange}
          className="border p-2 rounded"
        />
        <textarea
          name="eligibility"
          placeholder="Eligibility"
          value={form.eligibility}
          onChange={handleInputChange}
          className="border p-2 rounded md:col-span-2"
        />
        <textarea
          name="benefits"
          placeholder="Benefits"
          value={form.benefits}
          onChange={handleInputChange}
          className="border p-2 rounded md:col-span-2"
        />
        <button
          type="submit"
          disabled={formSubmitting}
          className="md:col-span-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
        >
          {isEditing ? "Update Internship" : "Add Internship"}
        </button>
      </form>

      {/* Internship List */}
        {statusMsg && (
        <div
          className={`mb-4 p-3 rounded-md ${
            statusMsg.type === "success"
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {statusMsg.text}
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-md overflow-hidden"
            >
              <div className="w-full h-32 bg-gray-200 animate-pulse" />
              <div className="p-4">
                <div className="h-5 w-3/4 bg-gray-200 animate-pulse rounded mb-3" />
                <div className="h-3 w-full bg-gray-200 animate-pulse rounded mb-2" />
                <div className="h-3 w-5/6 bg-gray-200 animate-pulse rounded mb-2" />
                <div className="h-3 w-2/3 bg-gray-200 animate-pulse rounded mb-3" />
                <div className="flex gap-2 mt-3">
                  <div className="h-9 w-1/2 bg-blue-200 animate-pulse rounded" />
                  <div className="h-9 w-1/2 bg-red-200 animate-pulse rounded" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {internshipList.map((i) => (
            <div key={i.id} className="bg-white shadow-md rounded-md overflow-hidden">

              <img
                src={i.img_url ? `http://localhost:8000/storage/${i.img_url}` : "https://via.placeholder.com/400"}
                alt={i.title}
                className="w-full h-32 object-cover"
              />
              <div className="p-4">
                <h3 className="font-bold text-lg">{i.title}</h3>
                <p className="text-gray-700 text-sm">{i.description}</p>
                <p className="flex items-center">
                  <Briefcase className="w-4 h-4 mr-2" /> Objective: {i.objective}
                </p>
                <p className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2" /> Duration: {i.duration}
                </p>
                <p className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2" /> Responsibilities: {i.responsibilities}
                </p>
                <p className="flex items-center">
                  <Award className="w-4 h-4 mr-2" /> Learning: {i.opportunities}
                </p>
                <p className="flex items-center">
                  <Users className="w-4 h-4 mr-2" /> Supervisor: {i.supervisor}
                </p>

                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => handleEdit(i)}
                    className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(i.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
