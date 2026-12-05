import React from 'react'
import { Link } from 'react-router-dom'

//you will need a left side box for the poster, a list of the details on the right,
// and the final information on the bottom.

function MovieDetails({ Poster }) {
  return (
    <>
        <div className="container">
            <div className="row">
                <Link to="/">
                    <p>Back</p>
                </Link>
                <div className="movie__details--container">
                    <div className="movie__details--wrapper">
                        <div className="movie__details--poster">
                            <img src={Poster} className="movie__details--img"/>
                        </div>
                        <div className="movie__details--info">
                            <h2>title</h2>
                            <h2>info</h2>
                            <h2>descriptions</h2>
                            <h2>information</h2>
                        </div>
                    </div>
                    <div className="movie__details--footer">
                        <h2>title</h2>
                        <h2>details</h2>
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}

export default MovieDetails