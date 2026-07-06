// const API_URL = "http://localhost:8000/api/internships";

// export const getInternships = async () => {
//   const res = await fetch(API_URL);
//   if (!res.ok) throw new Error("Failed to fetch internships");
//   return await res.json();
// };

// export const addInternship = async (data) => {
//   const res = await fetch(API_URL, {
//     method: "POST",
//     body: data,
//   });
//   if (!res.ok) throw new Error("Failed to add internship");
//   return await res.json();
// };

// export const updateInternship = async (id, data) => {
//   const res = await fetch(`${API_URL}/${id}?_method=PUT`, {
//     method: "POST",
//     body: data,
//   });
//   if (!res.ok) throw new Error("Failed to update internship");
//   return await res.json();
// };

// export const deleteInternship = async (id) => {
//   const res = await fetch(`${API_URL}/${id}`, {
//     method: "DELETE",
//   });
//   if (!res.ok) throw new Error("Failed to delete internship");
//   return await res.json();
// };
