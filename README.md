This project is a React Native (Expo) mobile app that allows users to explore turf details and book available time slots. It was created as part of the Kixar internship assignment.

>>What the App Does>>
Turf Information

Shows turf image, name, rating, and location

Includes details like timings, amenities, sports, offers, and reviews

Provides options to call the turf or open directions in maps

>>Booking>>

Users can choose a date, select a time period and slot, pick a court, and set the number of players

The booking button only activates after the required selections are made

Pricing is shown clearly before booking

>>My Bookings>>

Displays all the bookings made by the user during the session

Shows slot details like date, time, court, players, and price

Shows a clean message if there are no bookings

>>Technology Used>>

React Native (Expo)

React Navigation

Context API for managing booking data

Static JSON data (no backend)

How the Project is Structured
assets/
components/
context/
data/
screens/
App.tsx
app.json
package.json


screens contains the app's pages

components contains reusable UI elements

context holds the global booking state

data stores the turf information

>>Running the Project>>

Install dependencies

npm install


Start the project

npx expo start


Open it on a phone using the Expo Go app and scan the QR code.

Requirements Coverage

All the main points from the assignment are included:

Turf details screen

Booking screen

My bookings screen

Navigation

Context-based state management

Static data

Functional flow from browsing to booking
