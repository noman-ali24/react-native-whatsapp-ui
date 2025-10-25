import {Alert, Text, TouchableOpacity, View} from 'react-native';
import PhoneInput from 'react-native-phone-number-input';
import {useRef, useState} from 'react';
import AppHeader from '../../../../components/customheader';
import CustomButton from '../../../../components/custombutton';
import { colors } from '../../../../constants';
import { ICONS } from '../../../../assets';

const PhoneNumberScreen = ({navigation}) => {
  const [value, setValue] = useState('');
  const phoneInput = useRef(null);
  const [isValid, setIsValid] = useState(false);

  const handleCheck = () => {
    if (!value) {
      Alert.alert('Please enter a number first');
      return;
    }

    const checkValid = phoneInput.current?.isValidNumber(value) || false;
    setIsValid(checkValid);

    if (checkValid) {
      const fullNumber =
        phoneInput.current?.getNumberAfterPossiblyEliminatingZero();

      Alert.alert('Your number is', fullNumber?.formattedNumber, [
        {
          text: 'Edit',
        },
        {
          text: 'OK',
          onPress: () => navigation.navigate('WhatsAppVerifyScreen', value),
        },
      ]);
    } else {
      Alert.alert('Invalid number');
    }
  };
  return (
    <View style={{flex: 1, backgroundColor: colors.white}}>
      <AppHeader
        rightIcon={ICONS.threedotIcon}
        // isMenu={}={[{label: 'Link as device'}, {label: 'Help'}]}
      />
      <View style={{alignItems: 'center', gap: 15}}>
        <Text style={{fontSize: 24}}>Enter your phone number</Text>
        <View style={{width: '95%'}}>
          <Text style={{fontSize: 16, color: colors.gray, textAlign: 'center'}}>
            WhatsApp will need to verify your phone number. Carries charges may
            apply.
            <TouchableOpacity>
              <Text
                style={{
                  fontSize: 16,
                  color: colors.link,
                  top: 5,
                  fontWeight: '500',
                }}>
                What's my number?
              </Text>
            </TouchableOpacity>
          </Text>
        </View>
      </View>
      <View style={{padding: 24}}>
        <PhoneInput
          ref={phoneInput}
          defaultValue={value}
          defaultCode="PK"
          layout="first"
          onChangeText={text => {
            setValue(text);
          }}
          autoFocus
          flagButtonStyle={{
            borderBottomWidth: 1,
            borderColor: colors.primary,
            height: 50,
          }}
          textContainerStyle={{
            borderBottomWidth: 1,
            borderColor: colors.primary,
            height: 50,
            paddingVertical: 0,
            left: 15,
            backgroundColor: colors.white,
          }}
        />
      </View>
      <View
  style={{
    padding: 20,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff", // optional: neeche safe dikhne ke liye
  }}
>
  <CustomButton
    title={"Next"}
    onPress={handleCheck}
    fullWidth={true}
  />
</View>

    </View>
  );
};
export default PhoneNumberScreen;
;
