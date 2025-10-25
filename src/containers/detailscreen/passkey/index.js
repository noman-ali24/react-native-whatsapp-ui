import React from "react";
import { View, Text, FlatList, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AppHeader from "../../../components/customheader";
import CustomIcon from "../../../components/customicons";
import { ICONS } from "../../../assets";
import { colors } from "../../../constants";
import CustomButton from "../../../components/custombutton";

const DATA = [
  {
    id: "1",
    image: ICONS.passkeysIcon,
    description: "Log in securely and protect your account.",
    rows: [
      { icon: "securityIcon", 
        text: "Create a passkey for secure, easy way to to log intoyour account" },
      {
        icon: "emailIcon",
        text: "Log into whatsapp with your face, fingerprint or screenlock",
      },
      {
        icon: "privucyIcon",
        text: "Your passkey is stored safely in your passward manager",
      },
    ],
  },
];

const PasskeysItem = ({ item }) => (
  <View style={{ alignItems: "center" }}>
    {/* ✅ Illustration */}
    <Image
      source={item.image}
      resizeMode="contain"
      style={{
        width: 160,
        height: 160,
        marginBottom: 15,
      }}
    />

    {/* ✅ Description */}
    <Text
      style={{
        textAlign: "center",
        color: colors.text,
        paddingHorizontal: 25,
        fontSize: 20,
        lineHeight: 22,
        fontWeight: "600",
        marginBottom: 20,
      }}
    >
      {item.description}
    </Text>

    {/* ✅ Multiple Rows */}
    <View style={{ width: "100%", marginTop: 10, marginBottom: 15 }}>
      {item.rows.map((row, index) => (
        <View
          key={index}
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 15,
            marginBottom: 15,
          }}
        >
          <CustomIcon name={row.icon} size={22} color={colors.link} />
          <Text
            style={{
              marginLeft: 20,
              fontSize: 15,
              color: colors.black,
              flex: 1,
              lineHeight: 20,
            }}
          >
            {row.text}
          </Text>
        </View>
      ))}
    </View>
  </View>
);

const PasskeysScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      {/* ✅ Header */}
      <View
  style={{
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  }}
>
  <AppHeader
    leftIcon={ICONS.backIcon}
    onLeftIconPress={() => navigation.goBack()}
    headingText="Passkeys"
  />
</View>

      {/* ✅ Content */}
      <FlatList
        contentContainerStyle={{
          padding: 20,
          paddingBottom: 100,
        }}
        data={DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PasskeysItem item={item} />}
        showsVerticalScrollIndicator={false}
      />

      {/* ✅ Fixed Bottom Button */}
      <View
        style={{
          paddingHorizontal: 20,
          paddingVertical: 15,
        }}
      >
        <CustomButton
          title="Create passkey"
          onPress={() => console.log("Add Email Clicked")}
          fullWidth={true}
        />
      </View>
    </View>
  );
};

export default PasskeysScreen;
