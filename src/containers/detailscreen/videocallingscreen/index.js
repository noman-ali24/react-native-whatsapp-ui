import React from "react";
import { View, Text, TouchableOpacity, SafeAreaView, Image } from "react-native";
import CustomIcon from "../../../components/customicons";
import { colors } from "../../../constants";
import { useNavigation, useRoute } from "@react-navigation/native";

const VideoCallScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { user, duration } = route.params || {}; // ✅ ab user destructure kiya

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#000" }}>
      {/* Remote Video */}
      <View
        style={{
          flex: 1,
          backgroundColor: "#222",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#aaa", fontSize: 18 }}>Remote Video</Text>
      </View>

      {/* Top Info */}
      <View
        style={{
          position: "absolute",
          top: 40,
          left: 0,
          right: 0,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontSize: 20, fontWeight: "600" }}>
          {user?.name || "Unknown"}
        </Text>
        <Text style={{ color: "#ccc", fontSize: 14, marginTop: 4 }}>
          {duration || "00:00"}
        </Text>
      </View>

      {/* Profile Image (Top Right) */}
      <View
        style={{
          position: "absolute",
          top: 40,
          right: 20,
          width: 50,
          height: 50,
          borderRadius: 25,
          backgroundColor: colors.gray,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        
          <CustomIcon name="profileIcon" color={colors.white} size={22} />
        
      </View>

      {/* Local Video (Self Preview) */}
      <View
        style={{
          position: "absolute",
          bottom: 130,
          right: 20,
          width: 130,
          height: 200,
          borderRadius: 12,
          backgroundColor: "#333",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontSize: 12 }}>You</Text>
      </View>

      {/* Controls */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-evenly",
          alignItems: "center",
          paddingVertical: 14,
          marginHorizontal: 6,
          borderRadius: 16,
          backgroundColor: colors.gray,
          position: "absolute",
          bottom: 30,
          left: 10,
          right: 10,
        }}
      >
        <TouchableOpacity style={{ alignItems: "center" }}>
          <CustomIcon name="menusIcon" size={22} color={colors.white} />
        </TouchableOpacity>
        <TouchableOpacity style={{ alignItems: "center" }}>
          <CustomIcon name="videocallIcon" size={22} color={colors.white} />
        </TouchableOpacity>
        <TouchableOpacity style={{ alignItems: "center" }}>
          <CustomIcon name="soundIcon" size={22} color={colors.white} />
        </TouchableOpacity>
        <TouchableOpacity style={{ alignItems: "center" }}>
          <CustomIcon name="micIcon" size={22} color={colors.white} />
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            width: 60,
            height: 60,
            borderRadius: 30,
            backgroundColor: colors.danger,
            justifyContent: "center",
            alignItems: "center",
          }}
          onPress={() => navigation.goBack()}
        >
          <CustomIcon name="callsIcon" size={22} color={colors.white} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default VideoCallScreen;
