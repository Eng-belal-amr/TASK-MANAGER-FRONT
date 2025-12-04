import React, { useState, useEffect } from 'react';
import { DarkModeProvider } from './context/DarkModeContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Tasks from './pages/Tasks';
import AddTask from './pages/AddTask';
import About from './pages/About';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import Login from './pages/Login';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check if user is already logged in
  useEffect(() => {
    const loggedIn = localStorage.getItem('adminLoggedIn') === 'true';
    setIsLoggedIn(loggedIn);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'tasks':
        return <Tasks />;
      case 'add-task':
        return <AddTask />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'admin':
        return isLoggedIn ? <Admin /> : <Login onLogin={() => setIsLoggedIn(true)} />;
      case 'login':
        return <Login onLogin={() => setIsLoggedIn(true)} />;
      default:
        return <Home />;
    }
  };

  return (
    <DarkModeProvider>
      <div className="App">
        <Navbar 
          currentPage={currentPage} 
          setCurrentPage={setCurrentPage}
          isLoggedIn={isLoggedIn}
          setIsLoggedIn={setIsLoggedIn}
        />
        <main>
          {renderPage()}
        </main>
      </div>
    </DarkModeProvider>
  );
}

export default App;