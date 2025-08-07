import { useState } from "react";

export default function Player({ playerName, symbol, isActive, onNameChange }) {

    const [enteredName, setEnteredName] = useState(playerName);
    const [isEditing, setIsEditing] = useState(false);

    let editablePlayerName = enteredName;


    function handleNameChangeClick() {
        setIsEditing((editingState) => !editingState)
        // passing the name and symbol to the onNameChange function
        // so we update the player state in the app to use it in showing te winner's name
            onNameChange(enteredName, symbol);
        
    }

    function handleNameChange(event) {
        setEnteredName(event.target.value); 
    }

    if (isEditing){
        editablePlayerName = <input type="text" value={enteredName} onChange={handleNameChange}/>
    }

    return(
        <li className={isActive ? 'active' : undefined}>
            <span className="player">
                {editablePlayerName}
                <span className="player-symbol">{symbol}</span>
            </span>
            <button onClick={handleNameChangeClick}>{isEditing ? 'save' : 'edit'}</button>
        </li>
    )
}