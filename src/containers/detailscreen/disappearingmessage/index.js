import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
  Image,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import AppHeader from "../../../components/customheader";
import { ICONS } from "../../../assets";
import { colors } from "../../../constants";

const DisappearingMessage = () => {
  const navigation = useNavigation();
  const [selectedOption, setSelectedOption] = useState("Off");

  const options = [
    { id: "0", header: "Message timer" },
    { id: "1", label: "Off" },
    { id: "2", label: "24 hours" },
    { id: "3", label: "7 days" },
    { id: "4", label: "90 days" },
  ];

  const renderItem = ({ item }) => {
    // If item is a header row
    if (item.header) {
      return (
        <View
          style={{
            paddingHorizontal: 15,
            paddingVertical: 10,
            backgroundColor: colors.white,
          }}
        >
          <Text style={{ fontSize: 14, fontWeight: "bold", color: colors.text }}>
            {item.header}
          </Text>
        </View>
      );
    }

    // Otherwise normal option row
    return (
      <View>
        <TouchableOpacity
          onPress={() => setSelectedOption(item.label)}
          style={{
            paddingVertical: 15,
            paddingHorizontal: 15,
            flexDirection: "row",
            alignItems: "center",
            marginHorizontal: 15,
          }}
        >
          {/* Circle indicator */}
          <View
            style={{
              width: 20,
              height: 20,
              borderRadius: 10,
              borderWidth: 1.5,
              borderColor: colors.primary,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {selectedOption === item.label && (
              <View
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 6,
                  backgroundColor: colors.primary,
                }}
              />
            )}
          </View>

          <Text style={{ fontSize: 16, color: colors.black, marginLeft: 15 }}>
            {item.label}
          </Text>
        </TouchableOpacity>

        {/* Show extra info text only for "90 days" */}
        {item.label === "90 days" && (
          <View style={{ paddingHorizontal: 15, marginBottom: 15 }}>
            <Text style={{ fontSize: 13, color: colors.text, marginTop: 5 }}>
              Update your default message timer in settings
            </Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
      {/* Header */}
      <View style={{ borderBottomWidth: 1, borderBottomColor: colors.border }}>
        <AppHeader
          leftIcon={ICONS.backIcon}
          headingText="Default message timer"
          onLeftIconPress={() => navigation.goBack()}
        />
      </View>

      {/* Icon */}
      <View style={{ justifyContent: "center", alignItems: "center", paddingVertical:20 }}>
        <Image
          source={ICONS.disapearingIcon}
          style={{
            width: 70,
            height: 70,
          }}
        />
      </View>

      {/* Subtitle */}
      <Text
  style={{
    marginHorizontal: 15,
    marginTop: 15,
    marginBottom: 5, // gap kam kar diya
    fontSize: 14,
    color: colors.text,
    fontWeight: "600",
  }}
>
  Make messages in this chat disappear
</Text>

<Text
  style={{
    marginHorizontal: 15,
    marginBottom: 8, // thoda gap rakha
    fontSize: 14,
    color: colors.text,
    fontWeight: "600",
  }}
>
  For your privacy and storage, new messages will disappear from this chat
  for everyone after the selected duration, except when kept. Anyone in
  this chat can change this setting.
</Text>

<Text
  style={{
    marginHorizontal: 15,
    marginTop: 0, // gap kam kar diya
    fontSize: 14,
    color: colors.link,
    fontWeight: "600",
  }}
>
  Learn more
</Text>

      <View
        style={{
marginTop: 10, // gap kam kar diya
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
        }}
      />

      {/* Options list */}
      <FlatList
        data={options}
        keyExtractor={(item, index) => item.id || index.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default DisappearingMessage;
