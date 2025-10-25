import React from "react";
import { View, Image, Text } from "react-native";
import { colors } from "../../constants";

const TabIcon = ({ icon, label, focused }) => {
  return (
    <View
      style={{
        alignItems: "center",
        justifyContent: "center",
        gap: 5, 
        width:100,
        height:80,
        marginTop:40
      }}
    >
      <Image
        source={icon}
        resizeMode="contain"
        style={{
          width: 24,
          height: 24,
          tintColor: focused ? colors.success : colors.black,
        }}
      />
      <Text
        style={{
          fontSize: 14, // chota text
          color: focused ? colors.success : colors.black ,
          fontWeight: focused ? "600" : "400",
        }}
      >
        {label}
      </Text>
    </View>
  );
};

export default TabIcon;
