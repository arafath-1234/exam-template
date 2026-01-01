import Navbar from "../components/Navbar"
import { useState, useEffect } from "react"
import Cell from "../components/Cell"
import "./TicTacToe.css"
import { markGameWon } from "../utils/counter"

export default function TicTacToe() {

const [board, setBoard] = useState(["","","","","","","","",""]);
const [player, setPlayer] = useState("X")
const [winner, setWinner] = useState(null)
const boardGame = board.map((x, index) => (<Cell key = {index} value={x} onClick={() => handleClick(index)}/> ))

function handleClick(index){
  if (board[index] !== "" || winner) return
  const newBoard = [...board]
  newBoard[index] = player
  setBoard(newBoard)
  setPlayer(player === "X" ? "O" : "X")
}

useEffect(() => {
  async function check() {
    const w = checkWinner(board)
    if (w) {
      setWinner(w)

      const finished = await markGameWon("tictactoe")
      if (finished) {
        alert("Congratulations! You've won!")
      }
    }
  }

  check()
}, [board])

function checkWinner(board){
  const lines =  [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,4,8],
    [2,4,6],
    [1,4,7],
    [0,3,6],
    [2,5,8]
  ]
 for (let line of lines){
  const [a,b,c] = line 
  const value = board[a]
  if (value != "" &&  value === board[b] && value === board[c] ){
    return value 
  }
}
return null
}



  return (
    <main style={{ paddingTop: "120px", backgroundColor: "white" ,minHeight: "100vh" }}>
      <Navbar />
      <div className ="page-center">
        <div  className="board-container">
                {boardGame}
        </div>
      </div>
      <div style={{ alignContent: "center"}}> Winner is {winner}</div>
    </main> 
  )
}
