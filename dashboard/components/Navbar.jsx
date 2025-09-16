import Link from "next/link"
import { useContext } from "react"
import { ThemeContext } from "../context/ThemeContext"
import { motion } from "framer-motion"

export default function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <motion.nav
      className="flex items-center justify-between p-4 rounded-2xl mb-6 shadow-lg bg-gradient-to-r from-cyan-600/80 to-purple-700/80 backdrop-blur-md border border-white/10"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 80 }}
    >
      <h1 className="text-xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-yellow-200 to-pink-300">
        🌍 Igebra Dashboard
      </h1>

      <div className="flex items-center gap-6">
        <Link href="/" className="hover:text-yellow-300">Dashboard</Link>
        <Link href="/analytics" className="hover:text-yellow-300">Analytics</Link>
        <Link href="/students" className="hover:text-yellow-300">Students</Link>
        <Link href="/about" className="hover:text-yellow-300">About</Link>

        <button
          onClick={toggleTheme}
          className="px-3 py-1 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 shadow hover:opacity-80 transition"
        >
          {theme === "dark" ? "🌞 Light" : "🌙 Dark"}
        </button>
      </div>
    </motion.nav>
  )
}
