import { Image, Text, TextInput, View, TouchableOpacity } from "react-native";
import { colors } from "../../../constants";
import AppHeader from "../../../components/customheader";
import { ICONS } from "../../../assets";
import CustomSearchInput from "../../../components/customTextfield";
import { ScrollView } from "react-native-gesture-handler";
import CustomFAB from "../../../components/customFab";

const CreateNewCommunity = () => {
  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      {/* Header */}
      <View style={{ borderBottomWidth: 0.3, borderBottomColor: colors.gray }}>
        <AppHeader leftIcon={ICONS.backIcon} headingText={"New Community"} />
      </View>
  <ScrollView>
      {/* Sub Header */}
      <View
        style={{
          justifyContent: "center",
          alignItems: "center",
          borderBottomWidth: 1,
          borderBottomColor: colors.gray,
          padding: 10,
        }}
      >
        <Text style={{ fontSize: 14, color: colors.text }}>
          See example of different communities
        </Text>
      </View>

      {/* Photo Section */}
      <View style={{ alignItems: "center", marginVertical: 45, 
        
      }}>
        <Image
          source={ICONS.userIcon}
          style={{
            width: 100,
            height: 100,
            borderRadius: 10,
            backgroundColor: colors.container,
          }}
        />
        <TouchableOpacity>
          <Text
            style={{
              color: colors.text,
              fontSize: 16,
              marginTop: 8,
              fontWeight: "500",
            }}
          >
            Change photo
          </Text>
        </TouchableOpacity>
      </View>

      {/* Community Name */}
      <View style={{ paddingHorizontal: 20, marginBottom: 35 }}>
        <CustomSearchInput
          placeholder="Community name"
          containerColor={colors.container}
          textColor={colors.black}
          bw={1}
          br={8}
        />
        {/* Counter bottom-right */}
        <View style={{ position: "absolute", bottom: -20, right: 20 }}>
          <Text style={{ fontSize: 12, color: colors.gray }}>0/100</Text>
        </View>
      </View>

      {/* Description */}
      <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
        <TextInput
          placeholder="Add a description"
          placeholderTextColor={colors.gray}
          multiline
          maxLength={2048}
          style={{
            borderWidth: 1,
            borderColor: colors.gray,
            borderRadius: 8,
            padding: 10,
            fontSize: 15,
            color: colors.black,
            textAlignVertical: "top",
            height: 120,
          }}
        />
        {/* Counter bottom-right */}
        <View style={{ position: "absolute", bottom: -20, right: 20 }}>
          <Text style={{ fontSize: 12, color: colors.gray }}>0/2048</Text>
        </View>        
              </View>
    </ScrollView>
    <CustomFAB
  buttons={[
    {
      iconName: "rightIcon",
      iconColor:colors.white,
      size: 60,
      bgColor: colors.primary,
      borderRadius: 10,
    //   onPress: () =>
        // navigation.navigate("NewChatScreen",),
    },
  ]}
/>

    </View>
  );
};

export default CreateNewCommunity;
