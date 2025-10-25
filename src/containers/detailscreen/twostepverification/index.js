import React from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { ICONS } from "../../../assets";
import AppHeader from "../../../components/customheader";
import { colors } from "../../../constants";
import CustomButton from "../../../components/custombutton";

const DATA = [
  {
    id: "1",
    image: ICONS.starIcon, // ✅ Apni 2-step verification icon lagao
    description:
      "Two-step verification adds more security to your account. You will need to enter a PIN when registering your phone number with WhatsApp again.",
    linkText: "Learn more",
  },
];

const TwoStepItem = ({ item }) => (
 <View style={{ alignItems: "center", marginBottom: 20 }}>
  {/* Illustration */}
  <Image
    source={item.image}
    resizeMode="contain"
    style={{
      width: 200,
      height: 200,
      marginBottom: 5, // 👈 Reduced gap
    }}
  />

  {/* Description + Learn More in one line */}
  <Text
    style={{
      textAlign: "center",
      color: colors.text,
      paddingHorizontal: 30,
      marginBottom: 0, // 👈 Reduced gap
      fontSize: 15,
      lineHeight: 18,
    }}
  >
    {item.description}{" "}
    <Text
      style={{ color: colors.link, fontWeight: "600" }}
      onPress={() => console.log("Learn more clicked")}
    >
      {item.linkText}
    </Text>
  </Text>
</View>

);

const TwoStepScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      {/* ✅ Header */}
      <AppHeader
        leftIcon={ICONS.backIcon}
        onLeftIconPress={() => navigation.goBack()}
        headingText="Two-step verification"
      />

      {/* ✅ Content */}
      <FlatList
        contentContainerStyle={{
          padding: 20,
          paddingBottom: 100,
        }}
        data={DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TwoStepItem item={item} />}
        showsVerticalScrollIndicator={false}
      />

      {/* ✅ Fixed Button */}
      <View
  style={{
    paddingHorizontal: 20,
    paddingVertical: 10,
  }}
>
  <CustomButton
    title="Turn on"
    onPress={() => console.log("Clicked")}
    fullWidth={false}
  />
</View>

    </View>
  );
};

export default TwoStepScreen;

