import React, { useState, useRef } from 'react'
import './OTPVerification.css'

const OTPVerification = ({ onVerified }) => {
  const [otp, setOtp] = useState(['5', '1', '3', ''])
  const inputRefs = useRef([])

  const handleChange = (index, value) => {
    if (value.length > 1) return
    
    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    // Auto-focus next input
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData('text').slice(0, 4)
    const newOtp = [...otp]
    pastedData.split('').forEach((char, i) => {
      if (i < 4 && /^\d$/.test(char)) {
        newOtp[i] = char
      }
    })
    setOtp(newOtp)
  }

  return (
    <div className="otp-verification">
      {/* Status Bar */}
      <div className="status-bar">
        <span className="time">9:41</span>
        <div className="status-icons">
          <div className="signal-icon">
            <div className="signal-bar"></div>
            <div className="signal-bar"></div>
            <div className="signal-bar"></div>
            <div className="signal-bar"></div>
          </div>
          <div className="wifi-icon">
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
              <path d="M8 0C4.5 0 1.5 1.5 0 4L8 12L16 4C14.5 1.5 11.5 0 8 0Z" fill="black"/>
            </svg>
          </div>
          <div className="battery-icon">
            <div className="battery-body">
              <div className="battery-level"></div>
            </div>
            <div className="battery-tip"></div>
          </div>
        </div>
      </div>

      {/* Header with Back Button */}
      <div className="header">
        <button className="back-button">‹</button>
      </div>

      {/* Illustration Section */}
      <div className="illustration-section">
        <svg className="illustration" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
          {/* Character */}
          <g className="character">
            {/* Head - looking down */}
            <circle cx="100" cy="75" r="22" fill="#FFB380"/>
            {/* Hair */}
            <path d="M78 75 Q78 58 88 58 Q95 54 102 58 Q112 58 122 75" fill="#2C2C2C" stroke="none"/>
            {/* Face - looking down (eyes positioned lower) */}
            <circle cx="95" cy="78" r="2" fill="#2C2C2C"/>
            <circle cx="105" cy="78" r="2" fill="#2C2C2C"/>
            {/* Body - Top */}
            <rect x="88" y="97" width="24" height="35" fill="white" rx="2"/>
            {/* Arms - holding device */}
            <rect x="72" y="102" width="10" height="28" fill="white" rx="5"/>
            <rect x="118" y="102" width="10" height="28" fill="white" rx="5"/>
            {/* Device in hands - positioned to show looking down */}
            <rect x="78" y="120" width="44" height="28" fill="#D4A574" rx="4"/>
            <rect x="82" y="124" width="36" height="20" fill="#E8D5B7" rx="2"/>
            {/* Legs - wide leg pants */}
            <rect x="88" y="132" width="10" height="45" fill="white" rx="5"/>
            <rect x="98" y="132" width="10" height="45" fill="white" rx="5"/>
            {/* Shoes */}
            <ellipse cx="93" cy="180" rx="7" ry="3" fill="#2C2C2C"/>
            <ellipse cx="103" cy="180" rx="7" ry="3" fill="#2C2C2C"/>
          </g>

          {/* Card */}
          <g className="card">
            <rect x="200" y="50" width="150" height="190" fill="white" rx="16" stroke="#E0E0E0" strokeWidth="2"/>
            {/* Avatar in card - stylized bust */}
            <circle cx="275" cy="110" r="32" fill="#FFB380"/>
            {/* Hair on avatar */}
            <path d="M243 110 Q243 90 255 90 Q270 85 285 90 Q297 90 307 110" fill="#2C2C2C" stroke="none"/>
            {/* Face features */}
            <circle cx="270" cy="108" r="2" fill="#2C2C2C"/>
            <circle cx="280" cy="108" r="2" fill="#2C2C2C"/>
            <path d="M270 115 Q275 118 280 115" stroke="#2C2C2C" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
            {/* Lines in card - representing text */}
            <rect x="215" y="160" width="110" height="10" fill="#E0E0E0" rx="5"/>
            <rect x="215" y="178" width="90" height="10" fill="#E0E0E0" rx="5"/>
          </g>

          {/* Dashed line - curved from device to card */}
          <path d="M122 134 Q180 100 200 130" stroke="#2C2C2C" strokeWidth="2.5" strokeDasharray="6,4" fill="none" strokeLinecap="round"/>

          {/* Success circle with checkmark - orange */}
          <g className="success-circle">
            <circle cx="330" cy="70" r="28" fill="#FF8C42"/>
            <path d="M315 70 L322 77 L345 60" stroke="white" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
        </svg>
      </div>

      {/* Main Content */}
      <div className="content">
        <h1 className="heading">OTP Verification</h1>
        <p className="instruction">
          Enter the verification code we just sent on your email address.
        </p>

        {/* OTP Input Fields */}
        <div className="otp-inputs">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              inputMode="numeric"
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              className={`otp-input ${index === 3 ? 'empty' : ''}`}
            />
          ))}
        </div>

        {/* Verify Button */}
        <button
          className="verify-button"
          type="button"
          onClick={() => onVerified && onVerified(otp.join(''))}
        >
          Verify
        </button>
      </div>
    </div>
  )
}

export default OTPVerification
