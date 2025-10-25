import React from 'react';
import { Image, Text, View } from 'react-native';
import { IMAGES } from '../../assets';
import { colors } from '../../constants';
import CustomIcon from '../customicons';

const SplashScreen = () => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.white,
      }}
    >
      {/* WhatsApp Logo */}
      <Image
        source={IMAGES.splash}
        style={{
          height: 150,
          width: 150,
          resizeMode: "contain",
        }}
      />

      {/* Footer - From Meta */}
      <View
        style={{
          position: "absolute",
          bottom: 40,
          alignItems: "center",
        }}
      >
        <Text style={{ color: colors.gray, fontSize: 14, marginBottom: 8 }}>
          From
        </Text>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <CustomIcon name="meta1Icon" size={20} color={colors.success} />
          <Text
            style={{
              marginLeft: 6,
              fontSize: 16,
              fontWeight: "600",
              color: colors.gray,
            }}
          >
            Meta
          </Text>
        </View>
      </View>
    </View>
  );
};

export default SplashScreen;
