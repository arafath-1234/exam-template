import { useState, useEffect } from "react"
import Navbar from "../components/Navbar"
import { markGameWon } from "../utils/counter"

export default function NumberMemory() {
  // ---- screen control ----
  const [phase, setPhase] = useState("onboarding")
  // onboarding | show | input | end

  // ---- game state ----
  const [number, setNumber] = useState("")
  const [answer, setAnswer] = useState("")
  const [score, setScore] = useState(0)

  // ---- stats ----
  const [best, setBest] = useState(0)
  const [totalGames, setTotalGames] = useState(0)

  // ---- generate random number ----
  function generateNumber(len) {
    let n = ""
    for (let i = 0; i < len; i++) {
      n += Math.floor(Math.random() * 10)
    }
    setNumber(n)
  }

  // ---- start game ----
  function startGame() {
    setScore(0)
    setAnswer("")
    generateNumber(1)
    setPhase("show")
  }

  // ---- show number for 3 seconds ----
  useEffect(() => {
    if (phase !== "show") return

    const timer = setTimeout(() => {
      setPhase("input")
    }, 3000)

    return () => clearTimeout(timer)
  }, [phase])

  // ---- submit answer ----
  async function submit() {
    if (answer === number) {
      const newScore = score + 1
      setScore(newScore)
      setAnswer("")

      if (newScore >= 4) {
        // WIN
        setBest(Math.max(best, newScore))
        setTotalGames(t => t + 1)

        const finished = await markGameWon("numbermemory")
        if (finished) {
          alert("Congratulations! You've won!")
        }

        setPhase("end")
      } else {
        generateNumber(number.length + 1)
        setPhase("show")
      }
    } else {
      // LOSE
      setBest(Math.max(best, score))
      setTotalGames(t => t + 1)
      setPhase("end")
    }
  }

  // ---- return to onboarding ----
  function reset() {
    setPhase("onboarding")
    setAnswer("")
  }

  return (
    <main style={{ minHeight: "100vh" ,backgroundColor:"white" }}>
      <Navbar />

      {/* ---------- ONBOARDING ---------- */}
      {phase === "onboarding" && (
        <>
          <div style={{ position: "absolute", top: "30px", left: "40px" }}>
            <div style={{ fontSize: "2rem" }}>Welcome to Number Memory!</div>
            <div style={{ fontSize: "1rem" }}>Get a score of 4 to win!</div>
          </div>

          <div style={{ position: "absolute", bottom: "100px", width: "100%", textAlign: "center" }}>
            <button onClick={startGame}>START</button>
          </div>

          <div style={{ position: "absolute", top: "100px", right: "40px" }}>
            <div>Average: {totalGames === 0 ? 0 : (best / totalGames).toFixed(1)}</div>
            <div>Best: {best}</div>
          </div>
        </>
      )}

      {/* ---------- SHOW NUMBER ---------- */}
      {phase === "show" && (
        <div style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          fontSize: "4rem"
        }}>
          {number}
        </div>
      )}

      {/* ---------- INPUT ---------- */}
      {phase === "input" && (
        <div style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          flexDirection: "column"
        }}>
          <input
            value={answer}
            onChange={e => setAnswer(e.target.value)}
          />
          <button onClick={submit}>Submit</button>
        </div>
      )}

      {/* ---------- END GAME ---------- */}
      {phase === "end" && (
        <div
          onClick={reset}
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
            flexDirection: "column",
            cursor: "pointer"
          }}
        >
          <div>Score: {score}</div>
          <div>Number: {number}</div>
          <div>Your Answer: {answer}</div>
          <div>{score >= 4 ? "You've Won :)" : "You've Lost :("}</div>
          <div>click anywhere to return</div>
        </div>
      )}
    </main>
  )
}
