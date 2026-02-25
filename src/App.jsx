import './style/globals.css';
import Home from './pages/Home';
import CountryDetail from './pages/CountryDetail';
import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from 'react';

function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'dark' || savedTheme === 'light') {
      return savedTheme;
    }

    return 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className='container__app'>
      <Routes>
        <Route
          path='/'
          element={<Home theme={theme} onToggleTheme={handleToggleTheme} />}
        />
        <Route path='/country/:code' element={<CountryDetail />} />
      </Routes>
    </div>
  )
}

export default App