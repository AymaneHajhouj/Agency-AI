import React from 'react'
import assets from '../assets/assets'
import Title from './Title'
import ServiceCard from './ServiceCard'
import { motion } from "motion/react";

const Services = () => {
    
    const servicesData = [
        {
            title: 'Advertising',
            description: 'Reach a wider audience and grow your business with our targeted advertising solutions.',
            icon: assets.ads_icon
        },
        {
            title: 'Content Marketing',
            description: 'Engage your audience with high-quality content that drives traffic and boosts conversions.',
            icon: assets.marketing_icon
        },
        {
            title: 'Content Writing',
            description: 'Professional content writing services to help you communicate your message effectively.',
            icon: assets.content_icon
        },
        {
            title: 'Social media management',
            description: 'Manage your social media presence and connect with your audience on various platforms.',
            icon: assets.social_icon
        },
    ]

  return (
    <motion.div 
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    transition={{ staggerChildren: 0.2 }}
    id='services' className='relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'>

        <img src={assets.bgImage2} alt="" className='absolute -top-110 -left-70 -z-1 dark:hidden' />

        <Title title='How can we help ?' desc='From strategy to execution, we craft digital solutions that move your business forward.'/>

        <div className='flex flex-col md:grid grid-cols-2'>
            {servicesData.map((service, index) => (<ServiceCard key={index} service={service} index={index} />))}
        </div>
    </motion.div>
  )
}

export default Services