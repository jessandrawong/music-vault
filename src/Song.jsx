/* Receive Props */
function Song(props) {

    return (
        <div className="song-card">

            {/* Song image here */}
            <img
                className="song-image"
                src={props.image}
                alt={props.title}
            />

            {/* Song information */}
            <div className="song-information">

                <h3 className="song-title">
                    {props.title}
                </h3>

                <p className="song-artist">
                    {props.artist}
                </p>

                <p className="song-genre">
                    {props.genre}
                </p>

                {/* Display the rating */}
                <div className="song-rating">

                    <span className="rating-stars">
                        {"★".repeat(props.rating)} 
                        {"☆".repeat(5 - props.rating)} 
                    </span>

                    <span className="rating-number">
                        {props.rating}/5
                    </span>

                </div>

            </div>

        </div>
    );
}

export default Song;