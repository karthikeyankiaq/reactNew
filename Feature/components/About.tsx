import React from 'react';

import {View,Text,StyleSheet,ScrollView,} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

const About = () => {
return (
<View style={styles.wrapper}>

<ScrollView
showsVerticalScrollIndicator={false}
contentContainerStyle={styles.scrollContainer}>

<View style={styles.footer}>

<Text style={styles.logo}>Prowess Lift</Text>


<Text style={styles.description}>
Lorem ipsum viverra feugiat. Pellen tesque libero ut justo,ultrices in ligula.</Text>


<View style={styles.contactRow}>

<Ionicons
name="call-outline"
size={26}
color="#fff"/>

<Text style={styles.contactText}>+(21) 255 088 4943</Text>
</View>

<View style={styles.contactRow}>
<Ionicons
name="mail-outline"
size={26}
color="#fff"/>

<Text style={styles.contactText}>prowesslift@mail.com</Text>
</View>

<View style={styles.linksContainer}>

<View style={styles.linksBox}>

<Text style={styles.heading}>Usefull Links</Text>
<Text style={styles.link}>About Us</Text>
<Text style={styles.link}>Blog posts</Text>
<Text style={styles.link}>Pricing plans</Text>
<Text style={styles.link}>Careers</Text>
</View>

<View style={styles.linksBox}>

<Text style={styles.heading}>Healthy Living</Text>

<Text style={styles.link}>Fitness</Text>
<Text style={styles.link}>Health</Text>
<Text style={styles.link}>Before & After</Text>
<Text style={styles.link}>Weight Loss</Text>
</View>

</View>

</View>

</ScrollView>

</View>);
};

export default About;

const styles = StyleSheet.create({
wrapper: {
flex: 1,
backgroundColor: '#081b3a',},

scrollContainer: {
paddingHorizontal: 25,
paddingTop: 40,
paddingBottom: 80,},

footer: {
width: '100%',},

logo: {
fontSize: 42,
fontWeight: '900',
color: '#fff',
marginBottom: 25,},

description: {
fontSize: 20,
color: '#d7d7d7',
lineHeight: 40,
marginBottom: 35,},

contactRow: {
flexDirection: 'row',
alignItems: 'center',
marginBottom: 28,},

contactText: {
fontSize: 20,
color: '#fff',
marginLeft: 20,},

linksContainer: {
flexDirection: 'row',
justifyContent: 'space-between',
marginTop: 40,},

linksBox: {
width: '47%',},

heading: {
fontSize: 32,
fontWeight: '900',
color: '#fff',
marginBottom: 30,
lineHeight: 45,},

link: {
fontSize: 20,
color: '#d8d8d8',
marginBottom: 22,},

topButton: {
position: 'absolute',
right: 20,
bottom: 30,
width: 70,
height: 70,
borderRadius: 40,
backgroundColor: '#63e6df',
justifyContent: 'center',
alignItems: 'center',
zIndex: 999,
elevation: 10,},
});
