import React from 'react'
import { Link } from 'react-router-dom'


function MovieCard({ movies, loading }) {

    

  return (
    <>
        {loading 
            ? new Array(10).fill(0).map((_) => (
                <div className="movie__card--container">
                    <Link to="details">
                        <div className="movie__img--wrapper">
                            <img src="null" alt="" className="movie__img"/>
                        </div>
                    </Link>
                    <div className="movie__card--info">
                        <h3></h3>
                        <p className="movie__year"></p>
                    </div>
                </div>
            ))
            : 
            movies.Search.map((movie) => (
                <div className="movie__card--container" key={movie.imdbID}>
                <Link to="details">
                    <div className="movie__img--wrapper">
                        <img src={movie.Poster} alt={movie.Title} className="movie__img"/>
                    </div>
                </Link>
                <div className="movie__card--info">
                    <h3>{movie.Title}</h3>
                    <p className="movie__year">{movie.Year}</p>
                </div>
            </div>
            ))
        }
        
    </>
  )
}

export default MovieCard