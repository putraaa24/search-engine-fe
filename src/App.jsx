import './App.css';
import { Routes, Route } from 'react-router-dom';
import { SearchPage } from './pages/SearchPage';
import { ResultPage } from './pages/ResultPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<SearchPage />} />
      <Route path="/res" element={<ResultPage />} />
    </Routes>
  );
}

export default App;
