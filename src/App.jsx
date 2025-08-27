import {BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom'
import { Provider } from "react-redux";
import Home from './pages/Home'
import Contact from './pages/Contact'
import { store } from './store/store';
import Login from './pages/Login';

function App() {

  return (
    <div>
      <Provider store={store}>
        <Router>
          <div style={{marginBottom: "20px", padding: "20px", gap: "20px"}}>
            <Link to="./">Home</Link>
            <Link to="/login">Login</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Router>
      </Provider>
    </div>
  );
}

export default App
