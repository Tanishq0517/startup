# OTP Verification Page

A beautiful, modern OTP (One-Time Password) verification page that matches the exact design from the provided image.

## Features

- ✅ Exact replica of the mobile OTP verification screen
- ✅ Interactive OTP input fields with auto-focus
- ✅ Status bar with time, signal, WiFi, and battery icons
- ✅ Beautiful illustration with character and verification card
- ✅ Responsive design
- ✅ Smooth user experience

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

### Running the App

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

## Project Structure

```
startup/
├── src/
│   ├── components/
│   │   ├── OTPVerification.jsx
│   │   └── OTPVerification.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Technologies Used

- React 18
- Vite
- CSS3

## Usage

The OTP input fields are pre-filled with "5", "1", "3" and one empty field, matching the design. Users can:
- Type digits in the empty field
- Use backspace to navigate between fields
- Paste a 4-digit code to fill all fields at once
- Click the "Verify" button to proceed
