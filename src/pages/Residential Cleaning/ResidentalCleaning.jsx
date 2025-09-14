import React from 'react'
import Header from '../../components/Header'
import Banner from '../../components/Banner'
import banner from "../../images/ResidentalHero.png";
import { FaCheckSquare } from "react-icons/fa";
import img from "../../images/Residental-img2.png";
import SectionTwoResidential from '../../components/SectionTwoResidential';
import Expect from '../../components/Expect';
import FaqSection from './FaqSection';
import Footer from '../../components/Footer';


function ResidentalCleaning() {
  return (
   <>
     <Header/>
    <Banner text="Residental Cleaning" img={banner} />
    <SectionTwoResidential
    image={img}
    text1="RESIDENTIAL CLEANING"
    text3="Your home is your sanctuary  and we’re here to help keep it that way. Our Residential Cleaning Service is designed to give you peace of mind, a healthier environment, and more time to enjoy the things you love."
    text4="Whether you need a one-time deep clean or regular upkeep, our trained professionals will clean every corner with care and attention to detail. We use safe, eco-friendly products and modern tools to ensure your space is sparkling, fresh, and truly clean."
    text5="Kitchen and bathroom sanitation"
    text6="Dusting and surface wiping"
    text7="Floor vacuuming and mopping"
    text8="Trash removal"
    icon={FaCheckSquare}/>
    <Expect/>
    <FaqSection/>
    <Footer/>
   </>
  )
}

export default ResidentalCleaning
