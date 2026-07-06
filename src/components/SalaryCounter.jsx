import React from 'react'
import styled from 'styled-components'

const SalaryCounter = ({ value, onChange }) => {

    const increase = () => {
        if (value < 150000) {
            onChange(value + 1000);
        }
    };

    const decrease = () => {
        if (value > 0) {
            onChange(value - 1000);
        }
    };

    return (
        <SalaryWrapper>
            <p>Salary</p>
            <div className="salary-counter">
                <button type='button' onClick={decrease}>–</button>
                <span>{value}</span>
                <button type='button' onClick={increase}>+</button>
            </div>
        </SalaryWrapper>
    )
}

export default SalaryCounter

const SalaryWrapper = styled.div`
    width: 48%;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;

    p{
       font-size: small;
    }

    .salary-counter{
        display:flex;
        align-items:center;
        justify-content:space-between;
        border:1px solid black;
        border-radius:0.5rem;
        transition: 0.2s ease-in-out;

        &:hover{
            border-color: rgb(38, 86, 218);
            box-shadow: 1px 1px 3px 3px rgba(38, 86, 218, 0.2);
        }
    }

    button{
        padding: 0.65rem;
        border:none;
        background:transparent;
        outline: none;
        font-size:1rem;
        font-weight:600;

        cursor:pointer;
        transition:.2s;
        &:hover{
            background:rgba(38,86,218,0.1);
            color:rgb(38,86,218);
        }   

    }
    span{
        flex:1;
        text-align:center;
        font-size: medium;
    }

    @media (max-width: 35rem){
        button{
            padding: 0.4rem 0.3rem;
        }
    }
`
