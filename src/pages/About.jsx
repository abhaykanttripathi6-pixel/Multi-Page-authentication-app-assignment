import React from 'react'
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthProvider';

const About = () => {
    const valuesData = [
        {
            id: '01',
            title: 'Transparency',
            description: 'We build with openness — our data practices, pricing, and roadmap are always visible.',
        },
        {
            id: '02',
            title: 'Human-first',
            description: 'Every feature starts with real HR pain points, not abstract specs or trend-chasing.',
        },
        {
            id: '03',
            title: 'Reliability',
            description: 'Payroll and attendance data can\'t go wrong. We treat that weight seriously.',
        },
        {
            id: '04',
            title: 'Continuous Improvement',
            description: 'We ship fast, listen carefully, and iterate relentlessly.',
        },
    ];

    const { state } = useAuthContext();
    const navigate = useNavigate();
    const userAuthenticated = state.find(user => user.isAuthenticated === true);

    return (
        <AboutWrapper>
            <div className='heading-info'>
                <h1>Built for HR teams who care deeply.</h1>
                <p>We started EmployeeHub after watching HR managers drown in spreadsheets. There had to be a better way.</p>
            </div>

            <div className='info-wrapper'>
                <div className="mission-info">
                    <span>Our mission</span>
                    <p>EmployeeHub exists to give HR professionals back their time — so they can focus on people strategy, culture, and growth instead of data entry and document chasing. We believe great HR software should be invisible: powerful when you need it, out of the way when you don't</p>
                </div>
                <div className="values-info">
                    <span>our values</span>
                    <h2>What drives us</h2>
                    <div className="cards-wrapper">
                        {
                            valuesData.map((data) => {
                                const { id, title, description } = data;
                                return <div key={id} className="card">
                                    <span>{id}</span>
                                    <p>{title}</p>
                                    <p>{description}</p>
                                </div>
                            })
                        }
                    </div>

                    <div className="getStarted">
                        <h3>Ready to transform your HR workflow?</h3>
                        <p>Join 500+ companies already using EmployeeHub.</p>
                        <button onClick={() => {
                            if (userAuthenticated) {
                                return navigate('/dashboard');
                            }
                            return navigate('/signup');
                        }}>Get started free</button>
                    </div>
                </div>
            </div>
        </AboutWrapper>
    )
}

export default About

const AboutWrapper = styled.div`
    padding: 3rem 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3rem;

    .heading-info{
        padding: 1rem;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 1rem;
        text-align: center;

        h1{
            font-size: 4rem;
            font-weight: 900;
        }

        p{
            font-size: large;
            font-weight: 500;
            color: gray;
        }
    }
   
    .info-wrapper{
        padding: 4rem;
        background-color: rgba(0,0,0,0.05);
        display: flex;
        flex-direction: column;
        gap: 4rem;

    .mission-info{
        padding: 2rem;
        background-color: rgba(38, 86, 218, 0.15);
        display: flex;
        flex-direction: column;
        gap: 1rem;

        span{
            font-size: xx-large;
            font-weight: 700;
            color: #1d4ed8;
        }

        p{
            font-size: medium;
            color: gray;
            line-height: 1.5rem;
        }
        }

        .values-info{
            display: flex;
            flex-direction: column;
            gap: 2.5rem;

            span{
                font-size: medium;
                font-weight: 600;
                text-transform: uppercase;
                color: #1d4ed8;
                align-self: center;
            }

            h2{
                font-size: 3rem;
                font-weight: 900;
            }

            .cards-wrapper{
                display: grid;
                grid-template-columns: repeat(auto-fit, 300px);
                justify-content: center;
                gap: 3rem;

                .card{
                    padding: 1rem;
                    border: 2px solid rgba(0,0,0,0.1);
                    border-radius: 1rem;
                    transition: 0.2s ease-in-out;

                    display: flex;
                    flex-direction: column;
                    gap: 1rem;

                    span{
                        font-size: medium;
                        font-weight: 700;
                        color: #1d4ed8;
                        align-self: flex-start;
                    }

                    p{
                        font-size: large;
                        font-weight: 600;
                    }

                    p:last-child{
                        font-size: medium;
                        color: gray;
                        font-weight: 400;
                    }

                    &:hover{
                        box-shadow: 0 8px 10px 3px rgba(0,0,0,0.1);
                    }

                }
            }
        }

        .getStarted{
            padding: 3rem;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            gap: 1.5rem;

            h3{
                font-size: xx-large;
                font-weight: 900;
            }

            p{
                font-size: medium;
                color: gray;
            }

            button{
                padding: 1rem 2rem;
                border: 2px solid rgb(38, 86, 218);
                margin: 0 0.5rem;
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
    }

    @media (max-width: 62rem){
        padding: 2rem 0;
        gap: 2rem;

        .heading-info{

            h1{
                font-size: 3rem;
            }

            p{
                font-size: 14px;
            }
        }
   
        .info-wrapper{
            padding: 2rem;
            gap: 3rem;

            .mission-info{
                padding: 2rem;
                gap: 0.5rem;

                span{
                    font-size: x-large;
                }

                p{
                    font-size: 14px;
                }
            }

            .values-info{
                gap: 2rem;

                span{
                    font-size: 14px;
                }

                h2{
                    font-size: x-large;
                }

                .cards-wrapper{
                    display: grid;
                    grid-template-columns: repeat(2, 300px);
                    gap: 3rem;

                    .card span{
                        font-size: 14px;
                    }

                    p:last-child{
                        font-size: 14px;
                    }

                    &:hover{
                        box-shadow: 0 8px 10px 3px rgba(0,0,0,0.1);
                    }

                }
            }
        }

        .getStarted{
            padding: 2rem;

            h3{
                font-size: x-large;
            }

            p{
                font-size: 14px;
            }
        }

    }

    @media (max-width: 43rem){
        padding: 2rem 0;
        gap: 2rem;

        .heading-info{
            h1{
                font-size: 3rem;
            }

            p{
                font-size: 14px;
            }
        }
   
        .info-wrapper{
            padding: 1rem;
            gap: 3rem;

            .mission-info{
                padding: 1rem;
                gap: 0.5rem;

                span{
                    font-size: x-large;
                }

                p{
                    font-size: 14px;
                }
            }

            .values-info{
                gap: 2rem;

                span{
                    font-size: 14px;
                }

                h2{
                    font-size: x-large;
                }

                .cards-wrapper{
                    display: grid;
                    grid-template-columns: repeat(2, 180px);
                    gap: 1rem;

                    .card{
                        padding: 0.8rem;
                        display: flex;
                        flex-direction: column;
                        gap: 0.5rem;

                        span{
                            font-size: small;
                        }

                        p:last-child{
                            font-size: small;
                        }

                    }
                }
            }

            .getStarted{
                padding: 2rem;
                gap: 1rem;

                h3{
                    font-size: 20px;
                }

                p{
                    font-size: small;
                }

                button{
                    padding: 0.8rem 1.2rem;
                    font-size: 14px;
                }
            }

        }
    }
`
