import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { Badge } from "react-native-paper";
import AppHeader from "../../../components/customheader";
import { colors } from "../../../constants";
import { ICONS } from "../../../assets";
import CustomButton from "../../../components/custombutton";

const AllGroupsScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { community } = route.params; // 👈 CommuniteScreen se mila

  return (
    <View style={{ flex: 1, backgroundColor: colors.light }}>
      {/* Header */}
      <AppHeader
        leftIcon={ICONS.backIcon}
        headingText={community.name}
        isMenu={false}
        onLeftIconPress={() => navigation.goBack()}
      />

      {/* Groups List */}
      <FlatList
        data={community.groups}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{
              backgroundColor: colors.white,
              padding: 15,
              borderBottomWidth: 1,
              borderBottomColor: colors.clay,
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <View>
              <Text style={{ fontSize: 16, fontWeight: "600" }}>
                {item.name}
              </Text>
              <Text style={{ fontSize: 13, color: "gray" }}>
                {item.lastMessage}
              </Text>
            </View>
            {item.unread > 0 && <Badge size={24}>{item.unread}</Badge>}
          </TouchableOpacity>
        )}
      />
            <View style={{padding:10}}>

      <CustomButton 
      title={"Add group"}
      fullWidth={true}
      />
    </View>
    </View>
  );
};

export default AllGroupsScreen;
