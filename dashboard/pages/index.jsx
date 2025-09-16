import { useEffect, useState } from "react"
import axios from "axios"
import ChartCard from "../components/ChartCard"
import StudentTable from "../components/StudentTable"
import InsightPanel from "../components/InsightPanel"
import { motion, AnimatePresence } from "framer-motion"
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ScatterChart,
  Scatter,
  CartesianGrid,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts"

export default function Home() {
  const [students, setStudents] = useState([])
  const [selectedStudent, setSelectedStudent] = useState(null)

  useEffect(() => {
    axios.get("/api/data").then((res) => setStudents(res.data.data))
  }, [])

  const avg = (key) =>
    students.length
      ? (
          students.reduce((s, x) => s + Number(x[key] || 0), 0) / students.length
        ).toFixed(2)
      : 0

  const barData = students
    .slice(0, 10)
    .map((s) => ({ name: s.name.split(" ")[0], score: s.assessment_score }))
  const scatterData = students.map((s) => ({
    x: s.attention,
    y: s.assessment_score,
  }))

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-cyan-800 text-white p-8">
      <header className="mb-10 text-center">
        <h1 className="text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-purple-400 to-pink-400 animate-pulse">
          Cognitive Skills Dashboard
        </h1>
        <p className="mt-2 text-gray-300">Interactive insights for Igebra.ai</p>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <motion.div whileHover={{ scale: 1.05 }} className="glass-card">
              <h3 className="text-sm">Avg Assessment</h3>
              <div className="text-4xl font-bold">
                {avg("assessment_score")}
              </div>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} className="glass-card">
              <h3 className="text-sm">Avg Attention</h3>
              <div className="text-4xl font-bold">{avg("attention")}</div>
            </motion.div>
          </div>

          <ChartCard title="Top students (by score)">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={barData}>
                <XAxis dataKey="name" stroke="#ccc" />
                <YAxis stroke="#ccc" />
                <Tooltip />
                <Bar dataKey="score" fill="#38bdf8" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Attention vs Assessment (scatter)">
            <ResponsiveContainer width="100%" height={220}>
              <ScatterChart>
                <CartesianGrid stroke="#444" />
                <XAxis
                  type="number"
                  dataKey="x"
                  name="Attention"
                  unit="%"
                  stroke="#ccc"
                />
                <YAxis
                  type="number"
                  dataKey="y"
                  name="Assessment"
                  unit="%"
                  stroke="#ccc"
                />
                <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                <Scatter data={scatterData} fill="#06B6D4" />
              </ScatterChart>
            </ResponsiveContainer>
          </ChartCard>

          <StudentTable students={students} onSelect={setSelectedStudent} />
        </section>

        <aside className="space-y-6">
          <InsightPanel students={students} />
        </aside>
      </main>

      {/* Student Profile Modal */}
      <AnimatePresence>
        {selectedStudent && (
          <motion.div
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedStudent(null)}
          >
            <motion.div
              className="glass-card max-w-lg w-full p-6 text-white"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-2xl font-bold mb-4">
                {selectedStudent.name} ({selectedStudent.student_id})
              </h2>
              <ResponsiveContainer width="100%" height={280}>
                <RadarChart
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  data={[
                    { subject: "Comprehension", A: selectedStudent.comprehension },
                    { subject: "Attention", A: selectedStudent.attention },
                    { subject: "Focus", A: selectedStudent.focus },
                    { subject: "Retention", A: selectedStudent.retention },
                  ]}
                >
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" />
                  <PolarRadiusAxis />
                  <Radar
                    name={selectedStudent.name}
                    dataKey="A"
                    stroke="#38bdf8"
                    fill="#38bdf8"
                    fillOpacity={0.6}
                  />
                </RadarChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-1 text-sm">
                <p>📊 Score: {selectedStudent.assessment_score}</p>
                <p>🕒 Engagement: {selectedStudent.engagement_time} mins</p>
                <p>🏫 Class: {selectedStudent.class}</p>
              </div>
              <div className="mt-4 text-right">
                <button
                  onClick={() => setSelectedStudent(null)}
                  className="px-4 py-2 rounded bg-gradient-to-r from-red-500 to-pink-500"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
