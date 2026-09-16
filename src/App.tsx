import { Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ProjectDetail from './pages/ProjectDetail';
import SmoothScrollProvider from './components/SmoothScrollProvider';
import ScrollProgress from './components/ScrollProgress';

function App() {
  return (
    <SmoothScrollProvider>
      <div className="min-h-screen bg-[#0C0C0C]" style={{ overflowX: 'clip' }}>
        <ScrollProgress />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
        </Routes>
      </div>
    </SmoothScrollProvider>
  );
}

export default App;
