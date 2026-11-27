const constants = require('../constants')

const FRANKFURTER_RATES_URL = 'https://api.frankfurter.dev/v2/rates?base=usd&expand=providers'

class Currencies {
  fs = require('fs')

  constructor(filepath = `./resources/${constants.fileName.latest}.json`) {
    this.filepath = filepath
  }

  getCurrencies() {
    const text = this.fs.readFileSync(this.filepath).toString()
    return JSON.parse(text)
  }

  async updateCurrencies() {
    const axios = require('axios')
    const response = await axios.get(FRANKFURTER_RATES_URL)
    const cached = mapFrankfurterRates(response.data)
    console.log(cached)
    this.fs.writeFileSync(
      `./resources/${constants.fileName.latest}.json`,
      JSON.stringify(cached)
    )
  }
}

function mapFrankfurterRates(rows) {
  if (!Array.isArray(rows) || rows.length === 0) {
    throw new Error('Unexpected Frankfurter response')
  }

  const data = {}
  let latestDate = null

  for (const row of rows) {
    if (!row || !row.quote) {
      continue
    }

    const observation = selectedObservation(row)
    const code = String(row.quote).toUpperCase()
    data[code] = {
      code,
      value: observation.rate,
      blended: row.rate,
      date: String(observation.date).slice(0, 10)
    }
    if (observation.provider) {
      data[code].provider = observation.provider
    }

    if (observation.date && (latestDate === null || observation.date > latestDate)) {
      latestDate = observation.date
    }
  }

  if (!latestDate) {
    throw new Error('Unexpected Frankfurter response')
  }

  data.USD = { code: 'USD', value: 1 }

  return {
    meta: { last_updated_at: `${String(latestDate).slice(0, 10)}T00:00:00Z` },
    data
  }
}

function selectedObservation(row) {
  const providers = row.providers
  if (Array.isArray(providers) && providers.length > 0) {
    return {
      rate: providers[0].rate,
      date: providers[0].date,
      provider: providers[0].key
    }
  }
  return { rate: row.rate, date: row.date }
}

module.exports = Currencies
module.exports.mapFrankfurterRates = mapFrankfurterRates
