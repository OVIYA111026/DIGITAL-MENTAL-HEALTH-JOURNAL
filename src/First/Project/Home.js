import React, { useState } from 'react';

const Home = () => {
  const [message, setMessage] = useState('');

  const handleWelcome = () => {
    setMessage("💡 Remember: Your thoughts matter. Take a moment for yourself today.");
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #E6E6FA 0%, #FFF0F5 100%)',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        padding: '20px',
        color: '#4B0082',
      }}
    >
      <h1
        style={{
          fontSize: '2.5rem',
          marginBottom: '15px',
          textAlign: 'center',
        }}
      >
        🌿 Digital Mental Health Journal
      </h1>

      <p
        style={{
          fontSize: '1.2rem',
          maxWidth: '500px',
          textAlign: 'center',
          marginBottom: '40px',
          lineHeight: '1.6',
          color: '#333',
        }}
      >
        Track your mood, write your thoughts, and nurture your mental wellbeing
        in a calm, cozy space.
      </p>

      <button
        onClick={handleWelcome}
        style={{
          padding: '10px 20px',
          backgroundColor: '#6A5ACD',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
       cursor: 'pointer',
        }}
      >
        Show Message
      </button>

      {message && (
        <p
          style={{
            marginTop: '30px',
            fontSize: '1.1rem',
            color: '#6A5ACD',
            textAlign: 'center',
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
};

export default Home;
