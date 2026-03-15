// import React, { useEffect } from 'react';
// import { Provider, useDispatch } from 'react-redux';
// import { store } from './src/redux/store';
// import RootNavigator from './src/navigation/RootNavigator';
// import { restoreSession } from './src/redux/slices/authSlice';
// import { getAuthData } from './src/utils/tokenStorage';

import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {Provider} from 'react-redux';
import {StatusBar} from 'react-native';
import {store} from '@store/index';
import RootNavigator from '@mainNavigator/RootNavigator';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {ThemeProvider} from '@theme/index';

// const Bootstrap = () => {
//   const dispatch = useDispatch();

//   useEffect(() => {
//     console.log("hey")
//     const init = async () => {
//       const session = await getAuthData();
//       dispatch(restoreSession(session));
//     };
//     init();
//   }, []);

//   return <RootNavigator />;
// };

export default function App() {
  return (
    // <Provider store={store}>
    //   <Bootstrap />
    // </Provider>
    <Provider store={store}>
      <SafeAreaProvider>
        <ThemeProvider>
          <NavigationContainer>
            <StatusBar barStyle="dark-content" />
            <RootNavigator />
          </NavigationContainer>
        </ThemeProvider>
      </SafeAreaProvider>
    </Provider>
  );
}
