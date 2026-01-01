import { useEffect, useState } from "react"
import Navbar from "../components/Navbar"
import { loadInitialScore, resetScore } from "../utils/counter"

export default function Dashboard() {
  const [remain, setRemain] = useState(null)

  useEffect(() => {
    async function load() {
      const v = await loadInitialScore()
      setRemain(v)
    }
    load()
  }, [])

  return (
    <>
      <Navbar />

      <div
        style={{
          width: "100vw",
          textAlign: "center",
          minHeight: "100vh",
          backgroundColor: "black"
        }}
      >
        {remain !== null && (
          <div
            style={{
              height: "100vh",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <h1 style={{ color: "#fc8", fontSize: "3em" }}>
              Games you need to win:
            </h1>

            <div style={{ fontSize: "4em", color: "red" }}>
              {remain}
            </div>

            <button
              onClick={async () => {
                const v = await resetScore()
                setRemain(v)
              }}
              style={{
                fontSize: "3em",
                color: "brown",
                marginTop: "20px",
                background: "none",
                border: "1px solid brown",
              }}
            >
              Reset
            </button>
          </div>
        )}
      </div>
    </>
  )
}
