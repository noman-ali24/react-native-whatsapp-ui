import React, { useState } from "react";
import { View, Text, Switch, FlatList, TouchableOpacity, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AppHeader from "../../../components/customheader";
import { ICONS } from "../../../assets";
import { colors } from "../../../constants";
import CustomIcon from "../../../components/customicons";

const AccessibiltyScreen = () => {
  const navigation = useNavigation();
  const [enterIsSend, setEnterIsSend] = useState(false);

  const settingsData = [
    {
      type: "item",
      title: "Increase contrast",
      subtitle:
        "Darken key color to make thing easier to see while in a light mode",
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
    {
      type: "item",
      title: "Animation",
      subtitle: "Choose whether Sticker and GIFs move automatically",
      icon: ICONS.chatThemeIcon,
    },
  ];

  const renderItem = ({ item }) => {
    if (item.type === "header") {
      return (
        <Text
          style={{
            fontSize: 13,
            fontWeight: "600",
            color: colors.text,
            paddingHorizontal: 20,
            paddingVertical: 8,
            textTransform: "uppercase",
          }}
        >
          {item.text}
        </Text>
      );
    }

    if (item.type === "divider") {
      return <View style={{ height: 1, backgroundColor: colors.light }} />;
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
        {/* ✅ Left Section (No extra space if icon not present) */}
        <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
          {item.icon && (
            <Image
              source={item.icon}
              style={{
                width: 24,
                height: 24,
                marginRight: 12, // Sirf tab space jab icon ho
                resizeMode: "contain",
              }}
            />
          )}

          {/* ✅ Title + Subtitle */}
          <View style={{ flex: 1, justifyContent: "center" }}>
            <Text style={{ fontSize: 18, color: colors.black }}>{item.title}</Text>
            {item.subtitle && (
              <Text style={{ fontSize: 17, color: colors.text }}>{item.subtitle}</Text>
            )}
          </View>
        </View>

        {/* ✅ Right Component / Arrow */}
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
          headingText="Accessibilty"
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

export default AccessibiltyScreen;
