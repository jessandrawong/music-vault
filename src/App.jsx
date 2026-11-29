import { useState } from "react";

import Song from "./Song.jsx";


function App() {

    // ------------------------------------
    // 1. Create the music collection
    // ------------------------------------

    const [songs, setSongs] = useState([
        {
            id: 1,
            title: "Rolling in the Deep",
            artist: "Adele",
            genre: "Pop",
            rating: 5,
            
        },
        {
            id: 2,
            title: "Blinding Lights",
            artist: "The Weeknd",
            genre: "R&B",
            rating: 5,
            
        },
        {
            id: 3,
            title: "Endless Praise",
            artist: "Planetshakers",
            genre: "Electronic",
            rating: 4,
            
        },
        {
            id: 4,
            title: "Sorry Sorry",
            artist: "Super Junior",
            genre: "K-pop",
            rating: 5,
            
        },
        {
            id: 5,
            title: "How Great is Our God",
            artist: "Chris Tomlin",
            genre: "Pop",
            rating: 4,
            
        },
        {
            id: 6,
            title: "Somebody that I used to know",
            artist: "Gotye",
            genre: "Indie",
            rating: 5,
            
        }
    ]);


    // ------------------------------------
    // 2. Create the selected genre state
    // ------------------------------------

    const [selectedGenre, setSelectedGenre] = useState("All");


    // ------------------------------------
    // 3. Create form states
    // ------------------------------------

    const [songTitle, setSongTitle] = useState("");

    const [songArtist, setSongArtist] = useState("");

    const [songGenre, setSongGenre] = useState("Pop");

    const [songRating, setSongRating] = useState("5");

    const [songImage, setSongImage] = useState("");


    // ------------------------------------
    // 4. Create the genre list
    // ------------------------------------

    const genres = [
        "All",
        "Pop",
        "R&B",
        "Indie",
        "K-pop",
        "Electronic"
    ];


    // ------------------------------------
    // 5. Filter the songs
    // ------------------------------------

        const filteredSongs = songs.filter(function (song) {

        if (selectedGenre === "All") {

            return true;

        } else {

            return song.genre === selectedGenre;

        }

    });

    {filteredSongs.map(function (song) {

    return (

        <Song
            key={song.id}
            title={song.title}
            artist={song.artist}
            genre={song.genre}
            rating={song.rating}
        />

    );

})}

    // ------------------------------------
    // 6. Add a new song
    // ------------------------------------

    function handleAddSong(event) {

        // Prevent the page from refreshing
        event.preventDefault();


        // Check if the title is empty
        if (songTitle.trim() === "") {

            alert("Please enter a song title.");

            return;

        }


        // Check if the artist is empty
        if (songArtist.trim() === "") {

            alert("Please enter the artist name.");

            return;

        }


        // Create a new song object
        const newSong = {

            id: Date.now(),

            title: songTitle,

            artist: songArtist,

            genre: songGenre,

            rating: Number(songRating),

            image: songImage

        };


        // Add the new song to the collection
        setSongs(function (currentSongs) {

            return [...currentSongs, newSong];

        });


        // Clear the form after adding
        setSongTitle("");

        setSongArtist("");

        setSongGenre("Pop");

        setSongRating("5");

        setSongImage("");

    }


    // ------------------------------------
    // 7. Display the application
    // ------------------------------------

    return (

        <div className="app-container">

            {/* Header */}
            <header className="header">

                <div className="header-content">

                    <div className="brand">

                        <div className="brand-icon">
                            ♫
                        </div>

                        <div>

                            <h1>
                                Music<span>Vault</span>
                            </h1>

                            <p>
                                Your personal music collection.
                            </p>

                        </div>

                    </div>


                    {/* Live song count */}
                    <div className="song-count">

                        <span className="count-icon">
                            ♪
                        </span>

                        <span>
                            {filteredSongs.length} songs
                        </span>

                    </div>

                </div>

            </header>


            {/* Main content */}
            <main className="main-content">


                {/* Introduction */}
                <section className="welcome-section">

                    <div>

                        <p className="welcome-label">
                            YOUR PERSONAL PLAYLIST
                        </p>

                        <h2>
                            Your music, your mood.
                        </h2>

                        <p className="welcome-description">
                            Keep your favorite songs in one place.
                            Discover your collection and add new
                            music whenever you want.
                        </p>

                    </div>

                    <div className="music-decoration">
                        ♫
                    </div>

                </section>


                {/* Genre filters */}
                <section className="filter-section">

                    <div className="section-heading">

                        <h2>
                            Explore your collection
                        </h2>

                        <p>
                            Filter your songs by genre.
                        </p>

                    </div>


                    <div className="filter-buttons">

                        {genres.map(function (genre) {

                            return (

                                <button
                                    key={genre}
                                    className={
                                        selectedGenre === genre
                                            ? "filter-button active"
                                            : "filter-button"
                                    }
                                    onClick={function () {

                                        setSelectedGenre(genre);

                                    }}
                                >

                                    {genre}

                                </button>

                            );

                        })}

                    </div>

                </section>


                {/* Song collection */}
                <section className="collection-section">


                    <div className="collection-heading">

                        <h2>
                            ♫ My Songs
                        </h2>

                        <p>
                            Showing {filteredSongs.length} songs
                        </p>

                    </div>


                    {/* Display the songs */}
                    <div className="song-grid">

                        {filteredSongs.map(function (song) {

                            return (

                                <Song
                                    key={song.id}
                                    image={song.image}
                                    title={song.title}
                                    artist={song.artist}
                                    genre={song.genre}
                                    rating={song.rating}
                                />

                            );

                        })}


                        {/* Display this message when there are no songs */}
                        {filteredSongs.length === 0 && (

                            <div className="empty-message">

                                <div className="empty-icon">
                                    ♫
                                </div>

                                <h3>
                                    No songs found
                                </h3>

                                <p>
                                    There are no songs in this genre yet.
                                </p>

                            </div>

                        )}

                    </div>

                </section>


                {/* Add a new song form */}
                <section className="add-song-section">

                    <div className="form-heading">

                        <div className="add-icon">
                            +
                        </div>

                        <div>

                            <h2>
                                Add a Song
                            </h2>

                            <p>
                                Add another favorite to your collection.
                            </p>

                        </div>

                    </div>


                    <form onSubmit={handleAddSong}>


                        {/* Song title */}
                        <div className="form-group">

                            <label htmlFor="song-title">
                                Song Title
                            </label>

                            <input
                                type="text"
                                id="song-title"
                                placeholder="Enter song title"
                                value={songTitle}
                                onChange={function (event) {

                                    setSongTitle(event.target.value);

                                }}
                            />

                        </div>


                        {/* Artist */}
                        <div className="form-group">

                            <label htmlFor="song-artist">
                                Artist
                            </label>

                            <input
                                type="text"
                                id="song-artist"
                                placeholder="Enter artist name"
                                value={songArtist}
                                onChange={function (event) {

                                    setSongArtist(event.target.value);

                                }}
                            />

                        </div>


                        {/* Image URL */}
                        <div className="form-group">

                            <label htmlFor="song-image">
                                Cover Image URL
                            </label>

                            <input
                                type="text"
                                id="song-image"
                                placeholder="Paste an image URL (optional)"
                                value={songImage}
                                onChange={function (event) {

                                    setSongImage(event.target.value);

                                }}
                            />

                        </div>


                        {/* Genre */}
                        <div className="form-group">

                            <label htmlFor="song-genre">
                                Genre
                            </label>

                            <select
                                id="song-genre"
                                value={songGenre}
                                onChange={function (event) {

                                    setSongGenre(event.target.value);

                                }}
                            >

                                <option value="Pop">
                                    Pop
                                </option>

                                <option value="R&B">
                                    R&B
                                </option>

                                <option value="Indie">
                                    Indie
                                </option>

                                <option value="K-pop">
                                    K-pop
                                </option>

                                <option value="Electronic">
                                    Electronic
                                </option>

                            </select>

                        </div>


                        {/* Rating */}
                        <div className="form-group">

                            <label htmlFor="song-rating">
                                Rating
                            </label>

                            <select
                                id="song-rating"
                                value={songRating}
                                onChange={function (event) {

                                    setSongRating(event.target.value);

                                }}
                            >

                                <option value="1">
                                    1 / 5
                                </option>

                                <option value="2">
                                    2 / 5
                                </option>

                                <option value="3">
                                    3 / 5
                                </option>

                                <option value="4">
                                    4 / 5
                                </option>

                                <option value="5">
                                    5 / 5
                                </option>

                            </select>

                        </div>


                        {/* Submit button */}
                        <button
                            type="submit"
                            className="add-song-button"
                        >

                            <span>
                                ♫
                            </span>

                            Add to MusicVault

                        </button>

                    </form>

                </section>


            </main>


            {/* Footer */}
            <footer className="footer">

                <p>
                    Made with Love and music.
                </p>

                <p>
                    MusicVault — Your music, your collection.
                </p>

            </footer>

        </div>

    );

}

export default App;