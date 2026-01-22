const API_URL = "http://localhost:2500/list";

export async function fetchGames(search = "") {
    const url = search
        ? `${API_URL}?search=${encodeURIComponent(search)}`
        : API_URL;

    const res = await fetch(url);
    if (!res.ok) {
        throw new Error("Failed to fetch games");
    }
    return res.json();
}
