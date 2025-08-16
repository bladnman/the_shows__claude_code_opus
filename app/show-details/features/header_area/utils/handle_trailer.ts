export function openTrailer(trailerKey: string | null | undefined) {
  if (trailerKey) {
    window.open(`https://www.youtube.com/watch?v=${trailerKey}`, '_blank')
  }
}