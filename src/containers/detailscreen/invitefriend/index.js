import React from "react";
import { View, Text, TouchableOpacity, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AppHeader from "../../../components/customheader";
import { ICONS } from "../../../assets";
import { colors } from "../../../constants";

const contacts = [
  { id: "1", name: "Ali Khan", number: "+92 300 1234567" },
  { id: "2", name: "Sara Ahmed", number: "+92 322 9876543" },
  { id: "3", name: "Bilal (Office)", number: "+92 345 6789123" },
  { id: "4", name: "Hina 🌸", number: "+92 331 4567890" },
  { id: "5", name: "Usman Farooq", number: "+92 334 9988776" },
  { id: "6", name: "Ayesha ❤️", number: "+92 312 4455667" },
  { id: "7", name: "Saad (Gym)", number: "+92 333 6677889" },
  { id: "8", name: "Nimra Zafar", number: "+92 301 2244668" },
  { id: "9", name: "Omer 🚀", number: "+92 321 1122334" },
  { id: "10", name: "Daniyal (Uni)", number: "+92 315 7788991" },
  { id: "11", name: "Javeria 🌙", number: "+92 341 9090909" },
  { id: "12", name: "Zeeshan", number: "+92 302 3344556" },
  { id: "13", name: "Taha (Cousin)", number: "+92 344 5566778" },
  { id: "14", name: "Maryam", number: "+92 310 1239876" },
  { id: "15", name: "Hassan", number: "+92 300 6677885" },
];


const InviteFriendScreen = () => {
  const navigation = useNavigation();

  const renderItem = ({ item }) => (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 16,
        paddingVertical: 12,
      }}
    >
      {/* Avatar */}
      <View
        style={{
          width: 36,
          height: 36,
          borderRadius: 18,
          backgroundColor: "black",
          alignItems: "center",
          justifyContent: "center",
          marginRight: 12,
        }}
      >
        {/* Avatar Icon */}
      </View>

      {/* Name & Number */}
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 16, color: colors.black }}>{item.name}</Text>
        <Text style={{ fontSize: 13, color: colors.text, marginTop: 2 }}>
          {item.number}
        </Text>
      </View>

      {/* Invite Button */}
      <TouchableOpacity>
        <Text style={{ color: colors.primary, fontWeight: "500", fontSize: 15 }}>
          Invite
        </Text>
      </TouchableOpacity>
    </View>
  );

  const listHeader = () => (
    <>
      {/* ✅ Share Link Row */}
      <TouchableOpacity
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 16,
          paddingVertical: 14,
          backgroundColor: colors.white,
        }}
      >
        <View
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: colors.primary,
            alignItems: "center",
            justifyContent: "center",
            marginRight: 12,
          }}
        >
          {/* Share Icon */}
        </View>
        <Text style={{ fontSize: 16, color: "black", fontWeight: "500" }}>
          Share link
        </Text>
      </TouchableOpacity>

      {/* ✅ Section Heading */}
      <View style={{ paddingHorizontal: 16, paddingVertical: 8 }}>
        <Text style={{ fontSize: 13, color: colors.text, fontWeight: "600" }}>
          From contacts
        </Text>
      </View>
    </>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      {/* ✅ Custom Header */}
      <View 
      style={{
        
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
      }}
      >
      <AppHeader
        leftIcon={ICONS.backIcon}
        onLeftIconPress={() => navigation.goBack()}
        headingText="Invite a friend"
      />
</View>
      {/* ✅ FlatList */}
      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListHeaderComponent={listHeader}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default InviteFriendScreen;
