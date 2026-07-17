import React from 'react';
import { Navigate} from "react-router-dom";
import { useAuthContext } from "../context/AuthProvider";

const ProtectedRoute = ({ children }) => {
    const { userAuthenticated } = useAuthContext();
    if (!userAuthenticated) return <Navigate to="/login" replace />
    return children;
};

export default ProtectedRoute;