import React from 'react'
import './SearchResults.css'
import listArtists from '../../utilities/listArtists'

function SearchResults({ tracks, playlist, setPlaylist }) {
  const onAddToPlaylist = (event, index) => {
    event.preventDefault()
    const newSong = tracks.tracks.items.filter((track, i) => {
      if (i === index) return track
    })
    if (newSong.length > 0) {
      setPlaylist([...newSong, ...playlist])
    }
  }
  return (
    <div>
      <h1>Results</h1>
      <ul>
        {tracks.tracks.items.map((track, index) => {
          return (
            <li index={index}>
              {`${track.name}, (${listArtists(track)})`}
              <button
                className='addButton'
                onClick={(e) => onAddToPlaylist(e, index)}
              >
                +
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default SearchResults
