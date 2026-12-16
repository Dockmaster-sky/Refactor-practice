// imdbID
// api https://www.omdbapi.com/?apikey=79b2ef79&s=${keyWord}
// okay so lets set up an api that loads on mount for the movie details. it will be on the url address sent via the link.
// tt0093593


// call the new api on click. you will need to get the info for the card that was clicked and send it to the dynamic api call.
// pass in the information via props to your details component, and set up a loading state and a .map()

// what if when i click on the card, the route dynamically pulls the imdbID, and useparams can grab it, then the loading state and 
// api get called, and that populates the page data?





import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

function MovieDetails({ loading, setLoading }) {
    const [movie, setMovie] = useState(null);
    const { imdbID } = useParams()
    
    async function callImdbId() {
        setLoading(true)
        try {
            const { data } = await axios.get(`https://www.omdbapi.com/?apikey=79b2ef79&i=${imdbID}`);
            console.log(data);
            setMovie(data);
        } catch (error) {
            console.error("Could not load movie detials:", error);
        } finally {
            setLoading(false);
        }
  }
    
    useEffect(() => {
        callImdbId()
    },[imdbID])

    

  return (
    <>
        <div className="container">
            <div className="row">
                <Link to="/" className="nav__link link__hover--effect black">
                    <p className="back__link">Back</p>
                </Link>
              

                   
                { loading ? 
                ( <p>Loading...</p>) : movie ? (
                   <div className="movie__details--container">
                        <div className="movie__details--footer">
                            <h2>{movie.Title}</h2>
                            <h2>Genre: {movie.Genre}</h2>
                        </div>
                        <div className="movie__details--wrapper">
                            <div className="movie__poster--wrap">
                                <div className="movie__details--poster">
                                    <img src={movie.Poster} alt="no image found" className="movie__details--img"/>
                                </div>
                            </div>
                            <div className="movie__details--info">
                                
                                <p>{movie.Plot}</p>
                                <h2>Actors: {movie.Actors}</h2>
                                <h2>Awards: {movie.Awards}</h2>
                                <h2>Language: {movie.Language}</h2>
                                <h2>Rated: {movie.Rated}</h2>
                                <h2>Released: {movie.Released}</h2>
                                <h2>Run Time: {movie.Runtime}</h2>
                                <h2>Year: {movie.Year}</h2>
                                <h2>IMDB Rating: {movie.imdbRating}</h2>
                            </div>
                        </div>
                        
                    </div> ) : (
                        <p> Movie could not be loaded.</p>
                    )
                }
            </div>
        </div>
    </>
  )
}

export default MovieDetails