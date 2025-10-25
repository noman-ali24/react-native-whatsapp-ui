import React, {useState, useEffect} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import {useDispatch} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { setUserData } from '../../../../redux/store/auth';
import { colors } from '../../../../constants';

const CELL_COUNT = 6;

const OTPScreen = ({route}) => {
  const number = route.params;
  console.log(number, 'fsdfsfsdf');
  const [value, setValue] = useState('');
  const dispatch = useDispatch();
  const ref = useBlurOnFulfill({value, cellCount: CELL_COUNT});
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });
  useEffect(() => {
    if (value.length == 6) handleLogin();
  }, [value]);

  const handleLogin = () => {
    let params = {
      number: number,
    };
    dispatch(setUserData(params));
    AsyncStorage.setItem('userData',JSON.stringify(params))
  };

  return (
    <View
      style={{
        flex: 1,
        padding: 70,
        justifyContent: 'flex-start',
        backgroundColor: '#fff',
      }}>
      {/* Title */}
      <Text
        style={{
          fontSize: 22,
          fontWeight: 'bold',
          textAlign: 'center',
          marginBottom: 8,
          color: colors.primary,
        }}>
        Verifying your number
      </Text>

      <Text
        style={{
          fontSize: 14,
          textAlign: 'center',
          color: colors.text,
          marginBottom: 20,
        }}>
        We have sent an SMS with a code to your number
      </Text>

      {/* OTP Input */}
      <CodeField
        ref={ref}
        {...props}
        value={value}
        onChangeText={setValue}
        cellCount={CELL_COUNT}
        rootStyle={{
          marginTop: 20,
          justifyContent: 'center',
          alignItems: 'center',
        }}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        renderCell={({index, symbol, isFocused}) => (
          <Text
            key={index}
            style={{
              width: 45,
              height: 55,
              lineHeight: 50,
              fontSize: 20,
              borderBottomWidth: 2,
              borderColor: isFocused ? colors.primary : colors.success,
              textAlign: 'center',
              marginHorizontal: 6,
              color: '#000',
            }}
            onLayout={getCellOnLayoutHandler(index)}>
            {symbol || (isFocused ? <Cursor /> : null)}
          </Text>
        )}
      />

      {/* Timer / Resend */}
      <Text
        style={{
          textAlign: 'center',
          marginTop: 20,
          fontSize: 14,
          color: colors.text,
        }}>
        Didn’t receive the code?
      </Text>

      <TouchableOpacity>
        <Text
          style={{
            textAlign: 'center',
            marginTop: 10,
            fontSize: 16,
            color: colors.primary,
            fontWeight: '600',
          }}>
          Resend Code
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default OTPScreen;
