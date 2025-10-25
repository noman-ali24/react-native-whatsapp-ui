import React, { useState, useRef } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Image,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { ICONS } from "../../../assets";
import CustomIcon from "../../../components/customicons";
import AppHeader from "../../../components/customheader";
import { colors } from "../../../constants";
import CustomSearchInput from "../../../components/customTextfield";
import { Menu, Provider } from "react-native-paper";

const ChatDetailScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { user, chatMessages } = route.params || {};

  const [messages, setMessages] = useState(chatMessages || []);
  const [input, setInput] = useState("");
  const flatListRef = useRef(null);

  // ✅ Menu visibility state
  const [menuVisible, setMenuVisible] = useState(false);

  const handleSend = () => {
    if (input.trim().length === 0) return;
    setMessages(prev => [
      ...prev,
      { id: Date.now().toString(), text: input, sender: "me" },
    ]);
    setInput("");
  };

  const menuItems = [
{
  title: "View contact",
  icon: ICONS.contactveiwIcon,
  onPress: () =>
    navigation.navigate("ProfileInfoScreen", {
      user: {
        profile: user.profile,  // URI ya require
        name: user.name,
        phone: user.phone,
        isOnline: user.isOnline,
        lastSeen: user.lastSeen,
        about: user.about,
      },
    }),
},
    { title: "Search", icon: ICONS.searchIcon, onPress: () => navigation.navigate("CreateCommunityScreen") },
    { title: "New group", icon: ICONS.newgroupIcon, onPress: () => navigation.navigate("Newgroup") },
    { title: "Media, links and docs", icon: ICONS.listIcon, onPress: () => navigation.navigate("Linkeddevices") },
    { title: "Mute notification", icon: ICONS.mutenotificationIcon, onPress: () => navigation.navigate("Starred") },
    { title: "Disappearing message", icon: ICONS.reprtintoIcon, onPress: () => navigation.navigate("DisappearingMessage") },
    { title: "Chat theme", icon: ICONS.chatthemeIcon, onPress: () => navigation.navigate("") },
  ];

  
  const renderMessage = ({ item }) => (
    <View
      style={{
        alignSelf: item.sender === "me" ? "flex-end" : "flex-start",
        backgroundColor: item.sender === "me" ? colors.primary : colors.lightGray,
        borderRadius: 18,
        paddingHorizontal: 14,
        paddingVertical: 8,
        marginVertical: 4,
        marginHorizontal: 10,
        maxWidth: "75%",
      }}
    >
      <Text style={{ color: item.sender === "me" ? "#fff" : "#000" }}>
        {item.text}
      </Text>
    </View>
  );

  return (
    <Provider>
      <KeyboardAvoidingView
        style={{ flex: 1, backgroundColor: colors.white }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        {/* Header */}
        <View style={{ borderBottomWidth: 1, borderBottomColor: "#ddd" }}>
          <TouchableOpacity 
          onPress={() =>
    navigation.navigate("ProfileInfoScreen", {
      user: {
        profile: user.profile,
        name: user.name,
        phone: user.phone,
        isOnline: user.isOnline,
        lastSeen: user.lastSeen,
        about: user.about,
      },
    })
  }
          >
          <AppHeader
            leftIcon={ICONS.backIcon}
            onLeftIconPress={() => navigation.goBack()}
            chatHeaderData={{
              Icon: user?.profile, // Image source
              name: user?.name || "Unknown",
              lastSeen: user?.isOnline
                ? "online"
                : user?.lastSeen
                ? `last seen ${user.lastSeen}`
                : "",
            }}
            rightIcon={ICONS.callIcon}
            thirdRightIcon={ICONS.videocallIcon}
  onThirdRightIconPress={() => {
  navigation.navigate("VideoCallScreen", {
    user: {
      name: user?.name || "Unknown",
      profile: user?.profile,
      isOnline: user?.isOnline,
      lastSeen: user?.lastSeen,
    },
    duration: "00:00", // optional
  });
}}

            secondRightIcon={ICONS.threedotIcon}
            onRightIconPress={() => {
  navigation.navigate("CallingScreen", {
    user: user, // yahan se user bhejna zaroori hai
    type: "voice",
  });
}}
            isMenu={true}
            menuContent={menuItems}
            isShowMenuIcon={true}
          />
          </TouchableOpacity>
        </View>

        {/* Messages */}
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          inverted
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingVertical: 10 }}
        />

        {/* Input Bar */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            padding: 10,
            // borderTopWidth: 1,
            // borderTopColor: "#eee",
          }}
        >
          <CustomSearchInput
            flex={true}
            value={input}
            onChangeText={setInput}
            firstIcon={ICONS.inputemojiIcon}
            placeholder="Type a message"
            endIcon={ICONS.attachmentIcon}
            secondEndIcon={ICONS.profileIcon}
            containerColor={colors.container}
            br={30}
          />

          <TouchableOpacity
            onPress={() => {
              if (input.length === 0) {
                console.log("Mic pressed");
              } else {
                handleSend();
              }
            }}
            style={{
              backgroundColor: colors.primary,
              width: 45,
              height: 45,
              borderRadius: 25,
              justifyContent: "center",
              alignItems: "center",
              marginLeft: 5,
            }}
          >
            <CustomIcon name={input.length === 0 ? "micIcon" : "sendIcon"} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </Provider>
  );
};

export default ChatDetailScreen;
