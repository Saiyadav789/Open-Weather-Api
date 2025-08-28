 const API_KEY = 'demo'; // Using a demo mode for this example
        let weatherData = {};

        // Demo weather data for testing
        const demoData = {
            'london': {
                location: 'London, UK',
                temperature: 18,
                description: 'partly cloudy',
                humidity: 65,
                windSpeed: 12,
                pressure: 1013,
                visibility: 10,
                uvIndex: 4,
                feelsLike: 20,
                forecast: [
                    { date: 'Today', temp: '18°', desc: 'Partly Cloudy', icon: '⛅' },
                    { date: 'Tomorrow', temp: '22°', desc: 'Sunny', icon: '☀️' },
                    { date: 'Friday', temp: '16°', desc: 'Rainy', icon: '🌧️' },
                    { date: 'Saturday', temp: '19°', desc: 'Cloudy', icon: '☁️' },
                    { date: 'Sunday', temp: '24°', desc: 'Sunny', icon: '☀️' }
                ]
            },
            'new york': {
                location: 'New York, NY',
                temperature: 25,
                description: 'sunny',
                humidity: 45,
                windSpeed: 8,
                pressure: 1020,
                visibility: 15,
                uvIndex: 7,
                feelsLike: 28,
                forecast: [
                    { date: 'Today', temp: '25°', desc: 'Sunny', icon: '☀️' },
                    { date: 'Tomorrow', temp: '27°', desc: 'Partly Cloudy', icon: '⛅' },
                    { date: 'Friday', temp: '23°', desc: 'Thunderstorms', icon: '⛈️' },
                    { date: 'Saturday', temp: '21°', desc: 'Rainy', icon: '🌧️' },
                    { date: 'Sunday', temp: '26°', desc: 'Sunny', icon: '☀️' }
                ]
            },
            'tokyo': {
                location: 'Tokyo, Japan',
                temperature: 28,
                description: 'clear sky',
                humidity: 70,
                windSpeed: 5,
                pressure: 1008,
                visibility: 12,
                uvIndex: 8,
                feelsLike: 32,
                forecast: [
                    { date: 'Today', temp: '28°', desc: 'Clear', icon: '☀️' },
                    { date: 'Tomorrow', temp: '30°', desc: 'Hot', icon: '🌡️' },
                    { date: 'Friday', temp: '26°', desc: 'Cloudy', icon: '☁️' },
                    { date: 'Saturday', temp: '24°', desc: 'Rainy', icon: '🌧️' },
                    { date: 'Sunday', temp: '29°', desc: 'Sunny', icon: '☀️' }
                ]
            }
        };

        function showLoading() {
            document.getElementById('weatherContainer').innerHTML = '<div class="loading">🔄 Loading weather data...</div>';
        }

        function showError(message) {
            document.getElementById('weatherContainer').innerHTML = `
                <div class="error fade-in">
                    ⚠️ ${message}
                </div>
            `;
        }

        async function fetchWeatherData(city) {
            showLoading();
            
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // Check if we have demo data for this city
            const cityKey = city.toLowerCase();
            if (demoData[cityKey]) {
                return demoData[cityKey];
            }
            
            // For demo purposes, return a generic response for unknown cities
            return {
                location: city,
                temperature: Math.floor(Math.random() * 30) + 5,
                description: ['sunny', 'cloudy', 'partly cloudy', 'rainy'][Math.floor(Math.random() * 4)],
                humidity: Math.floor(Math.random() * 40) + 40,
                windSpeed: Math.floor(Math.random() * 15) + 5,
                pressure: Math.floor(Math.random() * 50) + 1000,
                visibility: Math.floor(Math.random() * 10) + 5,
                uvIndex: Math.floor(Math.random() * 10) + 1,
                feelsLike: Math.floor(Math.random() * 35) + 5,
                forecast: [
                    { date: 'Today', temp: '20°', desc: 'Variable', icon: '🌤️' },
                    { date: 'Tomorrow', temp: '22°', desc: 'Variable', icon: '⛅' },
                    { date: 'Friday', temp: '18°', desc: 'Variable', icon: '🌧️' },
                    { date: 'Saturday', temp: '21°', desc: 'Variable', icon: '☁️' },
                    { date: 'Sunday', temp: '25°', desc: 'Variable', icon: '☀️' }
                ]
            };
        }

        function getWeatherIcon(description) {
            const desc = description.toLowerCase();
            if (desc.includes('sun') || desc.includes('clear')) return '☀️';
            if (desc.includes('cloud')) return '☁️';
            if (desc.includes('partly')) return '⛅';
            if (desc.includes('rain')) return '🌧️';
            if (desc.includes('storm')) return '⛈️';
            if (desc.includes('snow')) return '❄️';
            return '🌤️';
        }

        function displayWeatherData(data) {
            const container = document.getElementById('weatherContainer');
            const icon = getWeatherIcon(data.description);
            
            container.innerHTML = `
                <div class="weather-card fade-in">
                    <div class="current-weather">
                        <div class="weather-icon">${icon}</div>
                        <div class="location">${data.location}</div>
                        <div class="temperature">${data.temperature}°C</div>
                        <div class="description">${data.description}</div>
                        
                        <div class="weather-details">
                            <div class="detail-item">
                                <div class="detail-label">Feels Like</div>
                                <div class="detail-value">${data.feelsLike}°C</div>
                            </div>
                            <div class="detail-item">
                                <div class="detail-label">Humidity</div>
                                <div class="detail-value">${data.humidity}%</div>
                            </div>
                            <div class="detail-item">
                                <div class="detail-label">Wind Speed</div>
                                <div class="detail-value">${data.windSpeed} km/h</div>
                            </div>
                            <div class="detail-item">
                                <div class="detail-label">Pressure</div>
                                <div class="detail-value">${data.pressure} hPa</div>
                            </div>
                            <div class="detail-item">
                                <div class="detail-label">Visibility</div>
                                <div class="detail-value">${data.visibility} km</div>
                            </div>
                            <div class="detail-item">
                                <div class="detail-label">UV Index</div>
                                <div class="detail-value">${data.uvIndex}</div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="weather-card fade-in">
                    <h3 style="margin-bottom: 20px; text-align: center; color: white;">5-Day Forecast</h3>
                    <div class="forecast">
                        ${data.forecast.map(day => `
                            <div class="forecast-item">
                                <div class="forecast-date">${day.date}</div>
                                <div class="weather-icon" style="font-size: 2rem;">${day.icon}</div>
                                <div class="forecast-temp">${day.temp}</div>
                                <div style="font-size: 0.9rem; margin-top: 5px;">${day.desc}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        async function searchWeather() {
            const city = document.getElementById('cityInput').value.trim();
            if (!city) {
                showError('Please enter a city name');
                return;
            }
            
            try {
                const data = await fetchWeatherData(city);
                weatherData = data;
                displayWeatherData(data);
            } catch (error) {
                showError('Failed to fetch weather data. Please try again.');
                console.error('Weather API Error:', error);
            }
        }

        function getCurrentLocation() {
            if (!navigator.geolocation) {
                showError('Geolocation is not supported by this browser');
                return;
            }
            
            showLoading();
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    // For demo purposes, we'll simulate getting weather for current location
                    try {
                        const data = await fetchWeatherData('Your Location');
                        data.location = 'Your Current Location';
                        weatherData = data;
                        displayWeatherData(data);
                    } catch (error) {
                        showError('Failed to get weather for your location');
                    }
                },
                () => {
                    showError('Unable to retrieve your location');
                }
            );
        }

        // Allow Enter key to search
        document.getElementById('cityInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchWeather();
            }
        });

        // Load default weather data on page load
        window.addEventListener('load', () => {
            searchWeather();
            document.getElementById('cityInput').value = 'London';
        });

        // Add some interactive features
        document.addEventListener('DOMContentLoaded', function() {
            // Add click handlers for forecast items
            document.addEventListener('click', function(e) {
                if (e.target.closest('.forecast-item')) {
                    const item = e.target.closest('.forecast-item');
                    item.style.transform = 'scale(1.05)';
                    setTimeout(() => {
                        item.style.transform = 'translateY(-5px)';
                    }, 200);
                }
            });
        });
  