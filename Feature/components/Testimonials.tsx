import React, { useState } from 'react';

import {View,Text,StyleSheet,Image,TouchableOpacity,Dimensions,} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const testimonialsData = [
{
id: 1,
image: require('../../assets/person1.jpg'),
name: 'Gloria Parker',
role: 'Fitness Trainer',
text:
'Lorem ipsum dolor sit amet int consectetur adipisicing elit. Velita beatae laudantium Quas minima sunt natus tempore, maiores aliquid modi felis vitae facere aperiam sequi optio lacinia id ipsum non velit.',
},

{
id: 2,
image: require('../../assets/person2.jpg'),
name: 'John Smith',
role: 'Gym Coach',
text:
'Pellen tesque libero ut justo, ultrices in ligula. Semper at tempufddfel. Lorem ipsum dolor sit amet consectetur adipisicing elit.',
},

{
id: 3,
image: require('../../assets/person3.jpg'),
name: 'Sophia Lee',
role: 'Yoga Expert',
text:
'Lorem ipsum viverra feugiat. Pellen tesque libero ut justo ultrices in ligula. Semper at tempufddfel.',},];

const Testimonials = () => {
const [currentIndex, setCurrentIndex] = useState(0);

const nextSlide = () => {
if (currentIndex < testimonialsData.length - 1) {
setCurrentIndex(currentIndex + 1);} else {
setCurrentIndex(0);}
};

const prevSlide = () => {
if (currentIndex > 0) {
setCurrentIndex(currentIndex - 1);} else {
setCurrentIndex(testimonialsData.length - 1);}
};

const item = testimonialsData[currentIndex];

return (
<View style={styles.container}>

<Text style={styles.smallTitle}>TESTIMONIALS</Text>

<Text style={styles.heading}>What our Clients say</Text>

<Image
source={item.image}
style={styles.profileImage}/>

<Text style={styles.quote}>“</Text>

<Text style={styles.description}>
{item.text}
</Text>

<Text style={styles.name}>
{item.name}
</Text>

<Text style={styles.role}>
{item.role}
</Text>

<View style={styles.buttonRow}>
<TouchableOpacity
style={styles.arrowBtn}
onPress={prevSlide}>
<Ionicons
name="chevron-back"
size={28}
color="#fff"/>
</TouchableOpacity>

<TouchableOpacity
style={styles.arrowBtn}
onPress={nextSlide}>
<Ionicons
name="chevron-forward"
size={28}
color="#fff"/>
</TouchableOpacity>
</View>

<View style={styles.dotsContainer}>
{testimonialsData.map((_, index) => (
<View
key={index}
style={[
styles.dot,
currentIndex === index && styles.activeDot,]}/>
))}

</View>
</View>);
};

export default Testimonials;

const styles = StyleSheet.create({
container: {
flex: 1,
backgroundColor: '#fff',
alignItems: 'center',
paddingHorizontal: 25,
paddingVertical: 50,},

smallTitle: {
fontSize: 16,
letterSpacing: 3,
color: '#777',
marginBottom: 20,
fontWeight: '600',},

heading: {
fontSize: width * 0.11,
fontWeight: '800',
color: '#111',
textAlign: 'center',
marginBottom: 40,},

profileImage: {
width: 160,
height: 160,
borderRadius: 80,
marginBottom: 30,},

quote: {
fontSize: 80,
color: '#58e1dc',
marginBottom: -30,},

description: {
fontSize: 20,
lineHeight: 42,
color: '#888',
textAlign: 'center',
marginBottom: 35,},

name: {
fontSize: 34,
fontWeight: '800',
color: '#111',
marginBottom: 10,},

role: {
fontSize: 18,
color: '#999',
marginBottom: 40,},

buttonRow: {
flexDirection: 'row',
marginBottom: 40,},

arrowBtn: {
width: 70,
height: 70,
borderRadius: 35,
backgroundColor: '#5fe4de',
justifyContent: 'center',
alignItems: 'center',
marginHorizontal: 10,},

dotsContainer: {
flexDirection: 'row',
alignItems: 'center',},

dot: {
width: 12,
height: 12,
borderRadius: 6,
backgroundColor: '#d8d8d8',
marginHorizontal: 6,},

activeDot: {
backgroundColor: '#5fe4de',
width: 14,
height: 14,
borderRadius: 7,},
});
