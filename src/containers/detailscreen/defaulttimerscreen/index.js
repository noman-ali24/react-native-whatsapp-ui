import React, { useState } from "react";
import { View, Text, TouchableOpacity, SafeAreaView, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AppHeader from "../../../components/customheader";
import { ICONS } from "../../../assets";
import { colors } from "../../../constants";

const DefaulttimerScreen = () => {
  const navigation = useNavigation();
  const [selectedOption, setSelectedOption] = useState("24 hours");

  const options = [
    { id: "1", label: "24 hours" },
    { id: "2", label: "7 days" },
    { id: "3", label: "90 days" },
    { id: "4", label: "Off" },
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
      {item.label === "Off" && (
        <View style={{ paddingHorizontal: 15, marginBottom: 15 }}>
          <Text style={{ fontSize: 13, color: colors.text, marginTop: 5 }}>
            This does not affect your existing chats. Apply this message timer to existing chats.
          </Text>
          <TouchableOpacity>
            <Text style={{ fontSize: 14, color: colors.link, marginTop: 5 }}>
              Learn more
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

export default DefaulttimerScreen;
