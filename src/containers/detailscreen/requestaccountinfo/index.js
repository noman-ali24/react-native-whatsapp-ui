import React, { useState } from "react";
import { View, Text, TouchableOpacity, Switch, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AppHeader from "../../../components/customheader";
import { ICONS } from "../../../assets";
import CustomIcon from "../../../components/customicons";
import { colors } from "../../../constants";

const RequestAccountInfoScreen = () => {
  const navigation = useNavigation();
  const [autoReportAccount, setAutoReportAccount] = useState(false);
  const [autoReportChannels, setAutoReportChannels] = useState(false);

  // ✅ Data array
  const data = [
    { type: "section", title: "Account information" },
    {
      type: "item",
      icon: "requestIcon",
      title: "Request account report",
      desc: "Create a report of your WhatsApp account information and settings, which you can access or port to another app. This report does not include your messages.",
    },
    {
      type: "switch",
      icon: "reprtintoIcon",
      title: "Create reports automatically",
      desc: "A new report will be created every month.",
      value: autoReportAccount,
      onChange: setAutoReportAccount,
    },
    { type: "divider" },
    { type: "section", title: "Channels activity" },
    {
      type: "item",
      icon: "requestIcon",
      title: "Request channels report",
      desc: "Create a report of your channel updates and information, which you can access or port to another app.",
    },
    {
      type: "switch",
      icon: "reprtintoIcon",
      title: "Create reports automatically",
      desc: "A new report will be created every month.",
      value: autoReportChannels,
      onChange: setAutoReportChannels,
    },
  ];

  // ✅ Safe render function
  const renderItem = ({ item }) => {
    if (item.type === "section") {
      return (
        <View style={{ paddingHorizontal: 20, paddingVertical: 15 }}>
          <Text style={{ fontWeight: "600", fontSize: 17, color: colors.black }}>
            {item.title || ""}
          </Text>
        </View>
      );
    }

    if (item.type === "item") {
      return (
        <TouchableOpacity
          activeOpacity={0.7}
          style={{
            flexDirection: "row",
            alignItems: "flex-start",
            paddingHorizontal: 20,
            paddingVertical: 10,
          }}
        >
          <CustomIcon name={item.icon} size={22} style={{ marginTop: 4 }} />
          <View style={{ flex: 1, marginLeft: 20 }}>
            <Text
              style={{
                fontSize: 16,
                fontWeight: "500",
                color: colors.black,
                marginBottom: 4,
              }}
            >
              {item.title || ""}
            </Text>
            <Text style={{ fontSize: 14, color: colors.black, lineHeight: 18 }}>
              {item.desc ? item.desc + " " : ""}
              <Text style={{ color: colors.link }}>Learn more</Text>
            </Text>
          </View>
        </TouchableOpacity>
      );
    }

    if (item.type === "switch") {
      return (
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 20,
            paddingVertical: 10,
          }}
        >
          <CustomIcon name={item.icon} size={22} style={{ marginTop: 4 }} />
          <View style={{ flex: 1, marginLeft: 20 }}>
            <Text
              style={{
                fontSize: 16,
                fontWeight: "500",
                color: colors.black,
                marginBottom: 4,
              }}
            >
              {item.title || ""}
            </Text>
            <Text style={{ fontSize: 14, color: colors.text, lineHeight: 18 }}>
              {item.desc ? item.desc + " " : ""}
              <Text style={{ color: colors.black }}>Learn more</Text>
            </Text>
          </View>
          <Switch
            value={item.value}
            onValueChange={item.onChange}
            trackColor={{ false: colors.borderLight, true: colors.primary }}
            thumbColor={item.value ? colors.primary : colors.light}
            style={{ transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }] }}
          />
        </View>
      );
    }

    if (item.type === "divider") {
      return (
        <View
          style={{
            height: 1,
            backgroundColor: colors.border,
            marginHorizontal: 20,
            marginVertical: 5,
          }}
        />
      );
    }

    return null; // ✅ Safe fallback
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <AppHeader
        leftIcon={ICONS.backIcon}
        headingText="Request account info"
        onLeftIconPress={() => navigation.goBack()}
      />

      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(_, index) => index.toString()}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default RequestAccountInfoScreen;
