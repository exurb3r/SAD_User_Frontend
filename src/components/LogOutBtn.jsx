import { useNavigate } from "react-router-dom";
import useAuthStore from '../store/useAuthStore';
import api from '../api/axiosInstance';

function LogOutBtn() {
    const navigate = useNavigate();
    const clearUser = useAuthStore(state => state.clearUser);

    const handleLogout = async () => {
        await api.post('/users/auth/logout'); // clears the httpOnly cookie
        clearUser();                          // clears Zustand store
        navigate("/login");
    }

    return (
        <button className="logout-btn" onClick={handleLogout}>
            Log Out
        </button>
    );
}

export default LogOutBtn;