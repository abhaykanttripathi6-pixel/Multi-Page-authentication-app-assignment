import React from 'react';
import { Navigate} from "react-router-dom";
import { useAuthContext } from "../context/AuthProvider";


const AuthenticatedRoute = ({children}) => {
  const { userAuthenticated } = useAuthContext();
    if (userAuthenticated) return <Navigate to='/dashboard' replace />;

    return children;
}

export default AuthenticatedRoute
