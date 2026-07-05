import React from 'react'
import { MdGroups } from "react-icons/md";
import { NavLink, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useAuthContext } from '../context/AuthProvider';

const NavBar = () => {
    const navigate = useNavigate();
    const { userAuthenticated, signOutUser } = useAuthContext();

    const handleSignOutBtn = ()=>{
        signOutUser(userAuthenticated);
        navigate('/');
    }

    return (
        <NavBarWrapper>
            <div className="left" onClick={()=>navigate('/')}>
                <div className='logo'>
                    <MdGroups />
                </div>
                <p>EmployeeHub</p>
            </div>

            <div className="mid">
                <ul>
                    <li>
                        <NavLink to='/'>Home</NavLink>
                    </li>
                    <li>
                        <NavLink to='/about'>About</NavLink>
                    </li>
                    {
                        userAuthenticated &&
                        <li>
                            <NavLink to='/dashboard'>Dashboard</NavLink>
                        </li>
                    }
                </ul>
            </div>

            <div className="right">
                {
                    userAuthenticated ?
                        <>
                            <div className='avatar'
                             onClick={()=>navigate(`/profile/${userAuthenticated.id}`)}>{userAuthenticated.username.split(' ').map(char => char[0]).join('').slice(0, 2)}</div>
                            <button className='sign-out' onClick={handleSignOutBtn}>Sign out</button>
                        </>
                        :
                        <>
                            <button className='login-btn' onClick={() => navigate('/login')}>Login</button>
                            <button className='signup-btn' onClick={() => navigate('/signup')}>Signup</button>
                        </>
                }
            </div>
        </NavBarWrapper>
    )
}

export default NavBar

const NavBarWrapper = styled.div`
    padding: 1rem 2rem;
    background-color: white;
    border: 1px solid rgba(0,0,0,0.15);

    display: flex;
    justify-content: space-between;
    align-items: center;

    .left{
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 1rem;

        .logo{
        padding: 0.5rem 1rem;
        background-color: rgb(38, 86, 218);
        border-radius: 0.7rem;

        svg{
            font-size: x-large;
            color: white;
        }
        }

        p{
            font-size: x-large;
            font-weight: 700;
        }
    }

    .mid ul{
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 1rem;

        font-size: medium;
        color: gray;

        list-style: none;

        a{  
            all: unset;
            padding:0.5rem 0.8rem;
            border-radius: 0.5rem;
            font-weight: 500;

            &:hover{
                background-color: rgba(0,0,0,0.05);
                color: black;
            }
        }

        .active{
            background-color: rgba(38, 86, 218, 0.15);
            color: rgb(38, 86, 218);
            pointer-events: none;
        }

    }

    .right{
        display: flex;
        gap: 1rem;

        button{
            padding: 0.5rem 1rem;
            border: 2px solid rgb(38, 86, 218);
            background-color: rgb(38, 86, 218);
            border-radius: 0.5rem;
            outline: none;

            font-size: medium;
            font-weight: 600;
            color: white;

            transition: 0.2s ease-in-out;
            cursor: pointer;
        
            &:hover{
                background-color: #1919ce;
            }
        } 

        .login-btn, .sign-out{
            border-color: rgba(0,0,0,0.2);
            background-color: transparent;
            color: rgba(0,0,0,0.7);

            &:hover{
                border-color: rgba(0,0,0,0.5);
                background-color: rgba(0,0,0,0.05);
                color: black;
            }
        }

        .avatar{
            height: 2.5rem;
            width: 2.5rem;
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
    }

    @media (max-width: 62rem){

        .left{
            gap: 0.5rem;

            .logo svg{
                font-size: 20px;
            }

            p{
                font-size: 20px;
                font-weight: 700;
            }
        }

        .mid ul{
            gap: 0.5rem;
            font-size: 14px;
        }

        .right{
            gap: 0.8rem;

            button{
                padding: 0.4rem 0.8rem;
                font-size: 14px;
            }   

            .avatar{
                height: 2rem;
                width: 2rem;
                font-size: medium;
            }
        }
    }

    @media (max-width: 43rem){
        padding: 1rem;

        .left{
            gap: 0.5rem;

            .logo{
                padding: 0.4rem 0.8rem;

                svg{
                    font-size: medium;
                }
            }

            p{
                font-size: medium;
            }
        }

        .mid ul{
            gap: 0.3rem;
            font-size: small;
        }

        .right{
            gap: 0.8rem;

            button{
                padding: 0.4rem 0.8rem;
                font-size: 14px;
            } 

            .avatar{
                height: 2rem;
                width: 2rem;

                font-size: medium;
            }
        }
    }

    @media (max-width: 35rem){
        padding: 0.8rem;

        .left p{
            display: none;
        }

        .mid ul{
            gap: 0;
            font-size: x-small;

            a{  
                padding:0.4rem 0.6rem;
            }
        }

        .right{
            gap: 0.5rem;

            button{
                padding: 0.3rem 0.3rem;
                border-radius: 0.3rem;
                font-size: small;
            } 

            .avatar{
                height: 2rem;
                width: 2rem;

                font-size: medium;
            }
        }
    }
`
