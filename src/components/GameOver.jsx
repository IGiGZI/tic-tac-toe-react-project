export default function GameOver({ winner, onRestart }) {
    return(
        <div id="game-over">
            <h2>
                {winner && `Nice job ${winner}, you won !`}
                {!winner && `its a draw !`}
                {console.log(winner)}
            </h2>
            <button onClick={onRestart}>Rematch</button>
        </div>
    )
}