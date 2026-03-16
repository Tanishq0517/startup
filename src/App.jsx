import React, { useState } from 'react'
import OTPVerification from './components/OTPVerification'
import SocialFeed from './components/SocialFeed'
import './App.css'

function App() {
  const [isVerified, setIsVerified] = useState(false)

  return (
    <div className="app">
      {!isVerified ? (
        <OTPVerification onVerified={() => setIsVerified(true)} />
      ) : (
        <SocialFeed />
      )}
    </div>
  )
}

export default App
