export default function Log({ gameTurns }) {
	return (
		<ol id="log">
			{/* ${console.log(`this is coming from the Log component` , gameTurns)}
            <li>${`player`}</li> */}
			{gameTurns.map((turn) => {
				const { player, square } = turn;
				const { row, col } = square;

				return (
					<li>
						<span>{`Player ${player} pressed Row: ${row}, Column: ${col}`}</span>
					</li>
				);
			})}
		</ol>
	);
}
