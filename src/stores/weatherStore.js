import { defineStore } from 'pinia'
import { searchCities, getCurrentWeather, getForecast, getCityName, celsiusToFahrenheit } from '../utils/weatherApi.js'

export const useWeatherStore = defineStore('weather', {
  state: () => ({
    currentCity: '',
    country: '',
    lat: null,
    lon: null,
    current: null,
    hourly: [],
    daily: [],
    searchResults: [],
    searching: false,
    loading: false,
    refreshing: false,
    error: '',
    theme: '',
    favorites: JSON.parse(localStorage.getItem('favCities') || '[]'),
    unit: localStorage.getItem('weatherUnit') || 'C',
  }),

  getters: {
    unitSymbol: (state) => state.unit === 'F' ? '°F' : '°C',

    tempDisplay: (state) => {
      return (tempC) => {
        if (tempC === null || tempC === undefined) return '--'
        const val = state.unit === 'F' ? celsiusToFahrenheit(tempC) : Math.round(tempC)
        return `${val}°`
      }
    },

    tempDisplayFull: (state) => {
      return (tempC) => {
        if (tempC === null || tempC === undefined) return '--'
        const val = state.unit === 'F' ? celsiusToFahrenheit(tempC) : Math.round(tempC)
        return `${val}${state.unit === 'F' ? '°F' : '°C'}`
      }
    }
  },

  actions: {
    toggleUnit() {
      this.unit = this.unit === 'C' ? 'F' : 'C'
      localStorage.setItem('weatherUnit', this.unit)
    },

    async init() {
      this.currentCity = 'تهران'
      this.country = 'IR'
      this.lat = 35.6892
      this.lon = 51.3890
      if (navigator.geolocation) {
        try {
          const pos = await new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 })
          })
          this.lat = pos.coords.latitude
          this.lon = pos.coords.longitude
        } catch {}
      }
      await this.fetchWeather()
    },

    selectProvince(provName) {
      const capital = PROVINCE_CAPITALS[provName]
      if (capital) {
        this.selectCity({ name: capital.name, country: 'IR', lat: capital.lat, lon: capital.lon, state: provName })
      }
    },

    async searchCity(query) {
      if (query.length < 2) { this.searchResults = []; return }
      this.searching = true
      try {
        this.searchResults = await searchCities(query)
      } catch {
        this.searchResults = []
      } finally {
        this.searching = false
      }
    },

    async selectCity(r) {
      this.error = ''
      this.lat = r.lat
      this.lon = r.lon
      this.currentCity = r.name
      this.country = r.country
      this.searchResults = []
      await this.fetchWeather()
    },

    async fetchWeather() {
      if (!this.lat || !this.lon) return
      this.loading = true
      this.error = ''
      try {
        const [current, forecast] = await Promise.all([
          getCurrentWeather(this.lat, this.lon),
          getForecast(this.lat, this.lon)
        ])
        this.current = current
        this.setTheme(current.main, current.icon)
        this.hourly = forecast.slice(0, 8)

        const dailyMap = {}
        for (const item of forecast) {
          const date = new Date(item.dt * 1000).toDateString()
          if (!dailyMap[date]) {
            dailyMap[date] = {
              dt: item.dt,
              temp: item.temp,
              tempMin: item.temp,
              tempMax: item.temp,
              feelsLike: item.feelsLike,
              feelsLikeSum: item.feelsLike,
              humidity: item.humidity,
              humiditySum: item.humidity,
              pressure: item.pressure,
              pressureSum: item.pressure,
              windSpeed: item.windSpeed,
              clouds: item.clouds,
              cloudsSum: item.clouds,
              visibility: item.visibility,
              visibilitySum: item.visibility,
              pop: item.pop || 0,
              description: item.description,
              emoji: item.emoji,
              main: item.main,
              icon: item.icon,
              id: item.id,
              _count: 1
            }
          } else {
            const d = dailyMap[date]
            d.tempMin = Math.min(d.tempMin, item.temp)
            d.tempMax = Math.max(d.tempMax, item.temp)
            d.feelsLikeSum += item.feelsLike
            d.humiditySum += item.humidity
            d.pressureSum += item.pressure
            d.cloudsSum += item.clouds
            d.visibilitySum += item.visibility
            d.pop = Math.max(d.pop, item.pop || 0)
            d.windSpeed = Math.max(d.windSpeed, item.windSpeed)
            d._count++
            if (item.dt > d.dt) {
              d.dt = item.dt
              d.temp = item.temp
              d.description = item.description
              d.emoji = item.emoji
              d.main = item.main
              d.icon = item.icon
            }
          }
        }
        this.daily = Object.values(dailyMap).slice(0, 5).map(d => ({
          dt: d.dt,
          temp: d.temp,
          tempMin: d.tempMin,
          tempMax: d.tempMax,
          feelsLike: Math.round(d.feelsLikeSum / d._count),
          humidity: Math.round(d.humiditySum / d._count),
          pressure: Math.round(d.pressureSum / d._count),
          clouds: Math.round(d.cloudsSum / d._count),
          visibility: Math.round(d.visibilitySum / d._count),
          windSpeed: d.windSpeed,
          pop: d.pop,
          description: d.description,
          emoji: d.emoji,
          main: d.main,
          icon: d.icon,
        }))
      } catch (e) {
        this.error = '😵 نتونستم اطلاعات آب و هوا رو دریافت کنم! دوباره تلاش کن.'
        console.error(e)
      } finally {
        this.loading = false
      }
    },

    clearError() {
      this.error = ''
    },

    async refresh() {
      this.refreshing = true
      await this.fetchWeather()
      this.refreshing = false
    },

    setTheme(main, icon) {
      const isNight = icon?.endsWith('n')
      if (isNight) { this.theme = 'night'; return }
      switch (main) {
        case 'Clear': this.theme = 'sunny'; break
        case 'Clouds': this.theme = 'cloudy'; break
        case 'Rain':
        case 'Drizzle': this.theme = 'rainy'; break
        case 'Snow': this.theme = 'snow'; break
        case 'Thunderstorm': this.theme = 'thunder'; break
        case 'Mist':
        case 'Fog':
        case 'Haze': this.theme = 'fog'; break
        default: this.theme = 'cloudy'
      }
    },

    addFavorite() {
      if (!this.lat || !this.lon) return
      const exists = this.favorites.some(f => f.lat === this.lat && f.lon === this.lon)
      if (exists) return
      this.favorites.push({
        name: this.currentCity,
        country: this.country,
        lat: this.lat,
        lon: this.lon
      })
      this.saveFavorites()
    },

    removeFavorite(city) {
      this.favorites = this.favorites.filter(f => !(f.lat === city.lat && f.lon === city.lon))
      this.saveFavorites()
    },

    saveFavorites() {
      localStorage.setItem('favCities', JSON.stringify(this.favorites))
    },

  }
})
