import { Navigate } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';
import './LoadingPage.css';

function ProtectedRoute({ children }) {
    const { isAuthenticated, isLoading } = useAuthStore();

    if (isLoading) {
        return (
            <div className="loading-page">
                <div className="loading-page__logo">
                    <div className="loading-page__logo-icon">
                        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6 4h12v2H6zM4 7h16v2H4zM3 10h18v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10zm5 3v5h2v-5H8zm4 0v5h2v-5h-2z"/>
                        </svg>
                    </div>
                    <span className="loading-page__logo-text">ArmZtrong</span>
                </div>

                <div className="loading-page__spinner">
                    <div className="loading-page__spinner-ring" />
                </div>

                <span className="loading-page__label">Loading</span>
            </div>
        );
    }

    if (!isAuthenticated) return <Navigate to="/login" replace />;

    return children;
}

export default ProtectedRoute;
