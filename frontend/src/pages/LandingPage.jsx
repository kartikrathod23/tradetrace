import React from 'react';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import FeatureHighlight from '../components/FeatureHighlight';
import CTA from '../components/CTA';

const LandingPage = () => {
    return (
        <div className="max-w-screen-xl bg-[#f9fbff]">
            <Navbar />
            <Hero />
            <Features />
            <HowItWorks />
            <CTA />
            <Footer />
        </div>
    )
}



export default LandingPage
