
import { useState, useEffect } from "react";

function Song(props) {

    // Store the image URL
    const [imageUrl, setImageUrl] = useState("");

    // Store whether the image is loading
    const [isLoading, setIsLoading] = useState(true);

    // Store whether the image failed
    const [imageFailed, setImageFailed] = useState(false);

    <img
    src={imageUrl}
    alt={props.title}
    className="song-image"
/>
    // Search for the song image
    useEffect(function () {

        async function getSongImage() {

            try {

                // Create the search URL
                const searchText = props.title + " " + props.artist;

                const searchUrl =
                    "https://itunes.apple.com/search?term=" +
                    encodeURIComponent(searchText) +
                    "&entity=song&limit=5";


                // Request the information
                const response = await fetch(searchUrl);

                // Check if the request was successful
                if (!response.ok) {

                    throw new Error("Unable to get song information");

                }


                // Convert the response into JSON
                const data = await response.json();


                // Check whether a song was found
                if (data.results.length > 0) {

                    // Get the image URL
                    const artworkUrl = data.results[0].artworkUrl100;

                    // Make the image larger
                    const largeImageUrl = artworkUrl.replace(
                        "100x100bb",
                        "600x600bb"
                    );

                    // Save the image URL
                    setImageUrl(largeImageUrl);

                } else {

                    // No image was found
                    setImageFailed(true);

                }

            } catch (error) {

                // Display an error in the console
                console.log("Image error:", error);

                // Show the fallback design
                setImageFailed(true);

            }

            // Stop showing the loading message
            setIsLoading(false);

        }


        // Run the search
        getSongImage();


    }, [props.title, props.artist]);


    return (

        <div className="song-card">

            <div className="song-image-container">

                {/* Show loading message */}
                {isLoading && (

                    <div className="image-placeholder">

                        🎵

                    </div>

                )}


                {/* Show the image if it is available */}
                {!isLoading && imageUrl !== "" && !imageFailed && (

                    <img
                        src={imageUrl}
                        alt={props.title}
                        className="song-image"

                        onError={function () {

                            setImageFailed(true);

                        }}
                    />

                )}


                {/* Show fallback if image is unavailable */}
                {!isLoading && (imageUrl === "" || imageFailed) && (

                    <div className="image-placeholder">

                        🎵

                    </div>

                )}

            </div>


            <div className="song-information">

                <h3>{props.title}</h3>

                <p>{props.artist}</p>


                <span className="song-genre">

                    {props.genre}

                </span>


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