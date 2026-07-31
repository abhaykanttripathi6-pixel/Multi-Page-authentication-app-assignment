import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import AddEmployeeModal from './AddEmployeeModal';
import { createPortal } from 'react-dom';
import { useEmployeeContext } from '../context/EmployeeContext';

const container = document.getElementById('modal-root');

const Employees = ({setShowMenu}) => {
  const [showModal, setShowModal] = useState(false);

  const [empToEdit, setEmpToEdit] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);

  const [filterTerm, setFilterTerm] = useState({
    searchTerm: '',
    statusTerm: 'All'
  })

  const { state, removeEmployeeData } = useEmployeeContext();

  let empDataToShow = state;

  if (filterTerm.searchTerm !== '') {
    
    empDataToShow = empDataToShow.filter((data) => (
      data.employeeName.trim().toLowerCase().includes(filterTerm.searchTerm.trim().toLowerCase()) ||
      data.role.trim().toLowerCase().includes(filterTerm.searchTerm.toLowerCase()) ||
      data.department.trim().toLowerCase().includes(filterTerm.searchTerm.trim().toLowerCase())
    ));
    
  }

  if (filterTerm.statusTerm !== 'All') {
    empDataToShow = empDataToShow.filter((data) => data.status === filterTerm.statusTerm);
  }

  const handleDelete = (id) => {
    const verify = window.confirm('Do you want to remove this employee ?')
    if (verify) removeEmployeeData(id);
    if(currentPage>1 && empDataToShow.length%5===1) setCurrentPage(prev=>prev-1);
    return;
  }

  const handleEdit = (dataToEdit) => {
    setShowModal(true);
    setEmpToEdit(dataToEdit);
  }

  useEffect(() => {
    setCurrentPage(1);
  }, [filterTerm])
  

  return (
    <EmployeesWrapper onClick={()=>setShowMenu(false)}>
      <div className="header">
        <div>
          <h1>Employees</h1>
          <p>{state.length} total members across all departments</p>
        </div>
        <button onClick={() => setShowModal(true)}>+ Add employee</button>
      </div>

      <div className="main">
        <div className="search-filter-sec">
          <input type="text" placeholder='Search by name, role, or deparment'
            value={filterTerm.searchTerm}
            onChange={(e) => setFilterTerm((prev) => ({ ...prev, searchTerm: e.target.value }))} />

          <select onChange={(e) => setFilterTerm((prev) => ({ ...prev, statusTerm: e.target.value }))}>

            {
              ['All', 'Active', 'On Leave', 'Inactive'].map((data, index) => (
                <option key={index} value={data}>{data}</option>
              ))
            }

          </select>
          <p>{empDataToShow.length} results</p>
        </div>

        <div className="title">
          {
            ['Employee', 'Department', 'Status', 'Joined', 'Salary', 'Actions'].map((data, index) => (
              <p key={index}>{data}</p>
            ))
          }
        </div>

        {
          state.length > 0 ?
            <>
              {empDataToShow.length > 0 ?
                empDataToShow.slice((currentPage * 5) - 5, currentPage * 5).map((empData) => {
                  const { id, employeeName, role, department, status, joiningDate, salary } = empData;

                  let deptBgColor, deptTextColor, statusBgColor, statusTextColor;

                  switch (department) {
                    case 'Engineering':
                      deptBgColor = 'rgba(0, 0, 139, 0.15)';
                      deptTextColor = 'darkblue';
                      break;

                    case 'Product':
                      deptBgColor = 'rgba(128, 0, 128, 0.15)';
                      deptTextColor = 'purple';
                      break;

                    case 'Design':
                      deptBgColor = 'rgba(165, 42, 42, 0.15)';
                      deptTextColor = 'brown';
                      break;

                    case 'HR':
                      deptBgColor = 'rgba(0, 100, 0, 0.15)';
                      deptTextColor = 'darkgreen';
                      break;

                    case 'Analytics':
                      deptBgColor = 'rgba(139, 0, 0, 0.15)';
                      deptTextColor = 'darkred';
                      break;

                    default:
                      deptBgColor = 'rgba(255, 140, 0, 0.15)';
                      deptTextColor = 'darkorange';
                  }

                  switch (status) {

                    case 'Active':
                      statusBgColor = 'rgba(0, 128, 0, 0.15)';
                      statusTextColor = 'green';
                      break;

                    case 'On Leave':
                      statusBgColor = 'rgba(165, 42, 42, 0.15)';
                      statusTextColor = 'brown';
                      break;

                    default:
                      statusBgColor = 'rgba(255, 0, 0, 0.15)';
                      statusTextColor = 'red';

                  }
                  return <div key={id} className='employeesDetails-wrapper'>
                    <div className='employee-details'>
                      <div className='intro'>
                        <div className='avatar'>{employeeName.split(' ').map(char => char[0]).join('').slice(0, 2)}</div>
                        <div className="name-role">
                          <p>{employeeName}</p>
                          <p>{role}</p>
                        </div>
                      </div>

                      <div className="department">
                        <span
                          style={{
                            backgroundColor: `${deptBgColor}`,
                            color: `${deptTextColor}`
                          }}>{department}</span>
                      </div>

                      <div className="status">
                        <span
                          style={{
                            backgroundColor: `${statusBgColor}`,
                            color: `${statusTextColor}`
                          }}>{status}</span>
                      </div>
                      <div className="joined">
                        <span>{joiningDate}</span>
                      </div>
                      <div className="salary">
                        <span>{salary===0?'Unpaid':new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(salary)}</span>
                      </div>

                      <div className="actions">
                        <button className='btn-edit' onClick={() => handleEdit(empData)}>Edit</button>
                        <button className='btn-delete' onClick={() => handleDelete(id)}>Delete</button>
                      </div>
                    </div>


                  </div>
                })
                :
                <div className='no-match'>No employees match your search.</div>
              }

              <div className="bottom-sec">
                <div className="left">
                  <p>Showing {((currentPage * 5) - 5) + 1}-{Math.min(currentPage * 5, empDataToShow.length)} of {empDataToShow.length}</p>
                </div>

                <div className="right">
                  <button onClick={() => setCurrentPage(currentPage - 1)} disabled={currentPage === 1} >&lt;</button>
                  <span>{currentPage}</span>
                  <button onClick={() => setCurrentPage(currentPage + 1)} disabled={empDataToShow.length === 0 || currentPage === Math.ceil(empDataToShow.length / 5)}>&gt;</button>
                </div>
              </div>
            </>
            :
            <div className='empEmpty'>No employees are right there.</div>
        }
      </div>

      {
        showModal && createPortal(<AddEmployeeModal showModal={showModal} setShowModal={setShowModal} empToEdit={empToEdit} setEmpToEdit={setEmpToEdit} />, container)
      }

    </EmployeesWrapper >
  )
}

export default Employees

const EmployeesWrapper = styled.div`
  flex: 5;
  min-height: calc(100vh - 78px);
  padding: 2rem;
  background-color: rgba(0,0,0,0.05);
  display: flex;
  flex-direction: column;
  gap: 2rem;

  .header{
    display: flex;
    justify-content: space-between;
    align-items: center;

    div{
      display: flex;
      flex-direction: column;
      gap: 1rem;
      font-size: large;
      color: gray;

      h1{
        font-size: 3rem;
        font-weight: 800;
        color: black;
      }
    }

    button{
      padding: 0.5rem 0.6rem;
      border: 2px solid rgb(38, 86, 218);
      background-color: rgb(38, 86, 218);
      border-radius: 0.5rem;

      font-size: medium;
      font-weight: 600;
      color: white;

      transition: 0.2s ease-in-out;
      cursor: pointer;
        
      &:hover{
        background-color: #1919ce;
      }
    }
  }

  .main{
    background-color: white;
    border: 2px solid rgba(0,0,0,0.15);
    border-radius: 1rem;

    .search-filter-sec{
      padding: 1.5rem;
      display: flex;
      align-items: center;
      gap: 1.5rem;

      input{
        width: 80%;
        padding: 0.7rem;
        border: 2px solid rgba(0,0,0,0.15);
        border-radius: 0.8rem;
      }

      select{
        padding: 0.7rem;
        border: 2px solid rgba(0,0,0,0.15);
        border-radius: 0.8rem;

        &:focus{
          border-color: white;
          outline: 2px solid black;
        }
      }
      p{
        white-space: nowrap;
      }
    }

    .title{
      padding: 1rem;
      background-color: rgba(0,0,0,0.05);
      border: 2px solid rgba(0,0,0,0.15);
      border-right: none;
      border-left: none;
      display: flex;

      font-size: medium;
      font-weight: 500;
      color: gray;

      p{
        flex: 1;
        text-align: center;
        text-transform: uppercase;
      }

    }  

    .employeesDetails-wrapper{
      padding: 1rem;
      display: flex;
      border-bottom: 2px solid rgba(0,0,0,0.1);

      .employee-details{
        flex: 1;
        display: flex;
        gap: 1rem;
        font-size: 14px;

        .intro{
          width: 16%;
          display: flex;
          align-items: center;
          gap: 0.5rem;

          .avatar{
            min-height: 2.5rem;
            min-width: 2.5rem;
            border-radius: 50%;
            background-color: rgba(238, 82, 82, 0.2);

            font-size: large;
            font-weight: 600;
            color: rgba(238, 82, 82, 0.8);
            text-transform: uppercase;

            display: flex;
            justify-content: center;
            align-items: center;
          }

          .name-role{
            font-weight: 600;
            text-transform: capitalize;
            min-width: 0;
            overflow-wrap: break-word;
            
            p:last-child{
                font-size: 12px;
                font-weight: 500;
                color: gray;
              }    
          }
        }

        .department{
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: center;

        
          span{
            display: inline-block;
            padding: 0.5rem 0.8rem;
            border-radius: 1rem;
          }
        }

        .status{
          flex:1;
          display: flex;
          justify-content: center;
          align-items: center;

          span{
            display: inline-block;
            padding: 0.5rem 0.8rem;
            border-radius: 1rem;
            background-color: rgba(0, 128, 0, 0.1);
            color:  rgba(0, 128, 0, 0.8);
          }
        }

        .joined{
          flex:1;
          font-size: medium;
          color: gray;
        
          display: flex;
          justify-content: center;
          align-items: center;
          white-space: nowrap;
        }

        .salary{
          flex:1;
          font-size: medium;
        
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .actions{
          flex:1;
          display: flex;
          align-items: center;
          gap:1rem;

          button{
            flex:1;
            padding: 0.3rem;
            background-color: transparent;
            border: 2px solid rgba(0,0,0,0.1);
            border-radius: 0.5rem;
            font-size: 14px;
            color: rgba(0,0,0,0.8);
          }

          .btn-edit:hover{
            background-color: rgba(0,0,0,0.05);
          }

          .btn-delete:hover{
           background-color: rgba(255, 0, 0, 0.05);
           color: red;
           border-color: rgba(255, 0, 0, 0.2);
         }
        }
      }
    }

    .no-match{
      padding: 1.5rem;
      border-bottom: 2px solid rgba(0,0,0,0.1);
      text-align: center;
      color: gray;
    }
    
    .empEmpty{
      min-height: 8rem;
      font-size: medium;
      color: gray;

      display: grid;
      place-content: center;
    }

    .bottom-sec{
      padding: 1rem 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;

      .left p{
        font-size: 14px;
        color: rgba(0,0,0,0.7);
      }

      .right{
        display: flex;
        align-items: center;
        gap: 1rem;

        button{
          padding: 0.3rem 1rem;
          border: 2px solid rgb(72, 120, 252);
          background-color: rgb(72, 120, 252);
          border-radius: 0.5rem;

          font-size: medium;
          font-weight: 600;
          color: white;

          transition: 0.2s ease-in-out;

          &:hover{
            background-color: rgb(38, 86, 218);
          }

          &:disabled{
            opacity: 0.5;
          }
        }
      }
    }  
  }

  @media (max-width: 62rem){
    padding: 1rem;
    gap: 2rem;

    .header{
      div{
        gap: 0.5rem;
        font-size: medium;

        h1{
          font-size: 2rem;
        }
      }

      button{
        font-size: 14px;
      }
    }

    .main{

      .search-filter-sec{
        padding: 1rem;
        gap: 1rem;

        p{
          font-size: small;
        }
      }

      .title{
        font-size: 12px;
      }  

      .employeesDetails-wrapper{
        padding: 1rem 0.5rem;

        .employee-details{
          font-size: 10px;

          .intro{
            width: 16%;
            gap: 0.2rem;

            .avatar{
              min-height: 1.5rem;
              min-width: 1.5rem;
              border-radius: 50%;
              font-size: 14px;
            }

            .name-role{
              font-size: 10px;
            
              p:last-child{
                font-size: 8px;
              }    
            }
          }

          .department span{
            padding: 0.4rem 0.6rem;
            border-radius: 0.8rem;
          }

          .status span{
           padding: 0.4rem 0.6rem;
           border-radius: 0.8rem;
           white-space: nowrap;
          }
        }

        .joined{
          font-size: 11px;
        }

        .salary{
          font-size: 8px ;
        }

        .actions{
          gap:0.5rem;

          button{
            border-radius: 0.3rem;
            font-size: 12px;
          }
        }
      }
    }

    .no-match{
      padding: 1rem;
    }
    
    .empEmpty{
      min-height: 8rem;
      font-size: 14px;
    }

    .bottom-sec{
      padding: 1rem;

      .right{
        gap: 0.5rem;

        button{
          padding: 0.2rem 0.7rem;
          border-radius: 0.4rem;

          font-size: 14px;
        }
      }
    }  
  }


  @media (max-width: 43rem){

    .header{
      div{
        gap: 0.5rem;

        h1{
          font-size: 2rem;
        }
      }

      button{
        padding: 0.4rem 0.5rem;
        font-size: 12px;
      }
    }

    .main{
      .search-filter-sec{
        padding: 1rem;
        gap: 1rem;

        p{
          font-size: small;
        }
      }

      .title{
        font-size: 12px;
      }  

      .employeesDetails-wrapper{
        padding: 1rem 0.5rem;

        .employee-details{
          font-size: 10px;

          .intro{
            gap: 0.5rem;

            .avatar{
              font-size: 14px;
            }

            .name-role p:last-child{
                font-size: 8px;
            }    
          }
        }

        .department span{
          padding: 0.4rem 0.6rem;
          border-radius: 0.8rem;
          font-size: 11px;
        }

        .status span{
          padding: 0.4rem 0.6rem;
          border-radius: 0.8rem;
          font-size: 11px;
        }

        .joined{
          font-size: 12px !important;
        }

        .salary{
          font-size: 12px !important;
        }

        .actions{
          flex:1;
          gap:0.5rem;

          button{
            border-radius: 0.3rem;
            font-size: 12px;
          }
        }
      }
    }

    .no-match{
      padding: 1rem;
    }
    
    .empEmpty{
      min-height: 8rem;
      font-size: 14px;
    }

    .bottom-sec{
      padding: 1rem;

      .right{
        gap: 0.5rem;

        button{
          padding: 0.2rem 0.7rem;
          border-radius: 0.4rem;
          font-size: 14px;
        }
      }
    }  
  }
  

  @media (max-width: 35rem){
    padding: 0.6rem;

    .header{
      div{
        gap: 0.5rem;
        font-size: 11px;

        h1{
          font-size: 2rem;
        }
      }

      button{
        padding: 0.4rem 0.6rem;
        font-size: 12px;
      }
    }

  .main{
    .search-filter-sec{
      padding: 0.8rem;
      gap: 0.5rem;

      input{
        padding: 0.5rem;
        border-radius: 0.6rem;
        font-size: 10px;
      }

      select{
        padding: 0.3rem;
        border-radius: 0.5rem;
        font-size: 13px;
      }

      p{
        font-size: 11px;
      }
    }

    .title{
      gap: 0.9rem;
      font-size: 9px;
    }  

    .employeesDetails-wrapper{
      padding: 1rem 0.5rem;

      .employee-details{
        gap: 0.3rem;
        font-size: 9px;

        .intro{
          width: 3.8rem;

          .avatar{
            display: none;
          }
      
          .name-role p:last-child{
              font-size: 10px;
          }    
        }

        .department span{
            padding: 0.3rem 0.5rem;
            border-radius: 0.8rem;
        }

        .status{
          flex:1;
          display: flex;
          justify-content: center;
          align-items: center;

          span{
            padding: 0.3rem 0.5rem;
            border-radius: 0.8rem;
          }
        }

        .actions{
          flex:1;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap:0.5rem;

          button{
            border-radius: 0.3rem;
            font-size: 9px;
            font-weight: 600;
          }

          button:first-child{
            padding: 0.3rem 0.6rem;
          }
        }
      }
    }

    .no-match{
      padding: 1rem;
      font-size: 12px;
    }
    
    .empEmpty{
      min-height: 8rem;
      font-size: 14px;
    }

    .bottom-sec{
      padding: 1rem;

      .right{
        gap: 0.5rem;

        button{
          padding: 0.2rem 0.7rem;
          border-radius: 0.4rem;
          font-size: 14px;
        }
      }
    }  
  }
}
`
