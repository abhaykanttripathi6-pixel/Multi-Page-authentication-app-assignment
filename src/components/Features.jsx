import React from 'react';
import styled from 'styled-components';
import { AiOutlineUser } from "react-icons/ai";
import { SlCalender } from "react-icons/sl";
import { LuCreditCard } from "react-icons/lu";
import { BsGraphUpArrow } from "react-icons/bs";
import { IoDocumentOutline } from "react-icons/io5";
import { VscGraph } from "react-icons/vsc";


const Features = () => {
    const featureCardsInfo = [
        {
            id: 1,
            icon: <AiOutlineUser />,
            heading: 'Employee Profiles',
            subHeading: 'Centralize all employee info — roles, departments, contacts, documents — in one searchable place.'
        },
        {
            id: 2,
            icon: <SlCalender />,
            heading: 'Attendance Tracking',
            subHeading: 'Monitor check-ins, leaves, and overtime with automated calculations and alerts'
        },
        {
            id: 3,
            icon: <LuCreditCard />,
            heading: 'Payroll Management',
            subHeading: 'Process salaries, deductions, and reimbursements with built-in tax compliance tools.'
        },
        {
            id: 4,
            icon: <BsGraphUpArrow />,
            heading: 'Performance Reviews',
            subHeading: 'Run structured 360-degree reviews, set KPIs, and track goals across review cycles.'
        },
        {
            id: 5,
            icon: <IoDocumentOutline />,
            heading: 'Document Storage',
            subHeading: 'Secure upload and management of contracts, offer letters, and compliance documents.'
        },
        {
            id: 6,
            icon: <VscGraph />,
            heading: 'Team Analytics',
            subHeading: 'Visualize headcount, attrition, and hiring trends with real-time dashboards.'
        },
    ]
    return (
        <FeatureWrapper>
            <div className='heading'>
                <p>Features</p>
                <h2>Everything HR needs, nothing it doesn't.</h2>
                <p>Built for teams of 10 to 10,000. Flexible, powerful, easy to use.</p>
            </div>

            <div className="card-wrapper">
                {
                    featureCardsInfo.map((data) => {
                        const { id, icon, heading, subHeading } = data;
                        return <div key={id} className="card">
                            <span className='icon'>
                                {icon}
                            </span>
                            <p>{heading}</p>
                            <p>{subHeading}</p>
                        </div>
                    })
                }
            </div>
        </FeatureWrapper>
    )
}

export default Features

const FeatureWrapper = styled.div`
    padding: 3rem;
    .heading{
        margin-bottom: 4rem;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 1.5rem;
        text-align: center;

        p{
            font-size: large;
            font-weight: 600;
            text-transform: capitalize;
            color: #1d4ed8;
        }

        h2{
            font-size: 3rem;
            font-weight: 900;
        }

        p:last-child{
            color: gray;
        }
    }

    .card-wrapper{
        display: grid;
        grid-template-columns: repeat(3, 350px);
        gap: 5rem;
        justify-content: center;

        .card{
            padding: 1.5rem;
            border: 2px solid rgba(0,0,0,0.1);
            border-radius: 1rem;
            display: flex;
            flex-direction: column;
            gap: 1rem;
            align-items: flex-start;
            transition: 0.2s ease-in-out;

            .icon{
                padding: 0.8rem;
                background-color: rgba(29, 78, 216, 0.1);
                color: #1d4ed8;
                border-radius: 0.7rem;
                svg{
                    font-size:large;
                }
            }

            p{  
                font-size: medium;
                font-weight: 600;
            }

            p:last-child{
                color: gray;
                margin: 0;
                font-weight: 400;
            }

            &:hover{
                box-shadow: 0px 8px 20px 3px rgba(0,0,0,0.1);
            }
        }   
    }

    @media (max-width:75rem) {
        .card-wrapper{
            display: grid;
            grid-template-columns: repeat(3, 300px);
            gap: 1rem;
        }
    }

    @media (max-width:62rem) {

        .heading{
            margin-bottom: 2rem;
            gap: 1rem;

            p{
                font-size: medium;
            }

            h2{
                font-size: xx-large;
                font-weight: 900;
            }

            p:last-child{
                color: gray;
            }
        }

        .card-wrapper{
            display: grid;
            grid-template-columns: repeat(auto-fit, 250px);
            gap: 1rem;

            .card{
                padding: 1rem;
                gap: 1rem;

                .icon{
                    padding: 0.5rem;
                    border-radius: 0.5rem;
                    svg{
                        font-size:medium;
                    }
                }

                p{  
                    font-size: 13px;
                 font-weight: 600;
                }
            }
        }
    }

    @media (max-width:43rem) {

        .heading{
            margin-bottom: 2rem;
            gap: 1rem;

            p{
                font-size: 14px;
            }

            h2{
                font-size: 30px;
                font-weight: 900;
            }

            p:last-child{
                color: gray;
            }
        }

        .card-wrapper{
            display: grid;
            grid-template-columns: repeat(2, 180px);
            gap: 1rem;

            .card{
                padding: 1rem;
                gap: 1rem;

                .icon{
                    padding: 0.5rem;
                    border-radius: 0.5rem;
                    svg{
                        font-size: medium;
                    }
                }

                p{  
                    font-size: small;
                }
            }
        }
    }

`
