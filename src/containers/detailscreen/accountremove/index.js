import React from "react";
import { View, Text, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AppHeader from "../../../components/customheader";
import { ICONS } from "../../../assets";
import CustomIcon from "../../../components/customicons";
import { colors } from "../../../constants";
import CustomButton from "../../../components/custombutton";

const RemoveAccountScreen = () => {
  const navigation = useNavigation();

  const warningData = [
    "The account will be removed only from this device",
    "If you have linked devices, the account will be removed in 14 days",
    "Your WhatsApp groups and channels will not be affected",
    "You will lose any messages or other data that aren’t backed up",
  ];

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <AppHeader
        leftIcon={ICONS.backIcon}
        headingText={"Remove account"}
        isMenu={false}
        onLeftIconPress={() => navigation.goBack()}
      />

      <FlatList
        data={warningData}
        keyExtractor={(item, index) => index.toString()}
        ListHeaderComponent={
          <View style={{ padding: 20 }}>
            {/* Warning Section */}
            <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 15 }}>
              <CustomIcon name="warningIcon" size={18} />
              <Text style={{ fontWeight: "700", fontSize: 15, marginLeft: 12 }}>
                If you remove this account:
              </Text>
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <View style={{ marginLeft: 20, paddingHorizontal: 30, marginBottom: 10 }}>
            <Text style={{ fontSize: 14, color: colors.text }}>• {item}</Text>
          </View>
        )}
        ListFooterComponent={
          <View style={{ padding: 20 }}>
            {/* ✅ Last Backup Section */}
            <View style={{ flexDirection: "row", alignItems: "flex-start", marginBottom: 15 }}>
              <CustomIcon name="cloudIcon" size={18} />
              <View style={{ marginLeft: 20 }}>
                <Text style={{ fontWeight: "700", fontSize: 15, marginBottom: 4 }}>
                  Last Backup
                </Text>
                <Text style={{ fontSize: 13, color: colors.text }}>Last Backup: 8:27 am</Text>
                <Text style={{ fontSize: 13, color: colors.text, marginBottom: 8 }}>
                  Size: 1.1 GB
                </Text>

                <CustomButton title={"Go to chats backup"} fontSize={14} fullWidth={false} />
              </View>
            </View>

            {/* Divider */}
            <View style={{ height: 1, backgroundColor: colors.border, marginVertical: 15 }} />

            {/* Remove Account Section */}
            <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 10 }}>
              <CustomIcon name="removeIcon" size={22} style={{ marginRight: 10 }} />
              <View style={{ marginLeft: 10 }}>
                <Text style={{ fontWeight: "700", fontSize: 15, marginBottom: 2 }}>
                  Remove from this device:
                </Text>
                <Text style={{ fontSize: 14, color: colors.text }}>+92 348 4622870</Text>
              </View>
            </View>

                {/* Remove Button exactly under text */}
                <View style={{marginLeft: 25, marginTop: 12, alignSelf: "flex-start" }}>
                  <CustomButton
                    title={"Remove account"}
                    backgroundColor={colors.danger}
                    fullWidth={false}
                  />
                </View>
          </View>
        }
      />
    </View>
  );
};

export default RemoveAccountScreen;
