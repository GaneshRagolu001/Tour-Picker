# PlacePicker 🗺️

PlacePicker is a simple full-stack web application that lets users build their own collection of places they’d like to visit. Users can add places from a predefined list, view their saved places, and remove them when they’re no longer interested.

The app is built with:

- **React** for the frontend UI
- **Express (Node.js)** for the backend API
- **JSON files** for lightweight data persistence
- Proper **CORS handling** for smooth communication between frontend and backend

## Features

- 📍 View a list of available places
- ➕ Add a place to your personal “I’d like to visit” list
- ❌ Remove a place with a confirmation modal
- 🚫 Prevent duplicate place selection (backend validation)
- 💾 Persist data using JSON files on the server
- 🌐 Full CORS support between `localhost:5173` (frontend) and `localhost:3000` (backend)
