import "./App.css";
import { useState } from "react";
import Player from "./components/Player";
import GameBoard from "./components/GameBoard";
import Log from "./components/Log";
import GameOver from "./components/GameOver.jsx";
import { WINNING_COMBINATIONS } from "../winning-combinations.js";

let initialBoard = [
	[null, null, null],
	[null, null, null],
	[null, null, null],
];



function App() {
	const [gameTurns, SetGameTurns] = useState([]);
	const [players, setPlayers] = useState({
		X: "player 1",
		O: "player 2",
	});

	function deriveActivePlayer(gameTurns) {
		let currentPlayer = "X";

		if (gameTurns.length > 0 && gameTurns[0].player === "X") {
			currentPlayer = "O";
		}

		return currentPlayer;
	}

	const activePlayer = deriveActivePlayer(gameTurns);

	/* 
		this function doesnt update the board,
		it just logs the row and column index of the square that was clicked.
		notice how in his function we dont update the actual board but rather
		we update the gameTurns state with the current player and the square that was clicked.
	*/
	function handleSelectSquare(rowIndex, colIndex, currentPlayer) {
		console.log("Row:", rowIndex, "Column:", colIndex);
		SetGameTurns((prevTurns) => {
			currentPlayer = deriveActivePlayer(prevTurns);
			const updatedTurns = [
				{
					player: currentPlayer,
					square: { row: rowIndex, col: colIndex },
				},
				...prevTurns,
			];
			console.log(gameTurns);
			return updatedTurns;
		});
	}

	function handleNameChange(playerName, symbol) {
		setPlayers((prevPlayers) => ({
			...prevPlayers,
			[symbol]: playerName
		}));
	}

	function handleRestart(){
		SetGameTurns([]);
		// updatedBoard = [...initialBoard.map((innerArray) => [...innerArray])];
	}

	// Create a deep copy of the initial board
	// and if we reach the end of the game, resetting the board will work because
	// the game state is stored in the gameTurns array so we just reset with setGameTurns([]),
	// ensuring that the board is built from the gameTurns state (in which case if found empty will just load the initalBoard).
	let updatedBoard = [...initialBoard.map((innerArray) => [...innerArray])];

	// even if a re-render occurs mid-game, the board is built again from the gameTurns state.
	for (let turn of gameTurns) {
		const { player, square } = turn;
		const { row, col } = square;

		updatedBoard[row][col] = player;
	}

	let winner;
	for (let combination of WINNING_COMBINATIONS) {
		let firstSquareSymbol =
			updatedBoard[combination[0].row][combination[0].column];
		let secondSquareSymbol =
			updatedBoard[combination[1].row][combination[1].column];
		let thirdSquareSymbol =
			updatedBoard[combination[2].row][combination[2].column];

		if (
			firstSquareSymbol &&
			firstSquareSymbol === secondSquareSymbol &&
			firstSquareSymbol === thirdSquareSymbol
		) {
			winner = players[firstSquareSymbol];
		}
	}

	let isDraw = false;

	if (!winner && gameTurns.length === 9) {
		isDraw = true;
	}

	return (
		<main>
			<div id="game-container">
				<ol id="players" className="highlight-player">
					<Player
						playerName="Player 1"
						symbol={"X"}
						isActive={activePlayer === "X"}
						onNameChange={handleNameChange}
					/>
					<Player
						playerName="Player 2"
						symbol={"O"}
						isActive={activePlayer === "O"}
						onNameChange={handleNameChange}
					/>
				</ol>
				{(winner || isDraw) && <GameOver winner={winner} onRestart={handleRestart} />}
				<GameBoard
					board={updatedBoard}
					onSelectSquare={handleSelectSquare}
					currentPlayer={activePlayer}
				/>
			</div>
			<Log gameTurns={gameTurns} board={updatedBoard} />
		</main>
	);
}

export default App;
