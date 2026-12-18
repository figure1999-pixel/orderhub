import { load, save } from './storage'

describe('storage', () => {
  beforeEach(() => localStorage.clear())

  it('returns the fallback when nothing is saved', () => {
    expect(load('missing', [1, 2])).toEqual([1, 2])
  })
  it('saves and loads values', () => {
    save('key', { a: 1 })
    expect(load('key', {})).toEqual({ a: 1 })
  })
  it('returns the fallback for corrupt data', () => {
    localStorage.setItem('key', '{oops')
    expect(load('key', [])).toEqual([])
  })
})