import React from 'react';
import styled from 'styled-components';
import { LuLayoutGrid } from "react-icons/lu";
import { FiUsers } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import { useAuthContext } from '../context/AuthProvider';

const Navigation = ({ showEmp, setShowEmp, showMenu, setShowMenu }) => {

     const {userAuthenticated} = useAuthContext();

    return (
        <NavigationWrapper>
            <div className='top'>
                <div className="heading" style={
                    showMenu?
                    {
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        // fontSize: 'medium'
                    }
                    :
                    {
                        display: 'block'
                    }
                }>
                    <h5>Navigation</h5>
                    {
                        showMenu &&
                        <RxCross2 onClick={() => setShowMenu(false)} />
                    }
                </div>
                <div className={!showEmp ? 'overview-sec active' : 'overview-sec'} onClick={() => {
                    setShowEmp(false);
                    setShowMenu(false);
                }}> <LuLayoutGrid />
                    <span>Overview</span>
                </div>
                <div className={showEmp ? 'employee-sec active' : 'employee-sec'} onClick={() => {
                    setShowEmp(true);
                    setShowMenu(false);
                }}> <FiUsers />
                    <span>Employees</span>
                </div>
            </div>
            <div className="bottom">
                <h5>Account</h5>
                <div>
                    <p className='HR-name'>{userAuthenticated.username}</p>
                    <p>HR Manager</p>
                </div>
            </div>
        </NavigationWrapper >
    )
}

export default Navigation

const NavigationWrapper = styled.div`
    height: 100%;
    padding: 1.5rem 0.5rem;
    border-right: 1px solid rgba(0,0,0,0.15);
    background-color: white;
    display: flex;
    flex-direction: column;
    gap: 1rem;

    .top{
        display: flex;
        flex-direction: column;
        gap: 0.5rem;

        .heading{
            padding: 0.5rem;
            h5, svg{ 
                font-size: medium;
                font-weight: 600;
                color: gray;
            }
        }

        .overview-sec, .employee-sec{
            padding: 0.5rem;
            border-radius: 0.5rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;

            font-size: medium;
            font-weight: 500;
            color: rgba(0,0,0,0.7);

            svg{
                font-size: x-large;
            }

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


    .bottom{
        padding: 1rem;
        background-color: rgba(0,0,0,0.03);
        border-radius: 1rem;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        font-size: small;
        color: gray;

        h5{ 
            font-size: medium;
            font-weight: 600;
            color: gray;
        }
        .HR-name{
            font-size: 14px;
            font-weight: 600;
            color: black;
            line-height: 1.5rem;
        }
    }

`