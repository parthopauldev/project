
import React from 'react';
import Navbar from './Navbar';
import Container from '../Container/Container';

const Header = () => {
    return (
        <div className='bg-base-100 shadow-sm'>
            <Container>
      <Navbar></Navbar>

            </Container>
        </div>
    );
};

export default Header;