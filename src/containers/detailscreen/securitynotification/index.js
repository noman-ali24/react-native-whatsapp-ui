import React, { useState } from "react";
import { View, Text, FlatList, Image, Switch } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AppHeader from "../../../components/customheader";
import CustomIcon from "../../../components/customicons";
import { ICONS } from "../../../assets";
import { colors } from "../../../constants";

const DATA = [
  {
    id: "1",
    type: "description",
    image: ICONS.privucyIcon,
    title: "Your chats and calls are private",
    text:
      "End-to-end encryption keeps your personal messages and calls secure. Only you and the person you're communicating with can read or listen to them.",
    rows: [
      { icon: "securityIcon", text: "Text and voice messages" },
      { icon: "emailIcon", text: "Audio and video calls" },
      { icon: "privucyIcon", text: "Photos, videos, and documents" },
      { icon: "privucyIcon", text: "Location sharing" },
      { icon: "privucyIcon", text: "Status updates" },
    ],
  },
  {
    id: "2",
    type: "toggle",
    title: "Show security notifications on this device",
    value: true,
  },
  {
    id: "3",
    type: "description",
    text: "Get notified when your security code changes for a contact's phone number. Your messages and calls are always end-to-end encrypted.",
  },
];

const SecurityNotificationItem = ({ item, switchValue, setSwitchValue }) => {
  if (item.type === "description") {
    return (
      <View style={{ marginBottom: 50 }}>
        {/* Image only if exists */}
        {item.image && (
          <View style={{ alignItems: "center", marginBottom: 12 }}>
            <Image
              source={item.image}
              resizeMode="contain"
              style={{ width: 80, height: 80 }}
            />
          </View>
        )}

        {item.title && (
          <Text
            style={{
              color: colors.text,
              fontSize: 20,
              lineHeight: 26,
              fontWeight: "600",
              marginBottom: 20,
            }}
          >
            {item.title}
          </Text>
        )}

        <Text style={{ marginBottom:10, fontSize: 15, color: colors.text, lineHeight: 22 }}>
          {item.text}
        </Text>

        {/* Rows */}
        {item.rows?.map((row, index) => (
          <View
            key={index}
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginTop: 8,
              marginBottom: 10,
            }}
          >
            <CustomIcon name={row.icon} size={22} />
            <Text
              style={{
                marginLeft: 15,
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
    );
  }

  if (item.type === "toggle") {
    return (
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          paddingVertical: 10,
          borderTopWidth: 0.5,
          borderTopColor: "#ddd",
          marginBottom: 12,
        }}
      >
        <Text style={{ fontSize: 16, fontWeight: "500", color: colors.black }}>
          {item.title}
        </Text>
        <Switch
          value={switchValue}
          onValueChange={setSwitchValue}
          trackColor={{ false: colors.borderLight, true: colors.primary }}
          thumbColor={switchValue ? colors.primary : colors.light}
          style={{ transform: [{ scaleX: 1.3 }, { scaleY: 1.3 }] }}
        />
      </View>
    );
  }

  return null;
};

const SecurityNotificationScreen = () => {
  const navigation = useNavigation();
  const [switchValue, setSwitchValue] = useState(true); // ✅ define state here

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      {/* Header */}
      <View
        style={{
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
          backgroundColor: colors.white,
        }}
      >
        <AppHeader
          leftIcon={ICONS.backIcon}
          onLeftIconPress={() => navigation.goBack()}
          headingText="Security notification"
        />
      </View>

      {/* Content */}
      <FlatList
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 15,
          paddingBottom: 20,
        }}
        data={DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <SecurityNotificationItem
            item={item}
            switchValue={switchValue}
            setSwitchValue={setSwitchValue}
          />
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default SecurityNotificationScreen;
