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

//you will need a left side box for the poster, a list of the details on the right,
// and the final information on the bottom.

function MovieDetails({ setLoading, loading }) {
    const [movieId, setMovieId] = useState()
    async function callImdbId() {
    const { data } = await axios.get(`https://www.omdbapi.com/?apikey=79b2ef79&i=tt0093593`);
    console.log(data);
    setMovieId(data)

    setTimeout(() => {
    //   setLoading(false)
    }, 1000)
  }
    
    useEffect(() => {
        callImdbId()
        console.log(useParams, "your useParams text")
    },[])

    

  return (
    <>
        <div className="container">
            <div className="row">
                <Link to="/" className="nav__link link__hover--effect black">
                    <p>Back</p>
                </Link>
              

                   
                { loading ? 
                ( <div className="movie__details--container">
                        <div className="movie__details--wrapper">
                            <div className="movie__poster--wrap">
                                <div className="movie__details--poster">
                                    <img src={null} className="movie__details--img"/>
                                </div>
                            </div>
                            <div className="movie__details--info">
                                
                                <h2>Actors: Actors</h2>
                                <h2>Awards: Awards</h2>
                                <h2>Language: Language</h2>
                                <h2>Rated: Rated</h2>
                                <p>Plot: Plot</p>
                                <h2>Released: Released</h2>
                                <h2>Run Time: Runtime</h2>
                                <h2>Year: Year</h2>
                                <h2>IMDB Rating: imdbRating</h2>
                            </div>
                        </div>
                        <div className="movie__details--footer">
                            <h2>title</h2>
                            <h2>Genre: Genre</h2>
                        </div>
                    </div> ) : (
                    movieId.Title.map((movie) => (
                        <div className="movie__details--container">
                        <div className="movie__details--wrapper">
                            <div className="movie__poster--wrap">
                                <div className="movie__details--poster">
                                    <img src={movie.Poster} className="movie__details--img"/>
                                </div>
                            </div>
                            <div className="movie__details--info">
                                
                                <h2>Actors: {movie.Actors}</h2>
                                <h2>Awards: {movie.Awards}</h2>
                                <h2>Language: {movie.Language}</h2>
                                <h2>Rated: {movie.Rated}</h2>
                                <p>Plot: {movie.Plot}</p>
                                <h2>Released: {movie.Released}</h2>
                                <h2>Run Time: {movie.Runtime}</h2>
                                <h2>Year: {movie.Year}</h2>
                                <h2>IMDB Rating: {movie.imdbRating}</h2>
                            </div>
                        </div>
                        <div className="movie__details--footer">
                            <h2>{movie.Title}</h2>
                            <h2>Genre: {movie.Genre}</h2>
                        </div>
                    </div>
                    ))
                    )
                }
            </div>
        </div>
    </>
  )
}

export default MovieDetails