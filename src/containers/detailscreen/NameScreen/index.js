import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import AppHeader from "../../../components/customheader";
import { ICONS } from "../../../assets";
import CustomIcon from "../../../components/customicons";
import CustomButton from "../../../components/custombutton"; // <-- aapka custom button
import { colors } from "../../../constants";
import { Colors } from "react-native/Libraries/NewAppScreen";

const NameScreen = () => {
  const navigation = useNavigation();
  const [userName, setUserName] = useState("Muhammad Noman Ali");
  const maxCharacterLimit = 25;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
      {/* Header */}
      <View style={{
              borderBottomWidth: 1,
              borderBottomColor:colors.border

      }}>

      <AppHeader
        leftIcon={ICONS.backIcon}
        onLeftIconPress={() => navigation.goBack()}
        headingText="Name"
      />
</View>
      <KeyboardAvoidingView
        style={{ flex: 1, paddingHorizontal: 20, paddingTop: 30 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* Top Content */}
        <View style={{ flex: 1 }}>
          {/* Input Box with label inside border */}
          <View
            style={{
              borderWidth: 1.5,
              borderColor: colors.success,
              borderRadius: 10,
              paddingHorizontal: 12,
              paddingVertical: 8,
              marginBottom: 6,
            }}
          >
            {/* Floating Label */}
            <Text
              style={{
                fontSize: 12,
                color: colors.text,
                position: "absolute",
                top: -10,
                left: 14,
                backgroundColor: colors.white,
                paddingHorizontal: 4,
              }}
            >
              Your name
            </Text>

            {/* Input + Emoji */}
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <TextInput
                style={{
                  flex: 1,
                  fontSize: 18,
                  color: colors.black,
                  paddingVertical: 6,
                }}
                placeholder="Type your name"
                placeholderTextColor={colors.text}
                value={userName}
                onChangeText={setUserName}
                maxLength={maxCharacterLimit}
                autoFocus
              />
              <TouchableOpacity>
                <CustomIcon name="inputemojiIcon" size={22} color={colors.text} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Character Counter */}
          <Text
            style={{
              fontSize: 13,
              color: colors.text,
              textAlign: "right",
              marginBottom: 20,
            }}
          >
            {userName.length}/{maxCharacterLimit}
          </Text>

          {/* Description */}
          <Text
            style={{
              fontSize: 13,
              color: colors.text,
              lineHeight: 18,
            }}
          >
            People will see this name if you interact with them and they don’t
            have you saved as a contact.
          </Text>
        </View>

        {/* Bottom Save Button */}
        <View style={{padding:20}}>
        
          <CustomButton title="Save" fullWidth={true} />
          </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default NameScreen;
