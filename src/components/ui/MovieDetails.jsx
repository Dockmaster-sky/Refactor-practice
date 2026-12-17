
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

function MovieDetails({ loading, setLoading }) {
    const [movie, setMovie] = useState(null);
    const { imdbID } = useParams()
    
    
    
    useEffect(() => {
        async function callImdbId() {
            setLoading(true)
            try {
                const { data } = await axios.get(`https://www.omdbapi.com/?apikey=79b2ef79&i=${imdbID}`);
                console.log(data);
                setMovie(data);
            } catch (error) {
                console.error("Could not load movie details:", error);
            } finally {
                setLoading(false);
            }
        }
        callImdbId();
    }, [imdbID, setLoading]);

    

  return (
    <>
        <div className="container">
            <div className="row movie__details--row">
                <div className="back_btn">
                    <Link to="/" className="nav__link link__hover--effect black link__hover--effect-black">
                        Back
                    </Link>
                </div>
                   
                { loading ? 
                ( <div className="movie__details--container skeleton">
                        <div className="movie__details--footer">
                            <h2>Title: ...</h2>
                            <h2>Genre: ...</h2>
                        </div>
                        <div className="movie__details--wrapper">
                            <div className="movie__poster--wrap">
                                <div className="movie__details--poster">
                                    <img src={null} alt="movie poster missing" className="movie__details--img"/>
                                </div>
                            </div>
                            <div className="movie__details--info">
                                
                                <p>Plot: ...</p>
                                <h2>Actors: ...</h2>
                                <h2>Awards: ...</h2>
                                <h2>Language: ...</h2>
                                <h2>Rated: ...</h2>
                                <h2>Released: ...</h2>
                                <h2>Run Time: ...</h2>
                                <h2>Year: </h2>
                                <h2>IMDB Rating: ...</h2>
                            </div>
                        </div>
                        
                    </div>) : movie ? (
                   <div className="movie__details--container">
                        <div className="movie__details--footer">
                            <h2>{movie.Title}</h2>
                            <h2>Genre: {movie.Genre}</h2>
                        </div>
                        <div className="movie__details--wrapper">
                            <div className="movie__poster--wrap">
                                <div className="movie__details--poster">
                                    <img src={movie.Poster} alt="movie poster missing" className="movie__details--img"/>
                                </div>
                            </div>
                            <div className="movie__details--info">
                                
                                <h2>Plot</h2>
                                <p>{movie.Plot}</p>
                                <h2>Actors </h2>
                                <p>{movie.Actors}</p>
                                <h2>Awards </h2>
                                <p>{movie.Awards}</p>
                                <h2>Language </h2>
                                <p>{movie.Language}</p>
                                <h2>Rated </h2>
                                <p>{movie.Rated}</p>
                                <h2>Released </h2>
                                <p>{movie.Released}</p>
                                <h2>Run Time</h2>
                                <p>{movie.Runtime}</p>
                                <h2>Year </h2>
                                <p>{movie.Year}</p>
                                <h2>IMDB Rating </h2>
                                <p>{movie.imdbRating}</p>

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