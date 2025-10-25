import React from 'react';
import { Image } from 'react-native';
import { ICONS } from '../../assets';
import { colors } from '../../constants';

const CustomIcon = ({ name, size = 22, color }) => {
  return (
    <Image
      source={ICONS[name]}
      style={{
        width: size,
        height: size,
        resizeMode: 'contain',
        tintColor: color // ✅ color apply hoga
      }}
    />
  );
};

export default CustomIcon;
