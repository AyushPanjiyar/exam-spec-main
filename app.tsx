import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
// import Dashboard from './pages/Dashboard';
// import GuessTheNumber from './pages/GuessTheNumber';
// import TicTacToe from './pages/TicTacToe';
// import SealTheBox from './pages/SealTheBox';
// import StatsPanel from './pages/StatsPanel';
// import Layout from './components/Layout';

function App() {
    return (
        <Router>
            <Routes>
                {/* <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
        <Route path="/game/guessthenumber" element={<Layout><GuessTheNumber /></Layout>} />
        <Route path="/game/tictactoe" element={<Layout><TicTacToe /></Layout>} />
        <Route path="/game/sealthebox" element={<Layout><SealTheBox /></Layout>} />
        <Route path="/statspanel" element={<Layout><StatsPanel /></Layout>} /> */}
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
            </Routes>
        </Router>
    );
}

export default App;
