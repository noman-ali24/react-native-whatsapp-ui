import React, { useState } from "react";
import { View, Text, TouchableOpacity, SafeAreaView, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AppHeader from "../../../components/customheader";
import { ICONS } from "../../../assets";
import { colors } from "../../../constants";

const LastSeenScreen = () => {
  const navigation = useNavigation();
  const [selectedOption, setSelectedOption] = useState("Everyone");

  const options = [
    { id: "1", label: "Everyone" },
    { id: "2", label: "My Contacts" },
    { id: "3", label: "My Contacts except" },
    { id: "4", label: "Nobody" },
    { type: "divider" },
    { id: "5", header: "Who can see when you're online" },
    { id: "6", label: "Everyone" },
    { id: "7", label: "Same as last seen" },
  ];

  const renderItem = ({ item }) => {
    // Divider
    if (item.type === "divider") {
      return <View style={{ height: 1, backgroundColor: colors.borderLight, width: "100%" }} />;
    }

    // Header text
    if (item.header) {
      return (
        <Text
          style={{
            marginVertical: 10,
            fontSize: 14,
            color: colors.text,
            fontWeight: "600",
            marginHorizontal: 15,
          }}
        >
          {item.header}
        </Text>
      );
    }

    // Default: label items with circle
    return (
      <TouchableOpacity
        onPress={() => setSelectedOption(item.label)}
        style={{
          paddingVertical: 15,
          paddingHorizontal: 15,
          flexDirection: "row",
          alignItems: "center",
          marginHorizontal: 15, // Only for items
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
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
        <View 
        style={{
            
            borderBottomWidth: 1,
            borderColor: colors.border,
        }}
        >
      <AppHeader
        leftIcon={ICONS.backIcon}
        headingText="Last Seen & Online"
        onLeftIconPress={() => navigation.goBack()}
      />
</View>
      <Text
        style={{
          margin: 15,
          fontSize: 14,
          color: colors.text,
          fontWeight: "600",
        }}
      >
        Who can see your last seen
      </Text>

      <FlatList
        data={options}
        keyExtractor={(item) => item.id || Math.random().toString()} // divider may not have id
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }} // no horizontal margin here
      />
    </SafeAreaView>
  );
};

export default LastSeenScreen;
