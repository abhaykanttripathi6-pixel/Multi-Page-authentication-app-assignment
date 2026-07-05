import React, { Children, createContext, useContext, useEffect, useReducer } from 'react';
import AuthReducer from '../reducer/AuthReducer'

const AuthContext = createContext();

const AuthProvider = ({ children }) => {

  const InitalState = JSON.parse(localStorage.getItem('userSignupInfo')) || [];

  const [state, dispatch] = useReducer(AuthReducer, InitalState);

  const addSignupInfo = (signupData) => {
    dispatch({ type: 'Signup', payload:signupData});
  }

  const authenticateUser = (loginInfo)=>{
    dispatch({type:'login', payload: loginInfo});
  }

  const signOutUser = (userAuthenticated)=>{
    dispatch({type:'logout', payload: userAuthenticated});
  }

  const userAuthenticated = state.find(user => user.isAuthenticated === true);
  
  useEffect(() => {
    localStorage.setItem('userSignupInfo', JSON.stringify(state));
  }, [state])

  return (
    <AuthContext.Provider value={{state, addSignupInfo, authenticateUser, signOutUser, userAuthenticated}}>
      {children}
    </AuthContext.Provider>
  )
}

const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuthContext must be use within AuthProvider.');
  return context;
}

export { AuthProvider, useAuthContext, AuthContext };
