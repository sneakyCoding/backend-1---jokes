import React from 'react'
import axios from 'axios'
import { useState,useEffect } from 'react'
import { use } from 'react'
import './App.css'

const App = () => {
  const [joke, setJoke] = useState([])

  useEffect(() => {
    axios.get('/api/jokes')
      .then((response) => {
        setJoke(response.data)
      })
      .catch((error) => {
        console.log(error)      
      })
  }, [])
 
  return (
    <>
      <h1>Joke of the Day</h1>
      <p>JOKES: {joke.length}</p>
      {
        joke.map((joke)=>(
          <div key = {joke.id}>
            <h3>{joke.id}</h3>
            <p>{joke.joke}</p>
          </div>
        ))
      }
    </>
  )
}

export default App
