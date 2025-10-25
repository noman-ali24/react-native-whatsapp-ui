import React from 'react';
import {View, Text, TouchableOpacity, ScrollView} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import CustomIcon from '../../../../components/customicons';
import {colors} from '../../../../constants';
import AppHeader from '../../../../components/customheader';
import {ICONS} from '../../../../assets';

const WhatsAppVerifyScreen = ({route}) => {
  const number = route.params;
  const navigation = useNavigation();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.white,
        paddingHorizontal: 20,
      }}>
      {/* Header */}
      <AppHeader
        leftIcon={ICONS.backIcon}
        onLeftIconPress={() => navigation.goBack()}
        rightIcon={ICONS.threedotIcon}
      />

      {/* Content */}
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          alignItems: 'center',
          paddingBottom: 120,
        }}>
        {/* Main Icon */}
        <View style={{marginBottom: 30, marginTop: 30}}>
          <CustomIcon name="callsIcon" size={80} color={colors.success} />
        </View>

        {/* Title */}
        <Text
          style={{
            color: colors.black,
            fontSize: 22,
            fontWeight: '600',
            textAlign: 'center',
            marginBottom: 40,
            lineHeight: 30,
          }}>
          To automatically verify with a missed call to your phone:
        </Text>

        {/* Permission 1 */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'flex-start',
            marginBottom: 25,
            width: '100%',
          }}>
          <CustomIcon
            name="callIcon"
            size={20}
            color={colors.success}
            style={{marginRight: 15, marginTop: 2}}
          />
          <Text
            style={{
              flex: 1,
              color: colors.black,
              fontSize: 16,
              lineHeight: 22,
              marginLeft: 15,
            }}>
            <Text style={{fontWeight: 'bold'}}>
              Allow WhatsApp to manage this call
            </Text>{' '}
            so we can call your phone number and end the call automatically.
          </Text>
        </View>

        {/* Permission 2 */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'flex-start',
            marginBottom: 25,
            width: '100%',
          }}>
          <CustomIcon
            name="callsIcon"
            size={20}
            color={colors.success}
            style={{marginRight: 15, marginTop: 2}}
          />
          <Text
            style={{
              flex: 1,
              color: colors.black,
              fontSize: 16,
              lineHeight: 22,
              marginLeft: 15,
            }}>
            <Text style={{fontWeight: 'bold'}}>
              Allow WhatsApp to do a one-time check
            </Text>{' '}
            and access your call log so we can confirm that you received the
            call.
          </Text>
        </View>

        {/* Learn More */}
        <Text
          style={{
            color: colors.black,
            fontSize: 14,
            textAlign: 'center',
            marginTop: 30,
            lineHeight: 20,
          }}>
          Learn more about how you can manage your{' '}
          <Text style={{color: colors.primary}}>
            phone verification permissions.
          </Text>
        </Text>
      </ScrollView>

      {/* Footer */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          paddingHorizontal: 20,
          paddingBottom: 30,
          paddingTop: 15,
          backgroundColor: colors.white,
        }}>
        <TouchableOpacity
          style={{
            backgroundColor: colors.success,
            paddingVertical: 15,
            borderRadius: 30,
            marginBottom: 20,
            alignItems: 'center',
          }}
          onPress={() => navigation.navigate('OTPScreen', number)} // ✅ Navigate to OTP screen
        >
          <Text
            style={{
              color: colors.white,
              fontSize: 18,
              fontWeight: 'bold',
            }}>
            Continue
          </Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text
            style={{
              color: '#000',
              fontSize: 16,
              textAlign: 'center',
            }}>
            Verify another way
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default WhatsAppVerifyScreen;
