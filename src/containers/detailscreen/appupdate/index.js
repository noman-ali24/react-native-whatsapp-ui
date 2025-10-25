import React, { useState } from "react";
import { View, Text, Switch, FlatList, TouchableOpacity, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AppHeader from "../../../components/customheader";
import { ICONS } from "../../../assets";
import { colors } from "../../../constants";
import CustomIcon from "../../../components/customicons";

const AppupdateScreen = () => {
  const navigation = useNavigation();
  const [enterIsSend, setEnterIsSend] = useState(false);

  const settingsData = [
    {
      type: "header",
      text: "App Update", // 👈 Heading ban gaya
    },
    {
      type: "item",
      title: "Auto update WhatsApp",
      subtitle: "Automatically download app update",
      icon: ICONS.keyboardIcon,
      rightComponent: (
        <Switch
          value={enterIsSend}
          onValueChange={setEnterIsSend}
          trackColor={{ false: "#ddd", true: colors.primary }}
          thumbColor={enterIsSend ? colors.primary : "#f4f3f4"}
          style={{ transform: [{ scaleX: 1.3 }, { scaleY: 1.3 }] }}
        />
      ),
    },
    {
      type: "item",
      title: "Allow update over any network",
      subtitle: "Download update using mobile data when Wi-Fi is not available. Data charges may apply.",
      icon: ICONS.keyboardIcon,
      rightComponent: (
        <Switch
          value={enterIsSend}
          onValueChange={setEnterIsSend}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor={enterIsSend ? colors.primary : colors.light}
          style={{ transform: [{ scaleX: 1.3 }, { scaleY: 1.3 }] }}
        />
      ),
    },
    { type: "divider" },
    {
      type: "header",
      text: "Notification", // 👈 Ye bhi heading ban gaya
    },
    {
      type: "item",
      title: "WhatsApp update available",
      subtitle: "Get notified when updates are available",
      icon: ICONS.keyboardIcon,
      rightComponent: (
        <Switch
          value={enterIsSend}
          onValueChange={setEnterIsSend}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor={enterIsSend ? colors.primary : colors.light}
          style={{ transform: [{ scaleX: 1.3 }, { scaleY: 1.3 }] }}
        />
      ),
    },
  ];

  const renderItem = ({ item }) => {
    if (item.type === "header") {
      return (
        <View style={{ paddingVertical: 8, paddingHorizontal: 20 }}>
          <Text
            style={{
              fontSize: 13,
              fontWeight: "700",
              color: "black",
              textTransform: "uppercase",
            }}
          >
            {item.text}
          </Text>
        </View>
      );
    }

    if (item.type === "divider") {
      return <View style={{ height: 8, backgroundColor: colors.light }} />; // Section gap jaisa look
    }

    return (
      <TouchableOpacity
        activeOpacity={0.7}
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingVertical: 14,
          paddingHorizontal: 20,
          backgroundColor: colors.white,
        }}
      >
        {/* ✅ Left Section */}
        <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
          {item.icon && (
            <Image
              source={item.icon}
              style={{
                width: 24,
                height: 24,
                marginRight: 12,
                resizeMode: "contain",
              }}
            />
          )}

          {/* ✅ Title + Subtitle */}
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 16, fontWeight: "500", color: colors.black }}>{item.title}</Text>
            {item.subtitle && (
              <Text style={{ fontSize: 14, color: colors.text, marginTop: 2 }}>{item.subtitle}</Text>
            )}
          </View>
        </View>

        {/* ✅ Right Component / Arrow */}
        {item.rightComponent ? item.rightComponent : <CustomIcon name="arrow-right" size={20} color={colors.text} />}
      </TouchableOpacity>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      {/* ✅ App Header */}
      <View
        style={{
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
          backgroundColor: colors.white,
        }}
      >
        <AppHeader
          leftIcon={ICONS.backIcon}
          headingText="App Update Settings"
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

export default AppupdateScreen;
