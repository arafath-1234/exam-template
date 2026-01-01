// Link is used instead of <a> so page does NOT reload
// Required for React Router navigation
import { Link } from "react-router-dom"

// React hooks:
// useState -> store screen width
// useEffect -> listen to window resize
import { useEffect, useState } from "react"

/*
  Navbar component

  PROPS:
  position:
    - "top"    => navbar fixed at top
    - "bottom" => navbar fixed at bottom
    - "left"   => sidebar on left

  size:
    - if top/bottom => HEIGHT in pixels
    - if left       => WIDTH in pixels
*/
export default function Navbar({
  position = "top",   // DEFAULT: top navbar
  size = 80           // DEFAULT size: 60px
}) {

  /*
    width state stores current window width.
    Used ONLY to decide:
      - full text labels
      - short labels
  */
  const [width, setWidth] = useState(window.innerWidth)

  /*
    useEffect runs ONCE on mount.
    Adds resize listener so navbar updates text
    when screen size changes.
  */
  useEffect(() => {
    const handle = () => setWidth(window.innerWidth)
    window.addEventListener("resize", handle)

    // cleanup (important in exams to avoid warnings)
    return () => window.removeEventListener("resize", handle)
  }, [])

  /*
    Full labels for large screens
  */
  const texts = [
    "Dashboard",
    "TicTacToe",
    "Number Memory",
    "Treasure Hunt",
    "Flappy Bird",
    "Tenzies"
  ]

  /*
    Short labels for small screens
  */
  const short = ["D", "TC","NM", "TH", "TZ"]

  /*
    If screen width < 1400px:
      use short labels
    else:
      use full labels
  */
  const display = width < 1400 ? short : texts

  /*
    Boolean flag:
    true  => sidebar mode
    false => top or bottom navbar
  */
  const isSide = position === "left"

  return (
    <div
      style={{
        /* ===============================
           1️⃣ POSITIONING
           =============================== */

        /*
          position: fixed
          - navbar stays on screen even when scrolling
          - required for top/bottom/side navbars
        */
        position: "fixed",

        /*
          TOP LOGIC:
          - if top navbar => top = 0
          - if sidebar    => top = 0 (start from top)
          - else          => ignore
        */
        top: position === "top" || isSide ? 0 : "auto",

        /*
          BOTTOM LOGIC:
          - if bottom navbar => bottom = 0
          - if sidebar      => bottom = 0 (stretch full height)
          - else            => ignore
        */
        bottom: isSide || position === "bottom" ? 0 : "auto",

        /*
          LEFT LOGIC:
          - sidebar must stick to left
          - top/bottom also start from left edge
        */
        left: 0,

        /* ===============================
           2️⃣ SIZE LOGIC
           =============================== */

        /*
          WIDTH:
          - sidebar => width = size (e.g. 200px)
          - top/bottom => full width
        */
        width: isSide ? size : "100%",

        /*
          HEIGHT:
          - top/bottom => height = size
          - sidebar => auto (height controlled by top:0 & bottom:0)
        */
        height: isSide ? "auto" : size,

        /* ===============================
           3️⃣ LAYOUT USING GRID
           =============================== */

        /*
          CSS Grid is used because:
          - equal spacing is easy
          - no math
          - exam-safe
        */
        display: "grid",

        /*
          For top/bottom navbar:
          - 6 equal columns
          - LOGO + 5 links
        */
        gridTemplateColumns: isSide ? "1fr" : "repeat(6, 1fr)",

        /*
          For sidebar:
          - 6 equal rows
          - LOGO + 5 links
        */
        gridTemplateRows: isSide ? "repeat(6, 1fr)" : "1fr",

        /* ===============================
           4️⃣ VISUAL STYLES
           =============================== */

        background: "#111", // dark background
        color: "white",     // text color

        /*
          zIndex ensures navbar stays above:
          - dashboard
          - games
          - canvas
        */
        zIndex: 1000,
      }}
    >

      {/* LOGO occupies 1 grid cell */}
      <div style={itemStyle}>LOGO</div>

      {/* Each Link occupies exactly one grid cell */}
      <Link to="/dashboard" style={itemStyle}>{display[0]}</Link>
      <Link to="/game/tictactoe" style={itemStyle}>{display[1]}</Link>
      <Link to="/game/numbermemory" style={itemStyle}>{display[2]}</Link>
      <Link to="/game/treasurehunt" style={itemStyle}>{display[3]}</Link>
      <Link to="/game/tenzies" style={itemStyle}>{display[5]}</Link>
      
    </div>
  )
}

/*
  itemStyle:
  Used for LOGO and LINKS

  Makes content:
  - centered vertically
  - centered horizontally
  - clickable
*/
const itemStyle = {
  display: "flex",
  alignItems: "center",      // vertical center
  justifyContent: "center",  // horizontal center
  textDecoration: "none",    // remove underline
  color: "white",
  fontWeight: "bold",
}
