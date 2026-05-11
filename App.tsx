import React from 'react';

import {SafeAreaProvider,SafeAreaView,} from 'react-native-safe-area-context';


import Homescreen from './Feature/Screens/Homescreen';

const App = () => {
return (
<SafeAreaProvider>

<SafeAreaView style={{ flex: 1 }}>
<Homescreen/>

</SafeAreaView>

</SafeAreaProvider>);
};

export default App;
