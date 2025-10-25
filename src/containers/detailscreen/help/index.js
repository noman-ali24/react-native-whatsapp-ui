import React, { useState } from "react";
import { View, Text, Switch, FlatList, TouchableOpacity, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AppHeader from "../../../components/customheader";
import { ICONS } from "../../../assets";
import { colors } from "../../../constants";
import CustomIcon from "../../../components/customicons";

const HelpScreen = () => {
  const navigation = useNavigation();
  const [enterIsSend, setEnterIsSend] = useState(false);
  const [mediaVisibility, setMediaVisibility] = useState(true);
  const [keepChatsArchived, setKeepChatsArchived] = useState(true);

  // ✅ FlatList Data
const settingsData = [
    { type: "item", title: "Help center", subtitle: "Get help, contact us", icon: ICONS.accessibiltyIcon },
    { type: "item", title: "Terms and privacy policy", icon: ICONS.chatThemeIcon },
    { type: "item", title: "Change reports", icon: ICONS.chatThemeIcon },
    { type: "item", title: "App info", icon: ICONS.chatThemeIcon },
  ];

  // ✅ Render Function
  // ✅ Render Function
const renderItem = ({ item }) => {
  if (item.type === "header") {
    return (
      <Text
        style={{
          fontSize: 13,
          fontWeight: "600",
          color: colors.text,
          marginTop: 20,
          marginBottom: 5,
          paddingHorizontal: 20,
          textTransform: "uppercase",
        }}
      >
        {item.text}
      </Text>
    );
  }
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 15,
        paddingHorizontal: 20,
        backgroundColor: colors.white,
      }}
    >
      {/* ✅ Left Section (Icon + Text Column) */}
      <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
        {/* ✅ Icon or Placeholder */}
        {item.icon ? (
          <Image
            source={item.icon}
            style={{
              width: 24,
              height: 24,
              marginRight: 15,
              resizeMode: "contain",
            }}
          />
        ) : (
          <View style={{ width: 24, height: 24, marginRight: 15 }} />
        )}

        {/* ✅ Title + Subtitle Column */}
        <View style={{ flex: 1, justifyContent: "center" }}>
          <Text style={{ fontSize: 16, color: colors.black }}>{item.title}</Text>
          {item.subtitle && (
            <Text style={{ fontSize: 14, color: colors.text, marginTop: 2 }}>
              {item.subtitle}
            </Text>
          )}
        </View>
      </View>

      {/* ✅ Right Component (Switch / Arrow) */}
      {item.rightComponent ? (
        item.rightComponent
      ) : (
        <CustomIcon name="arrow-right" size={22} color={colors.text} />
      )}
    </TouchableOpacity>
  );
};

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      {/* ✅ Header */}
      <View
        style={{
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
          backgroundColor: colors.white,
        }}
      >
        <AppHeader
          leftIcon={ICONS.backIcon}
          headingText="Help"
          onLeftIconPress={() => navigation.goBack()}
        />
      </View>

      {/* ✅ FlatList */}
      <FlatList
        data={settingsData}
        keyExtractor={(_, index) => index.toString()}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default HelpScreen;
