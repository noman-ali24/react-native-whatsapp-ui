import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Header from "../../../components/customheader";
import { colors } from "../../../constants";
import { ICONS } from "../../../assets";
import CustomIcon from "../../../components/customicons";
import { FlatList } from "react-native-gesture-handler";
import AppHeader from "../../../components/customheader";

const items = [
  { title: "Security notification", icon: "securityIcon", screen: "SecurityNotificationScreen" },
  { title: "Passkeys", icon: "passkeysIcon", screen: "PasskeysScreen" },
  { title: "Email address", icon: "emailIcon", screen: "EmailScreen" },
  { title: "Two step verification", icon: "twostepIcon", screen: "TwoStepScreen" },
  { title: "Change Number", icon: "changeIcon", screen: "ChangenumberScreen" },
  { title: "Request account info", icon: "requestIcon", screen: "RequestAccountInfoScreen" },
  { title: "Remove account", icon: "removeIcon", screen: "RemoveAccountScreen" },
  { title: "Delete account", icon: "deleteIcon", screen: "DeleteAccountScreen" },
];

const Account = () => {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
       <AppHeader
  leftIcon={ICONS.backIcon}
  onLeftIconPress={() => navigation.goBack()} 
  headingText="Account"
  rightIcon={ICONS.threedotIcon}
  onRightIconPress={() => console.log("3-dot pressed")}
/>
      <FlatList
        data={items}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingVertical: 10,
              paddingHorizontal: 15,
              backgroundColor: colors.white,
            }}
            activeOpacity={0.6}
            onPress={() => navigation.navigate(item.screen)}
          >
            {/* Icon Container */}
            <View
              style={{
                width: 40,
                height: 40,
                justifyContent: "center",
                alignItems: "center",
                marginRight: 15,
                borderRadius: 20,
              }}
            >
              <CustomIcon name={item.icon} size={20} color={colors.black} />
            </View>

            {/* Text Container */}
            <View style={{ flexDirection: "column", flex: 1 }}>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "500",
                  color: colors.black,
                }}
              >
                {item.title}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default Account;
