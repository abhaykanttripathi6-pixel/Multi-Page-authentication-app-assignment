import React, { useState } from 'react';
import { RxCross2 } from "react-icons/rx";
import styled from 'styled-components';
import { useEmployeeContext } from '../context/EmployeeContext';
import SalaryCounter from './SalaryCounter';

const AddEmployeeModal = ({ setShowModal, empToEdit, showModal, setEmpToEdit }) => {

  const [employeeData, setEmployeeData] = useState({
    employeeName: empToEdit?.employeeName || '',
    role: empToEdit?.role || '',
    department: empToEdit?.department || 'Engineering',
    status: empToEdit?.status || 'Active',
    joiningDate: empToEdit?.joiningDate || '',
    salary: empToEdit?.salary || 0,
  });

  const { addEmployee, editEmployeeData } = useEmployeeContext();

  const [error, setError] = useState('');

  const handleInput = (event) => {
    const { name, value } = event.target;
    return setEmployeeData((prev) => ({ ...prev, [name]: value }));
  }

  const validateForm = () => {
    let err;

    //validation if name & role both is empty;
    if (!employeeData.employeeName && !employeeData.role) return err = 'Name and Job title is required.'

    //name validation;
    if (!employeeData.employeeName.trim()) {
      return err = 'Name is required.'
    } else if (!/^[a-zA-Z ]{1,30}$/.test(employeeData.employeeName.trim())) {
      return err = 'Name can contain only letters and spaces up to 30 characters.'
    }

    //role validation;
    if (!employeeData.role.trim()) {
      return err = 'Job title is required.'
    } else if (!/^[a-zA-Z _-]{1,25}$/.test(employeeData.role.trim())) {
      return err = 'Job title can contain only letters and spaces up to 25 characters.'
    }

    //date validation;
    if (!employeeData.joiningDate.trim()) return err = 'Please enter joining date.'

    return err;

  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const Error = validateForm();
    setError(Error);
    if (!Error) {
      if (empToEdit) {
        setShowModal(false);
        setEmpToEdit(null);
        return editEmployeeData(empToEdit.id, employeeData);
      }
      setShowModal(false);
      setEmployeeData({
        employeeName: '',
        role: '',
        department: 'Engineering',
        status: 'Active',
        salary: 0,
      })
      return addEmployee(employeeData);
    }
  }

  const handleCancel = () => {
    setShowModal(false)
    if(showModal){
      setEmpToEdit(null);
    }
  }


  return (
    <ModalWrapper>
      <div className="addEmployeeWrapper">
        <div className="head">
          <h2>Add new employee</h2>
          <button onClick={handleCancel}><RxCross2 /></button>
        </div>

        {
          error && <div className='err'>
            <p>{error}</p>
          </div>
        }

        <div className="form-wrapper">
          <form onSubmit={(e) => handleSubmit(e)}>
            <div className="form-group">
              <div className="name">
                <label htmlFor="employee_name">Full name *</label>
                <input id='employee_name' type="text" placeholder='Abhay Kant Tripathi' name='employeeName'
                  value={employeeData.employeeName}
                  onChange={(e) => handleInput(e)}
                />
              </div>

              <div className="job">
                <label htmlFor="job-title">Job title *</label>
                <input id='job-title' type="text" placeholder='Senior Engineer' name='role'
                  value={employeeData.role}
                  onChange={(e) => handleInput(e)}
                />
              </div>
            </div>

            <div className="form-group">
              <div className="dept">
                <label>Department</label>
                <select name="department" value={employeeData.department} onChange={(e) => handleInput(e)}>
                  {
                    ['Engineering', 'Product', 'Design', 'HR', 'Analytics', 'Marketing'].map((data, index) => (
                      <option key={index} value={data}>{data}</option>
                    ))
                  }
                </select>
              </div>

              <div className="emp_status">
                <label>Status</label>
                <select name="status" value={employeeData.status} onChange={(e) => handleInput(e)}>
                  {
                    ['Active', 'On Leave', 'Inactive'].map((data, index) => (
                      <option key={index} value={data}>{data}</option>
                    ))
                  }
                </select>
              </div>
            </div>

            <div className="form-group">
              <div className="joining">
                <label htmlFor="joining_data">Joining</label>
                <input id='joining_data' type="date" placeholder='dd/mm/yyyy' name='joiningDate' value={employeeData.joiningDate} onChange={(e) => handleInput(e)} />
              </div>

              <SalaryCounter value={employeeData.salary} onChange={(val) => setEmployeeData((prev) => ({ ...prev, salary: val }))} />
            </div>

            <div className="btn-wrapper">
              <button onClick={() => handleCancel()}>Cancel</button>
              <button type='submit'>{empToEdit ? 'Update' : 'Add employee'}</button>
            </div>
          </form>
        </div>
      </div >
    </ModalWrapper >
  )
}

export default AddEmployeeModal

const ModalWrapper = styled.div`
  height: 100%;
  width: 100%;
  background-color: rgba(0,0,0,0.3);

  display: grid;
  place-content: center;

  position: fixed;
  top: 0;
  left: 0;


  .addEmployeeWrapper{
    padding: 2rem;
    border-radius: 1rem;
    background-color: white;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    box-shadow: 1px 1px 5px 3px rgba(0,0,0,0.1);

    .head{
      display: flex;
      justify-content: space-between;
      align-items: center;

      h2{
        font-weight: 800;
      }

      button{
        padding: 0.5rem;
        border: 2px solid rgba(0,0,0,0.1);
        background-color: transparent;
        border-radius: 0.5rem;
        display: grid;
        place-content: center;

        .svg{
          font-size: medium;
        }

        &:hover{
          background-color: red;
          border-color: white;
          color: white;
        }
      }
    }

    .form-wrapper form{
      display: flex;
      flex-direction: column;
      gap: 1.5rem;

      label{
        font-size: small;
      }

      input{
        padding: 0.7rem;
        border: 1px solid black;
        outline: none;
        transition: 0.2s ease-in-out;
        border-radius: 0.5rem;

        &:focus{
          border-color: rgb(38, 86, 218);
          box-shadow: 1px 1px 3px 3px rgba(38, 86, 218, 0.2);
        }
      }

      .form-group{
        display: flex;
        gap: 1rem;
        
        .name, .job{
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .dept, .emp_status, .joining{
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;

          select{
            padding: 0.7rem;
            border-radius: 0.5rem;
            outline: none;

            &:focus{
              border-color: rgb(38, 86, 218);
              box-shadow: 1px 1px 3px 3px rgba(38, 86, 218, 0.2);
            }
            option:hover{
              background-color: blue;
            }
          }
        }
      }

      .btn-wrapper{
        display: flex;
        gap: 1rem;

        button{
          flex: 1;
          padding: 0.5rem;
          border: 2px solid rgba(0,0,0,0.1);
          background-color: transparent;
          border-radius: 0.5rem;
          font-size: medium;
          transition: 0.2s ease-in-out;

          &:hover{
            background-color: rgba(0,0,0,0.05);
            border-color: rgba(38218, 0.2);
          }
        }
      }

      button[type='submit']{
        background-color: rgb(38, 86, 218);
        color: white;
        &:hover{
          background-color: #1919ce;
        }
      }
    }

    .err{
      padding: 0.8rem;
      background-color: rgba(255, 0, 0, 0.05);
      border: 2px solid rgba(255, 0, 0, 0.3);
      border-radius: 0.7rem;
      font-size: small;
      color: rgba(128, 0, 0, 0.8);
    }
  }

  @media (max-width: 35rem) {

    .addEmployeeWrapper{
      padding: 1rem 0.5rem;

      .head{

        h2{
          font-size: 20px;
          font-weight: 700;
        }

        button{
          padding: 0.3rem;
        }
      }

      .form-wrapper form{
        display: flex;
        gap: 1rem;

        label{
          font-size: small;
        }

        input{
          padding: 0.4rem 0.3rem;
      }

      .form-group{
        display: flex;
        gap: 0.5rem;

        .dept, .emp_status{

          select{
            padding: 0.4rem 0.3rem;
          }
        }
      }

      .btn-wrapper{
        display: flex;
        gap: 1rem;

        button{
          font-size: 14px;
        }
      }
    }
  }
  }

`