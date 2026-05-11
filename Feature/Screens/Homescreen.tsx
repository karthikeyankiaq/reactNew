import React from 'react';

import {ScrollView,} from 'react-native';

import {SafeAreaProvider,SafeAreaView,} from 'react-native-safe-area-context';

import Navbar from '../../Feature/components/Navbar';
import Header from '../../Feature/components/Header';
import Workout from '../../Feature/components/Work';
import Contact from '../../Feature/components/Contact';
import Blog from '../../Feature/components/blog';
import Testimonials from '../components/Testimonials';
import About from '../../Feature/components/About';
import Footer from '../../Feature/components/Footer';

const Homescreen = () => {
return (
<SafeAreaProvider>

<SafeAreaView style={{ flex: 1 }}>

<ScrollView
stickyHeaderIndices={[0]}
showsVerticalScrollIndicator={false}>

<Navbar />

<Header />

<Workout />

<Contact />

<Blog />

<Testimonials />

<About />

<Footer />

</ScrollView>

</SafeAreaView>

</SafeAreaProvider>);
};

export default Homescreen;
