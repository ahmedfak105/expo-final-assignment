# Mini Mobile App – Expo Router Assignment

## 📱 Description
A small mobile application built with React Native, Expo, and Expo Router.
The app demonstrates navigation, local storage using AsyncStorage, and fetching data from a public API.

---

## 🚀 How to Run the Project

1. Install dependencies:
```bash
npm install

Start the Expo development server:

npm start


Run the app using:

Starting Metro Bundler
▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄
█ ▄▄▄▄▄ █▄▄███▀ ███ ▄▄▄▄▄ █
█ █   █ █ ▀█ ▄ ▄▄██ █   █ █
█ █▄▄▄█ █▄ ▄▄▀█▀▄▀█ █▄▄▄█ █
█▄▄▄▄▄▄▄█▄▀▄▀▄█ ▀ █▄▄▄▄▄▄▄█
█ ▄  ▀▀▄█ ▀███▀▀██ ██▄ ▄▀▄█
█ ██▄ ▀▄█ ██▀▀ ▄▀▀ ██▀█▀███
█▄▄▄▄█▀▄▀▀ ▀ █ █ ▄█ █ █ █▀█
█▀▄ ▀▀ ▄█▀▄▀█ ▄██▄▀▀▄█▀█ ▀█
███▄█▄▄▄▄  █▄▀  ▀ ▄▄▄ ▀▄█▀█
█ ▄▄▄▄▄ ██▄ ▄ █▀█ █▄█ █▄ ▄█
█ █   █ █▀█ ▄▀▀▀▀ ▄   █▀▀ █
█ █▄▄▄█ █ █ ▄▄▀▄▄▄█ █▄▄ ▄██
█▄▄▄▄▄▄▄█▄█▄██▄█▄██▄███▄▄▄█

› Metro waiting on exp://10.118.226.36:8081
› Scan the QR code above with Expo Go (Android) or the Camera app (iOS)

› Web is waiting on http://localhost:8081

› Using Expo Go
› Press s │ switch to development build

› Press a │ open Android
› Press w │ open web

› Press j │ open debugger
› Press r │ reload app
› Press m │ toggle menu
› shift+m │ more tools
› Press o │ open project code in your editor

› Press ? │ show all commands

Logs for your project will appear below. Press Ctrl+C to exit.


🧭 App Screens

Home Screen

Enter name and city

Save profile to AsyncStorage

Navigate to Profile and API List screens

Profile Screen

Loads saved profile data from AsyncStorage

Clear saved data

Navigate back to Home

API List Screen

Fetches data from a public API

Displays data using FlatList

Includes loading and error handling

Search and pull-to-refresh features (bonus)

Details Screen

Displays selected item details

Receives navigation parameters

Back navigation support


🌐 API Used

Users API:
https://jsonplaceholder.typicode.com/users

(Displays user name and email)

🛠️ Technologies Used

React Native

Expo

Expo Router

AsyncStorage

JavaScript / TypeScript

✨ Features

File-based navigation with Expo Router

Local storage (save, load, and clear data)

API fetching with async/await

FlatList with loading and error states

Search and pull-to-refresh functionality (Bonus)