import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Páginas
import HomePage from './pages/HomePage';
import UiUxPortfolioPage from './pages/UiUxPortfolioPage';

/**
 * App: Enrutador Central de la Aplicación.
 * Aquí configuramos las diferentes páginas de tu portafolio.
 */
const App: React.FC = () => {
    return (
        <Router>
            <Routes>
                {/* Ruta principal: Landing Page actual */}
                <Route path="/" element={<HomePage />} />
                
                {/* Futura sección: Portafolio UI/UX */}
                <Route path="/ui-ux" element={<UiUxPortfolioPage />} />

                {/* Ruta opcional por si el usuario entra a una URL que no existe */}
                <Route path="*" element={<HomePage />} />
            </Routes>
        </Router>
    );
};

export default App;
