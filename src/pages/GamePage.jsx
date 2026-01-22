import React, { useEffect, useState } from "react";
import { fetchGames } from "../api/GamesApi";
import GameCard from "../components/GameCard";
import SearchBar from "../components/SearchBar";

export default function GamesPage() {
    const [games, setGames] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadGames();
    }, []);

    const loadGames = async (query = "") => {
        try {
            setLoading(true);
            const data = await fetchGames(query);
            setGames(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSearchChange = (value) => {
        setSearch(value);
        loadGames(value);
    };

    return (
        <div
            style={{
                maxWidth: "1200px",
                margin: "40px auto",
                padding: "0 16px",
                background: "#f5f6f8",
            }}
        >
            <h1
                style={{
                    fontSize: "28px",
                    fontWeight: "700",
                    marginBottom: "24px",
                }}
            >
                Game deals
            </h1>

            <SearchBar value={search} onChange={handleSearchChange} />

            {loading && <p>Loading...</p>}

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
                    gap: "24px",
                }}
            >
                {games.map((game) => (
                    <GameCard key={game.id} game={game} />
                ))}
            </div>
        </div>
    );
}
