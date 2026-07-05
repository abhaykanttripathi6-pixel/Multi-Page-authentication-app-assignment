import React, { useState } from 'react';
import styled from 'styled-components';
import { NavLink } from 'react-router-dom';
import Navigation from '../components/Navigation';
import Overview from '../components/Overview';
import Employees from '../components/Employees';
import { RxHamburgerMenu } from "react-icons/rx";


const Dashboard = () => {
    const [showEmp, setShowEmp] = useState(false);
    const [showMenu, setShowMenu] = useState(false);
    return (
        <DashboardWrapper>

            <div className="menu">
                <RxHamburgerMenu onClick={() => setShowMenu(true)} />
                <p>Employee Management</p>
            </div>

            <div className="sidebar">
                <Navigation showEmp={showEmp} setShowEmp={setShowEmp} showMenu={showMenu} setShowMenu={setShowMenu} />
            </div>

            {
              showMenu && <div className="mob-sidebar">
                    <Navigation showEmp={showEmp} setShowEmp={setShowEmp} showMenu={showMenu} setShowMenu={setShowMenu}/>
                </div>
            }

            {
                showEmp ?
                    <Employees setShowMenu={setShowMenu}/>
                    :
                    <Overview setShowMenu={setShowMenu}/>
            }
        </DashboardWrapper>
    )
}

export default Dashboard

const DashboardWrapper = styled.div`
    min-height: 100vh;
    width: 100%;
    display: flex;
    position: absolute;

    .sidebar{
        flex: 1;
        min-width: 10rem;
    }

    .menu, .mob-sidebar{
        display: none;
    }

    @media (max-width: 43rem){
        display: flex;
        flex-direction: column;

        .sidebar{
            display: none;   
        }

        .menu{
            padding: 1rem 1.5rem;
            background-color: rgba(0,0,0,0.03);
            display: flex;
            align-items: center;
            gap: 0.8rem;
            p, svg{
                font-size: large;
                font-weight: 600;
            }
        }

        .mob-sidebar{
            display: block;
            height: 100%;
            width: 60vw;
        
            position: absolute;
            top: 0;
            left: 0;
            z-index: 1;
            animation: slide 0.1s linear 1;

            @keyframes slide {
                from{
                    transform: translateX(-100%);
                }
                to{
                    transform: translateX(0);
                }
            }
        }
    }

    @media (max-width: 35rem){
        .menu{
            padding: 1rem;
        }
    }
`




