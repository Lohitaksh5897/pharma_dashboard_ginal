# **App Name**: PharmaChain Track

## Core Features:

- User Authentication: Secure user login and authentication via Supabase, with redirection to dashboard upon successful login.
- Dashboard Header: Top navigation bar with 'PharmaChain Dashboard' title and logout functionality, clearing local/session storage and redirecting to login.
- Sensor Data Summary: Display info cards for Temperature, Humidity, and Pressure, styled as professional dashboard widgets with simulated or real-time data.
- GPS Tracking: Real-time shipment GPS tracking using Leaflet.js and OpenStreetMap, fetching and updating location data from Supabase every 10 seconds.
- Monitoring and Analytics: Display a dashboard for a selected time range for approved batches, in transit counts and active alerts (high temperature/humidity or broken seal)
- Alert System: Monitor sensor data and trigger alerts based on temperature, humidity, and seal status, dynamically updating the alerts displayed on the dashboard.

## Style Guidelines:

- Primary color: Deep sea blue (#204060) for a professional and trustworthy feel.
- Background color: Light cool gray (#F0F2F5) to provide a clean and modern backdrop.
- Accent color: Vibrant coral (#FF7F50) for key actions and alerts to draw attention.
- Body and headline font: 'Inter' for a modern, machined, objective, neutral look.
- Use minimalist line icons for sensor data and navigation.
- Implement a responsive grid layout to ensure compatibility across devices.
- Subtle transitions for loading data and updating the GPS marker.