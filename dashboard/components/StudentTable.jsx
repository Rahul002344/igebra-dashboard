import { useState, useMemo } from "react"

export default function StudentTable({ students = [], onSelect = () => {} }) {
  const [q, setQ] = useState("")
  const [sortKey, setSortKey] = useState("assessment_score")
  const [desc, setDesc] = useState(true)

  const filtered = useMemo(
    () =>
      students
        .filter((s) => (s.name + s.student_id).toLowerCase().includes(q.toLowerCase()))
        .sort((a, b) => (desc ? b[sortKey] - a[sortKey] : a[sortKey] - b[sortKey])),
    [students, q, sortKey, desc]
  )

  return (
    <div className="glass-card">
      <div className="flex items-center gap-3 mb-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="🔍 Search by name or id"
          className="flex-1 p-2 rounded bg-white/20 text-white placeholder-gray-300"
        />
        <select
          value={sortKey}
          onChange={(e) => setSortKey(e.target.value)}
          className="p-2 rounded bg-white/20 text-white"
        >
          <option value="assessment_score">Assessment</option>
          <option value="attention">Attention</option>
          <option value="comprehension">Comprehension</option>
        </select>
        <button
          onClick={() => setDesc(!desc)}
          className="px-3 py-1 rounded bg-gradient-to-r from-cyan-400 to-purple-500 text-white"
        >
          {desc ? "Desc" : "Asc"}
        </button>
      </div>

      <div className="overflow-auto max-h-96">
        <table className="w-full text-sm border-collapse">
          <thead className="sticky top-0 bg-white/20 backdrop-blur text-cyan-200">
            <tr>
              <th className="p-2">ID</th>
              <th className="p-2">Name</th>
              <th className="p-2">Class</th>
              <th className="p-2">Assessment</th>
              <th className="p-2">Attention</th>
              <th className="p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr
                key={s.student_id}
                className="border-t border-white/10 hover:bg-white/10 transition"
              >
                <td className="p-2">{s.student_id}</td>
                <td className="p-2">{s.name}</td>
                <td className="p-2">{s.class}</td>
                <td className="p-2">{s.assessment_score}</td>
                <td className="p-2">{s.attention}</td>
                <td className="p-2">
                  <button
                    onClick={() => onSelect(s)}
                    className="px-3 py-1 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 text-white shadow hover:opacity-90 transition"
                  >
                    Profile
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
