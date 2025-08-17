import React from 'react'
import './SearchBar.css'
import { getTrack } from '../../utilities/Spotify'

function SearchBar({ song, setSong, setTracks }) {
  const handleChange = (event) => {
    event.preventDefault()
    setSong(event.target.value)
  }

  const handleClick = (event) => {
    event.preventDefault()
    getTrack(song).then((tracks) => {
      setTracks(tracks)
      setSong('')
    })
  }

  return (
    <form type='submit' className='form'>
      <input
        onChange={handleChange}
        value={song}
        type='text'
        className='searchBar'
        placeholder='Choose a song'
      />
      <button onClick={handleClick} className='searchButton'>
        Search
      </button>
    </form>
  )
}

export default SearchBar
