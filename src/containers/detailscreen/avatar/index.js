import React from "react";
import { View, Text, TouchableOpacity, Image, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { ICONS } from "../../../assets";
import AppHeader from "../../../components/customheader";
import CustomIcon from "../../../components/customicons";
import { colors } from "../../../constants";
import CustomButton from "../../../components/custombutton";

const AvatarScreen = () => {
  const navigation = useNavigation();

  const options = [
    // {
    //   id: "1",
    //   title: "Create your avatar",
    //   desc: "Set up your personalized avatar and share it with friends.",
    //   icon: "adduserIcon",
    //   onPress: () => console.log("Create Avatar pressed"),
    // },
    // {
    //   id: "2",
    //   title: "Edit avatar",
    //   desc: "Change how your avatar looks.",
    //   icon: "editIcon",
    //   onPress: () => console.log("Edit Avatar pressed"),
    // },
    // {
    //   id: "3",
    //   title: "Browse stickers",
    //   desc: "See all your avatar stickers.",
    //   icon: "stickerIcon",
    //   onPress: () => console.log("Browse Stickers pressed"),
    // },
    // {
    //   id: "4",
    //   title: "Delete avatar",
    //   desc: "Remove your avatar and stickers.",
    //   icon: "deleteIcon",
    //   onPress: () => console.log("Delete Avatar pressed"),
    // },
  ];

  const renderItem = ({ item }) => (
    <></>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.light }}>
      {/* ✅ Header */}
      <View
        style={{
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
          backgroundColor: colors.white,
        }}
      >
      <AppHeader
        leftIcon={ICONS.backIcon}
        headingText="Avatar"
        onLeftIconPress={() => navigation.goBack()}
      />
</View>
      {/* ✅ Avatar Preview */}
      <View
        style={{
          alignItems: "center",
          justifyContent: "center",
          paddingVertical: 30,
        }}
      >
        <Image
          source={ICONS.avator1Icon} // ✅ apna placeholder icon lagao
          style={{
            width: 160,
            height: 160,
            borderRadius: 60,
            marginBottom: 15,
          }}
        />
        <Text style={{ fontSize: 14, color: colors.text }}>
            Say more with Avatars now on WhatsApp 
        </Text>
        <View
        style={{
            width:"100%",
            marginTop:20,
            padding:20
        }}
      >
        <CustomButton title={"Create your Avatar"} />
      </View>
      </View>
      <TouchableOpacity
  activeOpacity={0.6}
  style={{ marginLeft: 30 }}
  onPress={() => console.log("Learn more clicked")}
>
  <Text
    style={{
      color: colors.link,
      fontWeight: "600",
      fontSize: 14,
    }}
  >
    Learn more
  </Text>
</TouchableOpacity>

      {/* ✅ Options List */}
      <FlatList
        data={options}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={() => (
          <View
            style={{
              height: 1,
              backgroundColor: colors.borderLight,
              marginHorizontal: 20,
            }}
          />
        )}
      /> 
    </View>
  );
};

export default AvatarScreen;
