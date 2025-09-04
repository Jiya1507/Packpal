"use client"

import { useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import UserForm from './Auth/UserForm';
import Loader from './components/Loader'
import LandingPage from './components/Landingpage';

const page = () => {

    const { user } = useSelector(store => store.appSlice);
    const [isMobile, setIsMobile] = useState(null);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const handleResize = () => {
                setIsMobile(window.outerWidth < 768);
            };
            handleResize();
            window.addEventListener('resize', handleResize);

            return () => {
                window.removeEventListener('resize', handleResize);
            };
        }
    }, []);


    useEffect(() => {
        setIsMounted(true);
    })

    if (!user && !isMounted) {
        return <>
            <Loader />
        </>
    };

    if (!user) {
        return (
            <div className='w-full md:h-[90.5vh] flex flex-1 flex-col justify-center md:flex-row md:overflow-hidden'>
                {
                    !isMobile && <LandingPage />
                }
                <UserForm />
            </div>
        );
    }
    else {
        return (
            <div className='bg-[#f0f8ff] min-h-screen'>
                <LandingPage/>
            </div>
        )
    }

}

export default page;
