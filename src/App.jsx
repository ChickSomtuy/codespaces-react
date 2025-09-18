import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Bmi from './Bmi';
import Hello from './Hello';
import List from './List';
import Home from './Home';
import About from './About';
function App() {
  return (
    <>
      <BrowserRouter>
        <div>
          <h1>Hello to My Website</h1>
          <ul>
            <li><Link to='home'>Home</Link></li>
            <li><Link to="/bmi">Bmi Calculator</Link></li>
            <li><Link to="/hello">Hello</Link></li>
            <li><Link to='/list'>List Book</Link></li>
            <li><Link to='/about'>About</Link></li>
          </ul>
        </div>
        <Routes>
          <Route path="/bmi" element={<Bmi />} />
          <Route path="/hello/:n" element={<Hello />} />
          <Route path="/list" element={<List />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
