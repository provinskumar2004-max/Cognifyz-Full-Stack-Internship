\# Task 7 – WeatherPro: Weather Forecast Application



\## Project Overview



WeatherPro is a web-based Weather Forecast Application developed using Node.js, Express.js, EJS, and JavaScript.



It allows users to search for a city and view its current weather conditions along with a 7-day weather forecast.



The application uses the Open-Meteo Geocoding API to find city coordinates and the Open-Meteo Forecast API to retrieve weather information.



\## Features



\- Search weather by city name.

\- Current weather information.

\- Current temperature and feels-like temperature.

\- Humidity information.

\- Wind speed and precipitation details.

\- Current weather conditions.

\- 7-day weather forecast.

\- Daily minimum and maximum temperatures.

\- Daily precipitation probability.

\- API request rate limiting.

\- Input validation and error handling.

\- Security headers using Helmet.

\- Responsive frontend interface.



\## Technologies Used



\- HTML5

\- CSS3

\- JavaScript

\- Node.js

\- Express.js

\- EJS

\- Axios

\- Helmet

\- Express Rate Limit

\- Open-Meteo API



\## Project Structure



```text

Task\_7/

│

├── public/

│   ├── css/

│   │   └── style.css

│   │

│   └── js/

│       └── script.js

│

├── views/

│   └── index.ejs

│

├── .env

├── .gitignore

├── app.js

├── package.json

└── package-lock.json

```



\## Application Routes



| Method | Endpoint | Description |

|--------|----------|-------------|

| GET | / | Displays the WeatherPro homepage |

| GET | /api/weather?city=CityName | Fetches current weather and 7-day forecast |



\## External APIs



\### 1. Open-Meteo Geocoding API



Used to search for a city and retrieve its geographical coordinates.



\### 2. Open-Meteo Forecast API



Used to retrieve current weather conditions and a 7-day weather forecast.



\## Installation and Setup



\### 1. Install Dependencies



Open the project folder in the terminal and run:



```bash

npm install

```



\### 2. Configure Environment Variables



Create a `.env` file in the project root if required.



The application uses port 3007 by default. You can optionally configure:



```env

PORT=3007

```



\### 3. Start the Server



```bash

node app.js

```



\### 4. Open the Application



Visit:



```text

http://localhost:3007

```



\## How It Works



1\. The user opens the WeatherPro homepage.

2\. The user enters a city name.

3\. The frontend sends a request to `/api/weather`.

4\. The backend searches for the city using the Geocoding API.

5\. The backend retrieves weather information using the Forecast API.

6\. The server returns current weather and forecast data in JSON format.

7\. The frontend displays the weather information.



\## Security and Error Handling



\- Helmet middleware adds security-related HTTP headers.

\- API rate limiting restricts requests to 30 per 15 minutes.

\- City input is validated.

\- Invalid or unknown cities return appropriate error responses.

\- API failures are handled with error messages.



\## Learning Outcomes



\- Working with third-party APIs.

\- Understanding asynchronous JavaScript and Axios.

\- Building REST API endpoints using Express.js.

\- Handling JSON responses.

\- Implementing API rate limiting.

\- Applying security headers with Helmet.

\- Displaying dynamic weather information on a frontend.



\## Author



Provins Kumar

