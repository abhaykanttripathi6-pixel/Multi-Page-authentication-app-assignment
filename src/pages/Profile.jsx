import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import { useAuthContext } from '../context/AuthProvider';

const Profile = () => {

    const { userId } = useParams()

    const { state } = useAuthContext();

    const [loading, setLoading] = useState(true);

    const [user, setUser] = useState(null);

    const loadUser = async () => {
        setLoading(true);

        await new Promise((resolve) => {
            setTimeout(resolve, 1000);
        });

        const user = state.find(
            userdata => userdata.id === Number(userId)
        );
        setUser(user);
        setLoading(false);
    };

    useEffect(() => {
        loadUser();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);


    if (loading) {
        return (
            <ProfileWrapper>
                <div className="loading">Loading...</div>
            </ProfileWrapper>
        );
    }

    const profileData = [
        {
            id: 1,
            label: "Name:",
            value: user.username
        },
        {
            id: 2,
            label: "Email:",
            value: user.emailAddress
        },
        {
            id: 3,
            label: "Role:",
            value: "HR Manager"
        }
    ];

    return (
        <ProfileWrapper>
            <div className="profile_container">
                <div className="avatar_name">
                    <div className="avatar">{user.username.split(' ').map(char => char[0]).join('').slice(0, 2)}</div>
                    <div className='userName_email'>
                        <p>{user.username}</p>
                        <p>{user.emailAddress}</p>
                    </div>
                </div>
                <div className="info">
                    {
                        profileData.map((data) => {
                            const { id, label, value } = data;
                            return <div key={id}>
                                <p>{label}</p>
                                <p>{value}</p>
                            </div>
                        })
                    }
                </div>
            </div>
        </ProfileWrapper>
    )
}

export default Profile

const ProfileWrapper = styled.div`
    min-height: calc(100vh - 80px);
    background-color: rgba(127, 157, 240, 0.1);
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1rem;

    .loading{
        font-size: x-large;
        font-weight: 600;
    }

    .profile_container{
        padding: 1rem 2rem;
        background-color: white;
        border-top: 5px solid darkblue;
        border-radius: 1rem;
        display: flex;
        flex-direction: column;
        gap: 1rem;
        box-shadow: 1px 1px 10px 3px rgba(0,0,0,0.05);

        .avatar_name{
            padding: 1rem 0;
            border-bottom: 2px solid rgba(0,0,0,0.1);
            display: flex;
            align-items: center;
            gap: 1rem;

            .avatar{
                height: 4rem;
                width: 4rem;
                border-radius: 50%;
                background-color: darkblue;
                display: grid;
                place-content: center;
                color: white;
                font-size: x-large;
                font-weight: 600;
            }

            .userName_email p{
                font-size: x-large;
                font-weight: 600;
            }

            .userName_email p:last-child{
                font-size: medium;
                font-weight: 500;
                color: gray;
            }
        }

        .info{
            width: 100%;
            display: flex;
            flex-direction: column;
            gap: 1rem;

            div{
                border-radius: 0.5rem;
                display: flex;
                justify-content: space-between;
                gap: 5rem;
                
                p{
                    font-size: 20px;
                    font-weight: 500;
                    text-transform: capitalize;
                }

                p:last-child{
                    min-height: 50%;
                    font-size: medium;
                    font-weight: 600;
                    color: gray;
                    text-align: end;
                    word-wrap: break-word;
                    text-transform: unset;
                }
            }
        }
    }
`
