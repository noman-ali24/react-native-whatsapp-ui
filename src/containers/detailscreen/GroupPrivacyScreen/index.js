import React, { useState } from "react";
import { View, Text, TouchableOpacity, SafeAreaView, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AppHeader from "../../../components/customheader";
import { ICONS } from "../../../assets";
import { colors } from "../../../constants";

const GroupPrivacyScreen = () => {
  const navigation = useNavigation();
  const [selectedOption, setSelectedOption] = useState("Everyone");

  const options = [
    { id: "1", label: "Everyone" },
    { id: "2", label: "My Contacts" },
    { id: "3", label: "My Contacts except" },
  ];

  const renderItem = ({ item }) => (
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

      {/* Show extra info text only for "Off" */}
      {item.label === "My Contacts except" && (
        <View style={{ paddingHorizontal: 15, marginBottom: 15 }}>
          <Text style={{ fontSize: 13, color: colors.text, marginTop: 5 }}>
Admins who can't add you to a group will have the option of inviting you privately instead
          </Text>
          <TouchableOpacity>
            <Text style={{ fontSize: 14, color: colors.text, marginTop: 5 }}>
THis setting doesn't apply to community announcements groups. If you're added to a community
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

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

      {/* Subtitle */}
      <Text
        style={{
          margin: 15,
          fontSize: 14,
          color: colors.text,
          fontWeight: "600",
        }}
      >
        Choose the default message timer for new chats
      </Text>

      {/* Options list */}
      <FlatList
        data={options}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default GroupPrivacyScreen;
