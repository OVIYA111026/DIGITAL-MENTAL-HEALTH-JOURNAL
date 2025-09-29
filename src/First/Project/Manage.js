import React from 'react';
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';
import Logging from './Logging';
import Registration from './Registration';
import Home from './Home';
import Quiz from './Quiz';
import AboutPage from './AboutPage';
import Feedback from './Feedback';
import Features from './Features';

const Manage = () => {
  return (
    <div>
    <BrowserRouter>
      <nav style={{ 
        display: 'flex', 
        gap: '20px', 
        alignItems: 'center',
        padding: '10px 20px', 
        borderBottom: '1px solid #ccc'
      }}>
        <Link to="/">Home</Link>
        <Link to="/Logging">Login</Link>
        <Link to="/Registration">Register</Link>
        <Link to="/Quiz">Start a Quiz</Link>
        <Link to="/AboutPage">About Us</Link>
        <Link to="/Feedback">FeedBack</Link>
        <Link to="/Features">Features</Link>

      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Logging" element={<Logging />} /> 
        <Route path="/Registration" element={<Registration />} /> 
        <Route path="/Quiz" element={<Quiz />} />
        <Route path="/AboutPage" element={<AboutPage />} />
        <Route path="*" element={<h1>404 Not Found</h1>} />
        <Route path="/Feedback" element={<Feedback/>}/>
        <Route path="/Features" element={<Features/>}/>
      </Routes>
    </BrowserRouter>
    </div>
  );
};

export default Manage;