export default function InsightPanel({ students = [] }) {
  if (!students.length) return <div className="glass-card">Loading...</div>
  const avg = (k) =>
    (students.reduce((s, x) => s + Number(x[k] || 0), 0) / students.length).toFixed(1)
  const top = [...students].sort((a, b) => b.assessment_score - a.assessment_score).slice(0, 3)

  return (
    <div className="glass-card space-y-3">
      <h4 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-cyan-300">
        ✨ Key Insights
      </h4>
      <ul className="text-sm space-y-2 text-gray-200">
        <li>📊 Average score: <strong>{avg("assessment_score")}</strong></li>
        <li>🧠 Average attention: <strong>{avg("attention")}</strong></li>
        <li>🏆 Top students: {top.map((t) => t.name.split(" ")[0]).join(", ")}</li>
      </ul>
    </div>
  )
}
