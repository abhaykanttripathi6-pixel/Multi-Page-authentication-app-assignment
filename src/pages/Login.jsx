import React, { useState } from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthProvider';

const Login = () => {

    const { state, authenticateUser } = useAuthContext();

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        emailAddress: '',
        password: ''
    });

    const [error, setError] = useState(null);

    const validateFormData = () => {
        let err;
        const { emailAddress, password } = formData;

        if (!emailAddress || !password) return err = 'Please fill all the required field.'

        if (!state.find(data => data.emailAddress.trim() === emailAddress.trim()) && !state.find(data => data.password.trim() === password.trim())) return err = 'Invalid email address and password';

        if (!state.find(data => data.emailAddress.trim() === emailAddress.trim())) return err = 'Invalid email address';

        if (!state.find(data => data.password.trim() === password.trim())) return err = 'Password is wrong.';

    }

    const handleSubmit = (e) => {
        e.preventDefault();
        const Error = validateFormData();
        setError(Error);
        if (!Error) {
            authenticateUser(formData);
            navigate('/dashboard');
            setFormData({
                emailAddress: '',
                password: '',
            })
        }
    }

    return (
        <LoginWrapper>
            <div className="login-wrapper">
                <div className="login-header">
                    <h2>Welcome back</h2>
                    <p>Sign in to your EmployeeHub account</p>
                </div>

                {
                    error && <div className='err'>
                        <p>{error}</p>
                    </div>
                }

                <div className="userLoginInput">
                    <form onSubmit={(e) => handleSubmit(e)}>
                        <div className="form-group">
                            <label htmlFor="email-address">Email Address</label>
                            <input id='email-address' type="email" placeholder='you@gmail.com' value={formData.emailAddress} onChange={(e) => setFormData(prev => ({ ...prev, emailAddress: e.target.value }))} />
                        </div>

                        <div className="form-group">
                            <label htmlFor="user-password">Password</label>
                            <input id='user-password' type="password" placeholder='eg:xyz@12357' value={formData.password} onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))} />
                        </div>

                        <button>Sign in</button>
                    </form>

                    <div className='signup-text'>
                        <p>Don't have an account? <Link to={'/signup'}>Create Account</Link></p>
                    </div>
                </div>
            </div>
        </LoginWrapper>
    )
}

export default Login

const LoginWrapper = styled.div`
    min-height: calc(100vh - 80px);
    padding: 2rem;
    background-color: rgba(127, 157, 240, 0.1);
    display: flex;
    justify-content: center;
    align-items: center;

    .login-wrapper{
        min-width: 40%;
        padding: 2rem;
        background-color: white;
        border: 2px solid rgba(0,0,0,0.1);
        border-radius: 1rem;
        box-shadow: 1px 1px 10px 3px rgba(0,0,0,0.05);
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
        
        .login-header{
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            gap: 0.5rem;

            h2{
                font-size: xx-large;
                font-weight: 700;
            }

            p{
                font-size: medium;
                color: gray;
            }
        }

        .userLoginInput{
            display: flex;
            flex-direction: column;
            gap: 1rem;

            form{
                display: flex;
                flex-direction: column;
                gap: 1.5rem; 

                .form-group{
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;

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

                }
                button{
                    padding: 0.5rem;
                    background-color: rgb(38, 86, 218);
                    border: none;
                    border-radius: 0.5rem;
                    font-size: medium;
                    font-weight: 600;
                    color: white;

                    &:hover{
                        background-color: #1919ce;
                    }
                }
            }
        }


        .signup-text p{
            font-size: small;
            color: gray;
            text-align: center;

            a{
                all:unset;
                color: rgb(38, 86, 218);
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

    @media (max-width: 62rem){
        padding: 1rem;

        .login-wrapper{
            min-width: 50%;
            padding: 2rem;
            gap: 2rem;

            .login-wrapper h2{
                font-size: x-large;
            }
            .login-wrapper p{
                font-size: 20px;
            }
        }
    }

    @media (max-width: 43rem){
        padding: 1rem;

        .login-wrapper{
            min-width: 70%;
            padding: 2rem;
            gap: 1rem;

            .userLoginInput{
                display: flex;
                flex-direction: column;
                gap: 1rem;

                form{
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem; 
                }
            }
        }
    }

    @media (max-width: 30rem){
        padding: 0.5rem;
        
        .login-wrapper{
            min-width: 95%;
            padding: 1.5rem;

            .userLoginInput form{
                gap: 1rem; 

                .err{
                    padding: 0.5rem;
                }
            }
        }
    }
`