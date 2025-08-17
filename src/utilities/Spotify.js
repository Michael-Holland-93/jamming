import React from 'react'
import axios from 'axios'

const redirectUri = 'http://localhost:3000/'
const clientId = '6ce754b1d3534aa68b62c9f800c4b917'
const clientSecret = '2ae503afd0424887961afe00e5c34ac3'

const getToken = async () => {
  try {
    const response = await axios.post(
      'https://accounts.spotify.com/api/token',
      new URLSearchParams({
        grant_type: 'client_credentials',
        client_id: clientId,
        client_secret: clientSecret,
      }),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      }
    )
    return response.data['access_token']
  } catch (error) {
    console.error('Error fetching the token:', error)
  }
}

const client = axios.create({
  baseURL: 'https://api.spotify.com/v1/',
})

const getTrack = async (song) => {
  try {
    const token = await getToken()

    const response = await client.get('search', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: {
        q: song,
        type: 'track',
        market: 'US', // <- valid country code
        limit: 5,
      },
    })

    return response.data
  } catch (error) {
    if (error.response) {
      console.error('Spotify API error:', error.response.data)
    } else {
      console.error('Network error:', error.message)
    }
    throw error
  }
}

/* 
const addTracksToPlaylist = async (playlistId, trackUris) => {
  await axios.post(`https://api.spotify.com/v1/playlists/${playlistId}/tracks`, {
    uris: trackUris,
  }, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
};
*/
const createPlaylist = async (playlist, name) => {
  try {
    const token = await getToken()
    const response = await client.post(
      `users/${clientId}/playlist`,
      {
        name,
        public: false,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
    console.log(response.data)
    return response.data
  } catch (error) {
    if (error.response) {
      console.error('Spotify API error:', error.response.data)
    } else {
      console.error('Network error:', error.message)
    }
    throw error
  }
}

export { getTrack, createPlaylist }
