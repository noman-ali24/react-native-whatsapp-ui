import {combineReducers, configureStore} from '@reduxjs/toolkit';
import {thunk} from 'redux-thunk';
import LoginSlice, {setUserData} from './store/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
const rootReducer = combineReducers({
  LoginSlice,
});

const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      thunk,
      serializableCheck: false,
    }),
});

const getUserData = async () => {
  let data = await AsyncStorage.getItem('userData');
  data = JSON.parse(data);
  store.dispatch(setUserData(data));
};
getUserData();
export default store;
