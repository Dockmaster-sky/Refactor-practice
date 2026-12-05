import React from 'react'
import MovieCard from '../components/ui/MovieCard'
//add a search bar, a sliding bar, a sort option,
//then add in the cards for the movies shown, and add a route to the movie id.
//add a loading state

function Home({ movies, loading }) {
  return (
    <>
        <div className="container">
            <div className="row">
                <div className="home__header">
                    <div className="slider__container">
                        <label htmlFor="results">Results:</label>
                        <input type="range" id="volume" name="volume" min="6" max="10" defaultValue="6" onChange=""></input>
                        {/* changed value to defaultValue. still need to wire up the onchange here too */}
                    </div>
                   
                    <div className="sorting__container">
                        <div className="sort__menu">
                            <p className="sort__title">Sort By:</p>
                            <select className="sort" onChange="" defaultValue="None">
                                {/* still need to wire up the onchange */}
                                <option value="None">None</option>
                                <option value="A-Z">A-Z</option>
                                <option value="Z-A">Z-A</option>
                                <option value="oldest">Oldest</option>
                                <option value="newest">Newest</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="main__body">
                    <MovieCard 
                    movies={movies}
                    loading={loading}
                    />
                </div>
            </div>
        </div>
    </>
  )
}

export default Home