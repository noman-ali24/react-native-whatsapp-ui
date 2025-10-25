import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { colors } from "../../../constants";
import CustomIcon from "../../../components/customicons";
import AppHeader from "../../../components/customheader";
import { ICONS } from "../../../assets";

const CallDetailScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { callData } = route.params || {};
  

  if (!callData) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>No call data found</Text>
      </View>
    );
  }

  const renderCallItem = ({ item }) => (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 12,
      }}
    >
      <CustomIcon
        name={
          item.type === "missed"
            ? "missedcallIcon"
            : item.type === "incoming"
            ? "incomingcallIcon"
            : "outgoingcallIcon"
        }
        size={20}
        color={item.type === "missed" ? "red" : colors.primary}
      />
      <Text
        style={{
          marginLeft: 10,
          fontSize: 14,
          color: item.type === "missed" ? "red" : colors.black,
        }}
      >
        {item.type === "missed"
          ? "Missed"
          : item.type === "incoming"
          ? "Incoming"
          : "Outgoing"}{" "}
        • {item.time}
      </Text>
    </View>
  );

  // ✅ Buttons with navigation
  const actionButtons = [
    {
      icon: "chatIcon",
      text: "Messages",
      onPress: () =>
        navigation.navigate("ChatDetailScreen", {
          user: {
            profile: callData.Image,
            name: callData.name,
            lastSeen: callData.lastSeen,
            isOnline: callData.isOnline,
          },
          chatMessages: [], // default empty messages
        }),
    },
  {
  icon: "phoneIcon",
  text: "Voice Call",
  onPress: () =>
    navigation.navigate("CallingScreen", {
      user: {
        name: callData.name || "Unknown",
        phone: callData.number || "N/A",
        image: callData.Image, // optional, for profile image
      },
      type: "voice",
    }),
},

    {
      icon: "videocallIcon",
      text: "Video Call",
      onPress: () =>  navigation.navigate("VideoCallScreen", {
      user: {
        name: callData.name || "Unknown",
        phone: callData.number || "N/A",
        profile: callData.Image, // optional profile image
        isOnline: callData.isOnline,
        lastSeen: callData.lastSeen,
      },
      type: "video", // 👈 video call type
    }),
    },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      {/* Header */}
      <AppHeader
        leftIcon={ICONS.backIcon}
        onLeftIconPress={() => navigation.goBack()}
        headingText="Call info"
        secondRightIcon={ICONS.threedotIcon}
        isMenu={true}
        isShowMenuIcon={true}
      />

      {/* Profile Section */}
      
      <View style={{ alignItems: "center", paddingVertical: 25 }}>
        <TouchableOpacity 
              onPress={() =>
          navigation.navigate("ProfilePictureScreen", {
            profileImage:callData.Image
          })
        }
              >
        <Image
          source={callData.Image}
          style={{
            width: 100,
            height: 100,
            borderRadius: 50,
            marginBottom: 10,
          }}
        />
        </TouchableOpacity>
        <Text style={{ fontSize: 22, fontWeight: "600", color: colors.black }}>
          {callData.name}
        </Text>
        <Text style={{ fontSize: 14, color: "gray", marginTop: 4 }}>
          {callData.number || "031123454657787"}
        </Text>

        {/* Action Buttons */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-around",
            marginTop: 28,
            paddingHorizontal: 16,
            width: "100%",
          }}
        >
          {actionButtons.map((btn, index) => (
            <TouchableOpacity
              key={index}
              activeOpacity={0.8}
              onPress={btn.onPress} // 👈 navigation added
              style={{
                flex: 1,
                alignItems: "center",
                paddingVertical: 14,
                marginHorizontal: 6,
                borderRadius: 16,
                backgroundColor: "#f5f5f5",
              }}
            >
              <View
                style={{
                  height: 44,
                  width: 44,
                  borderRadius: 22,
                  backgroundColor: colors.primary,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <CustomIcon name={btn.icon} size={22} color="#fff" />
              </View>
              <Text style={{ marginTop: 8, fontWeight: "600" }}>
                {btn.text}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Divider */}
      <View
        style={{
          height: 8,
          backgroundColor: "#f2f2f2",
          width: "100%",
        }}
      />

      {/* Call History Section */}
      <FlatList
        data={
          callData.history?.length
            ? callData.history
            : [{ id: 1, type: callData.type, time: callData.time }]
        }
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
        renderItem={renderCallItem}
        contentContainerStyle={{ paddingHorizontal: 20, paddingVertical: 10 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 20, color: "gray" }}>
            No call history found
          </Text>
        }
      />
    </View>
  );
};

export default CallDetailScreen;
