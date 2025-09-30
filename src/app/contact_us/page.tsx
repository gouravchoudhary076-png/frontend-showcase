// File path: src/app/industries/page.tsx

import React from 'react';



import Form from '@/components/Contact_us/Form';
import Locations from '@/components/Contact_us/Location';
import Logo from '@/components/Contact_us/Logo';
import Stats from '@/components/Contact_us/Stats';



const Contact_usPage = () => {
  return (
    <main>
     
    
      <Form />
      <Locations />
      <Logo />
      <Stats    />
       
    </main>
  );
};

export default Contact_usPage;