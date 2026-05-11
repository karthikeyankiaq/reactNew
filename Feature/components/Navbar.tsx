import React, { useState } from 'react';

import {View,Text,StyleSheet,TouchableOpacity,} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

const Navbar = () => {
const [menuOpen, setMenuOpen] = useState(false);

return (
<View style={styles.wrapper}>

<View style={styles.container}>

<Text style={styles.logo}>Prowess Lift</Text>

<View style={styles.rightSection}>


<TouchableOpacity style={styles.moonBtn}>
<Ionicons
name="moon-outline"
size={28}
color="#000"/>
</TouchableOpacity>

<TouchableOpacity
style={styles.menuBtn}
onPress={() => setMenuOpen(!menuOpen)}>
<Ionicons
name={menuOpen ? 'close' : 'menu'}
size={30}
color="#fff"/>

</TouchableOpacity>

</View>
</View>

{menuOpen && (
<View style={styles.menuContainer}>

<TouchableOpacity style={styles.menuItem}>

<Text style={styles.menuText}>Home</Text>

</TouchableOpacity>

<TouchableOpacity style={styles.menuItem}>

<Text style={styles.menuText}>About</Text>

</TouchableOpacity>

<TouchableOpacity style={styles.menuItem}>

<Text style={styles.menuText}>Classes</Text>

</TouchableOpacity>

<TouchableOpacity style={styles.menuItem}>

<Text style={styles.menuText}>Pages</Text>

</TouchableOpacity>

<TouchableOpacity style={styles.menuItem}>

<Text style={styles.menuText}>Contact</Text>

</TouchableOpacity>

</View>)}
</View>);
};

export default Navbar;

const styles = StyleSheet.create({
wrapper: {
backgroundColor: '#fff',},

container: {
paddingHorizontal: 20,
paddingVertical: 15,

flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',},

logo: {
fontSize: 32,
fontWeight: '900',
color: '#000',},

rightSection: {
flexDirection: 'row',
alignItems: 'center',},

moonBtn: {
marginRight: 15,},

menuBtn: {
backgroundColor: '#45E0E0',
padding: 10,
borderRadius: 8,},

menuContainer: {
backgroundColor: '#fff',
paddingHorizontal: 20,
paddingBottom: 15,},

menuItem: {
paddingVertical: 14,
borderBottomWidth: 1,
borderBottomColor: '#eee',},

menuText: {
fontSize: 20,
fontWeight: '600',
color: '#111',},
});


