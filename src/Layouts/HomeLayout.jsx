import React from 'react';
import Header from '../Components/Header';
import Container from '../Container/Container';
import Footer from '../Components/Footer';
import Home from '../Pages/Home';

const HomeLayout = () => {
    return (
        <div className='flex flex-col'>
            {/* Header Section  */}
            <header>
                <Header></Header>

            </header>
            {/* Main Section  */}
            <Container>
            <main className=' h-screen' >
<Home></Home>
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

export default HomeLayout;