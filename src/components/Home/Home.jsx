import React from 'react'
import Hero from '../Header/Hero/Hero'
import BrandPartners from "../BrandPartners/BrandPartners"
import AboutSection from "../AboutSection/AboutSection"
import ServicesSection from '../services/Services'
import CaseStudies from '../CaseStudies/CaseStudies'
import ProcessSection from '../ProcessSection/ProcessSection'
import StoriesSection from '../StoriesSection/StoriesSection'
import TestimonialSection from '../TestimonialSection/TestimonialSection'
import InsightsSection from '../InsightsSection/InsightsSection'
import CTASection from '../CTASection/CTASection'

const Home = () => {
    return (
        <>

            <Hero />
            <BrandPartners />
            <AboutSection />
            <ServicesSection />
            <CaseStudies  />
            <ProcessSection />
            <StoriesSection />
            <TestimonialSection />
            <InsightsSection  />
            <CTASection />

        </>
    )
}

export default Home