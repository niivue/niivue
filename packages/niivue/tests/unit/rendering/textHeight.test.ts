import { describe, it, expect } from 'vitest'
import { calculateTextHeight } from '../../../src/niivue/rendering/UIElementRenderer'

const glyph = (h: number) => ({ xadv: 0.5, uv_lbwh: [0, 0, 0, 0], lbwh: [0, 0, 0.5, h] })

describe('calculateTextHeight', () => {
  it('measures the full box for a narrow distance range', () => {
    const fontMets = { size: 40, distanceRange: 2, mets: { 49: glyph(0.8) } }
    expect(calculateTextHeight({ fontMets, scale: 10, str: '1' })).toBeCloseTo(8)
  })

  it('trims wide distance range padding to one texel', () => {
    // distanceRange 16 at 40 px pads 8 texels (0.2 em) per side; 7 are trimmed.
    const fontMets = { size: 40, distanceRange: 16, mets: { 49: glyph(1.15) } }
    expect(calculateTextHeight({ fontMets, scale: 10, str: '1' })).toBeCloseTo(10 * (1.15 - 0.35))
  })
})
