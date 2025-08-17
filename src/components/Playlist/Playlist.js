import React from 'react'
import './Playlist.css'
import listArtists from '../../utilities/listArtists'
import { createPlaylist } from '../../utilities/Spotify'

function Playlist({ playlist, setPlaylist }) {
  const removeTrack = (e, index) => {
    e.preventDefault()
    const newPlaylist = playlist.filter((track, i) => {
      if (i !== index) return track
    })
    setPlaylist([...newPlaylist])
  }
  return (
    <div>
      <h1>Playlist</h1>
      <ul>
        {playlist.map((song, index) => {
          return (
            <li>
              {`${song.name}, (${listArtists(song)})`}
              <button
                onClick={(e) => removeTrack(e, index)}
                className='removeButton'
              >
                -
              </button>
            </li>
          )
        })}
      </ul>
      <form>
        <button>Upload to Spotify</button>
      </form>
    </div>
  )
}

export default Playlist
