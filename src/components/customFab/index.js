import React from 'react';
import {View, TouchableOpacity} from 'react-native';
import CustomIcon from '../customicons';
import {colors} from '../../constants';

const CustomFAB = ({buttons = []}) => {
  return (
    <View
      style={{
        position: 'absolute',
        bottom: 20,
        right: 20,
        alignItems: 'flex-end',
        zIndex: 999,
      }}>
      {buttons.map((btn, index) => (
        <TouchableOpacity
          key={index}
          onPress={btn.onPress}
          style={{
            height: btn.size || 70,
            width: btn.size || 70,
            backgroundColor: btn.bgColor || colors.success,
            borderRadius: btn.borderRadius || (btn.size ? btn.size / 2 : 35),
            justifyContent: 'center',
            alignItems: 'center',
            elevation: 5,
            marginBottom: index !== buttons.length - 1 ? 25 : 0, // ✅ only between buttons
          }}>
          <CustomIcon
            name={btn.iconName}
            size={btn.iconSize || 24}
            color={btn.iconColor}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default CustomFAB;
