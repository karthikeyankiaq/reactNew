import React from 'react';

import {View,Text,StyleSheet,Image,ScrollView,} from 'react-native';

const Blog = () => {
return (
<ScrollView
showsVerticalScrollIndicator={false}
style={styles.container}>
<Text style={styles.heading}>Take Charge Of Your Life</Text>

<Image
source={require('../../assets/work5.jpg')}
style={styles.image}/>

<Text style={styles.date}>AUG 28, 2020.</Text>

<View style={styles.contentRow}>
<View style={{ flex: 1 }}>
<Text style={styles.title}>One-Hour Workout</Text>

<Text style={styles.description}>Lorem ipsum viverra feugiat. Pellen tesque libero ut justo,
ultrices in ligula. Semper at tempufddfel.</Text>
</View>


</View>
</ScrollView>);
};

export default Blog;

const styles = StyleSheet.create({
container: {
flex: 1,
backgroundColor: '#ffffff',
paddingHorizontal: 20,
paddingTop: 30,},

heading: {
fontSize: 30,
fontWeight: '800',
color: '#111',
marginBottom: 30,
lineHeight: 42,},

image: {
width: '100%',
height: 280,
borderRadius: 12,
marginBottom: 30,},

date: {
fontSize: 15,
color: '#999',
marginBottom: 20,
letterSpacing: 1,},

contentRow: {
flexDirection: 'row',
alignItems: 'center',
marginBottom: 50,},

title: {
fontSize: 28,
fontWeight: '800',
color: '#111',
marginBottom: 15,},

description: {
fontSize: 18,
color: '#777',
lineHeight: 34,},

circleBtn: {
width: 75,
height: 75,
borderRadius: 40,
backgroundColor: '#5fe4de',
justifyContent: 'center',
alignItems: 'center',
marginLeft: 20,},
});
