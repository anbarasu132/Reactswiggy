import React from 'react'
import Home from './pages/Home'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Next from './pages/Next/Next.jsx';

function App() {
  return (


    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Next" element={<Next />} />
      </Routes>
    </Router>
    


  )
}

export default App
