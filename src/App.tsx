import './App.css'
import './assets/css/global.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './app/store.js';
import SignIn from './pages/signin/SignIn';
import SignUp from './pages/signup/SignUp';
import Dashboard from './pages/dashboard/Dashboard';

function App() {
  return (
    <Provider store={store}>
    <Router>
      <Routes>
        <Route path="*" element={<SignIn />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
    </Provider>
  );
}

export default App
