import React, { useState } from "react";
import { View, Text, Switch, FlatList, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AppHeader from "../../../components/customheader";
import { ICONS } from "../../../assets";
import { colors } from "../../../constants";

const NotificationScreen = () => {
  const navigation = useNavigation();
  const [enterIsSend, setEnterIsSend] = useState(false);
  const [mediaVisibility, setMediaVisibility] = useState(true);
  const [keepChatsArchived, setKeepChatsArchived] = useState(true);

  // ✅ FlatList Data
 const settingsData = [
  {
    type: "item",
    title: "Conversation tones",
    subtitle: "Play sound for incoming and outgoing message",
    rightComponent: (
      <Switch
        value={enterIsSend}
        onValueChange={setEnterIsSend}
        trackColor={{ false: colors.border, true: colors.primary }}
        thumbColor={enterIsSend ? colors.primary : colors.light}
        style={{ transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }] }}
      />
    ),
  },
  {
    type: "item",
    title: "Reminder",
    subtitle:
      "Get occasional reminders about messages, calls or status updates you haven’t seen",
    rightComponent: (
      <Switch
        value={mediaVisibility}
        onValueChange={setMediaVisibility}
        trackColor={{ false: colors.border, true: colors.primary }}
        thumbColor={mediaVisibility ? colors.primary : colors.light}
        style={{ transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }] }}
      />
    ),
  },

  { type: "divider" },

  { type: "header", text: "Messages" },
  { type: "item", title: "Notification tones" },
  { type: "item", title: "Vibrate", subtitle: "Default" },
  { type: "item", title: "Pop notification", subtitle: "Not available" },
  { type: "item", title: "Light", subtitle: "White" },
  {
    type: "item",
    title: "Use high priority notifications",
    subtitle: "Show previews of notifications at the top of the screen",
    rightComponent: (
      <Switch
        value={keepChatsArchived}
        onValueChange={setKeepChatsArchived}
        trackColor={{ false: colors.border, true: colors.primary }}
        thumbColor={keepChatsArchived ? colors.primary : colors.light}
        style={{ transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }] }}
      />
    ),
  },
  {
    type: "item",
    title: "Reaction notifications",
    subtitle: "Get notified when someone reacts to your message",
    rightComponent: (
      <Switch
        value={mediaVisibility}
        onValueChange={setMediaVisibility}
        trackColor={{ false: colors.border, true: colors.primary }}
        thumbColor={mediaVisibility ? colors.primary : colors.light}
        style={{ transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }] }}
      />
    ),
  },

  { type: "divider" },

  { type: "header", text: "Group" },
  { type: "item", title: "Notification tones", subtitle: "Default" },
  { type: "item", title: "Vibrate", subtitle: "Default" },
  { type: "item", title: "Light", subtitle: "White" },
  {
    type: "item",
    title: "Use high priority notifications",
    subtitle: "Show previews of notifications at the top of the screen",
    rightComponent: (
      <Switch
        value={keepChatsArchived}
        onValueChange={setKeepChatsArchived}
        trackColor={{ false: colors.border, true: colors.primary }}
        thumbColor={keepChatsArchived ? colors.primary : colors.light}
        style={{ transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }] }}
      />
    ),
  },
  {
    type: "item",
    title: "Reaction notifications",
    subtitle: "Get notified when someone reacts to your message",
    rightComponent: (
      <Switch
        value={mediaVisibility}
        onValueChange={setMediaVisibility}
        trackColor={{ false: colors.border, true: colors.primary }}
        thumbColor={mediaVisibility ? colors.primary : colors.light}
        style={{ transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }] }}
      />
    ),
  },

  { type: "divider" },

  { type: "header", text: "Call" },
  { type: "item", title: "Ringtone", subtitle: "Default" },
  { type: "item", title: "Vibrate", subtitle: "Default" },

  { type: "divider" },

  { type: "header", text: "Status" },
  { type: "item", title: "Notification tones", subtitle: "Default" },
  { type: "item", title: "Vibrate", subtitle: "Default" },
  {
    type: "item",
    title: "Use high priority notifications",
    subtitle: "Show previews of notifications at the top of the screen",
    rightComponent: (
      <Switch
        value={keepChatsArchived}
        onValueChange={setKeepChatsArchived}
        trackColor={{ false: colors.border, true: colors.primary }}
        thumbColor={keepChatsArchived ? colors.primary : colors.light}
        style={{ transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }] }}
      />
    ),
  },
  {
    type: "item",
    title: "Reaction notifications",
    subtitle: "Get notified when someone reacts to your message",
    rightComponent: (
      <Switch
        value={mediaVisibility}
        onValueChange={setMediaVisibility}
        trackColor={{ false: colors.border, true: colors.primary }}
        thumbColor={mediaVisibility ? colors.primary : colors.light}
        style={{ transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }] }}
      />
    ),
  },

  { type: "divider" },
  {
    type: "item",
    title: "Clear count",
    subtitle: "Get notified when someone reacts to your message",
    rightComponent: (
      <Switch
        value={mediaVisibility}
        onValueChange={setMediaVisibility}
        trackColor={{ false: colors.border, true: colors.primary }}
        thumbColor={mediaVisibility ? colors.primary : colors.light}
        style={{ transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }] }}
      />
    ),
  },
];


  // ✅ Render Function
  const renderItem = ({ item, index }) => {
    if (item.type === "header") {
      return (
        <Text
          style={{
            fontSize: 13,
            fontWeight: "600",
            color: "#666",
            marginTop: 12,
            marginBottom: 4,
            paddingHorizontal: 16,
            textTransform: "uppercase",
          }}
        >
          {item.text}
        </Text>
      );
    }

    if (item.type === "divider") {
      return <View style={{ height: 6, backgroundColor: colors.light }} />;
    }

    // ✅ Check if next item is divider/header -> remove bottom border
    const nextItem = settingsData[index + 1];
    const isLastInSection =
      !nextItem || nextItem.type === "divider" || nextItem.type === "header";

    return (
      <TouchableOpacity
        activeOpacity={0.7}
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingVertical: 14,
          paddingHorizontal: 16,
          backgroundColor: colors.white,
        }}
      >
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 16, color: colors.black }}>{item.title}</Text>
          {item.subtitle && (
            <Text style={{ fontSize: 14, color: colors.text, marginTop: 2 }}>
              {item.subtitle}
            </Text>
          )}
        </View>

        {item.rightComponent}
      </TouchableOpacity>
    );
  };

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
          headingText="Notification"
          onLeftIconPress={() => navigation.goBack()}
        />
      </View>

      {/* FlatList */}
      <FlatList
        data={settingsData}
        keyExtractor={(_, index) => index.toString()}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={null} // ✅ no extra separator
        contentContainerStyle={{ paddingBottom: 10 }}
      />
    </View>
  );
};

export default NotificationScreen;
