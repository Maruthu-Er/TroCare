import React, { Fragment } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from '../../components/header/Header'
import TopStrip from '../../components/Topstrip/TopStrip';
import Hero from '../../components/Hero/Hero';
import EngagementSection from '../../components/EngagementSection/EngagementSection';
import GenerationSection from '../../components/GenerationSection/GenerationSection';

const HomePage = () => {
  return (
   <Fragment>
    <TopStrip />
    <Header />
    <Hero />
    <EngagementSection />
    <GenerationSection />
   </Fragment>
  )
}

export default HomePage