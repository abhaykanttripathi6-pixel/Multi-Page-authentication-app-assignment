import React from 'react';
import styled from 'styled-components';
import { MdOutlineArrowRightAlt, MdOutlineStarPurple500 } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthProvider';

const Hero = () => {
    const {userAuthenticated} = useAuthContext();
    const navigate = useNavigate();
    return (
        <HeroWrapper>
            <div className='intro'>
                <h1>Manage your <span>people</span>, not your paperwork.</h1>
                <p>EmployeeHub gives HR teams a single source of truth — from onboarding to offboarding, attendance to appraisals.</p>
            </div>

            <div className="btn-wrapper">
                <button onClick={()=>{
                    if(userAuthenticated){
                       return navigate('/dashboard');
                    }
                    return navigate('/signup');
                }}>Start for free</button>

                <button onClick={()=>{
                    if(userAuthenticated){
                       return navigate('/dashboard');
                    }
                    return navigate('/login');
                }}>See the dashboard  <MdOutlineArrowRightAlt /></button>
            </div>

            <div className="achievements">
                <div>
                    <h1>500+</h1>
                    <p>Companies</p>
                </div>
                <div>
                    <h1>50K+</h1>
                    <p>Employees managed</p>
                </div>
                <div>
                    <h1>99.9%</h1>
                    <p>Uptime</p>
                </div>
                <div>
                    <h1>4.9 <MdOutlineStarPurple500 /></h1>
                    <p>Customer rating</p>
                </div>
            </div>
        </HeroWrapper>
    )
}

export default Hero

const HeroWrapper = styled.div`
    height: calc(100vh - 75px);
    background: linear-gradient(135deg, #1e3a5f 0%, #1d4ed8 60%, #2563eb 100%);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 2.5rem;
    text-align: center;

    .intro{
        width: 50%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 2rem;
        text-shadow: 1px 1px 10px rgba(0,0,0,0.18);

        h1{
        font-size: 5rem;
        font-weight: 900;
        color: white;

        span{
            color: lightblue;
        }
    }

       p{
        font-size: 22px;
        color: rgba(255,255,255, 0.6);
      }
    } 

    .btn-wrapper{
        display: flex;
        align-items: center;

        button{
        padding: 1rem 1.5rem;
        margin: 0 0.5rem;
        background-color: white;
        border: 2px solid white;
        border-radius: 1rem;
        outline: none;

        font-size: large;
        font-weight: 600;
        color: blue;
        cursor: pointer;

        display: flex;
        justify-content: center;
        align-items: center;
        gap: 0.5rem;

        transition: 0.1s;

        &:hover{
            transform: translateY(-2px);
        }
    }

    button:last-child{
        background: rgba(255,255,255, 0.15);
        border-color: rgba(255,255,255, 0.7);
        backdrop-filter: 5px;
        color: white;

        &:hover{
          background: rgba(255,255,255, 0.3); 
          transform: none; 
        }
    }
    }

    .achievements{
        display: grid;
        grid-template-columns: repeat(4, 150px);
        gap: 5rem;

       div{
        place-items: center;
        h1{
            font-size: 3.5rem;
            color: white;

            display: flex;
            align-items: center;
        }

        p{
            font-size: medium;
            color: rgba(255,255,255, 0.5);
        }
       }
    }

    @media (max-width: 85rem){ 
        .intro{
            width: 70%;
            h1{
                font-size: 5rem;
            }
        }
    }

    @media (max-width: 62rem){
        height: calc(100vh - 60px);
        gap: 4rem;

        .intro{
            width: 75%;
            gap: 3rem;

            h1{
                font-size: 4rem;
            }

            p{
                font-size: 20px;
            }
        } 

        .btn-wrapper button{
            padding: 1rem 1.5rem;
            margin: 0 0.5rem;

            font-size: large;
            font-weight: 600;

            display: flex;
            align-items: center;
            gap: 0.5rem;

        }

        .achievements{
            display: grid;
            grid-template-columns: repeat(4, 100px);
            gap: 3rem;

            div h1{
                font-size: 3rem;
            }

            p{
                font-size: 14px;
                color: rgba(255,255,255, 0.5);
            }
        }
    }

    @media (max-width: 43rem){
        gap: 2rem;

        .intro{
            width: 70%;
            gap: 3rem;

            h1{
                font-size: 3rem;
            }

            p{
                font-size: medium;
            }
        } 

        .btn-wrapper button{
            padding: 0.8rem 1rem;
            font-size: medium;

        }

        .achievements{
            display: grid;
            grid-template-columns: repeat(4, 50px);
            gap: 3rem;

            div h1{
                font-size: 2rem;
            }

            div p{
                font-size: small;
                color: rgba(255,255,255, 0.5);
            }
        }
    }

    @media (max-width: 30rem){
        gap: 3rem;

        .intro{
            width: 80%;
            gap: 3rem;

            h1{
                font-size: 3rem;
            }

            p{
                font-size: 15px;
            }
        } 

        .btn-wrapper button{
            padding: 0.8rem 1rem;
            font-size: medium;
        }

        .achievements{
            display: grid;
            grid-template-columns: repeat(2, 150px);
            gap: 2rem 1rem;

            div h1{
                font-size: 2.5rem;
            }

            div p{
                font-size: small;
                color: rgba(255,255,255, 0.5);
            }
        }
    }
`
