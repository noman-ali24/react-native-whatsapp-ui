import React from 'react';
import { View, Text, Image } from 'react-native';
import { IMAGES } from '../../../../assets';
import { colors } from '../../../../constants';
import CustomButton from '../../../../components/custombutton';
import { useNavigation } from '@react-navigation/native'; // 👈 add this

const WelcomeScreen = () => {
  const navigation = useNavigation(); // 👈 ab navigation available hai

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.white,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 20,
      }}
    >
      {/* WhatsApp Illustration */}
      <View
        style={{
          width: '100%',
          aspectRatio: 1,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Image
          source={IMAGES.welcome}
          style={{ width: '100%', height: '100%' }}
          resizeMode="contain"
        />
      </View>

      {/* Title */}
      <Text
        style={{
          fontSize: 26,
          fontWeight: 'bold',
          color: colors.black,
          marginTop: 40,
          marginBottom: 10,
          textAlign: 'center',
        }}
      >
        Welcome to WhatsApp
      </Text>

      {/* Description */}
      <Text
        style={{
          fontSize: 14,
          color: colors.gray,
          textAlign: 'center',
          lineHeight: 20,
          marginHorizontal: 30,
          marginBottom: 30,
        }}
      >
        Read our{' '}
        <Text style={{ color: colors.link }}>Privacy Policy.</Text>{' '}
        Tap "Agree and continue" to accept the{' '}
        <Text style={{ color: colors.link }}>Terms of Services</Text>
      </Text>

      {/* Action Button */}
      <CustomButton
        title="Agree and continue"
        onPress={() => navigation.navigate('PhonenumberScreen')}
      />
    </View>
  );
};

export default WelcomeScreen;
