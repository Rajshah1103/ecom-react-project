import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header, ErrorBoundary } from './components/layout';
import ListingPage from './pages/ListingPage/ListingPage';
import DetailPage from './pages/DetailPage/DetailPage';

export default function App() {
    return (
        <BrowserRouter>
            <Header />
            <ErrorBoundary>
                <Routes>
                    <Route path='/' element={<ListingPage />} />
                    <Route path='/product/:id' element={<DetailPage />} />
                </Routes>
            </ErrorBoundary>
        </BrowserRouter>
    );
}
