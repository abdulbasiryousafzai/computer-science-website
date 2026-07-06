import { useEffect, useMemo, useState } from "react";

const Commitee_member = "http://localhost:8000/api/V1/committee_member";
const Committtee_API = "http://localhost:8000/api/V1/committee";
const Teacher_API = "http://localhost:8000/api/V1/teachers";






export default function ManageCommiteeMember() {
  

  const [committees, setCommittees] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [committeeMembers, setCommitteeMembers] = useState([]);

  const [selectedCommitteeId, setSelectedCommitteeId] = useState("");
  const [selectedTeacherId, setSelectedTeacherId] = useState("");

  const [role ,setRole]=useState("");


  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");







 const fetchCommittees= async () => {
    try {
      setLoading(true);
      const res = await fetch(Committtee_API);
      const data = await res.json();

      setCommittees(data.data || data);
    
    } catch (err) {
      console.error(err);
 
      setError("Failed to fetch subjects");
    } finally {
      setLoading(false);
    }
  };



const fetchTeachers = async () => {
  try {
    setLoading(true);

    // teachers endpoint is paginated, so fetch all pages
    let all = [];
    let page = 1;
    let lastPage = 1;

    while (page <= lastPage) {
      const res = await fetch(`${Teacher_API}?page=${page}`);
      const data = await res.json();

      const pageData = data?.data ?? data;
      all = all.concat(Array.isArray(pageData) ? pageData : []);

      lastPage = data?.meta?.last_page ?? lastPage;
      page += 1;
    }

    setTeachers(all);
  } catch (error) {
    console.log(error);
    setError("Failed to fetch teachers");
  } finally {
    setLoading(false);
  }
};



const fetchCommitteeMembers = async () => {
  try {
    setLoading(true);

    const res = await fetch(Commitee_member);
    const data = await res.json();

    setCommitteeMembers(data.data || data);

  } catch (error) {
    console.log(error);
    setError("Failed to fetch committee members");
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  fetchCommittees();
  fetchTeachers();
   fetchCommitteeMembers();
}, []);

const handleAdd = async () => {
  if (!selectedCommitteeId || !selectedTeacherId || !role) {
    setError("Please select committee, teacher and role");
    return;
  }

  try {
    setLoading(true);

    const payload = {
      committee_id: selectedCommitteeId,
      teacher_id: selectedTeacherId,
      role: role,
    };

    const res = await fetch(Commitee_member, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Failed to add member");
    }

    setMessage("Member added successfully");

    // refresh table
    await fetchCommitteeMembers();

    // reset form (back to first state)
    setSelectedTeacherId("");
    setRole("");

  } catch (error) {
    console.log(error);
    setError(error.message);
  } finally {
    setLoading(false);
  }
};



const handleDeleteRow = async (id) => {
  // Step 1: show confirmation popup (must stay until user presses OK/Cancel)
  const ok = window.confirm(
    "Are you sure you want to delete this member?\n\nIf you press OK, deletion will happen in 5 seconds."
  );
  if (!ok) return;


  try {
    setLoading(true);

    const res = await fetch(`${Commitee_member}/${id}`, {
      method: "DELETE",
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Failed to delete member");
    }

    setMessage("Member deleted successfully");

    // refresh list
    fetchCommitteeMembers();

  } catch (error) {
    console.log(error);
    setError(error.message);
  } finally {
    setLoading(false);
  }
};




const currentRows = useMemo(() => {
  return committeeMembers.filter(
    (item) => Number(item.committee_id) === Number(selectedCommitteeId)
  );
}, [committeeMembers, selectedCommitteeId]);

const disabledTeacherIds = useMemo(() => {
  // committeeMembers can return teacher_id or teacher?.id
  const ids = new Set();
  for (const r of currentRows) {
    const id = r.teacher_id ?? r.teacher?.id;
    if (id !== undefined && id !== null && id !== "") ids.add(Number(id));
  }
  return ids;
}, [currentRows]);




  const currentCommitteeName = useMemo(() => {
    const c = committees.find((x) => x.id === selectedCommitteeId);
    return c?.name ?? "";
  }, [committees, selectedCommitteeId]);

 
  const selectedTeacher = useMemo(
    () => teachers.find((t) => t.id === selectedTeacherId),
    [teachers, selectedTeacherId]
  );





 

  const handleSubmitAll = () => {
    // Static UI: show how it would submit
    alert(`Submitting assignments for: ${currentCommitteeName}\nRows: ${currentRows.length}`);
  };

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">Manage Committee Member</h1>

      <div className="bg-white p-4 md:p-6 rounded-lg shadow-md mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700">Select Committee</label>
            <select
              className="border p-2 rounded"
              value={selectedCommitteeId}
              onChange={(e) => setSelectedCommitteeId(Number(e.target.value))}
            >
              {committees.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700">Teacher</label>
            <select
              className="border p-2 rounded"
              value={selectedTeacherId}
              onChange={(e) => setSelectedTeacherId(e.target.value === "" ? "" : Number(e.target.value))}
            >
              <option value="">Select teacher</option>
              {teachers.map((t) => {
                const isSelected = Number(t.id) === Number(selectedTeacherId);
                const alreadyInThisCommittee = disabledTeacherIds.has(Number(t.id)) && !isSelected;

                return (
                  <option
                    key={t.id}
                    value={t.id}
                    disabled={alreadyInThisCommittee}
                  >
                    {t.name}
                    {alreadyInThisCommittee ? " (added)" : ""}
                  </option>
                );
              })}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700">Select Role</label>
            <select
              className="border p-2 rounded"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="">Select Role</option>
              <option
                value="Head"
                disabled={currentRows.some((r) => r.role === "Head")}
              >
                Head
              </option>
              <option value="Member">Member</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex items-end justify-end">
          <button
            type="button"
            onClick={handleAdd}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
          >
            Add
          </button>
        </div>
      </div>

      <div className="bg-white p-4 md:p-6 rounded-lg shadow-md">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg md:text-xl font-bold">Teachers for: {currentCommitteeName}</h2>
          <span className="text-sm text-gray-500">{currentRows.length} selected</span>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-3 py-2 text-sm font-semibold text-gray-700">#</th>
                <th className="px-3 py-2 text-sm font-semibold text-gray-700">Teacher Name</th>
                <th className="px-3 py-2 text-sm font-semibold text-gray-700">Select Role</th>
                <th className="px-3 py-2 text-sm font-semibold text-gray-700 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                [...Array(5)].map((_, idx) => (
                  <tr key={idx} className="border-t">
                    <td className="px-3 py-2 text-sm">
                      <div className="h-3 w-6 bg-gray-200 rounded animate-pulse" />
                    </td>
                    <td className="px-3 py-2 text-sm">
                      <div className="h-4 w-40 bg-gray-200 rounded animate-pulse" />
                    </td>
                    <td className="px-3 py-2 text-sm">
                      <div className="h-4 w-24 bg-gray-200 rounded animate-pulse" />
                    </td>
                    <td className="px-3 py-2 text-sm text-right">
                      <div className="h-4 w-20 bg-gray-200 rounded animate-pulse ml-auto" />
                    </td>
                  </tr>
                ))
              ) : (
                currentRows.map((row, idx) => (
                  <tr key={row.id} className="border-t">
                    <td className="px-3 py-2 text-sm text-gray-700">{idx + 1}</td>
                    <td className="px-3 py-2 text-sm text-gray-900">{row.teacher?.name}</td>
                    <td className="px-3 py-2 text-sm text-gray-900">{row.role}</td>
                    <td className="px-3 py-2 text-sm text-right">
                      <button
                        type="button"
                        onClick={() => handleDeleteRow(row.id)}
                        className="text-red-600 hover:text-red-800 font-semibold"
                        aria-label={`Delete row ${idx + 1}`}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}

              {currentRows.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-3 py-6 text-center text-sm text-gray-500">
                    No teachers added yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

