// ProfilePictureScreen.js
import React from "react";
import { View, Image, SafeAreaView, StatusBar } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import AppHeader from "../../../components/customheader";
import { ICONS } from "../../../assets";
import { colors } from "../../../constants";

const ProfilePictureScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { profileImage } = route.params; // Image passed from ProfileScreen

  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <StatusBar barStyle="light-content" />
      
      {/* Fixed Top Header */}
      <SafeAreaView>
        <AppHeader
          leftIcon={ICONS.backIcon}
          onLeftIconPress={() => navigation.goBack()}
          headingText="Profile picture"
          containerStyle={{ backgroundColor: "black" }}
          headingStyle={{ color: "white" }}
        />
      </SafeAreaView>

      {/* Fullscreen Image */}
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Image
          source={profileImage}
          style={{ width: "100%", height: "80%", resizeMode: "contain" }}
        />
      </View>
    </View>
  );
};

export default ProfilePictureScreen;
