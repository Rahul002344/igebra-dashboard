import "../styles/globals.css"
import Navbar from "../components/Navbar"
import { ThemeProvider } from "../context/ThemeContext"
import Particles from "react-tsparticles"

export default function App({ Component, pageProps }) {
  return (
    <ThemeProvider>
      <div className="min-h-screen text-white transition-colors duration-700 dark:from-gray-900 dark:via-black dark:to-gray-800">
        {/* Particle background */}
        <Particles
          id="particles-js"
          options={{
            background: { color: "transparent" },
            fpsLimit: 60,
            interactivity: {
              events: { onHover: { enable: true, mode: "repulse" } },
              modes: { repulse: { distance: 100, duration: 0.4 } },
            },
            particles: {
              color: { value: "#ffffff" },
              links: { enable: true, color: "#ffffff", opacity: 0.3 },
              move: { enable: true, speed: 1 },
              number: { value: 50 },
              opacity: { value: 0.5 },
              shape: { type: "circle" },
              size: { value: { min: 1, max: 3 } },
            },
          }}
        />

        <Navbar />
        <main className="p-6 relative z-10">
          <Component {...pageProps} />
        </main>
      </div>
    </ThemeProvider>
  )
}
