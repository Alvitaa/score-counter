import { useState } from 'react';
import './App.css';
import Navbar from './components/navbar/Navbar';
import Scoreboard from './components/Scorecard/Scoreboard';

function App() {
  const [players, setPlayers] =useState([
    {id:1, name:"Player 1", points:0},
    {id:2, name:"Player 2", points:0},
    {id:3, name:"Player 3", points:0},
    {id:4, name:"Player 4", points:0},
    /* {id:5, name:"Player 5", points:0},
    {id:6, name:"Player 6", points:0}, */
  ]);

  const addPoint = (id) => {
    setPlayers((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, points: p.points + 1 } : p
      )
    );
  };

  return (
    <>
      <Navbar />
      <Scoreboard players={players} func={addPoint}/>
    </>
  );
}

export default App;
