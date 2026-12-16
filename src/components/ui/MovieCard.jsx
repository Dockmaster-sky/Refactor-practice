import React from 'react'


function MovieCard({ movie }) {

  return (
    <>
        <div className="movie__card--container">
            <div className="movie__img--wrapper">
                <img src={movie.Poster !== "N/A" ? movie.Poster : "../assets/movie reel.jpg"} alt={movie.Title} className="movie__img"/>
            </div>
            <div className="movie__card--info">
                <h3 className="movie__title--text" >{movie.Title}</h3>
                <p className="movie__year movie__title--text">{movie.Year}</p>
            </div>
        </div>

    </>
  )
}

export default MovieCard