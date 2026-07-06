import { useEffect, useMemo, useState } from "react";
import { FaLock } from "react-icons/fa";

const API_BASE = "http://127.0.0.1:8000/api/V1";

export default function Settings() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    passwordVisible: false,
  });

  const [rows, setRows] = useState([]);
  const [editingUserId, setEditingUserId] = useState(null);

  const [token, setToken] = useState(() => sessionStorage.getItem("auth_token"));

  const [loading, setLoading] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [message, setMessage] = useState("");

  const isValid = useMemo(() => {
    if (!form.name.trim()) return false;
    if (!form.email.trim()) return false;

    // Backend requires password for updateById.
    if (!form.password) return false;
    if (!form.confirmPassword) return false;

    return form.password === form.confirmPassword;
  }, [form]);

  const resetForm = () => {
    setForm({ name: "", email: "", password: "", confirmPassword: "", passwordVisible: false });
    setEditingUserId(null);
    setPasswordError("");
    setMessage("");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({ ...prev, [name]: value }));

    if (name === "confirmPassword" || name === "password") {
      const nextPassword = name === "password" ? value : form.password;
      const nextConfirm = name === "confirmPassword" ? value : form.confirmPassword;

      if (!nextPassword || !nextConfirm) {
        setPasswordError("");
        return;
      }

      if (nextPassword !== nextConfirm) setPasswordError("Password and confirm password must match.");
      else setPasswordError("");
    }
  };

  const fetchUsers = async () => {
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch(`${API_BASE}/user`, {
        headers: {
          "Accept": "application/json",
          "Authorization": `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setMessage(data?.message || "Failed to load users");
        return;
      }

      const data = await res.json();
      // AuthController@index returns a Resource collection: array of {id,name,email}
      setRows(Array.isArray(data) ? data : (data?.data ?? []));
    } catch (e) {
      setMessage("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.password || !form.confirmPassword) {
      setMessage("Please fill all fields.");
      setPasswordError("");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setPasswordError("Password and confirm password must match.");
      setMessage("");
      return;
    }

    setLoading(true);
    setMessage("");

    const payload = {
      name: form.name,
      email: form.email,
      password: form.password,
      confirmPassword: form.confirmPassword,
    };

    try {
      if (editingUserId === null) {
        // Create admin user (public register route). Requires token due to your middleware setup.
        const res = await fetch(`${API_BASE}/register`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
            "Authorization": `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        });

        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          setMessage(data?.message || "Create failed");
          return;
        }

        setMessage("Created successfully ✅");
      } else {
        const res = await fetch(`${API_BASE}/users/${editingUserId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
            "Authorization": `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        });

        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          setMessage(data?.message || "Update failed");
          return;
        }

        setMessage("Updated successfully ✅");
      }

      resetForm();
      await fetchUsers();
    } catch (e2) {
      setMessage(editingUserId === null ? "Create failed" : "Update failed");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (user) => {
    if (!user?.id) return;

    setEditingUserId(user.id);
    setForm({
      name: user.name ?? "",
      email: user.email ?? "",
      password: "",
      confirmPassword: "",
      passwordVisible: false,
    });

    setPasswordError("");
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (user) => {
    if (!user?.id) return;
    if (!confirm("Delete this user?")) return;

    setLoading(true);
    setMessage("");

    try {
      const res = await fetch(`${API_BASE}/users/${user.id}`, {
        method: "DELETE",
        headers: {
          "Accept": "application/json",
          "Authorization": `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setMessage(data?.message || "Delete failed");
        return;
      }

      setMessage("Deleted successfully 🗑️");
      if (editingUserId === user.id) resetForm();
      await fetchUsers();
    } catch (e) {
      setMessage("Delete failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 md:mb-8">Settings</h1>

      <div className="bg-white p-4 md:p-6 rounded-lg shadow-lg border border-gray-200">
        <div className="flex items-center gap-3 mb-4">
          <FaLock className="text-red-500" />
          <h2 className="text-xl md:text-2xl font-bold text-gray-800">Admin Form </h2>
        </div>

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
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <div className="mt-1 relative">
              <input
                type={form.passwordVisible ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500 text-sm md:text-base pr-10"
                required
              />
              <button
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, passwordVisible: !prev.passwordVisible }))}
                className="absolute right-2 top-1/2 -translate-y-1 text-gray-500 hover:text-gray-800"
                aria-label="Toggle password visibility"
              >
                {form.passwordVisible ? "🗝️" : "👁️"}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500 text-sm md:text-base"
              required
            />
          </div>

          {(passwordError || message) && (
            <div className="md:col-span-2">
              {passwordError ? (
                <div className="mb-2 p-3 rounded bg-red-100 text-red-800">{passwordError}</div>
              ) : null}
              {message ? <div className="mb-2 p-3 rounded bg-green-100 text-green-800">{message}</div> : null}
            </div>
          )}

          <div className="md:col-span-2 flex flex-col sm:flex-row gap-3 sm:items-center">
            <button
              type="submit"
              disabled={!isValid}
              className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto"
            >
              {editingUserId === null ? "Add Admin" : "Update Admin"}
            </button>

            <button
              type="button"
              onClick={resetForm}
              className="bg-gray-100 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-200 transition-colors duration-300 w-full sm:w-auto border"
            >
              Clear
            </button>
          </div>
        </form>
      </div>

      <div className="mt-6 md:mt-8 bg-white p-4 md:p-6 rounded-lg shadow-lg border border-gray-200">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">Rows Table</h2>

        <div className="hidden md:block overflow-x-auto">
          <table className="min-w-full table-auto border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-2 text-left text-base font-semibold text-gray-600 border-b">Name</th>
                <th className="px-4 py-2 text-left text-base font-semibold text-gray-600 border-b">Email</th>
                <th className="px-4 py-2 text-left text-base font-semibold text-gray-600 border-b">Password</th>
                <th className="px-4 py-2 text-left text-base font-semibold text-gray-600 border-b">Actions</th>

              </tr>
            </thead>
            <tbody>
              {loading ? (
                [...Array(6)].map((_, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-4 py-3 text-sm">
                      <div className="h-4 w-32 bg-gray-200 rounded animate-pulse" />
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <div className="h-4 w-48 bg-gray-200 rounded animate-pulse" />
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <div className="h-4 w-24 bg-gray-200 rounded animate-pulse" />
                    </td>
                    <td className="px-4 py-3 flex gap-3">
                      <div className="h-7 w-20 bg-blue-200 rounded animate-pulse" />
                      <div className="h-7 w-20 bg-red-200 rounded animate-pulse" />
                    </td>
                  </tr>
                ))
              ) : rows.length ? (
                rows.map((row) => (
                  <tr key={row.id} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-4 py-3 text-sm text-gray-800">{row.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-800">{row.email}</td>
                    <td className="px-4 py-3 text-sm text-gray-800">******</td>
                    <td className="px-4 py-3 flex gap-3">
                      <button
                        type="button"
                        onClick={() => handleEdit(row)}
                        className="text-blue-600 hover:text-blue-900 font-medium"
                      >
                        Update
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(row)}
                        className="text-red-600 hover:text-red-900 font-medium"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="p-4 text-center text-gray-500">
                    Loding...
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="md:hidden space-y-3">
          {rows.length ? (
            rows.map((row) => (
              <div key={row.id} className="border border-gray-200 rounded-lg p-3 bg-white shadow-sm">
                <div className="text-sm text-gray-700 space-y-2">
                  <div className="flex justify-between gap-3">
                    <span className="text-gray-500">Name</span>
                    <span className="font-medium">{row.name}</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-gray-500">Email</span>
                    <span className="font-medium">{row.email}</span>
                  </div>
                </div>

                <div className="mt-3 flex gap-3">
                  <button
                    type="button"
                    onClick={() => handleEdit(row)}
                    className="flex-1 bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Update
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(row)}
                    className="flex-1 bg-red-50 text-red-700 hover:bg-red-100 border border-red-200 px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="p-4 text-center text-gray-500 border border-dashed rounded-lg">
              No rows yet. Add one above.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

