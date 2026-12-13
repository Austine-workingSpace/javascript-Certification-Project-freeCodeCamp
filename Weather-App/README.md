# Weather App

AtmosView is a webpage for checking current weather in a small set of cities. Choose a city to see its reported conditions, temperature, humidity, and wind details.

## How to use it

1. Open the page.
2. Choose New York, Los Angeles, Chicago, Paris, Tokyo, or London from the city menu.
3. Select **Get Weather**.
4. Read the results in the weather card.

The information comes from an online weather service, so the page needs an internet connection. If information is unavailable, the page displays `N/A` values or a message asking you to try again.

## Run it

Open `index.html` in a browser. If your browser does not load it correctly from the file, start a local web server from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## What the page shows

- The selected city's name and general weather condition
- A weather icon, when the service provides one
- Temperature and "feels like" temperature in Celsius
- Humidity as a percentage
- Wind speed and gust in meters per second

## Project files

- `index.html` defines the city menu and places where weather details appear.
- `styles.css` styles the weather dashboard.
- `script.js` requests the selected city's weather and puts the returned information on the page.
