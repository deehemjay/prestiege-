import React from 'react'
import Header from '../../components/Header'
import Banner from '../../components/Banner'
import banner from "../../images/heropics.png";


function IndustrialCleaning() {
  return (
   <>
     <Header/>
    <Banner text="Industrial Service" img={banner} />
   </>
  )
}

export default IndustrialCleaning