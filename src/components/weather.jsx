
import { useEffect, useState } from 'react';
import { getWeather } from '../services/api';

export default function Weather() {
    const [weather, setWeather] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!navigator.geolocation) {
            setError('Your browser does not support location services.');
            setLoading(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const latitude = position.coords.latitude;
                    const longitude = position.coords.longitude;

                    const data = await getWeather(latitude, longitude);
                    setWeather(data);
                } catch (err) {
                    setError('Unable to load local weather.');
                } finally {
                    setLoading(false);
                }
            },
            () => {
                setError('Location permission denied. Please allow location access to see your local weather.');
                setLoading(false);
            }
        );
    }, []);

    return (
        <div className="weather">
            <h2>Local Weather</h2>

            {loading && <p>Finding your location...</p>}

            {error && <p>{error}</p>}

            {weather && (
                <div>
                    <h3>{weather.city}</h3>

                    {weather.icon && (
                        <img src={weather.icon} alt={weather.description} />
                    )}

                    <p>{weather.temperature}°C</p>
                    <p>{weather.description}</p>
                </div>
            )}
        </div>
    );
}
