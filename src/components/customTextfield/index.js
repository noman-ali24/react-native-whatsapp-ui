import React from 'react';
import {View, TextInput, TouchableOpacity, Image} from 'react-native';
import {colors} from '../../constants';

const CustomSearchInput = ({
  placeholder,
  flex = false,
  firstIcon,
  firstIconColor,
  onFirstIconPress,
  endIcon,
  endIconColor,
  onEndIconPress,
  secondEndIcon,
  secondEndIconColor,
  onSecondEndIconPress,
  containerColor = colors.white,
  textColor = colors.black,
  placeholderColor = colors.gray, // ✅ new prop add
  br,
  bw,
  value,
  onChangeText,
  height = 45,
  paddingHorizontal = 15,
  onBlur,
  onFocus,
}) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: containerColor,
        ...(br !== undefined && {borderRadius: br}),
        ...(bw !== undefined && {borderWidth: bw}),
        borderColor: colors.gray,
        paddingHorizontal,
        height,
        flex: flex ? 1 : undefined,
      }}>
      {/* First Icon */}
      {firstIcon && (
        <TouchableOpacity onPress={onFirstIconPress}>
          <Image
            source={firstIcon}
            style={{width: 18, height: 18, marginRight: 10}}
            tintColor={firstIconColor || textColor}
            resizeMode="contain"
          />
        </TouchableOpacity>
      )}

      {/* Input */}
      <TextInput
        style={{
          flex: 1,
          fontSize: 16,
          color: textColor,
        }}
        placeholder={placeholder}
        placeholderTextColor={placeholderColor} // ✅ use prop
        value={value}
        onChangeText={onChangeText}
        onBlur={onBlur}
        onFocus={onFocus}
      />

      {/* End Icon */}
      {endIcon && (
        <TouchableOpacity onPress={onEndIconPress}>
          <Image
            source={endIcon}
            style={{width: 20, height: 20, marginLeft: 10}}
            tintColor={endIconColor || textColor}
            resizeMode="contain"
          />
        </TouchableOpacity>
      )}

      {/* Second End Icon */}
      {secondEndIcon && (
        <TouchableOpacity onPress={onSecondEndIconPress}>
          <Image
            source={secondEndIcon}
            style={{width: 22, height: 22, marginLeft: 10}}
            tintColor={secondEndIconColor || textColor}
            resizeMode="contain"
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default CustomSearchInput;
