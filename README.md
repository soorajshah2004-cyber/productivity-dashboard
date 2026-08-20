# Productivity Dashboard

A responsive productivity dashboard built using HTML, CSS, and JavaScript. This project combines multiple productivity tools into a single dashboard to help users manage tasks, plan their day, set goals, use a Pomodoro timer, check the current date and time, view local weather, and get motivational quotes.

## Features

- 📅 **Date & Time**
  - Displays the current date
  - Displays the current day and live time

- 📍 **Location**
  - Uses browser geolocation to get the user's latitude and longitude
  - Displays location information using reverse geocoding

- 🌤️ **Live Weather**
  - Current temperature
  - Weather condition
  - Humidity
  - Precipitation
  - Wind speed

- 🎨 **Theme Changer**
  - Switch between multiple color themes

- ✅ **To-Do List**
  - Add tasks
  - Mark tasks as important
  - Mark tasks as completed
  - Saves tasks using Local Storage

- 🗓️ **Daily Planner**
  - Plan activities from 6:00 AM onwards
  - Automatically saves planner data using Local Storage

- 💬 **Motivation**
  - Fetches a random motivational quote
  - Displays the quote and author

- ⏱️ **Pomodoro Timer**
  - 25-minute Pomodoro session
  - 5-minute short break
  - 15-minute long break
  - Start, pause, and reset functionality

- 🎯 **Daily Goals**
  - Add daily goals
  - Mark goals as important
  - Mark goals as completed
  - Saves goals using Local Storage

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Local Storage
- Fetch API
- Geolocation API

## APIs Used

- Open-Meteo API for weather data
- BigDataCloud Reverse Geocoding API for location data
- DummyJSON API for random motivational quotes

## What I Learned

Through this project, I practiced and improved my understanding of:

- DOM Manipulation
- Event Listeners
- Functions
- Arrays and Objects
- `forEach()`
- `setInterval()` and `clearInterval()`
- JavaScript Date object
- Async/Await
- Fetch API
- Working with external APIs
- Browser Geolocation API
- Local Storage
- JSON.stringify() and JSON.parse()
- Dynamic rendering of UI elements
- Building interactive JavaScript features

## Project Structure

```text
productivity-dashboard/
│
├── index.html
├── style.css
├── style.scss
├── style.css.map
├── script.js
├── double-quotes.png
└── sun-line.svg
