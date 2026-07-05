import React from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <NotFoundWrapper>
     <h1>404</h1>
     <h2>Oops! You're lost.</h2>
     <p>Oops! The page you’re looking for doesn’t exist. Please check the URL or return to the homepage.</p>
     <button onClick={()=>navigate('/')}>Go back to Home page</button>
    </NotFoundWrapper>
  )
}

export default NotFound

const NotFoundWrapper=styled.div`
  height: 90vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  text-align: center;

  h1{
    font-size: 4rem;
    font-weight: 800;
  }

  h2{
    font-size: 3rem;
  }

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

  @media (max-width: 35rem){
    padding: 1rem;
    gap: 0.8rem;
    h1{
      font-size: 3rem;
      font-weight: 700;
    }

    h2{
      font-size: 2rem;
    }

    p{
      font-size: 14px;
    }

    button{
      padding: 0.5rem; 
      font-size: 14px;
    }
  }
`
