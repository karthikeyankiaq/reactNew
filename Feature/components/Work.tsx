import React from 'react';

import {View,Text,StyleSheet,TouchableOpacity,ScrollView,Image,} from 'react-native';

const Workout = () => {
return (
<View style={styles.container}>

<ScrollView showsVerticalScrollIndicator={false}>

<View style={styles.imageCard}>
<Image
source={require('../../assets/work3.jpg')}
style={styles.image}/>
</View>

<View style={styles.section}>

<Text style={styles.mainTitle}>Get more with low-cost training programs and advanced features.</Text>

<Text style={styles.description}>Lorem ipsum viverra feugiat. Pellen tesqute libero ut justo,
ultrices in ligula. Semper at tempufddfel.</Text>

<TouchableOpacity style={styles.readBtn}>
<Text style={styles.readText}>Read More</Text>
</TouchableOpacity>

</View>

<View style={styles.aboutSection}>

<Text style={styles.smallHeading}>ABOUT PROWESS LIFT</Text>

<Text style={styles.bigHeading}>Everything about Success</Text>

</View>

<View style={styles.statsContainer}>

<View style={styles.statCard}>
<Text style={styles.number}>35+</Text>

<Text style={styles.statText}>35+ Million Workout Programs Completed Each Month.</Text>
</View>

<View style={styles.statCard}>
<Text style={styles.number}>500+</Text>

<Text style={styles.statText}>500+ Free Workout Videos For Every Fitness Level.</Text>
</View>

<View style={styles.statCard}>
<Text style={styles.number}>26+</Text>

<Text style={styles.statText}>26+ Years Of Combined Experience Helping People.</Text>
</View>

</View>

<View style={styles.progressSection}>

<Text style={styles.progressTitle}>Once you can control your mind, you can control your body.</Text>

<Text style={styles.description}>Lorem ipsum viverra feugiat. Pellen tesqute libero ut justo.</Text>

<Text style={styles.label}>Immune</Text>

<View style={styles.barBackground}>
<View style={[styles.barFill, { width: '85%' }]} />
</View>

<Text style={styles.label}>Heart & Energy</Text>

<View style={styles.barBackground}>
<View style={[styles.barFill, { width: '95%' }]} />
</View>

<Text style={styles.label}>Joints & Bones</Text>

<View style={styles.barBackground}>
<View style={[styles.barFill, { width: '60%' }]} />
</View>

<Text style={styles.label}>Skin</Text>

<View style={styles.barBackground}>
<View style={[styles.barFill, { width: '55%' }]} />
</View>

</View>

<View style={styles.bottomImageCard}>
<Image
source={require('../../assets/work5.jpg')}
style={styles.bottomImage}/>
</View>

</ScrollView>

</View>);
};

export default Workout;

const styles = StyleSheet.create({

container: {
flex: 1,
backgroundColor: '#F4F7FB',},

imageCard: {
margin: 20,
borderRadius: 20,
overflow: 'hidden',
marginTop: 30,},

image: {
width: '100%',
height: 300,
resizeMode: 'cover',},

section: {
paddingHorizontal: 20,},

mainTitle: {
fontSize: 42,
fontWeight: '900',
color: '#081120',
lineHeight: 52,
marginBottom: 20,},

description: {
fontSize: 20,
color: '#777',
lineHeight: 35,
marginBottom: 30,},

readBtn: {
backgroundColor: '#11C5C6',
paddingVertical: 18,
borderRadius: 12,
alignItems: 'center',
marginBottom: 50,},

readText: {
color: '#fff',
fontSize: 22,
fontWeight: '800',},

aboutSection: {
alignItems: 'center',
paddingHorizontal: 20,
marginBottom: 50,},

smallHeading: {
fontSize: 18,
color: '#777',
letterSpacing: 4,
marginBottom: 20,},

bigHeading: {
fontSize: 44,
fontWeight: '900',
color: '#081120',
textAlign: 'center',
lineHeight: 55,},

statsContainer: {
paddingHorizontal: 20,},

statCard: {
backgroundColor: '#fff',
borderRadius: 20,
padding: 30,
marginBottom: 25,},

number: {
fontSize: 50,
fontWeight: '900',
color: '#081120',
marginBottom: 20,
textAlign: 'center',},

statText: {
fontSize: 20,
color: '#777',
textAlign: 'center',
lineHeight: 38,},

progressSection: {
padding: 20,},

progressTitle: {
fontSize: 44,
fontWeight: '900',
color: '#081120',
lineHeight: 55,
marginBottom: 25,},

label: {
fontSize: 24,
fontWeight: '700',
color: '#081120',
marginBottom: 10,
marginTop: 20,},

barBackground: {
width: '100%',
height: 10,
backgroundColor: '#ddd',
borderRadius: 10,},

barFill: {
height: 10,
backgroundColor: '#C2185B',
borderRadius: 10,},

bottomImageCard: {
margin: 20,
borderRadius: 25,
overflow: 'hidden',
marginBottom: 50,},

bottomImage: {
width: '100%',
height: 450,
resizeMode: 'cover',},
});
