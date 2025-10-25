import React from "react";
import { View, Text, TouchableOpacity, FlatList, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../../../constants";
import { ICONS, IMAGES } from "../../../assets";
import CustomIcon from "../../../components/customicons";
import AppHeader from "../../../components/customheader";

const items = [
  { title: "Account", subtitle: "Security notifications, change number", icon: "accountIcon", screen: "Account" },
  { title: "Privacy", subtitle: "Block contacts, disappearing messages", icon: "privucyIcon", screen: "PrivacyScreen" },
  { title: "Avatar", subtitle: "Create, edit, profile photo", icon: "avatorIcon", screen: "AvatarScreen" },
  { title: "List", subtitle: "Manage people and groups", icon: "listIcon", screen: "ListScreen" },
  { title: "Chats", subtitle: "Theme, wallpapers, chat history", icon: "messageIcon", screen: "ChatSettingsScreen" },
  { title: "Broadcasts", subtitle: "Manage list and send broadcast list", icon: "boardcastIcon", screen: "BroadcastsScreen" },
  { title: "Notifications", subtitle: "Message, group & call tones", icon: "notificationIcon", screen: "NotificationScreen" },
  { title: "Storage and data", subtitle: "Network usage and auto-download", icon: "storageIcon", screen: "StorageScreen" },
  { title: "Accessibility", subtitle: "Increase contrast, animation", icon: "accessibiltyIcon", screen: "AccessibiltyScreen" },
  { title: "App language", subtitle: "English (device's language)", icon: "applanguageIcon" },
  { title: "Help", subtitle: "Help center, contact us, privacy policy", icon: "helpIcon", screen: "HelpScreen" },
  { title: "Invite a friend", icon: "invitesIcon", screen:"InviteFriendScreen" },
  { title: "App update", icon: "appupdatesIcon", screen:"AppupdateScreen" },
  { type: "divider" },
  { 
    title: "Meta", 
    subtitle: "Account center", 
    subtitle1: "Control your experience across WhatsApp, Facebook, Instagram, and more", 
    icon: "meta1Icon" 
  },
  { type: "divider" },
  { title: "Also from Meta" }, // <-- Heading (no icon)
  { title: "Instagram", icon: "instaIcon" },
  { title: "Facebook", icon: "fb1Icon" },
  { title: "Thread", icon: "threadIcon" },
  { title: "Meta AI App", icon: "metaIcon" },
];

const SettingsScreen = () => {
  const navigation = useNavigation();

  const renderProfileHeader = () => (
    <TouchableOpacity
      style={{
        flexDirection: "row",
        alignItems: "center",
        padding: 15,
        backgroundColor: colors.white,
        borderBottomWidth: 1,
        borderBottomColor: colors.clay,
      }}
      activeOpacity={0.7}
      onPress={() => navigation.navigate("ProfileScreen")}
    >
      <Image
        source={IMAGES.profile1Icon}
        style={{
          width: 55,
          height: 55,
          borderRadius: 27,
          marginRight: 15,
        }}
      />
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 18, fontWeight: "600", color: colors.black }}>
          Muhammad Noman Ali
        </Text>
        <Text style={{ fontSize: 14, color: colors.gray, marginTop: 2 }}>
          Hey there! I am using WhatsApp.
        </Text>
      </View>
      <CustomIcon name="qrIcon" size={24} color={colors.gray} />
    </TouchableOpacity>
  );

  const renderItem = ({ item }) => {
    // Divider
    if (item.type === "divider") {
      return <View style={{ height: 1, backgroundColor: colors.clay, marginVertical: 8 }} />;
    }

    // Heading (no icon)
    if (!item.icon) {
      return (
        <View style={{ paddingVertical: 8, paddingHorizontal: 20, }}>
          <Text style={{ fontSize: 14, fontWeight: "700",  }}>
            {item.title}
          </Text>
        </View>
      );
    }

    // Normal clickable row
    return (
      <TouchableOpacity
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingVertical: 14,
          paddingHorizontal: 20,
          backgroundColor: colors.white,
        }}
        activeOpacity={0.6}
        onPress={() => {
          if (item.screen) navigation.navigate(item.screen);
          else console.log(`${item.title} pressed`);
        }}
      >
        {/* Icon */}
        <View
          style={{
            width: 40,
            height: 40,
            justifyContent: "center",
            alignItems: "center",
            marginRight: 15,
            borderRadius: 20,
          }}
        >
          <CustomIcon name={item.icon} size={22}  />
        </View>

        {/* Title + Subtitle */}
        <View style={{ flexDirection: "column", flex: 1 }}>
          <Text style={{ fontSize: 16, fontWeight: "500", color: colors.black }}>
            {item.title}
          </Text>
          {item.subtitle ? (
            <Text style={{ fontSize: 13, color: colors.text, marginTop: 2 }}>
              {item.subtitle}
            </Text>
          ) : null}
          {item.subtitle1 ? (
            <Text style={{ fontSize: 12, color: colors.gray, marginTop: 2 }}>
              {item.subtitle1}
            </Text>
          ) : null}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
    <View style={{
        borderBottomWidth: 1,
        borderBottomColor: colors.clay, }}>
      <AppHeader
        leftIcon={ICONS.backIcon}
        onLeftIconPress={() => navigation.goBack()}
        headingText="Settings"
        secondRightIcon={ICONS.searchIcon}
        onRightIconPress={() => console.log("search icon")}
      />
        </View>

      <FlatList
        data={items}
        keyExtractor={(item, index) => index.toString()}
        ListHeaderComponent={renderProfileHeader}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default SettingsScreen;
