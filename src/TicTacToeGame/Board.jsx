import React, { useState } from 'react'
import Squre from './Squre'

const Board = () => {
  const [state, setState] = useState(Array(9).fill(null))
  const [isXturn, setIsXturn] = useState(true)

  const checkWinner = () => {
    const winnerLogic = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6]
    ]

    for (let combo of winnerLogic) {
      const [a, b, c] = combo
      if (state[a] && state[a] === state[b] && state[a] === state[c]) {
        return state[a]
      }
    }
    return null
  }

  const winner = checkWinner()

  const handleClick = (index) => {
    if (state[index] || winner) return

    const copyState = [...state]
    copyState[index] = isXturn ? "X" : "O"
    setState(copyState)
    setIsXturn(!isXturn)
  }

  return (
    <div className="board-container">
      {winner ? (
        <h2>Winner is: {winner}</h2>
      ) : (
        <>
          <div className="board-row">
            <Squre onClick={() => handleClick(0)} value={state[0]} />
            <Squre onClick={() => handleClick(1)} value={state[1]} />
            <Squre onClick={() => handleClick(2)} value={state[2]} />
          </div>
          <div className="board-row">
            <Squre onClick={() => handleClick(3)} value={state[3]} />
            <Squre onClick={() => handleClick(4)} value={state[4]} />
            <Squre onClick={() => handleClick(5)} value={state[5]} />
          </div>
          <div className="board-row">
            <Squre onClick={() => handleClick(6)} value={state[6]} />
            <Squre onClick={() => handleClick(7)} value={state[7]} />
            <Squre onClick={() => handleClick(8)} value={state[8]} />
          </div>
        </>
      )}
    </div>
  )
}

export default Board
