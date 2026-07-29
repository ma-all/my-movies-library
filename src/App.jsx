import Details from './components/Details'
import Button from './components/Button'
import Watched from './components/Watched'
import Form from './components/Form'
import './App.css'
import { useState } from 'react'

function App() {

  const movies = [
    {
      id: 1,
      title: 'Dead Poets Society',
      img: 'src/assets/dead-poets-society.png',
      imgAlt: 'Dead Poets Society Movie Cover',
      genre: 'Drama',
      year: '1989',
      isWatched: true
    },
    {
      id: 2,
      title: 'The Dark Knight',
      img: 'src/assets/the-dark-knight.png',
      imgAlt: 'The Dark Knight Movie Cover',
      genre: 'Action',
      year: '2008',
      isWatched: true
    },
    {
      id: 3,
      title: 'Emma',
      img: 'src/assets/emma.png',
      imgAlt: 'Emma Movie Cover',
      genre: 'Period Drama',
      year: '2020',
      isWatched: false
    },
  ]

  const [addMovies, setAddMovies] = useState([])

  return (
    <>
      <h1>My Movies</h1>
      {/* <section className='movie-container'>
        {movies.map((movie) => (
          <Details title={movie.title} img={movie.img} imgAlt={movie.imgAlt} genre={movie.genre} year={movie.year} isWatched={movie.isWatched} />
        ))}
        
      </section> */}
      <Form addMovies={addMovies} setAddMovies={setAddMovies}/>
      <br/>

      <Details addMovies={addMovies} />
    </>
  )
}

export default App
