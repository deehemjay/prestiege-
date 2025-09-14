import React from 'react'
import { useNavigate } from 'react-router-dom';

const BlueButton = (props) =>{
const navigate = useNavigate();

  const loginPage = () => {
    navigate("#");
  };
    return (
        <>
            <button onClick={loginPage} className='blueBtn mt-3' style={{
                padding: "10px 40px",
                borderRadius: "10px",
                fontSize: "16px",
            }}>{props.text }</button>
        </>
  )
}

export default BlueButton
