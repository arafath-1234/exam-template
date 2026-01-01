export async function loadInitialScore() {
  const saved = localStorage.getItem("remaining")
  
  if (saved !== null) return parseInt(saved)

  const data = await fetch("https://cgi.cse.unsw.edu.au/~cs6080/raw/data/score.json")
  const json = await data.json()
  localStorage.setItem("remaining", json.score)
  return json.score
}

export function saveScore(v) {
  localStorage.setItem("remaining", v)
}

export async function resetScore() {

  const data = await fetch("https://cgi.cse.unsw.edu.au/~cs6080/raw/data/score.json")
  const json = await data.json()
  localStorage.setItem("remaining", json.score)
  localStorage.removeItem("gamesWon")
  return json.score
}

export async function markGameWon(gameName) {
  // --- decrement EVERY win ---
  let remain = parseInt(localStorage.getItem("remaining"))
  if (remain > 0) {
    remain--
    localStorage.setItem("remaining", remain)
  }

  // --- track unique games for stat panel ONLY ---
  const won = JSON.parse(localStorage.getItem("gamesWon")) || {}
  won[gameName] = true
  localStorage.setItem("gamesWon", JSON.stringify(won))

  // --- completion logic ---
  if (remain === 0) {
    const data = await fetch(
      "https://cgi.cse.unsw.edu.au/~cs6080/raw/data/score.json"
    )
    const json = await data.json()

    localStorage.setItem("remaining", json.score)
    localStorage.removeItem("gamesWon")

    return true
  }

  return false
}

