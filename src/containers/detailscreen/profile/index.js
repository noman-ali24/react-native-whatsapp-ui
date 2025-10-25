import React, { useState, useRef } from "react";
import { View, Text, Image, TouchableOpacity, FlatList, Modal, Animated, Dimensions } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { ICONS, IMAGES } from "../../../assets";
import { colors } from "../../../constants";
import AppHeader from "../../../components/customheader";
import CustomIcon from "../../../components/customicons";

const ProfileScreen = () => {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const slideAnim = useRef(new Animated.Value(Dimensions.get("window").height)).current;

  const profileItems = [
    { id: "1", title: "Name", subtitle: "Muhammad Noman Ali", icon: ICONS.userIcon, onPress: () => navigation.navigate("NameScreen") },
    { id: "2", title: "About", subtitle: "Hey there! I am using WhatsApp.", icon: ICONS.infoIcon, onPress: () => navigation.navigate("AboutScreen") },
    { id: "3", title: "Phone", subtitle: "031123455", icon: ICONS.phoneIcon, onPress: () => navigation.navigate("ChangenumberScreen") },
    { id: "4", title: "Links", subtitle: "Add link", icon: ICONS.linkIcon, onPress: () => console.log("Edit Link") },
  ];

  const renderItem = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.6}
      onPress={item.onPress}
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 15,
        borderBottomWidth: 0.5,
        borderBottomColor: colors.border,
        paddingHorizontal: 20,
      }}
    >
      <Image source={item.icon} style={{ width: 22, height: 22, marginRight: 15 }} />
      <View>
        <Text style={{ fontSize: 16, fontWeight: "500", color: colors.black }}>{item.title}</Text>
        <Text style={{ fontSize: 14, color: colors.text }}>{item.subtitle}</Text>
      </View>
    </TouchableOpacity>
  );

  const openModal = () => {
    setModalVisible(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const closeModal = () => {
    Animated.timing(slideAnim, {
      toValue: Dimensions.get("window").height,
      duration: 300,
      useNativeDriver: true,
    }).start(() => setModalVisible(false));
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <View style={{ borderBottomWidth: 1, borderBottomColor: colors.border }}>
        <AppHeader
          leftIcon={ICONS.backIcon}
          onLeftIconPress={() => navigation.goBack()}
          headingText="Profile"
        />
      </View>

      {/* Profile Picture Section */}
      <View style={{ alignItems: "center", marginTop: 30, marginBottom: 20 }}>
        <TouchableOpacity onPress={() => navigation.navigate("ProfilePictureScreen", { profileImage: IMAGES.profile1Icon })}>
          <Image source={IMAGES.profile1Icon} style={{ width: 150, height: 150, borderRadius: 100 }} />
        </TouchableOpacity>

        <TouchableOpacity onPress={openModal}>
          <Text style={{ fontSize: 20, fontWeight: "600", marginTop: 30, color: colors.primary }}>Edit</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={profileItems}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />

      {/* Bottom Sheet Modal */}
      <Modal transparent visible={modalVisible} animationType="none">
        <TouchableOpacity
          style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.5)" }}
          activeOpacity={1}
          onPress={closeModal}
        />
        <Animated.View
          style={{
            position: "absolute",
            bottom: 0,
            width: "100%",
            backgroundColor: "#fff",
            padding: 20,
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            transform: [{ translateY: slideAnim }],
          }}
        >

          <AppHeader 
          leftIcon={ICONS.crossIcon}
          headingText={"profile photo"}
          secondRightIcon={ICONS.deleteIcon}
          />

          <TouchableOpacity
            style={{ flexDirection: "row", alignItems: "center", paddingVertical: 15 }}
            onPress={() => {
              closeModal();
              navigation.navigate("ProfilePictureScreen", { profileImage: IMAGES.profile1Icon });
            }}
          >
            <CustomIcon name="avatorIcon"/>

            <Text style={{ fontSize: 16, color: colors.black,marginLeft:10 }}>Camera</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{ flexDirection: "row", alignItems: "center", paddingVertical: 15 }}
            onPress={() => {
              closeModal();
              navigation.navigate("NameScreen");
            }}
          >
            <CustomIcon name="avatorIcon"/>

            <Text style={{ fontSize: 16, color: colors.black, marginLeft:10 }}>Gallery</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{ flexDirection: "row", alignItems: "center", paddingVertical: 15 }}
            onPress={closeModal}
          >
            <CustomIcon name="avatorIcon"/>

            <Text style={{ fontSize: 16, color: colors.black,marginLeft:10 }}>Avatar</Text>
          </TouchableOpacity>
           <TouchableOpacity
            onPress={closeModal}
            style={{ flexDirection: "row", alignItems: "center", paddingVertical: 15 }}

          >
            <CustomIcon name="avatorIcon"/>
            <Text style={{ fontSize: 16, color: colors.black,marginLeft:10 }}>Ai images</Text>
          </TouchableOpacity>
        </Animated.View>
      </Modal>
    </View>
  );
};

export default ProfileScreen;
