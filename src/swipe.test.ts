import { expect, it } from 'vitest'
import { swipeStep } from './swipe'

it('udesno je sljedeća, ulijevo prethodna', () => {
  expect(swipeStep(120, 10)).toBe(1)
  expect(swipeStep(-120, 10)).toBe(-1)
})

it('kratki pomak ili dodir nije povlačenje', () => {
  expect(swipeStep(20, 0)).toBe(0)
  expect(swipeStep(0, 0)).toBe(0)
})

it('okomito skrolanje nije povlačenje', () => {
  expect(swipeStep(80, 200)).toBe(0)
})
