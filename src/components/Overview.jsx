import React from 'react';
import styled from 'styled-components';
import { useEmployeeContext } from '../context/EmployeeContext';
import { useAuthContext } from '../context/AuthProvider';


const Overview = ({setShowMenu}) => {

    const { state } = useEmployeeContext();
    const {userAuthenticated} = useAuthContext();

    const teamInfo = [
        {
            id: 1,
            title: 'Total employees',
            value: state.length,
        },
        {
            id: 2,
            title: 'Active now',
            value: state.filter(data => data.status === 'Active').length,
        },
        {
            id: 3,
            title: 'On leave',
            value: state.filter(data => data.status === 'On Leave').length,
        },
        {
            id: 4,
            title: 'Inactive',
            value: state.filter(data => data.status === 'Inactive').length,
        },
    ]


    return (
        <OverviewWrapper onClick={()=>setShowMenu(false)}>
            <div className="greet">
                <h4>Welcome, {userAuthenticated.username} 👋</h4>
                <p>Here's what's happening with your team today.</p>
            </div>
            <div className="employeesInfoCard-wrapper">
                {
                    teamInfo.map((data) => {
                        return <div key={data.id} className="employeesInfoCard">
                            <p>{data.title}</p>
                            <span>{data.value}</span>
                        </div>
                    })
                }
            </div>

            <div className="status-wrapper">
                <div className="department-statusWrapper">
                    <h5>Headcount by department</h5>
                    {
                        ['Engineering', 'Product', 'Design', 'HR', 'Analytics', 'Marketing'].map((data, index) => {
                            const totalEmployees = state.filter(empData => empData.department === data).length;
                            const empPercentage_perDpt = (((state.filter(empData => empData.department === data).length) * 100) / (state.length)) || 0;

                            let color;
                            switch (data) {
                                case 'Engineering':
                                    color = 'darkblue';
                                    break;
                                case 'Product':
                                    color = 'purple';
                                    break;
                                case 'Design':
                                    color = 'brown';
                                    break;
                                case 'HR':
                                    color = 'darkgreen';
                                    break;
                                case 'Analytics':
                                    color = 'darkred';
                                    break;
                                case 'Marketing':
                                    color = 'darkslateblue';
                                    break;
                                default:
                                    color = 'transparent';
                            }

                            return <div key={index} className='department-status'>
                                <div className="status">
                                    <span>{data}</span>
                                    <span>{totalEmployees} ({empPercentage_perDpt.toFixed(2)}%)</span>
                                </div>
                                <div className='progressbar'>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            top: 0,
                                            left: 0,
                                            width: `${empPercentage_perDpt}%`,
                                            height: '100%',
                                            backgroundColor: `${color}`,
                                            borderRadius: '1rem'
                                        }}
                                    ></div>
                                </div>
                            </div>
                        })
                    }
                </div>

                <div className="employees-statusWrapper">
                    <h5>Headcount by department</h5>
                    {
                        ['Active', 'Inactive', 'On Leave'].map((data, index) => {
                            const totalEmployees = state.filter(empData => empData.status === data).length;
                            const empPercentage_perDpt = (((state.filter(empData => empData.status === data).length) * 100) / (state.length)) || 0;

                            let color;
                            switch (data) {
                                case 'Active':
                                    color = 'darkgreen';
                                    break;
                                case 'Inactive':
                                    color = 'red';
                                    break;
                                default:
                                    color = 'darkred';
                            }

                            return <div key={index} className='employees-status'>
                                <div className="status">
                                    <span>{data}</span>
                                    <span>{totalEmployees} ({empPercentage_perDpt.toFixed(2)}%)</span>
                                </div>
                                <div className='progressbar'>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            top: 0,
                                            left: 0,
                                            width: `${empPercentage_perDpt}%`,
                                            height: '100%',
                                            backgroundColor: `${color}`,
                                            borderRadius: '1rem'
                                        }}
                                    ></div>
                                </div>
                            </div>
                        })

                    }
                </div>
            </div>
        </OverviewWrapper>
    )
}

export default Overview

const OverviewWrapper = styled.div`
    flex: 5;
    padding: 2rem;
    background-color: rgba(0,0,0,0.05);
    display: flex;
    flex-direction: column;
    gap: 2rem;

    .greet{
        display: flex;
        flex-direction: column;
        gap: 0.8rem;
        font-size: large;
        color: gray;
        h4{ 
            font-size: 3rem;
            font-weight: 800;
            color: black;
        }
    }

    .employeesInfoCard-wrapper{
        display: grid;
        grid-template-columns: repeat(auto-fit, 250px);
        gap: 4.3rem;

        div{
            padding: 1rem 1.5rem;
            border: 2px solid rgba(0,0,0,0.1);
            background-color: white;
            border-radius: 1rem;
            display: flex;
            flex-direction: column;
            gap: 1rem;

            p{
                font-size: medium;
                font-weight: 500;
                color: gray;
            }
            span{
                font-size: 3rem;
                font-weight: 800;
            }
        }
    }

    .status-wrapper{
        display: flex;
        gap: 3rem;

        .department-statusWrapper, .employees-statusWrapper{
            flex: 1;
            padding: 2rem;
            background-color: white;
            border: 2px solid rgba(0,0,0,0.1);
            border-radius: 1rem;
            display: flex;
            flex-direction: column;
            gap: 1rem;

            h5{
                font-size: x-large;
                font-weight: 600;
            }

            .department-status, .employees-status{
                display: flex;
                flex-direction: column;
                gap: 0.5rem;

                .status{
                    display: flex;
                    justify-content: space-between;
                    color: rgba(0,0,0,0.7);

                    span:last-child{
                        color: rgba(0,0,0,0.5);
                    }
                }

                .progressbar{
                    width: 100%;
                    padding: 5px;
                    background-color: rgba(0,0,0,0.1);
                    border-radius: 1rem;
                    position: relative;
                }

            }

        }
    }

    @media (max-width: 95rem){
        flex: 5;
    padding: 2rem;
    background-color: rgba(0,0,0,0.05);
    display: flex;
    flex-direction: column;
    gap: 2rem;

    .greet{
        display: flex;
        flex-direction: column;
        gap: 0.8rem;
        font-size: large;
        color: gray;
        h4{ 
            font-size: 3rem;
            font-weight: 800;
            color: black;
        }
    }

    .employeesInfoCard-wrapper{
        display: grid;
        grid-template-columns: repeat(auto-fit, 200px);
        gap: 3rem;

        div{
            padding: 1rem 1.5rem;
            border: 2px solid rgba(0,0,0,0.1);
            background-color: white;
            border-radius: 1rem;
            display: flex;
            flex-direction: column;
            gap: 1rem;

            p{
                font-size: medium;
                font-weight: 500;
                color: gray;
            }
            span{
                font-size: 3rem;
                font-weight: 800;
            }
        }
    }

    .status-wrapper{
        display: flex;
        gap: 2rem;

        .department-statusWrapper, .employees-statusWrapper{
            flex: 1;
            padding: 2rem;
            background-color: white;
            border: 2px solid rgba(0,0,0,0.1);
            border-radius: 1rem;
            display: flex;
            flex-direction: column;
            gap: 1rem;

            h5{
                font-size: x-large;
                font-weight: 600;
            }

            .department-status, .employees-status{
                display: flex;
                flex-direction: column;
                gap: 0.5rem;

                .status{
                    display: flex;
                    justify-content: space-between;
                    color: rgba(0,0,0,0.7);

                    span:last-child{
                        color: rgba(0,0,0,0.5);
                    }
                }

                .progressbar{
                    width: 100%;
                    padding: 5px;
                    background-color: rgba(0,0,0,0.1);
                    border-radius: 1rem;
                    position: relative;
                }

            }

        }
    }
    }

    @media (max-width: 62rem){
        padding: 1rem;

        .greet{
            display: flex;
            flex-direction: column;
            gap: 0.5rem;

            h4{ 
                font-size: 2rem;
            }
    }

    .employeesInfoCard-wrapper{
        display: grid;
        grid-template-columns: repeat(auto-fit, 150px);
        gap: 1rem;

        div{
            padding: 1rem ;
            gap: 0.5rem;

            span{
                font-size: 2rem;
                font-weight: 800;
            }
        }
    }

    .status-wrapper .department-statusWrapper, .employees-statusWrapper{
            flex: 1;
            padding: 1rem;
            gap: 0.8rem;

            h5{
                font-size: 20px;
                font-weight: 600;
            }
        }
    }

    @media (max-width: 43rem){
        padding: 1rem 1.5rem;

        .greet{
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
            font-size: medium;
            h4{ 
                font-size: 1.5rem;
            }
    }

        .employeesInfoCard-wrapper{
            display: grid;
            grid-template-columns: repeat(auto-fit, 180px);
            gap: 1rem;

            div{
                padding: 1rem ;
                gap: 0.5rem;

                p{
                    font-size: 14px;
                }
                span{
                    font-size: x-large;
                    font-weight: 800;
                }
            }
        }

        .status-wrapper{
            gap: 1rem;

            .department-statusWrapper, .employees-statusWrapper{
                flex: 1;
                padding: 1rem;
                gap: 0.5rem;

                h5{
                    font-size: medium;
                    font-weight: 600;
                }
            }
        }
    }

    @media (max-width: 35rem){
        padding: 1rem;

        .greet{
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
            font-size: medium;

            h4{ 
                font-size: 1.5rem;
            }
        }

        .employeesInfoCard-wrapper{
            display: grid;
            grid-template-columns: repeat(auto-fit, 180px);
            gap: 1rem;

            div{
                padding: 1rem ;
                gap: 0.5rem;

                p{
                    font-size: 14px;
                }
                span{
                    font-size: x-large;
                    font-weight: 800;
                }
            }
        }

        .status-wrapper{
            display: flex;
            flex-direction: column;
            gap: 1rem;

            .department-statusWrapper, .employees-statusWrapper{
                padding: 1rem;
                gap: 0.5rem;

                h5{
                    font-size: medium;
                    font-weight: 600;
                }

            }
        }
    }
`