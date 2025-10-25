import React from "react";
import { View, Text, Image, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { ICONS } from "../../../assets";
import AppHeader from "../../../components/customheader";
import { colors } from "../../../constants";
import CustomButton from "../../../components/custombutton";

const ListScreen = () => {
  const navigation = useNavigation();

  const options = [
    { id: "1", title: "Your list" },
    { id: "2", title: "Unread", desc: "Preset." },
    { id: "3", title: "Favourite", desc: "Add people and group." },
    { id: "4", title: "Group", desc: "Preset" },

    // ✅ Example of 3 texts + button
    {
      id: "5",
      title: "Available preset",
      desc: "Community",
      desc2: "Preset",
      buttonTitle: "Add", // 👈 this will show button
    },
  ];

  const renderItem = ({ item }) => {
  const hasButton = item.buttonTitle; // check if button needed

  return (
    <View>
      {/* ✅ Border before item 5 */}
      {item.id === "5" && (
        <View
          style={{
            height: 2,
            backgroundColor: colors.light, // light separator like WhatsApp sections
            marginBottom: 5,
          }}
        />
      )}

      <View
        style={{
          backgroundColor: colors.white,
          paddingVertical: 15,
          paddingHorizontal: 20,
        }}
      >
        {hasButton ? (
          // ✅ Row with Column (3 texts) + Button
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            {/* Column with 3 texts */}
            <View style={{ flex: 1, marginRight: 10 }}>
              <Text style={{ fontSize: 16, fontWeight: "600", color: colors.black }}>
                {item.title}
              </Text>

              {item.desc && (
                <Text style={{ fontSize: 14, color: colors.text, marginTop: 3 }}>
                  {item.desc}
                </Text>
              )}

              {item.desc2 && (
                <Text style={{ fontSize: 13, color: colors.text, marginTop: 3 }}>
                  {item.desc2}
                </Text>
              )}
            </View>

            {/* Button */}
            <CustomButton
              title={item.buttonTitle}
              fullWidth={false}
              onPress={() => console.log(`${item.buttonTitle} pressed`)}
            />
          </View>
        ) : (
          // ✅ Normal two-line layout
          <>
            <Text style={{ fontSize: 16, fontWeight: "500", color: colors.black }}>
              {item.title}
            </Text>

            {item.desc && (
              <Text style={{ fontSize: 14, color: colors.text, marginTop: 3 }}>
                {item.desc}
              </Text>
            )}
          </>
        )}
      </View>
    </View>
  );
};

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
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
          headingText="List"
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
          source={ICONS.avator1Icon}
          style={{
            width: 120,
            height: 120,
            borderRadius: 60,
            marginBottom: 15,
          }}
        />

        <Text
          style={{
            fontSize: 15,
            color: colors.text,
            textAlign: "center",
            paddingHorizontal: 20,
            lineHeight: 22,
          }}
        >
          Any list you create becomes a filter at the top of your chats tab
        </Text>

        <View style={{ width: "100%", marginTop: 20,padding:20 }}>
          <CustomButton title={"Create a custom list"} />
        </View>
      </View>

      <View
        style={{
          borderBottomWidth: 10,
          borderBottomColor: colors.border,
        }}
      />

      {/* ✅ Options List */}
      <FlatList
        data={options}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default ListScreen;
