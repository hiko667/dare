import { useState } from 'react'
import './App.css'

import CasinoScreen from './CasinoScreen'
import GameSceen from './GameScreen'
import PrepareScreen from './PrepareScreen'

function App() {

    const [players, setPlayers] = useState([])
    const [round, setRound] = useState(0)
    const [gamePart, setGamePart] = useState("Start")
    const addPlayer = (name) => {
        setPlayers([...players, {"name" : name, "score" : 0}])
    }

    const rounds = {
        "Start" : <PrepareScreen players={players} 
            startGane = {() => setGamePart("Gameplay")} />,
        "Gameplay" : <GameSceen/>,
    }
    console.log(gamePart)
    return (
        <>
            <div className='w-100 h-100 bg-dark'>
                {
                    rounds[gamePart] || null
                }
            </div>
        </>
    )
}

export default App
