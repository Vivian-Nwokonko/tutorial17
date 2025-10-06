


import React, { useState } from 'react'
import { Navbar } from '../../components/Navbar'
import { images } from '../../assets/data'


export const Contact = () => {
    return (
        <>
            {/* Navbar */}
            <Navbar />

            {/* Hero Section */}
            <div className='flex flex-col justify-center items-center text-center  '>

                <img src={images.Doctor2} className='object-cover w-full h-full' alt="" />
            </div>
        </>
    )
}

