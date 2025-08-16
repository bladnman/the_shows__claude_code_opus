import { openTrailer } from './handle_trailer'

describe('openTrailer', () => {
  let windowOpenSpy: jest.SpyInstance

  beforeEach(() => {
    windowOpenSpy = jest.spyOn(window, 'open').mockImplementation()
  })

  afterEach(() => {
    windowOpenSpy.mockRestore()
  })

  it('should open YouTube trailer with valid key', () => {
    const trailerKey = 'abc123'
    openTrailer(trailerKey)

    expect(windowOpenSpy).toHaveBeenCalledTimes(1)
    expect(windowOpenSpy).toHaveBeenCalledWith(
      'https://www.youtube.com/watch?v=abc123',
      '_blank'
    )
  })

  it('should not open window when trailer key is null', () => {
    openTrailer(null)
    expect(windowOpenSpy).not.toHaveBeenCalled()
  })

  it('should not open window when trailer key is undefined', () => {
    openTrailer(undefined)
    expect(windowOpenSpy).not.toHaveBeenCalled()
  })

  it('should not open window when trailer key is empty string', () => {
    openTrailer('')
    expect(windowOpenSpy).not.toHaveBeenCalled()
  })

  it('should handle special characters in trailer key', () => {
    const trailerKey = 'abc-123_XYZ'
    openTrailer(trailerKey)

    expect(windowOpenSpy).toHaveBeenCalledWith(
      'https://www.youtube.com/watch?v=abc-123_XYZ',
      '_blank'
    )
  })
})