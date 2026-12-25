import { useState } from "react";
import { Button, Form, InputGroup, ListGroup } from "react-bootstrap";

export default function PrepareScreen({ addPlayer, startGame, players }) {
    const [playerName, setPlayerName] = useState("");

    const handleAdd = (e) => {
        e.preventDefault();
        if (playerName.trim() !== "") {
            addPlayer(playerName.trim());
            setPlayerName("");
        }
    };

    return (
        <div className="w-100 h-100 bg-dark text-white p-4">
            <Form onSubmit={handleAdd} className="mb-3">
                <InputGroup>
                    <Form.Control
                        type="text"
                        placeholder="Imię gracza"
                        value={playerName}
                        onChange={(e) => setPlayerName(e.target.value)}
                    />
                    <Button type="submit" variant="primary">
                        Dodaj
                    </Button>
                </InputGroup>
            </Form>

            <ListGroup className="mb-3">
                {players.map((player, index) => (
                    <ListGroup.Item
                        key={index}
                        className="bg-secondary text-white"
                    >
                        {player}
                    </ListGroup.Item>
                ))}
            </ListGroup>

            <Button
                variant="success"
                className="w-100"
                onClick={startGame}
                disabled={players.length === 0}
            >
                Start
            </Button>
        </div>
    );
}