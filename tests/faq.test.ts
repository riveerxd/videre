import { describe, expect, it } from 'vitest'
import { faqs } from '../lib/faq'
import { examPrices, eyelidPrices } from '../lib/prices'

const answer = (id: string) => faqs.find(f => f.id === id)!.answer

describe('faq', () => {
  it('quotes prices from the price list', () => {
    const driving = examPrices.items.find(i => i.name === 'Vyšetření na řidičský průkaz')!.price
    expect(answer('ridicsky-prukaz')).toContain(driving)
    expect(answer('blefaroplastika')).toContain(eyelidPrices.items[0].price)
  })

  it('has unique ids and no dashes', () => {
    expect(new Set(faqs.map(f => f.id)).size).toBe(faqs.length)
    for (const f of faqs) expect(f.question + f.answer).not.toMatch(/[\u2013\u2014]/)
  })
})
