import React from 'react';
import { View, Text, SafeAreaView, FlatList, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppHeader from '../../../components/customheader';
import { ICONS, IMAGES } from '../../../assets';
import CustomSearchInput from '../../../components/customTextfield';
import CustomIcon from '../../../components/customicons';
import { colors } from '../../../constants';

const CONTACTS_DATA = [
  { id: '1', name: 'Noman. (You)', status: 'Message yourself', initials: 'N', profile: IMAGES.profile1Icon },
  { id: '2', name: 'Sarah Khan', status: 'Available', initials: 'S' },
  { id: '3', name: 'Ali Raza', status: 'Busy', initials: 'A' },
  { id: '4', name: 'Hassan Ali', status: 'At the gym 💪', initials: 'H' },
  { id: '5', name: 'Ayesha Iqbal', status: 'Sleeping 😴', initials: 'A' },
  { id: '6', name: 'Zain Malik', status: 'Online', initials: 'Z' },
  { id: '7', name: 'Faisal Ahmed', status: 'Working hard 🚀', initials: 'F' },
  { id: '8', name: 'Ibrahim Tariq', status: 'Coding React Native 💻', initials: 'I' },
  { id: '9', name: 'Babar Shah', status: 'Chilling 😎', initials: 'B' },
  { id: '10', name: 'Hira Qureshi', status: 'On vacation 🌴', initials: 'H' },
];

const NewChatScreen = () => {
  const navigation = useNavigation();

  const renderContactItem = ({ item }) => (
    <TouchableOpacity
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
      }}
      onPress={() =>
        navigation.navigate('ChatDetailScreen', {
          user: {
            profile: item.profile || null,
            initials: item.initials,
            name: item.name,
            isOnline: item.status === 'Online',
          },
        })
      }
    >
      <View
        style={{
          width: 48,
          height: 48,
          borderRadius: 24,
          backgroundColor: item.profile ? 'transparent' : colors.profile,
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        {item.profile ? (
          <Image
            source={item.profile}
            style={{ width: 48, height: 48, borderRadius: 24 }}
            resizeMode="cover"
          />
        ) : (
          <Text style={{ fontSize: 20, color: colors.white, fontWeight: 'bold' }}>
            {item.initials}
          </Text>
        )}
      </View>

      <View style={{ marginLeft: 16, flex: 1 }}>
        <Text style={{ fontSize: 16, fontWeight: '500', color: colors.black }}>
          {item.name}
        </Text>
        <Text style={{ fontSize: 14, color: colors.text }}>{item.status}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderListHeader = () => (
    <View>
      {/* New group */}
      <TouchableOpacity
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingVertical: 12,
          paddingHorizontal: 16,
        }}
        onPress={() => navigation.navigate("Newgroup")}
      >
        <View
          style={{
            width: 48,
            height: 48,
            borderRadius: 24,
            backgroundColor: colors.primary,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <CustomIcon name={'newgroupIcon'} />
        </View>
        <Text style={{ marginLeft: 16, fontSize: 18, color: colors.black }}>
          New group
        </Text>
      </TouchableOpacity>

      {/* New contact */}
      <TouchableOpacity
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingVertical: 12,
          paddingHorizontal: 16,
        }}
        onPress={() => navigation.navigate("NewContactScreen")}
      >
        <View
          style={{
            width: 48,
            height: 48,
            borderRadius: 24,
            backgroundColor: colors.primary,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <CustomIcon name={'invitesIcon'} />
        </View>
        <Text style={{ marginLeft: 16, fontSize: 18, color: colors.black }}>
          New contact
        </Text>
      </TouchableOpacity>

      {/* New community */}
      <TouchableOpacity
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingVertical: 12,
          paddingHorizontal: 16,
        }}
        onPress={() => navigation.navigate("CreateCommunityScreen")}
      >
        <View
          style={{
            width: 48,
            height: 48,
            borderRadius: 24,
            backgroundColor: colors.primary,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <CustomIcon name={'communityIcon'} />
        </View>
        <Text style={{ marginLeft: 16, fontSize: 18, color: colors.black }}>
          New community
        </Text>
      </TouchableOpacity>

      {/* Chat with AI */}
      <TouchableOpacity
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingVertical: 12,
          paddingHorizontal: 16,
        }}
        onPress={() => navigation.navigate("ChatWithAIScreen")}
      >
        <View
          style={{
            width: 48,
            height: 48,
            borderRadius: 24,
            backgroundColor: colors.primary,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <CustomIcon name={'avatorIcon'} />
        </View>
        <Text style={{ marginLeft: 16, fontSize: 18, color: colors.black }}>
          Chat with AIs
        </Text>
      </TouchableOpacity>

      <Text
        style={{
          fontSize: 14,
          color: colors.text,
          fontWeight: 'bold',
          padding: 16,
          paddingTop: 8,
        }}
      >
        Contacts on WhatsApp
      </Text>
    </View>
  );

  const renderMainHeader = () => (
    <View style={{ borderBottomWidth: 1, borderBottomColor: colors.border }}>
      <AppHeader
        leftIcon={ICONS.backIcon}
        onLeftIconPress={() => navigation.goBack()}
        headingText={'Select contact'}
        rightIcon={ICONS.threedotIcon}
      />
    </View>
  );

  const renderSearchBar = () => (
    <View style={{ paddingHorizontal: 5, paddingVertical: 15 }}>
      <CustomSearchInput
        firstIcon={ICONS.searchIcon}
        placeholder="Search name or number"
        onEndIconPress={() => console.log('Mic pressed')}
        containerColor={colors.container}
      />
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
      {renderMainHeader()}
      {renderSearchBar()}
      <FlatList
        data={CONTACTS_DATA}
        renderItem={renderContactItem}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderListHeader}
      />
    </SafeAreaView>
  );
};

export default NewChatScreen;
