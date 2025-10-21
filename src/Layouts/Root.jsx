import React from 'react';
import Header from '../Components/Header';
import Container from '../Container/Container';
import Footer from '../Components/Footer';
import Home from '../Pages/Home';
import { Outlet } from 'react-router';

const Root = () => {
    return (
        <div className='flex flex-col'>
            {/* Header Section  */}
            <header>
                <Header></Header>

            </header>
            {/* Main Section  */}
            <Container>
            <main className='min-h-screen' >
<Outlet></Outlet>
            </main>

            </Container>
            {/* Footer Section  */}
            <footer className='bg-base-300'>                <Container>
                <Footer></Footer>

                </Container>
            </footer>
        </div>
    );
};

export default Root;