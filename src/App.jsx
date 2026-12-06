// Home page: need a slider and sort options, loading state, and movieCard.


//MovieDetails: you need to populate and style the data for this page.





import './App.css';
import { BrowserRouter as Router, Route, Routes, useParams } from 'react-router-dom'; 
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
  const [id, setId] = useState()
  // const params = useParams()

  async function callApi() {
    const { data } = await axios.get(`https://www.omdbapi.com/?apikey=79b2ef79&s=${keyWord}`);
    console.log(data);
    setMovies(data);

    setTimeout(() => {
      setLoading(false)
    }, 1000)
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
          setLoading={setLoading}
          callApi={callApi}
          keyWord={keyWord} 
          setKeyWord={setKeyWord}
          id={id}
          setId={setId}
          />}> </Route>

          <Route path="/details/:imdbID" element={<MovieDetails 
          loading={loading}
          setLoading={setLoading}
          />}> </Route>

        </Routes>
        <Footer />
    </Router>
    </>
  )
}

export default App;
