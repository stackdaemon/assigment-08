import React from 'react';
import Navbar from '../components/Navbar.jsx/Navbar';
import { Outlet } from 'react-router';
import Footer from '../components/Footer.jsx/Footer';

const Root = () => {
     return (
          <div className='flex flex-col min-h-screen'> 
               <Navbar></Navbar>
              <div className='flex-1 bg-[#f5f5f5] '>
                <Outlet></Outlet>
              </div>
               <Footer></Footer>
          </div>
     );
};

export default Root;