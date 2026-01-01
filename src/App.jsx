import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import NumberMemory from './pages/NumberMemory'
import TreasureHunt from './pages/TreasureHunt'
import FlappyBird from './pages/FlappyBird'
import Tenzies from './pages/Tenzies'
import "./App.css";
import TicTacToe from './pages/TicTacToe'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/game/numbermemory" element={<NumberMemory />} />
        <Route path="/game/treasurehunt" element={<TreasureHunt />} />
        <Route path="/game/flappybird" element={<FlappyBird />} />
        <Route path="/game/tenzies" element={<Tenzies />} />
        <Route path="/game/tictactoe" element={<TicTacToe />} />
      </Routes>
    </BrowserRouter>
  )
}
