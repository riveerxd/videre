import { closure, company, dayNames, formatRanges, offices } from '../../lib/clinic'
import { aestheticPrices, examPrices, eyelidPrices, priceNotes } from '../../lib/prices'
import { faqs } from '../../lib/faq'
import { formatDay, pragueNow, showClosure } from '../../lib/status'

const site = 'https://www.videre.cz'

const hours = (o: (typeof offices)[number]) =>
  [1, 2, 3, 4, 5].map(d => `  - ${dayNames[d]}: ${formatRanges(o.hours[d])}`).join('\n') + '\n  - Sobota, neděle: zavřeno'
  + (showClosure(pragueNow().isoDate) ? `\n  - Vánoce, ${formatDay(closure.from)} až ${formatDay(closure.to)}: zavřeno` : '')

const prices = [examPrices, ...aestheticPrices, eyelidPrices]
  .map(g => `### ${g.title}\n` + g.items.map(i => `- ${i.name}: ${i.price}${i.note ? ` (${i.note})` : ''}`).join('\n'))
  .join('\n\n')

export default defineEventHandler(event => {
  setHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  return `# Oční klinika Videre

> Oční lékaři pro děti i dospělé v Praze 4 (Kamýk) a v Praze 8 (Kobylisy). Vyšetření zraku, předpis brýlí a kontaktních čoček, OCT sítnice, vyšetření na řidičský a zbrojní průkaz, optika a estetické zákroky na víčkách. Provozuje ${company.name}, IČO ${company.ico}. Objednání po telefonu.

## Ordinace

${offices.map(o => `### ${o.name} (${o.district})
- Adresa: ${o.street}, ${o.zip} ${o.city}
- Telefon na objednání: ${o.phone}
- E-mail: ${o.email}
- Stránka: ${site}/ordinace/${o.slug}/
${o.doctors.length ? `- Lékaři: ${o.doctors.join(', ')}\n` : ''}${o.note ? `- Poznámka: ${o.note}\n` : ''}- Ordinační hodiny:
${hours(o)}`).join('\n\n')}

## Ceny (Kč, včetně DPH)

${prices}

${priceNotes.map(n => `- ${n}`).join('\n')}

## Časté dotazy

${faqs.map(f => `### ${f.question}\n${f.answer}`).join('\n\n')}

## Stránky

- [Úvod a ordinační hodiny](${site}/)
- [Oční vyšetření a diagnostika](${site}/sluzby/)
- [Optika](${site}/sluzby/optika/)
- [Estetická medicína](${site}/sluzby/esteticka-medicina/)
- [Ceník](${site}/cenik/)
- [Lékaři](${site}/nas-tym/)
- [Partnerské kliniky](${site}/partneri/)
`
})
