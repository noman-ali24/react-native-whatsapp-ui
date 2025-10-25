import React, { useState } from "react";
import { View, Text, Switch, FlatList, TouchableOpacity, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AppHeader from "../../../components/customheader";
import { ICONS } from "../../../assets";
import { colors } from "../../../constants";
import CustomIcon from "../../../components/customicons";

const ChatSettingsScreen = () => {
  const navigation = useNavigation();
  const [enterIsSend, setEnterIsSend] = useState(false);
  const [mediaVisibility, setMediaVisibility] = useState(true);
  const [keepChatsArchived, setKeepChatsArchived] = useState(true);

  // ✅ FlatList Data
const settingsData = [
    { type: "header", text: "Display" },
    { type: "item", title: "Theme", subtitle: "System default", icon: ICONS.accessibiltyIcon },
    { type: "item", title: "Default chat theme", icon: ICONS.chatThemeIcon },

    { type: "divider" },

    { type: "header", text: "Chat settings" },
    {
      type: "item",
      title: "Enter is send",
      subtitle: "Enter key will send your message",
      icon: ICONS.keyboardIcon,
      rightComponent: (
        <Switch
          value={enterIsSend}
          onValueChange={setEnterIsSend}
          trackColor={{ false: colors.borderLight, true: colors.primary }}
          thumbColor={enterIsSend ? colors.primary : colors.light}
          style={{ transform: [{ scaleX: 1.5 }, { scaleY: 1.5 }] }}
        />
      ),
    },
    {
      type: "item",
      title: "Media visibility",
      subtitle: "Show newly downloaded media in your device's gallery",
      icon: ICONS.mediaIcon,
      rightComponent: (
        <Switch
          value={mediaVisibility}
          onValueChange={setMediaVisibility}
          trackColor={{ false: colors.borderLight, true: colors.primary }}
          thumbColor={mediaVisibility ? colors.primary : colors.light}
          style={{ transform: [{ scaleX: 1.5 }, { scaleY: 1.5 }] }}
        />
      ),
    },
    { type: "item", title: "Font size", subtitle: "Medium", icon: ICONS.fontIcon },
    { type: "item", title: "Voice message transcripts", subtitle: "Read new voice messages.", icon: ICONS.voiceIcon },

    { type: "divider" },

    { type: "header", text: "Archived chats" },
    {
      type: "item",
      title: "Keep chats archived",
      subtitle: "Archived chats will remain archived when you receive a new message",
      icon: ICONS.archiveIcon,
      rightComponent: (
        <Switch
          value={keepChatsArchived}
          onValueChange={setKeepChatsArchived}
          trackColor={{ false: colors.borderLight, true: colors.primary }}
          thumbColor={keepChatsArchived ? colors.primary : colors.light}
          style={{ transform: [{ scaleX: 1.5 }, { scaleY: 1.5 }] }}
        />
      ),
    },

    { type: "divider" },

    { type: "item", title: "Chat backup", icon: ICONS.backupIcon },
    { type: "item", title: "Transfer chats", icon: ICONS.transferIcon },
    { type: "item", title: "Chats history", icon: ICONS.historyIcon },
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
        backgroundColor: "#fff",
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
          headingText="Chats"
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

export default ChatSettingsScreen;
