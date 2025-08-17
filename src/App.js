import './App.css'
import React, { useState, useEffect } from 'react'
import SearchBar from './components/SearchBar/SearchBar'
import SearchResults from './components/SearchResults/SearchResults'
import Playlist from './components/Playlist/Playlist'

function App() {
  const [song, setSong] = useState('')
  const [tracks, setTracks] = useState([])
  const [playlist, setPlaylist] = useState([])
  return (
    <main className='App'>
      <h1 className='header'>Jamming</h1>
      {/* Have Search Bar underneath the header, the input should be above the search button */}
      <SearchBar song={song} setSong={setSong} setTracks={setTracks} />
      {/* Have the below components only render if tracks is not an empty array */}
      {tracks.length !== 0 ? (
        <main className='main'>
          {/* Give the tracks the option to add to the playlist array */}
          <SearchResults
            tracks={tracks}
            playlist={playlist}
            setPlaylist={setPlaylist}
          />
          {/* Give the playlist the option to the tracks */}
          <Playlist playlist={playlist} setPlaylist={setPlaylist} />
        </main>
      ) : null}
    </main>
  )
}

export default App
