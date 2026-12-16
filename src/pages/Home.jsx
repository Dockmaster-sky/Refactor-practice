import React, { useState } from 'react'
import MovieCard from '../components/ui/MovieCard'
import { Link } from 'react-router-dom'

//add sliding bar and sorting functionality.
// ill add the hook for displayed, and make the splice dynamic to the displayed.


function Home({ movies, setMovies, loading, callApi, setKeyWord, hasSearched }) {
    const [displayed, setDisplayed] = useState("10")

    function sortMovies(sort) {
        const sortedMovies = [...movies]
        const getYear = (movie) => Number.parseInt(movie.Year, 10);
        if (sort === "A-Z") {
            sortedMovies.sort((a,b) => a.Title.localeCompare(b.Title))
            console.log('sorted A-Z')
        }
        if (sort === "Z-A") {
            sortedMovies.sort((b,a) => a.Title.localeCompare(b.Title))
            console.log('sorted Z-A')
        }
        if (sort === "oldest") {
            sortedMovies.sort((a, b) => getYear(a) - getYear(b))
            console.log('oldest')
        }
        if (sort === "newest") {
            sortedMovies.sort((a, b) => getYear(b) - getYear(a))
            console.log('newest')
        }
        setMovies(sortedMovies)
    }

    function handleSliderChange(e) {
        const value = Number(e.target.value)
        setDisplayed(value)
        console.log("slider change detected", value)
    //     console.log("sort")
    //     console.log(movies.length)
    // 
    }
    


  return (
    <>
        <div className="container">
            <div className="row">
                <div className="home__header">
                    <div className="slider__container">
                        <label htmlFor="volume">Results: 10 </label>
                        <input 
                            id="volume" 
                            type="range" 
                            min="0"
                            max="20"
                            name="results" 
                            value={displayed} 
                            onChange={handleSliderChange} 
                        />                        
                    </div>
                   
                    <div className="sorting__container">
                        <div className="sort__menu">
                            <p className="sort__title">Sort By:</p>
                            <select id="sort" onChange={(event) => sortMovies(event.target.value)} defaultValue="None">
                                <option value="None">None</option>
                                <option value="A-Z">A-Z</option>
                                <option value="Z-A">Z-A</option>
                                <option value="oldest">Oldest</option>
                                <option value="newest">Newest</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="search__bar--container">
                    <h3 className="main__title">What movie are you in the mood for?</h3>
                    <div className="search__bar">
                        <input 
                        type="text" 
                        className="search__bar" 
                        placeholder="key word..." 
                        onChange={(event) => setKeyWord(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === "Enter") {
                                callApi()
                            }
                        }}
                        />
                        <button id="btn" type="submit" onClick={callApi}><b>Search</b></button>
                    </div>
                </div>

                <div className="main__body">
                        { !hasSearched ? ( 
                            <p></p> 
                            ) : loading ? (
                                <div className="movie__grid">
                                    {Array.from({length: 10 }, (_, index) => (
                                        <div className="movie__card--container skeleton" key={index}>
                                            <div className="movie__img--wrapper"></div>
                                            <div className="movie__card--info"></div>
                                        </div>
                                    ))}
                                </div>
                            ) : movies.length > 0 ? (
                                <div className="movie__grid">
                                    {movies.slice(0, displayed).map((movie) => (
                                        <Link to={`/details/${movie.imdbID}`} style={{ textDecoration: 'none' }}
                                            className="movie__img--link" 
                                            key={movie.imdbID}>
                                            <MovieCard  movie={movie} />
                                        </Link>
                                    ))
                                    }
                                </div>
                                ) : (
                                    <p>No movies found. Try another search.</p>
                                )}   
                </div>
            </div>
        </div>
    </>
  )
}

export default Home