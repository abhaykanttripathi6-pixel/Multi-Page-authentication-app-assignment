import React, { useState } from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthProvider';
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { FaRegEyeSlash } from "react-icons/fa";


const Signup = () => {

    const { state, addSignupInfo } = useAuthContext();

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: '',
        emailAddress: '',
        password: '',
        confirmPassword: ''
    });

    const [error, setError] = useState(null);

    const [showEyeIcon, setShowEyeIcon] = useState({
        pass: false,
        confirm_Pass: false
    })

    const handleInput = (e) => {
        const { name, value } = e.target;
        return setFormData(prev => ({ ...prev, [name]: value }));
    }

    const validateForm = () => {
        let err;

        const { username, emailAddress, password, confirmPassword } = formData;
        if (!username && !emailAddress && !password && !confirmPassword) return err = 'Please fill all the required field.'

        if (state.find(data => data.username.trim() === formData.username.trim()) && state.find(data => data.emailAddress.trim() === formData.emailAddress.trim())) return err = 'Account already exist.'

        //validate username;
        if (!username) return err = 'Please fill the username.';
        if (!/^[a-zA-Z0-9 _-]+$/.test(username)) return err = 'Please enter valid username';
        if (state.find(data => data.username.trim() === formData.username.trim())) return err = 'Username already exists.'

        //validate email;
        if (!emailAddress) return err = 'Please fill your email address.';
        if (!/^[a-zA-Z0-9]+@gmail.com$/.test(emailAddress)) return err = 'Please enter valid email address.';
        if (state.find(data => data.emailAddress.trim() === formData.emailAddress.trim())) return err = 'Email address is invalid';

        //validate password;
        if (!password) return err = 'Please fill the password';
        if (password.length < 9) return err = 'Your password is not strong it must contain atleast 8 characters.'
        if (!/[a-z]+/.test(password)) return err = 'Your password is not strong it must contain atleast one small letter';
        if (!/[A-Z]+/.test(password)) return err = 'Your password is not strong it must contain atleast one capital letter';
        if (!/[1-9]+/.test(password)) return err = 'Your password is not strong it must contain atleast one digit';
        if (!/[@#%$^&*+./-]+/.test(password)) return err = 'Your password is not strong it must contain atleast one special character';

        //validate confirmPassword;
        if (confirmPassword !== password) return err = 'Password is not matching.'

        return err;

    }

    const handleSubmit = (e) => {
        e.preventDefault();
        const Error = validateForm();
        setError(Error);
        if (!Error) {
            addSignupInfo(formData);
            navigate('/dashboard');
            setFormData({
                username: '',
                emailAddress: '',
                password: '',
                confirmPassword: ''
            })
        }
    }

    return (
        <SignupWrapper>
            <div className="signup-wrapper">
                <div className="signup-header">
                    <h2>Create your account</h2>
                    <p>Start managing your team with EmployeeHub</p>
                </div>

                {
                    error && <div className='err'>
                        <p>{error}</p>
                    </div>
                }

                <div className="userInput">
                    <form onSubmit={(e) => handleSubmit(e)}>
                        <div className="form-group">
                            <label htmlFor="username">Username</label>
                            <input id='username' type="text" placeholder='Enter your name' name='username' value={formData.username} onChange={(e) => handleInput(e)} />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email-address">Email Address</label>
                            <input id='email-address' type="email" placeholder='you@gmail.com' name='emailAddress' value={formData.emailAddress} onChange={(e) => handleInput(e)} />
                        </div>

                        <div className="form-group">
                            <label htmlFor="user-password">Password</label>
                            <div>
                                <input id='user-password' type={showEyeIcon.pass ? 'text' : 'password'} placeholder='eg:xyZ@12357' name='password' value={formData.password} onChange={(e) => handleInput(e)} />

                                {
                                    formData.password &&
                                    <button type='button' className='pass_reveal-btn'
                                        onClick={() => setShowEyeIcon({ ...showEyeIcon, pass: !showEyeIcon.pass })}
                                    >{showEyeIcon.pass ? <FaRegEyeSlash /> : <MdOutlineRemoveRedEye />}</button>
                                }
                            </div>

                        </div>

                        <div className="form-group">
                            <label htmlFor="confim-password">Confirm Password</label>
                            <div>
                                <input id='confirm-password' type={showEyeIcon.confirm_Pass ? 'text' : 'password'} placeholder='eg:xyZ@12357' name='confirmPassword' value={formData.confirmPassword} onChange={(e) => handleInput(e)} />

                                {
                                    formData.confirmPassword &&
                                    <button type='button' className='pass_reveal-btn'
                                        onClick={() => setShowEyeIcon({ ...showEyeIcon, confirm_Pass: !showEyeIcon.confirm_Pass })}
                                    >{showEyeIcon.confirm_Pass ? <FaRegEyeSlash /> : <MdOutlineRemoveRedEye />}</button>
                                }
                            </div>
                        </div>

                        <button>Create account</button>
                    </form>

                    <div className='signIn-text'>
                        <p>Already have an account? <Link to={'/login'}>Sign in</Link></p>
                    </div>
                </div>
            </div>
        </SignupWrapper>
    )
}

export default Signup

const SignupWrapper = styled.div`
    min-height: calc(100vh - 80px);
    padding: 2rem;
    background-color: rgba(127, 157, 240, 0.1);
    display: flex;
    justify-content: center;
    align-items: center;

    .signup-wrapper{
        width: 40%;
        padding: 2rem;
        background-color: white;
        border: 2px solid rgba(0,0,0,0.1);
        border-radius: 1rem;
        box-shadow: 1px 1px 10px 3px rgba(0,0,0,0.05);
        display: flex;
        flex-direction: column;
        gap: 1.5rem;

        .signup-header{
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

        .userInput{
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
                        width: 100%;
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

                    div{
                        position: relative;
                        .pass_reveal-btn{
                            padding: 0.3rem;
                            display: flex;
                            background-color: transparent;
                            color: black;
                            font-size: 20px;
                            position: absolute;
                            top: 12%;
                            right: 1%;
                        }
                    }

                }
                button{
                    padding: 0.5rem;
                    background-color: rgb(38, 86, 218);
                    border: none;
                    border-radius: 0.5rem;
                    font-size: medium;
                    font-weight: 500;
                    color: white;

                    &:hover{
                        background-color: #1919ce;
                    }
                }
            }
        }


        .signIn-text p{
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

        .signup-wrapper{
            min-width: 60%;
            padding: 2rem;
            gap: 2rem;

            .signup-header h2{
                font-size: x-large;
            }

            .signup-header p{
                font-size: 15px;
            }
        }
    }

    @media (max-width: 43rem){
        padding: 1rem;

        .signup-wrapper{
            min-width: 80%;
            padding: 2rem;
            gap: 1rem;

            .userInput{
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

        .signup-wrapper{
            min-width: 95%;
            padding: 1.5rem;

            .userInput form{
                gap: 1rem; 

                .err{
                    padding: 0.5rem;
                }
            }
        }
    }
`
