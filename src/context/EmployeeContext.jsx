import React, { createContext, useContext, useEffect, useReducer } from 'react';
import EmployeeReducer from '../reducer/EmployeeReducer';

const EmpContext = createContext();

const EmployeeContext = ({children}) => {
  let initialState = JSON.parse(localStorage.getItem('employeeDetails')) || [];
  const [state, dispatch] = useReducer(EmployeeReducer,initialState);

  const addEmployee = (employeeData)=>{
    dispatch({type:'addEmp',payload:employeeData})
  }

  const removeEmployeeData = (id) =>{
    dispatch({type:'removeEmp', payload:id})
  }

  const editEmployeeData = (id,empUpdatedData) =>{
    dispatch({type:'updateEmp', payload:{id,empUpdatedData}})
  }

  useEffect(() => {
    localStorage.setItem('employeeDetails', JSON.stringify(state));
  }, [state])

  return (
    <EmpContext.Provider value={{state, addEmployee, removeEmployeeData, editEmployeeData}}>
      {children}
    </EmpContext.Provider>
  )
}

const useEmployeeContext = () => {
  const context = useContext(EmpContext);
  if(!context) throw new Error('useEmployeeContext must be use within EmpContext Provider.')
  return context;
}

export {EmployeeContext, useEmployeeContext};
