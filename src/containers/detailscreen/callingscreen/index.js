import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import CustomIcon from '../../../components/customicons';
import { colors } from '../../../constants';
import { IMAGES } from '../../../assets';

const CallingScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { user, type } = route.params || {};

  // Agar number nahi mila to name show karega
  const contactName = user?.name || 'Unknown';
  const contactPhoneNumber = user?.phone || '';

  // ✅ user.profile use karo (user.image nahi)
  const [callImage] = useState(
    user?.profile
      ? typeof user.profile === 'string'
        ? { uri: user.profile }
        : user.profile
      : IMAGES.profile1Icon
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.black }}>
      {/* Top Bar */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          paddingHorizontal: 20,
          paddingTop: 60,
        }}
      >
        <TouchableOpacity
          style={{
            width: 60,
            height: 60,
            borderRadius: 30,
            backgroundColor: colors.gray,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <CustomIcon name="upsdownIcon" size={22} color={colors.black} />
        </TouchableOpacity>

        <View style={{ alignItems: 'center' }}>
          <Text style={{ color: colors.white, fontSize: 18, fontWeight: 'bold' }}>
            {contactName}
          </Text>
          <Text style={{ color: colors.white, fontSize: 14 }}>
            {contactPhoneNumber}
          </Text>
          <Text style={{ color: colors.white, fontSize: 14, marginTop: 4 }}>
            {type === 'video' ? 'Video Calling...' : 'Voice Calling...'}
          </Text>
        </View>

        <TouchableOpacity
          style={{
            width: 60,
            height: 60,
            borderRadius: 30,
            backgroundColor: colors.gray,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <CustomIcon name="invitesIcon" size={22} color={colors.black} />
        </TouchableOpacity>
      </View>

      {/* Center Logo */}
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <View
          style={{
            width: 180,
            height: 180,
            borderRadius: 90,
            borderWidth: 3,
            borderColor: colors.white,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Image
            source={callImage}
            style={{
              width: 160,
              height: 160,
              borderRadius: 100,
              resizeMode: 'cover',
            }}
          />
        </View>
      </View>

      {/* Bottom Controls */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-evenly',
          alignItems: 'center',
          paddingVertical: 14,
          marginHorizontal: 10,
          borderRadius: 16,
          backgroundColor: colors.gray,
          marginVertical:10
          
        }}
      >
        <TouchableOpacity style={{ alignItems: 'center' }}>
          <CustomIcon name="menusIcon" size={22} color={colors.white} />
        </TouchableOpacity>
        <TouchableOpacity style={{ alignItems: 'center' }}>
          <CustomIcon name="videocallIcon" size={22} color={colors.white} />
        </TouchableOpacity>
        <TouchableOpacity style={{ alignItems: 'center' }}>
          <CustomIcon name="soundIcon" size={22} color={colors.white} />
        </TouchableOpacity>
        <TouchableOpacity style={{ alignItems: 'center' }}>
          <CustomIcon name="micIcon" size={22} color={colors.white} />
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            width: 60,
            height: 60,
            borderRadius: 30,
            backgroundColor: colors.danger,
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onPress={() => navigation.goBack()}
        >
          <CustomIcon name="callsIcon" size={22} color={colors.white} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CallingScreen;
