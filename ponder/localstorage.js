// key value pairs
// localStorage.setItem(key, value)
// let cart = localStorage.getItem(key)
// JSON.parse(cart)

const STORAGE_KEY = "songs";
const form = document.querySelector("#song-form");
const songList = document.getElementById("song-list")

function getSongs() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

function saveSongs(title, artist) {
    const song = {
        id: "song-" + Date.now(),
        title,
        artist
    };
    const songs = getSongs();

    songs.push(song);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(song));

}

function removeSong(id) {

}

function renderSongs() {
    const songs = getSongs();
    let html = "";

    songs.forEach((song) => {
        html += `
        <li>${song.title} -- ${song.artist} <button type="button" id="${song.id}">Remove</button>
        </li>
        `
    });

    songList.innerHTML = html;

    songs.forEach((song) => {
        const btn = document.getElementById(song.id);
        btn.addEventListener("click", () => removeSong(song.id));
    });
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("title").value;
    const artist = document.getElementById("artist").value;

    saveSongs(title, artist);
    renderSongs();
    form.reset();
})

renderSongs();