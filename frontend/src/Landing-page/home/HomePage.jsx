import React from 'react'
import Hero from './Hero';
import Award from './Award';
import Education from './Education';
import OpenAccount from '../OpenAccount';
import Navbar from '../Navbar';
import Footer from '../Footer';
import Stats from './Stats'
import Pricing from './Pricing'


function HomePage() {
    return ( 
        <>
        <Hero/>
        <Award/>
        <Stats/>
        <Pricing/>
        <Education/>
        <OpenAccount/>
        </>
     );
}

export default HomePage;