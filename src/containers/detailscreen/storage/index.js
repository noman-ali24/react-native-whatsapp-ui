import React, { useState } from "react";
import { View, Text, Switch, FlatList, TouchableOpacity, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AppHeader from "../../../components/customheader";
import { ICONS } from "../../../assets";
import { colors } from "../../../constants";
import CustomIcon from "../../../components/customicons";

const StorageScreen = () => {
  const navigation = useNavigation();
  const [enterIsSend, setEnterIsSend] = useState(false);

  // ✅ FlatList Data
const settingsData = [
    { type: "item", title: "Manage Storage", subtitle: "1.1 GB", icon: ICONS.accessibiltyIcon },
    { type: "divider" },

    { type: "item", title: "Network usage", subtitle: "2.1 GB send 4.5 GB recived", icon: ICONS.chatThemeIcon },
{
      type: "item",
      title: "Use less data for calls",
      icon: ICONS.keyboardIcon,
      rightComponent: (
        <Switch
          value={enterIsSend}
          onValueChange={setEnterIsSend}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor={enterIsSend ? colors.primary : colors.light}
          style={{ transform: [{ scaleX: 1.5 }, { scaleY: 1.5 }] }}
        />
      ),
    },
    { type: "item", title: "Proxy", subtitle:"Off" },
    { type: "divider" },

    { type: "item", title: "Media upload quality", subtitle: "Standard quality", icon: ICONS.fontIcon },
    { type: "item", title: "Auto uplaod quality", subtitle: "choose.", icon: ICONS.voiceIcon },

    { type: "divider" },

    { type: "item", title: "Media auto download", subtitle:"Voice massages are always auto download", icon: ICONS.backupIcon },
    { type: "item", title: "When using mobile data ",subtitle:"Photo", icon: ICONS.transferIcon },
    { type: "item", title: "when using WIFI", subtitle:"All media",icon: ICONS.historyIcon },
    { type: "item", title: "when roaimg", subtitle:"No media",icon: ICONS.historyIcon },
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

  if (item.type === "divider") {
    return <View style={{ height: 8, backgroundColor: colors.light }} />;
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
        backgroundColor: colors.white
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
          headingText="Storage and Data "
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

export default StorageScreen;
