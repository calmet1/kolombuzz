import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Sermons from '../components/Sermons';

const Home = () => {
    return (
        <div>
            <Header />
            <main>
                <h1>Welcome to Our Church</h1>
                <p>Join us for worship, community, and spiritual growth.</p>
                <Sermons />
            </main>
            <Footer />
        </div>
    );
};

export default Home;