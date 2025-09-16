import { motion } from "framer-motion"

export default function ChartCard({ children, title }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="glass-card transition-transform duration-300"
    >
      <h3 className="text-lg font-semibold mb-3 text-cyan-200">{title}</h3>
      <div>{children}</div>
    </motion.div>
  )
}
