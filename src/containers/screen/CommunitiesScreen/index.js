import React from "react";
import { View, Text, TouchableOpacity, FlatList } from "react-native";
import { Badge } from "react-native-paper";
import { Communities } from "../../../data/communitiesdata";
import { ICONS } from "../../../assets";
import { colors } from "../../../constants";
import AppHeader from "../../../components/customheader";
import CustomIcon from "../../../components/customicons";

function CommuniteScreen({ navigation }) {
  const menuItems = [
    { title: "Settings", icon: ICONS.settingIcon, onPress: () => navigation.navigate("SettingsScreen") },
  ];
  const renderHeader = () => (
    
    <View style={{ backgroundColor: colors.white, marginBottom: 10 }}>
      {/* Header */}
      <View
              style={{
                borderBottomWidth: 1,
                borderBottomColor: colors.border,
              }}>
      <AppHeader 
        tabHeading="Community"
        thirdRightIcon={ICONS.searchIcon}
        secondRightIcon={ICONS.threedotIcon}
        isMenu={true}
        isShowMenuIcon={true}
          menuContent={menuItems}
      />
</View>
      {/* New Community Button */}
      <TouchableOpacity
        onPress={() => navigation.navigate("CreateCommunityScreen")}
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: colors.white,
          padding: 15,
          borderRadius: 5,
          marginBottom: 10,
        }}
      >
        <View
          style={{
            width: 50,
            height: 50,
            borderRadius: 15,
            backgroundColor: colors.light,
            justifyContent: "center",
            alignItems: "center",
            marginRight: 15,
          }}
        >
          <CustomIcon name={"userIcon"} />
        </View>
        <Text style={{ fontSize: 16, fontWeight: "600" }}>New Community</Text>
      </TouchableOpacity>
    </View>
  );

  const renderItem = ({ item }) => (
    <View
      style={{
        backgroundColor: colors.white,
        borderRadius: 5,
        marginBottom: 15,
        padding: 10,
      }}
    >
      {/* Community Header */}
      <View
        style={{ flexDirection: "row", marginBottom: 10, alignItems: "center" }}
      >
        <View
          style={{
            width: 50,
            height: 50,
            borderRadius: 15,
            backgroundColor: colors.light,
            justifyContent: "center",
            alignItems: "center",
            marginRight: 15,
          }}
        >
          <CustomIcon name={"userIcon"} />
        </View>

        <View>
          <Text style={{ fontSize: 16, fontWeight: "bold" }}>{item.name}</Text>
          <Text style={{ fontSize: 12, color: "gray" }}>{item.description}</Text>
        </View>
      </View>

      {/* Groups List */}
      {item.groups.map((group) => (
        <TouchableOpacity
          key={group.id}
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            paddingVertical: 8,
            borderTopWidth: 1,
            borderTopColor: colors.clay,
          }}
        >
          <View>
            <Text style={{ fontSize: 14, fontWeight: "600" }}>
              {group.name}
            </Text>
            <Text style={{ fontSize: 12, color: "gray" }}>
              {group.lastMessage}
            </Text>
          </View>
          {group.unread > 0 && <Badge size={24}>{group.unread}</Badge>}
        </TouchableOpacity>
      ))}

      {/* View All Row */}
      <View style={{ borderTopWidth: 1, borderTopColor: colors.clay }}>
        <TouchableOpacity
          style={{
            flexDirection: "row",
            // justifyContent: "space-between",
            alignItems: "center",
            paddingVertical: 10,
          }}
          onPress={() =>
    navigation.navigate("AllGroupsScreen", { community: item }) // 👈 pura item bhej diya
                  }        >
          <Text style={{ fontSize: 18, color: "gray" }}>{">"}</Text>
          <Text
            style={{
              fontSize: 14,
              fontWeight: "600",
              color: colors.gray,
              marginLeft:10
            }}
          >
            View all
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.light }}>
      <FlatList
        data={Communities}
        ListHeaderComponent={renderHeader}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
}

export default CommuniteScreen;
