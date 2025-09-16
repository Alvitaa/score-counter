import "./Scoreboard.css"

export default function Scoreboard({players, func}) {
    const count = players.length;
    let gridClass = "";

    if (count < 2) {
        gridClass = "";
    } else if (count < 3 || count === 4) {
        gridClass = "grid-cols-2";
    } else if (count <7) {
        gridClass = "grid-cols-3";
    } else gridClass = "grid-cols-4";

    return (
        <main className={gridClass}>
            {players.map((player, index) => (
                <div key={index} className="scorecard" onClick={() => func(player.id)}>
                    <p>{player.points}</p>
                </div>
            ))}
        </main>
    );
}