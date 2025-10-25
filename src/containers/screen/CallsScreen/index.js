import React, {useState} from 'react';
import {
  StatusBar,
  Text,
  View,
  TouchableOpacity,
  Image,
  FlatList,
  Modal,
  TouchableWithoutFeedback,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import CallsList from '../../../data/calldata';
import CustomIcon from '../../../components/customicons';
import {colors} from '../../../constants';
import {ICONS} from '../../../assets';
import AppHeader from '../../../components/customheader';
import CustomFAB from '../../../components/customFab';

function CallScreen() {
  const navigation = useNavigation();

  // ✅ States for preview modal
  const [previewVisible, setPreviewVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const openPreview = user => {
    setSelectedUser(user);
    setPreviewVisible(true);
  };

  // ✅ Menu items for header
  const menuItems = [
    {
      title: 'Clear call log',
      icon: ICONS.deleteIcon,
      onPress: () => console.log('Clear Call Log'),
    },
    {
      title: 'Settings',
      icon: ICONS.settingIcon,
      onPress: () => navigation.navigate('SettingsScreen'),
    },
  ];

  // ✅ Header for FlatList
  const renderHeader = () => (
    <>
      {/* 🔲 AppHeader with full width border */}
      <View
        style={{
          borderBottomWidth: 1,
          borderBottomColor: '#ddd',
          width: '100%',
          alignSelf: 'stretch',
        }}>
        <AppHeader
          tabHeading="Calls"
          secondRightIcon={ICONS.threedotIcon}
          isMenu={true}
          isShowMenuIcon={true}
          menuContent={menuItems}
        />
      </View>

      {/* ❤️ Favourites Section */}
      <View style={{marginTop: 15, paddingHorizontal: 15}}>
        <Text style={{fontSize: 22, fontWeight: 'bold', marginBottom: 10}}>
          Favourites
        </Text>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.navigate('Favourite')}
          style={{flexDirection: 'row', alignItems: 'center', marginTop: 5}}>
          <View
            style={{
              height: 40,
              width: 40,
              borderRadius: 20,
              backgroundColor: 'green',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <CustomIcon name={'favroiteIcon'} />
          </View>

          <Text style={{fontSize: 18, marginLeft: 12, fontWeight: '500'}}>
            Add favourite
          </Text>
        </TouchableOpacity>
      </View>

      {/* 🕒 Recent Section */}
      <View style={{marginTop: 20, paddingHorizontal: 15}}>
        <Text style={{fontSize: 22, fontWeight: 'bold', marginBottom: 10}}>
          Recent
        </Text>
      </View>
    </>
  );

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: colors.white}}>
      <StatusBar backgroundColor={colors.white} barStyle="dark-content" />

      {/* 🔲 Profile Preview Modal */}
      <Modal visible={previewVisible} transparent animationType="fade">
        <TouchableWithoutFeedback onPress={() => setPreviewVisible(false)}>
          <View
            style={{
              flex: 1,
              backgroundColor: colors.rgba,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <View
              style={{
                backgroundColor: colors.white,
                borderRadius: 20,
                paddingVertical: 20,
                paddingHorizontal: 15,
                alignItems: 'center',
                width: '70%',
                marginBottom: 250,
              }}>
              {/* Name */}
              <Text
                style={{
                  fontSize: 20,
                  fontWeight: '700',
                  color: colors.black,
                  alignSelf: 'flex-start',
                  marginBottom: 10,
                }}>
                {selectedUser?.name || ''}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  setPreviewVisible(false); 
                  navigation.navigate('ProfilePictureScreen', {
                    profileImage: selectedUser?.Image,
                  });
                }}>
                {/* Profile Image */}
                <Image
                  source={selectedUser?.Image}
                  style={{
                    width: 150,
                    height: 150,
                    resizeMode: 'contain',
                    borderRadius: 25,
                    marginBottom: 15,
                  }}
                />
              </TouchableOpacity>
              {/* Action Icons */}
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  width: '80%',
                  marginTop: 15,
                }}>
                {/* Message */}
                <TouchableOpacity
                  onPress={() => {
                    setPreviewVisible(false); 
                    navigation.navigate('ChatDetailScreen', {
                      user: {
                        profile: selectedUser?.Image,
                        name: selectedUser?.name,
                        lastSeen: selectedUser?.lastSeen,
                        isOnline: selectedUser?.isOnline,
                      },
                    });
                  }}>
                  <CustomIcon name="messageIcon" />
                </TouchableOpacity>

                {/* Call */}
                <TouchableOpacity
                  onPress={() => {
                    setPreviewVisible(false); 
                    navigation.navigate('CallingScreen', {
                      user: {
                        name: selectedUser?.name,
                        profile: selectedUser?.Image,
                        isOnline: selectedUser?.isOnline,
                        lastSeen: selectedUser?.lastSeen,
                        phone: selectedUser?.phone,
                      },
                      type: 'voice',
                    });
                  }}>
                  <CustomIcon name="callIcon" />
                </TouchableOpacity>

                {/* Video Call */}
                <TouchableOpacity
                  onPress={() => {
                    setPreviewVisible(false);
                    navigation.navigate('VideoCallScreen', {
                      user: {
                        name: selectedUser?.name,
                        profile: selectedUser?.Image,
                        isOnline: selectedUser?.isOnline,
                        lastSeen: selectedUser?.lastSeen,
                        phone: selectedUser?.phone,
                      },
                      type: 'video', 
                    });
                  }}>
                  <CustomIcon name="videocallIcon" />
                </TouchableOpacity>

                {/* Info */}
                <TouchableOpacity
                  onPress={() => {
                    setPreviewVisible(false);
                    navigation.navigate('ProfileInfoScreen', {
                      user: {
                        profile: selectedUser?.Image,
                        name: selectedUser?.name,
                        lastSeen: selectedUser?.lastSeen,
                        isOnline: selectedUser?.isOnline,
                        phone: selectedUser?.phone, 
                        about: selectedUser?.about, 
                      },
                    });
                  }}>
                  <CustomIcon name="infoIcon"/>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* 🔲 Call List */}
      <View style={{flex: 1}}>
        <FlatList
          data={CallsList}
          keyExtractor={(item, index) => String(item.id ?? index)}
          ListHeaderComponent={renderHeader}
          ListFooterComponent={<View style={{height: 80}} />}
          ListEmptyComponent={
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                padding: 20,
              }}>
              <Text style={{fontSize: 16, color: 'grey'}}>No calls yet</Text>
            </View>
          }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            flexGrow: 1,
            paddingBottom: 20,
          }}
          renderItem={({item}) => (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() =>
                navigation.navigate('CallDetailScreen', {callData: item})
              }
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 12,
                paddingHorizontal: 15,
              }}>
              {/* Profile Image Clickable */}
              <TouchableOpacity
                onPress={() => openPreview(item)}
                style={{marginRight: 10}}>
                <Image
                  source={item.Image}
                  style={{height: 45, width: 45, borderRadius: 25}}
                />
              </TouchableOpacity>

              {/* Name + Time */}
              <View style={{flex: 1}}>
                <Text style={{fontSize: 16, fontWeight: '500'}}>
                  {item.name} {item.count ? `(${item.count})` : ''}
                </Text>
                <Text style={{fontSize: 13, color: 'grey', marginTop: 2}}>
                  {item.time}
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => {
                  if (item.type === 'video') {
                    navigation.navigate('VideoCallScreen', {
                      user: {
                        name: item.name,
                        profile: item.Image,
                        isOnline: item.isOnline,
                        lastSeen: item.lastSeen,
                        phone: item.phone,
                      },
                      type: 'video',
                    });
                  } else {
                    navigation.navigate('CallingScreen', {
                      user: {
                        name: item.name,
                        profile: item.Image,
                        isOnline: item.isOnline,
                        lastSeen: item.lastSeen,
                        phone: item.phone,
                      },
                      type: 'voice',
                    });
                  }
                }}>
                <CustomIcon
                  name={item.type === 'video' ? 'videocallIcon' : 'phoneIcon'}
                  size={18}
                />
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />
        {/* Floating Action Button */}
        <CustomFAB
          buttons={[
            {
              iconName: 'callIcon',
              size: 60,
              bgColor: colors.primary,
              borderRadius: 20,
              onPress: () => navigation.navigate('NewCallScreen'),
            },
          ]}
        />
      </View>
    </SafeAreaView>
  );
}

export default CallScreen;
