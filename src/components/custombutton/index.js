import React from "react";
import { TouchableOpacity, Text } from "react-native";
import { colors } from "../../constants";

const CustomButton = ({
  title,
  onPress,
  fullWidth = true,
  bgColor,        
  textColor = colors.white,
  textStyle = {},
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={{
        backgroundColor: bgColor || colors.primary, // ✅ priority fix
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 50,
        ...(fullWidth
          ? { width: "100%", alignSelf: "stretch" }
          : { alignSelf: "center" }),
        alignItems: "center",
        justifyContent: "center",
        marginVertical: 8,
      }}
    >
      <Text
        style={{
          color: textColor, // ✅ ab custom text color bhi pass kar sakte ho
          fontSize: 16,
          fontWeight: "bold",
          ...textStyle,
        }}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default CustomButton;
