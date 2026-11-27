const { expect } = require('chai')
const constants = require('../constants')
const Currencies = require('../controllers/currencies-controller')
const { mapFrankfurterRates } = Currencies

describe('Test /currencies', () => {
  describe('Check USD is being processed', () => {
    it('USD should be available as base (1) currency', () => {
      const currencies = new Currencies(`./resources/${constants.fileName.example}.json`)
      const json = currencies.getCurrencies()

      expect(json.data.USD.value).to.equal(1)
    })
  })

  describe('Map Frankfurter rates', () => {
    it('uses the first provider rate and falls back to the blended rate', () => {
      const json = mapFrankfurterRates([
        {
          date: '2026-11-25',
          base: 'USD',
          quote: 'EUR',
          rate: 0.9134,
          providers: [
            { key: 'AMCM', date: '2026-11-24', rate: 0.91233 },
            { key: 'ECB', date: '2026-11-25', rate: 0.91449 }
          ]
        },
        {
          date: '2026-11-26',
          base: 'USD',
          quote: 'VES',
          rate: 921.48
        }
      ])

      expect(json.data.USD).to.deep.equal({ code: 'USD', value: 1 })
      expect(json.data.EUR).to.deep.equal({
        code: 'EUR',
        value: 0.91233,
        blended: 0.9134,
        date: '2026-11-24',
        provider: 'AMCM'
      })
      expect(json.data.VES).to.deep.equal({
        code: 'VES',
        value: 921.48,
        blended: 921.48,
        date: '2026-11-26'
      })
      expect(json.meta.last_updated_at).to.equal('2026-11-26T00:00:00Z')
    })
  })
})