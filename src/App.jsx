// Home page: need a slider and sort options, loading state, and movieCard.
// Nav bar: set up the code to call the api.
//MovieCard: need to dynamically call up data for the movies and .map
//MovieDetails: you need to populate and style the data for this page.

// you need a nav bar, routing that includes your home page and moveData, a footer, and you need to wire up the props and emitting functions.



import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'; 
import Nav from './components/Nav';
import Footer from './components/Footer';
import Home from './pages/Home';
import MovieDetails from './components/ui/MovieDetails';
import axios from 'axios';
import { useEffect, useState } from 'react';


function App() {
  const [keyWord, setKeyWord] = useState();
  const [movies, setMovies] = useState()
  const [loading, setLoading] = useState(true)

  async function callApi() {
    const { data } = await axios.get(`https://www.omdbapi.com/?apikey=79b2ef79&s=${keyWord}`);
    console.log(data);
    setMovies(data);

    setTimeout(() => {
      setLoading(false)
    }, 5000)
  }

  

  return (
    <>
    <Router>
      <Nav 
      callApi={callApi}
      setKeyWord={setKeyWord}
      />
        <Routes>
          <Route path="/" element={<Home 
          movies={movies}
          loading={loading}
          />}> </Route>
          <Route path="/details" element={<MovieDetails />}> </Route>
        </Routes>
        <Footer />
    </Router>
    </>
  )
}

export default App;
