import {NavigationContainer} from '@react-navigation/native';
import React from 'react';
import AppStack from './appStack';
import AuthStack from './authStack';
import {useSelector} from 'react-redux';

const Navigation = () => {
  const {user} = useSelector(state => state.LoginSlice);
  console.log(user, 'dvsdsdgcs');
  return (
    <NavigationContainer>
      {user ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
};

export default Navigation;
