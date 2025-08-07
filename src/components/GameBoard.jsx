export default function GameBoard({ board, onSelectSquare, currentPlayer }){
    return(
        <ol id="game-board">
            {
                board.map((row, rowIndex) => {
                    return(
                        <li key={rowIndex}>
                            <ol>
                                {row.map((playerSymbol, colIndex) => {
                                    return(
                                        <li key={colIndex}>
                                            <button onClick={() => onSelectSquare(rowIndex, colIndex, currentPlayer)} disabled={playerSymbol !== null}>{playerSymbol}</button>
                                        </li>
                                    )
                                })}
                            </ol>
                        </li>
                    )
                })
            }
        </ol>
    )
}