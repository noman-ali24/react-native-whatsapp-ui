import {useEffect, useState} from 'react';
import {Platform, StatusBar} from 'react-native';
import {PaperProvider} from 'react-native-paper';
import SplashScreen from './src/components/splashscreen';
import Navigation from './src/navigations';
import {colors} from './src/constants';
import { Provider } from 'react-redux';
import store from './src/redux';

function App() {
  const [splash, setSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSplash(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Provider store={store}>
      <PaperProvider>
        <StatusBar
          barStyle={
            Platform.OS === 'android' ? 'dark-content' : 'light-content'
          }
          backgroundColor={
            Platform.OS === 'android' ? colors.white : colors.black
          }
        />
        {splash ? <SplashScreen /> : <Navigation />}
      </PaperProvider>
    </Provider>
  );
}

export default App;
