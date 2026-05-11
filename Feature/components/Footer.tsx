import React from 'react';

import {View,Text,StyleSheet,TextInput,TouchableOpacity,ScrollView,} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

const Footer = () => {
return (
<View style={styles.wrapper}>

<ScrollView showsVerticalScrollIndicator={false}contentContainerStyle={styles.container}>

<Text style={styles.heading}>Subscribe to our Newsletter</Text>

<Text style={styles.description}>Enter your email and receive the latest news, updates and special offers from us.</Text>

<TextInput placeholder="Your Email Address" placeholderTextColor="#999"style={styles.input}/>

<TouchableOpacity style={styles.subscribeBtn}>

<Text style={styles.subscribeText}>Subscribe Now</Text>
</TouchableOpacity>

<View style={styles.bottomSection}>

<Text style={styles.copyText}>© 2020 Prowess Lift. All rights reserved. Design by

<Text style={styles.highlight}> W3Layouts</Text>

</Text>

<View style={styles.socialRow}>

<TouchableOpacity style={styles.iconBtn}>
<Ionicons
name="logo-facebook"
size={24}
color="#d9d9d9"/>

</TouchableOpacity>

<TouchableOpacity style={styles.iconBtn}>
<Ionicons
name="logo-twitter"
size={24}
color="#d9d9d9"/>

</TouchableOpacity>

<TouchableOpacity style={styles.iconBtn}>
<Ionicons
name="logo-instagram"
size={24}
color="#d9d9d9"/>

</TouchableOpacity>

<TouchableOpacity style={styles.iconBtn}>
<Ionicons
name="logo-linkedin"
size={24}
color="#d9d9d9"/>

</TouchableOpacity>

</View>

</View>

</ScrollView>

</View>);
};

export default Footer;

const styles = StyleSheet.create({
wrapper: {
flex: 1,
backgroundColor: '#081b3a',},

container: {
paddingHorizontal: 20,
paddingTop: 40,
paddingBottom: 100,},

heading: {
fontSize: 34,
fontWeight: '900',
color: '#fff',
lineHeight: 48,
marginBottom: 30,},

description: {
fontSize: 20,
color: '#d4d4d4',
lineHeight: 40,
marginBottom: 35,},

input: {
width: '100%',
height: 80,
backgroundColor: '#fff',
borderRadius: 10,
paddingHorizontal: 25,
fontSize: 22,
color: '#111',
marginBottom: 25,},

subscribeBtn: {
width: '100%',
height: 80,
backgroundColor: '#66ece3',
borderRadius: 10,
justifyContent: 'center',
alignItems: 'center',
marginBottom: 60,},

subscribeText: {
fontSize: 24,
fontWeight: '700',
color: '#fff',},

bottomSection: {
borderTopWidth: 1,
borderTopColor: 'rgba(255,255,255,0.1)',
paddingTop: 40,},

copyText: {
fontSize: 18,
color: '#d4d4d4',
lineHeight: 35,
textAlign: 'center',
marginBottom: 35,},

highlight: {
color: '#66ece3',
fontWeight: '700',},

socialRow: {
flexDirection: 'row',
justifyContent: 'center',
alignItems: 'center',},

iconBtn: {
marginHorizontal: 15,},

topButton: {
position: 'absolute',
right: 20,
bottom: 30,
width: 75,
height: 75,
borderRadius: 40,
backgroundColor: '#66ece3',
justifyContent: 'center',
alignItems: 'center',
zIndex: 999,
elevation: 10,},
});