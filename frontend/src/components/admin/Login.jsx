import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function Login({ redirectTo = "/admin" }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [mode, setMode] = useState("login"); // 'login' | 'forgot' | 'reset'

  // login form
  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });

  // forgot form
  const [forgotForm, setForgotForm] = useState({
    email: "",
  });

  // reset form
  const [resetForm, setResetForm] = useState({
    token: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginForm((p) => ({ ...p, [name]: value }));
  };

  const handleForgotChange = (e) => {
    const { name, value } = e.target;
    setForgotForm((p) => ({ ...p, [name]: value }));
  };

  const handleResetChange = (e) => {
    const { name, value } = e.target;
    setResetForm((p) => ({ ...p, [name]: value }));
  };

  useEffect(() => {
    const token = searchParams.get("token");
    const email = searchParams.get("email");

    if (token && email) {
      setResetForm({
        token,
        email,
        password: "",
        password_confirmation: "",
      });
      setMode("reset");
      setMessage("");
    } else {
      setMode("login");
    }
  }, [searchParams]);


  const submitLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!loginForm.email.trim() || !loginForm.password) {
      setMessage("Please enter email and password.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:8000/api/V1/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email: loginForm.email,
          password: loginForm.password,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setMessage("correct email and password");

        if (data?.token) {
          sessionStorage.setItem("auth_token", data.token);
        }

        navigate(redirectTo);
      } else {
        setMessage("incorrect email and password");
      }
    } catch (err) {
      setMessage("incorrect email and password");
    } finally {
      setLoading(false);
    }
  };

  const submitForgot = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!forgotForm.email.trim()) {
      setMessage("Please enter your email.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:8000/api/V1/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email: forgotForm.email,
        }),
      });

      if (res.ok) {
        setMessage("If the email exists, a reset link was sent.");
      } else {
        const data = await res.json().catch(() => ({}));
        setMessage(data?.error || data?.message || "Unable to send reset link.");
      }
    } catch (err) {
      setMessage("Unable to send reset link.");
    } finally {
      setLoading(false);
    }
  };

  const submitReset = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!resetForm.token || !resetForm.email) {
      setMessage("Reset token is missing. Please request again.");
      return;
    }

    if (!resetForm.password || !resetForm.password_confirmation) {
      setMessage("Please enter and confirm your new password.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:8000/api/V1/reset-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email: resetForm.email,
          token: resetForm.token,
          password: resetForm.password,
          password_confirmation: resetForm.password_confirmation,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setMessage(data?.message || "Password changed successfully.");
        setMode("login");

        // clear reset inputs
        setResetForm({
          token: "",
          email: "",
          password: "",
          password_confirmation: "",
        });
      } else {
        setMessage(data?.message || "Unable to reset password.");
      }
    } catch (err) {
      setMessage("Unable to reset password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-lg border border-black/5 p-6">
          <div className="mb-5">
            <h1 className="text-2xl font-bold text-gray-900">Admin Login</h1>
            <p className="text-sm text-gray-600 mt-1">
              {mode === "login"
                ? "Enter your email and password"
                : mode === "forgot"
                  ? "Request a password reset"
                  : "Reset your password"}
            </p>
          </div>

          {mode === "login" ? (
            <form onSubmit={submitLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={loginForm.email}
                  onChange={handleLoginChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  placeholder="example@gmail.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input
                  type="password"
                  name="password"
                  value={loginForm.password}
                  onChange={handleLoginChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  placeholder="••••••••"
                  required
                />
              </div>

              <div className="text-right">
                <button
                  type="button"
                  onClick={() => {
                    setMode("forgot");
                    setMessage("");
                  }}
                  className="text-sm text-blue-600 hover:text-blue-700 font-semibold"
                >
                  Forgot password?
                </button>
              </div>

              {message ? (
                <div
                  className={`rounded-xl p-3 text-sm ${
                    message.toLowerCase().includes("success") ||
                    message.toLowerCase().includes("correct") ||
                    message.toLowerCase().includes("sent")
                      ? "bg-blue-50 text-blue-700 border border-blue-100"
                      : "bg-red-50 text-red-700 border border-red-100"
                  }`}
                >
                  {message}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-2xl bg-blue-600 text-white py-2.5 font-semibold hover:bg-blue-700 transition disabled:opacity-60"
              >
                {loading ? "Please wait..." : "Login"}
              </button>
            </form>
          ) : mode === "forgot" ? (
            <form onSubmit={submitForgot} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={forgotForm.email}
                  onChange={handleForgotChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  placeholder="Enter your email"
                  required
                />
              </div>

              {message ? (
                <div className="rounded-xl p-3 text-sm bg-blue-50 text-blue-700 border border-blue-100">
                  {message}
                </div>
              ) : null}

              <div className="grid grid-cols-1 gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-2xl bg-blue-600 text-white py-2.5 font-semibold hover:bg-blue-700 transition disabled:opacity-60"
                >
                  {loading ? "Please wait..." : "Send Reset Request"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode("login");
                    setMessage("");
                  }}
                  className="w-full rounded-2xl bg-gray-100 text-gray-800 py-2.5 font-semibold hover:bg-gray-200 transition"
                >
                  Back to Login
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={submitReset} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={resetForm.email}
                  onChange={(e) => setResetForm((p) => ({ ...p, email: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  disabled
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">New password</label>
                <input
                  type="password"
                  name="password"
                  value={resetForm.password}
                  onChange={handleResetChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  placeholder="New password"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Confirm password</label>
                <input
                  type="password"
                  name="password_confirmation"
                  value={resetForm.password_confirmation}
                  onChange={handleResetChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  placeholder="Confirm password"
                  required
                />
              </div>

              {message ? (
                <div
                  className={`rounded-xl p-3 text-sm ${
                    message.toLowerCase().includes("success")
                      ? "bg-blue-50 text-blue-700 border border-blue-100"
                      : "bg-red-50 text-red-700 border border-red-100"
                  }`}
                >
                  {message}
                </div>
              ) : null}

              <div className="grid grid-cols-1 gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-2xl bg-blue-600 text-white py-2.5 font-semibold hover:bg-blue-700 transition disabled:opacity-60"
                >
                  {loading ? "Please wait..." : "Change Password"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode("login");
                    setMessage("");
                    setResetForm({
                      token: "",
                      email: "",
                      password: "",
                      password_confirmation: "",
                    });
                  }}
                  className="w-full rounded-2xl bg-gray-100 text-gray-800 py-2.5 font-semibold hover:bg-gray-200 transition"
                >
                  Back to Login
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

