const listArtists = (track) => {
  let str = ''
  const length = track.artists.length
  track.artists.forEach((artist, index) => {
    str += artist.name
    if (index < length - 1) {
      str += ', '
    }
  })
  return str
}

export default listArtists
