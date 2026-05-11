import React from 'react';

import {View,Text,StyleSheet,ImageBackground,TouchableOpacity,TextInput,} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

const Header = () => {
return (
<View style={styles.container}>

<ImageBackground
source={require('../../assets/bg.jpg')}
style={styles.hero}
imageStyle={styles.image}>

<Text style={styles.heading}>Workout videos for every fitness level.Absolutely free.</Text>

<Text style={styles.subText}>Earn your workout complete</Text>

<View style={styles.buttonRow}>

<TouchableOpacity style={styles.whiteBtn}>
<Text style={styles.whiteBtnText}>Get Started</Text>
</TouchableOpacity>

<TouchableOpacity style={styles.blueBtn}>
<Text style={styles.blueBtnText}>Read More</Text>
</TouchableOpacity>

</View>
</ImageBackground>


<View style={styles.formContainer}>

<Text style={styles.formTitle}>Work Out At Home For Free.</Text>

<TextInput
placeholder="User Name"
placeholderTextColor="#999"
style={styles.input}/>

<TextInput
placeholder="User Email"
placeholderTextColor="#999"
style={styles.input}/>

<TextInput
placeholder="User Password"
placeholderTextColor="#999"
secureTextEntry
style={styles.input}/>

<TouchableOpacity style={styles.checkRow}>
<View style={styles.circle} />

<Text style={styles.checkText}>I Accept Terms & Conditions</Text>
</TouchableOpacity>

<TouchableOpacity style={styles.joinBtn}>
<Text style={styles.joinText}>Join Now</Text>
</TouchableOpacity>
</View>

<View style={styles.featureContainer}>

<View style={styles.card}>
<View style={styles.iconBox}>
<Ionicons name="videocam" size={28} color="#fff" />
</View>

<Text style={styles.cardTitle}>Workout Videos</Text>

<Text style={styles.cardDesc}>Access to hundreds of free workout videos.</Text>
</View>

<View style={styles.card}>
<View style={styles.iconBox}>
<Ionicons name="list" size={28} color="#fff" />
</View>

<Text style={styles.cardTitle}>Workout Programs</Text>

<Text style={styles.cardDesc}>Affordable and effective workout programs.</Text>
</View>

<View style={styles.card}>
<View style={styles.iconBox}>
<Ionicons name="create" size={28} color="#fff" />
</View>

<Text style={styles.cardTitle}>Meal Plans</Text>

<Text style={styles.cardDesc}>Plans built with registered dieticians.</Text>
</View>

<View style={styles.card}>
<View style={styles.iconBox}>
<Ionicons name="people" size={28} color="#fff" />
</View>

<Text style={styles.cardTitle}>Free Membership</Text>

<Text style={styles.cardDesc}>Add powerful features to your account.</Text>
</View>

</View>
</View>
);
};

export default Header;

const styles = StyleSheet.create({
container: {
flex: 1,
backgroundColor: '#081120',},

hero: {
padding: 20,
minHeight: 500,
justifyContent: 'center',},

image: {opacity: 0.5,},

heading: {
color: '#fff',
fontSize: 44,
fontWeight: '900',
lineHeight: 55,
marginBottom: 20,},

subText: {
color: '#fff',
fontSize: 22,
marginBottom: 30,},

buttonRow: {
flexDirection: 'row',
justifyContent: 'space-between',},

whiteBtn: {
width: '47%',
backgroundColor: '#fff',
paddingVertical: 18,
borderRadius: 12,
alignItems: 'center',},

blueBtn: {
width: '47%',
backgroundColor: '#45E0E0',
paddingVertical: 18,
borderRadius: 12,
alignItems: 'center',},

whiteBtnText: {
color: '#45E0E0',
fontSize: 20,
fontWeight: '700',},

blueBtnText: {
color: '#fff',
fontSize: 20,
fontWeight: '700',},

formContainer: {
backgroundColor: '#fff',
margin: 20,
padding: 25,
borderRadius: 20,},

formTitle: {
fontSize: 36,
fontWeight: '900',
color: '#111',
marginBottom: 30,},

input: {
borderWidth: 1,
borderColor: '#ddd',
borderRadius: 10,
padding: 18,
marginBottom: 20,
fontSize: 18,},

checkRow: {
flexDirection: 'row',
alignItems: 'center',
marginBottom: 25,},

circle: {
width: 20,
height: 20,
borderRadius: 10,
borderWidth: 2,
borderColor: '#45E0E0',
marginRight: 10,},

checkText: {
color: '#777',
fontSize: 16,},

joinBtn: {
backgroundColor: '#45E0E0',
paddingVertical: 18,
borderRadius: 12,
alignItems: 'center',},

joinText: {
color: '#fff',
fontSize: 22,
fontWeight: '800',},

featureContainer: {
padding: 20,},

card: {
backgroundColor: '#fff',
padding: 25,
borderRadius: 18,
marginBottom: 20,},

iconBox: {
width: 70,
height: 70,
borderRadius: 35,
backgroundColor: '#45E0E0',
justifyContent: 'center',
alignItems: 'center',
marginBottom: 20,},

cardTitle: {
fontSize: 28,
fontWeight: '800',
color: '#111',
marginBottom: 10,},

cardDesc: {
fontSize: 18,
lineHeight: 28,
color: '#666',},
});

