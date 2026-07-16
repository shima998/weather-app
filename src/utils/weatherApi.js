const WIND_DIRS = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW']

export function windDegToDir(deg) {
  const idx = Math.round(deg / 22.5) % 16
  return WIND_DIRS[idx]
}

export function windDegToPersian(deg) {
  const dirs = ['شمال', 'شمال-شمال‌شرق', 'شمال‌شرق', 'شرق-شمال‌شرق', 'شرق', 'شرق-جنوب‌شرق', 'جنوب‌شرق', 'جنوب-جنوب‌شرق', 'جنوب', 'جنوب-جنوب‌غرب', 'جنوب‌غرب', 'غرب-جنوب‌غرب', 'غرب', 'غرب-شمال‌غرب', 'شمال‌غرب', 'شمال-شمال‌غرب']
  const idx = Math.round(deg / 22.5) % 16
  return dirs[idx]
}

export function celsiusToFahrenheit(c) {
  return Math.round((c * 9/5) + 32)
}

export function hasApiKey() {
  return true
}

export function seededRandom(seed) {
  let s = seed
  return function () {
    s = (s * 1103515245 + 12345) & 0x7fffffff
    return s / 0x7fffffff
  }
}

export function getDaySeed() {
  const now = new Date()
  return now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate()
}

export const CONDITIONS = [
  { main: 'Clear', icon: '01d', id: 800, desc: 'آفتابی', descFa: 'آفتابی' },
  { main: 'Clouds', icon: '02d', id: 801, desc: 'کمی ابری', descFa: 'کمی ابری' },
  { main: 'Clouds', icon: '03d', id: 802, desc: 'ابری', descFa: 'ابری' },
  { main: 'Clouds', icon: '04d', id: 803, desc: 'پوشیده از ابر', descFa: 'پوشیده از ابر' },
  { main: 'Rain', icon: '10d', id: 500, desc: 'بارانی', descFa: 'بارانی' },
  { main: 'Drizzle', icon: '09d', id: 300, desc: 'نم نم باران', descFa: 'نم نم باران' },
  { main: 'Thunderstorm', icon: '11d', id: 200, desc: 'رعد و برق', descFa: 'رعد و برق' },
  { main: 'Snow', icon: '13d', id: 600, desc: 'برفی', descFa: 'برفی' },
  { main: 'Fog', icon: '50d', id: 741, desc: 'مه آلود', descFa: 'مه آلود' },
]

const WEATHER_EMOJI = {
  'Clear': '☀️',
  'Clouds': '☁️',
  'Rain': '🌧️',
  'Drizzle': '🌦️',
  'Thunderstorm': '⛈️',
  'Snow': '🌨️',
  'Fog': '🌫️',
  'Haze': '🌫️',
  'Mist': '🌫️',
}

function pickCondition(rng) {
  const r = rng()
  if (r < 0.3) return CONDITIONS[0]
  if (r < 0.45) return CONDITIONS[1]
  if (r < 0.6) return CONDITIONS[2]
  if (r < 0.7) return CONDITIONS[3]
  if (r < 0.82) return CONDITIONS[4]
  if (r < 0.88) return CONDITIONS[5]
  if (r < 0.93) return CONDITIONS[6]
  if (r < 0.96) return CONDITIONS[7]
  return CONDITIONS[8]
}

function varyCondition(baseCondition, rng) {
  const shift = Math.floor(rng() * 3) - 1
  const idx = CONDITIONS.indexOf(baseCondition)
  const newIdx = Math.max(0, Math.min(CONDITIONS.length - 1, idx + shift))
  return CONDITIONS[newIdx]
}

export function weatherEmoji(main, id) {
  return WEATHER_EMOJI[main] || '🌤️'
}

export async function searchCities(query) {
  const { ALL_CITIES, IRAN_PROVINCES, PROVINCE_CAPITALS } = await import('../data/cities.js')
  const q = query.toLowerCase().trim()
  if (!q) return []
  await new Promise(r => setTimeout(r, 150 + Math.random() * 100))

  const provResults = IRAN_PROVINCES
    .filter(p => p.name.includes(query.trim()) || p.nameEn.toLowerCase().includes(q))
    .map(p => {
      const cap = PROVINCE_CAPITALS[p.name]
      return {
        name: p.name,
        nameEn: p.nameEn,
        country: 'IR',
        state: 'استان',
        lat: cap?.lat ?? p.center[0],
        lon: cap?.lon ?? p.center[1],
        _isProvince: true
      }
    })

  const cityResults = ALL_CITIES
    .filter(c => c.name.toLowerCase().includes(q) || (c.nameEn && c.nameEn.toLowerCase().includes(q)))
    .map(c => ({
      name: c.name,
      nameEn: c.nameEn || c.name,
      country: c.country,
      state: c.province || c.countryFa || '',
      lat: c.lat,
      lon: c.lon
    }))

  return [...provResults, ...cityResults].slice(0, 8)
}

function generateWeatherData(lat, lon) {
  const rng = seededRandom(getDaySeed() + Math.round(lat * 100) + Math.round(lon * 100))
  const baseCond = pickCondition(rng)
  const baseTemp = baseCond.main === 'Snow' ? -2 + rng() * 6 :
                   baseCond.main === 'Rain' ? 12 + rng() * 10 :
                   baseCond.main === 'Clear' ? 28 + rng() * 12 :
                   baseCond.main === 'Thunderstorm' ? 22 + rng() * 8 :
                   18 + rng() * 15
  const temp = Math.round(baseTemp)
  const feelsLike = temp + Math.round(rng() * 4 - 2)
  const tempMin = temp - Math.round(rng() * 5 + 1)
  const tempMax = temp + Math.round(rng() * 5 + 1)
  const humidity = baseCond.main === 'Rain' ? 70 + Math.round(rng() * 25) :
                   baseCond.main === 'Clear' ? 20 + Math.round(rng() * 25) :
                   35 + Math.round(rng() * 35)
  const pressure = 1005 + Math.round(rng() * 30)
  const windSpeed = Math.round((rng() * 8 + 1) * 10) / 10
  const windDeg = Math.round(rng() * 360)
  const windGust = windSpeed > 4 ? Math.round((windSpeed + rng() * 4) * 10) / 10 : 0
  const clouds = baseCond.main === 'Clouds' ? 60 + Math.round(rng() * 35) :
                 baseCond.main === 'Clear' ? Math.round(rng() * 15) :
                 baseCond.main === 'Rain' ? 75 + Math.round(rng() * 20) :
                 Math.round(rng() * 60)
  const visibility = baseCond.main === 'Fog' ? 500 + Math.round(rng() * 1500) :
                     baseCond.main === 'Rain' ? 4000 + Math.round(rng() * 4000) :
                     8000 + Math.round(rng() * 2000)
  const now = Math.floor(Date.now() / 1000)
  const sunrise = now - 6 * 3600 + Math.round(rng() * 1200)
  const sunset = now + 10 * 3600 + Math.round(rng() * 1200)

  return { temp, feelsLike, tempMin, tempMax, humidity, pressure, windSpeed, windDeg, windGust, clouds, visibility, sunrise, sunset, ...baseCond, dt: now }
}

export async function getCurrentWeather(lat, lon) {
  await new Promise(r => setTimeout(r, 400 + Math.random() * 300))
  const d = generateWeatherData(lat, lon)
  return {
    temp: d.temp,
    feelsLike: d.feelsLike,
    tempMin: d.tempMin,
    tempMax: d.tempMax,
    humidity: d.humidity,
    pressure: d.pressure,
    windSpeed: d.windSpeed,
    windDeg: d.windDeg,
    windGust: d.windGust,
    clouds: d.clouds,
    description: d.descFa,
    icon: d.icon,
    main: d.main,
    id: d.id,
    sunrise: d.sunrise,
    sunset: d.sunset,
    visibility: d.visibility,
    dt: d.dt,
    emoji: weatherEmoji(d.main, d.id)
  }
}

export async function getForecast(lat, lon) {
  await new Promise(r => setTimeout(r, 500 + Math.random() * 300))
  const baseRng = seededRandom(getDaySeed() + Math.round(lat * 100) + Math.round(lon * 100))
  const baseCond = pickCondition(baseRng)
  const baseTemp = baseCond.main === 'Snow' ? -2 + baseRng() * 6 :
                   baseCond.main === 'Rain' ? 12 + baseRng() * 10 :
                   baseCond.main === 'Clear' ? 28 + baseRng() * 12 :
                   18 + baseRng() * 15
  const now = Math.floor(Date.now() / 1000)

  return Array.from({ length: 40 }, (_, i) => {
    const hourRng = seededRandom(getDaySeed() + i * 100 + Math.round(lat * 10))
    const cond = i < 3 ? baseCond : varyCondition(baseCond, hourRng)
    const variation = Math.sin(i / 6) * 4
    const temp = Math.round(baseTemp + variation + (hourRng() * 3 - 1.5))
    return {
      dt: now + i * 3 * 3600,
      temp,
      feelsLike: temp + Math.round(hourRng() * 3 - 1),
      tempMin: temp - Math.round(hourRng() * 2),
      tempMax: temp + Math.round(hourRng() * 2),
      humidity: 35 + Math.round(hourRng() * 40),
      pressure: 1005 + Math.round(hourRng() * 25),
      windSpeed: Math.round((hourRng() * 7 + 1) * 10) / 10,
      clouds: Math.round(hourRng() * 80),
      description: cond.descFa,
      icon: cond.icon,
      main: cond.main,
      pop: cond.main === 'Rain' || cond.main === 'Drizzle' || cond.main === 'Thunderstorm' ? 0.3 + hourRng() * 0.6 : hourRng() * 0.15,
      visibility: 5000 + Math.round(hourRng() * 5000),
      emoji: weatherEmoji(cond.main, cond.id)
    }
  })
}

export async function getCityName(lat, lon) {
  await new Promise(r => setTimeout(r, 200))
  return { name: 'تهران', nameEn: 'Tehran', country: 'IR', state: 'تهران' }
}
