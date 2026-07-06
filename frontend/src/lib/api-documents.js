const API_BASE = "http://127.0.0.1:8000/api";

function parsePossibleJson(text) {
  try {
    return text ? JSON.parse(text) : null;
  } catch {
    return null;
  }
}

export async function fetchDownloads() {
  const res = await fetch(`${API_BASE}/V1/download`, { method: "GET" });
  const text = await res.text();
  const data = parsePossibleJson(text);
  if (!res.ok) throw new Error(data?.message || `Failed to load (HTTP ${res.status})`);
  return data;
}

export async function createDownload(formData) {
  const res = await fetch(`${API_BASE}/V1/download`, {
    method: "POST",
    body: formData,
  });
  const text = await res.text();
  const data = parsePossibleJson(text);
  if (!res.ok) throw new Error(data?.message || `Create failed (HTTP ${res.status})`);
  return data;
}

export async function updateDownload(id, formData) {
  const res = await fetch(`${API_BASE}/V1/download/${id}`, {
    method: "PUT",
    body: formData,
  });
  const text = await res.text();
  const data = parsePossibleJson(text);
  if (!res.ok) throw new Error(data?.message || `Update failed (HTTP ${res.status})`);
  return data;
}

export async function deleteDownload(id) {
  const res = await fetch(`${API_BASE}/V1/download/${id}`, {
    method: "DELETE",
  });
  const text = await res.text();
  const data = parsePossibleJson(text);
  if (!res.ok) throw new Error(data?.message || `Delete failed (HTTP ${res.status})`);
  return data;
}


