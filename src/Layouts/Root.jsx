import React from 'react';
import Header from '../Components/Header';
import Container from '../Container/Container';
import Footer from '../Components/Footer';
import Home from '../Pages/Home';
import { Outlet, useNavigation } from 'react-router';
import { ToastContainer } from 'react-toastify';
import Loader from '../Pages/Loader';

const Root = () => {
     let {state}=useNavigation()
    return (
        <div className='flex flex-col '>
            {/* Header Section  */}
            <header>
                <Header></Header>

            </header>
            {/* Main Section  */}
            <Container>
                <main className='min-h-screen' >
                    {
                        state == 'loading' ? <Loader></Loader> :<Outlet></Outlet>}
            </main>

            </Container>
            {/* Footer Section  */}
            <footer className='bg-base-300'>                <Container>
                <Footer></Footer>

                </Container>
            </footer>
            <ToastContainer />
        </div>
    );
};

export default Root;