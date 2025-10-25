import React, { useState } from "react";
import { View, Text, FlatList, Switch, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AppHeader from "../../../components/customheader";
import { ICONS } from "../../../assets";
import { colors } from "../../../constants";

const PrivacyScreen = () => {
  const navigation = useNavigation();
  const [readReceipts, setReadReceipts] = useState(true);
  const [pressedItem, setPressedItem] = useState(null);

  const data = [
    { id: "1", type: "item", title: "Last seen & online", subtitle: "Everyone", screen: "LastSeenScreen" },
    { id: "2", type: "item", title: "Profile photo", subtitle: "Everyone", screen: "ProfilePhotoScreen" },
    { id: "3", type: "item", title: "About", subtitle: "Everyone", screen: "AboutPrivacyScreen" },
    { id: "4", type: "item", title: "Status", subtitle: "My contacts", screen: "StatusPrivacyScreen" },
    { id: "5", type: "toggle", title: "Read receipts",
      subtitle: "If turned off, you won’t send or receive read receipts. Read receipts are always sent for group chats.",
    },
    { id: "6", type: "item", title: "Disappearing messages", 
      subtitle: "Default messages timer",
      subtitle1: "Start new chat with disappearing messages set to your timer",
      screen:"DefaulttimerScreen"
      
    },
    { id: "7", type: "item", title: "Groups", subtitle: "Everyone", screen: "GroupPrivacyScreen" },
    { id: "8", type: "item", title: "Blocked contacts", subtitle: "0", screen: "BlockedContactsScreen" },
    { id: "9", type: "item", title: "Live location", subtitle: "None", screen: "LiveLocationScreen" },
    { id: "10", type: "item", title: "Calls", subtitle: "Silence unknown callers off", screen: "CallPrivacyScreen" },
    { id: "11", type: "item", title: "Fingerprint lock", subtitle: "Disabled", screen: "FingerprintScreen" },
  ];

  const renderItem = ({ item }) => {
    if (item.type === "item") {
      return (
        
        <TouchableOpacity
          style={{
            paddingVertical: 15,
            paddingHorizontal: 20,
            backgroundColor: pressedItem === item.id ? colors.light : colors.white,
            borderBottomWidth: item.id === "6" ? 1 : 0,
            borderBottomColor: item.id === "6" ? colors.clay : "transparent",
          }}
          activeOpacity={1}
          onPressIn={() => setPressedItem(item.id)}
          onPressOut={() => setPressedItem(null)}
          onPress={() => item.screen ? navigation.navigate(item.screen) : null}
        >
          <Text style={{ fontSize: 16, fontWeight: "500", color: colors.black }}>
            {item.title}
          </Text>
          {item.subtitle && (
            <Text style={{ fontSize: 14, color: colors.text, marginTop: 4, flexWrap: "wrap" }}>
              {item.subtitle}
            </Text>
          )}
          {item.subtitle1 && (
            <Text style={{ fontSize: 12, color: colors.text, marginTop: 2, flexWrap: "wrap" }}>
              {item.subtitle1}
            </Text>
          )}
        </TouchableOpacity>
      );
    }

    if (item.type === "toggle") {
      return (
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingVertical: 15,
            paddingHorizontal: 20,
            backgroundColor: colors.white,
            borderBottomWidth: 1,
            borderBottomColor: colors.clay,
          }}
        >
          <View style={{ flex: 1, marginRight: 10 }}>
            <Text style={{ fontSize: 16, fontWeight: "500", color: colors.black }}>
              {item.title}
            </Text>
            <Text style={{ fontSize: 14, color: colors.text, marginTop: 4, flexWrap: "wrap" }}>
              {item.subtitle}
            </Text>
          </View>

          <Switch
            value={readReceipts}
            onValueChange={setReadReceipts}
            trackColor={{ false: colors.borderLight, true: colors.primary }}
            thumbColor={readReceipts ? colors.primary : colors.light}
            style={{ transform: [{ scaleX: 1.5 }, { scaleY: 1.5 }] }}
          />
        </View>
      );
    }

    return null;
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <AppHeader
        leftIcon={ICONS.backIcon}
        onLeftIconPress={() => navigation.goBack()}
        headingText="Privacy"
      />


      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
         ListHeaderComponent={
    <Text style={{ margin: 15, fontSize: 14, color: colors.text, fontWeight: "600" }}>
      Who can see my personal info
    </Text>
  }
      />
    </View>
  );
};

export default PrivacyScreen;
