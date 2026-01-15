import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import DevBlog from './components/DevBlog';
import BlogPost from './components/BlogPost';
import DevTeam from './components/DevTeam';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-black">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/devblog" element={<DevBlog />} />
            <Route path='/devblog/:id' element={<BlogPost />} />
            <Route path="/devteam" element={<DevTeam />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;