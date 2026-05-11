import React from 'react';

import {View,Text,StyleSheet,ImageBackground,TouchableOpacity,} from 'react-native';

const Contact = () => {
return (
<ImageBackground
source={require('../../assets/work4.jpg')}
style={styles.container}
imageStyle={styles.bgImage}>

<View style={styles.overlay}>


<Text style={styles.title}>Everything you want is outside of your comfort zone.</Text>


<Text style={styles.description}>Lorem ipsum viverra feugiat. Pellen tesque libero ut justo,
ultrices in ligula. Semper at tempufddfel. Lorem ipsum dolor sit amet elit.</Text>

<TouchableOpacity style={styles.whiteBtn}>
<Text style={styles.whiteBtnText}>Get started</Text>
</TouchableOpacity>

<TouchableOpacity style={styles.greenBtn}>
<Text style={styles.greenBtnText}>Contact Us</Text>
</TouchableOpacity>

</View>
</ImageBackground>);
};

export default Contact;

const styles = StyleSheet.create({

container: {
flex: 1,
height: 750,
width: '100%',
justifyContent: 'center',},

bgImage: {
resizeMode: 'cover',},

overlay: {
flex: 1,
backgroundColor: 'rgba(0,0,0,0.60)',
justifyContent: 'center',
alignItems: 'center',
paddingHorizontal: 25,},

title: {
fontSize: 46,
fontWeight: '900',
color: '#fff',
textAlign: 'center',
lineHeight: 62,
marginBottom: 30,},

description: {
fontSize: 22,
color: '#fff',
textAlign: 'center',
lineHeight: 38,
marginBottom: 45,},

whiteBtn: {
width: '85%',
backgroundColor: '#fff',
paddingVertical: 18,
borderRadius: 12,
alignItems: 'center',
marginBottom: 25,},

whiteBtnText: {
color: '#78E4E4',
fontSize: 24,
fontWeight: '800',},

greenBtn: {
width: '85%',
backgroundColor: '#48E0E0',
paddingVertical: 18,
borderRadius: 12,
alignItems: 'center',},

greenBtnText: {
color: '#fff',
fontSize: 24,
fontWeight: '800',},
});
