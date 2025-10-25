import {useIsFocused, useNavigation} from '@react-navigation/native';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  Alert,
  Button,
  FlatList,
  Image,
  Modal,
  PermissionsAndroid,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import ImageCropPicker from 'react-native-image-crop-picker';
import {SafeAreaView} from 'react-native-safe-area-context';
import {ICONS} from '../../../assets';
import CustomButton from '../../../components/custombutton';
import CustomFAB from '../../../components/customFab';
import AppHeader from '../../../components/customheader';
import CustomIcon from '../../../components/customicons';
import CustomSearchInput from '../../../components/customTextfield';
import {colors} from '../../../constants';
import {chatData} from '../../../data/chatlistdata';
import Addtolist from '../../detailscreen/addtolist';

const tabsData = ['All', 'Unread', 'Favourite', 'Groups', '+'];

function ChatScreen() {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState('All');

  const [previewVisible, setPreviewVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const [bottomModalVisible, setBottomModalVisible] = useState(false);

  const openPreview = item => {
    setSelectedUser(item);
    setPreviewVisible(true);
  };

  const menuItems = [
    {
      title: 'New group',
      icon: ICONS.newgroupIcon,
      onPress: () => navigation.navigate('Newgroup'),
    },
    {
      title: 'New community',
      icon: ICONS.userIcon,
      onPress: () => navigation.navigate('CreateCommunityScreen'),
    },
    {
      title: 'Boardcast lists',
      icon: ICONS.boardcastIcon,
      onPress: () => navigation.navigate('BroadcastsScreen'),
    },
    {
      title: 'Linked devices',
      icon: ICONS.linkedeviceIcon,
      onPress: () => navigation.navigate('Linkeddevices'),
    },
    {
      title: 'Starred',
      icon: ICONS.starredIcon,
      onPress: () => navigation.navigate('Starred'),
    },
    {
      title: 'Read all',
      icon: ICONS.readallIcon,
      onPress: () => navigation.navigate('Readall'),
    },
    {
      title: 'Settings',
      icon: ICONS.settingIcon,
      onPress: () => navigation.navigate('SettingsScreen'),
    },
  ];

  const [selectedChats, setSelectedChats] = useState([]);

  const toggleSelect = id => {
    if (selectedChats.includes(id)) {
      setSelectedChats(selectedChats.filter(chatId => chatId !== id));
    } else {
      setSelectedChats([...selectedChats, id]);
    }
  };

  async function requestCameraPermission() {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: 'Camera Permission',
            message: 'This app needs access to your camera',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn(err);
        return false;
      }
    } else {
      return true;
    }
  }

  const openCamera = async () => {
    const hasPermission = await requestCameraPermission();
    if (!hasPermission) {
      Alert.alert(
        'Permission Denied',
        'Camera access is required to take photos',
      );
      return;
    }

    ImageCropPicker.openCamera({
      width: 300,
      height: 400,
      cropping: true,
    })
      .then(image => {
        console.log(image);
      })
      .catch(err => console.log('Camera cancelled', err));
  };
  const [listName, setListName] = useState('');

  const AllChats = () => (
    <FlatList
      data={chatData}
      keyExtractor={(item, index) => item.id?.toString() || index.toString()}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{paddingHorizontal: 10}}
      renderItem={({item}) => {
        const isSelected = selectedChats.includes(item.id);
        return (
          <View>
            <TouchableOpacity
              activeOpacity={0.7}
              onLongPress={() => toggleSelect(item.id)}
              onPress={() => {
                if (selectedChats.length > 0) {
                  toggleSelect(item.id);
                } else {
                  navigation.navigate('ChatDetailScreen', {
                    user: {
                      profile: item.Image,
                      name: item.name,
                      lastSeen: item.lastSeen,
                      isOnline: item.isOnline,
                    },
                  });
                }
              }}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 10,
                borderBottomWidth: 0.3,
                borderBottomColor: colors.light,
                backgroundColor: isSelected ? colors.border : colors.white,
              }}>
              <TouchableOpacity onPress={() => openPreview(item)}>
                <Image
                  source={item.Image}
                  style={{
                    height: 50,
                    width: 50,
                    borderRadius: 100,
                    marginRight: 10,
                    opacity: isSelected ? 0.6 : 1,
                  }}
                />
                {isSelected && (
                  <View
                    style={{
                      position: 'absolute',
                      right: 10,
                      bottom: 0,
                      backgroundColor: colors.primary,
                      borderRadius: 12,
                      padding: 2,
                    }}>
                    <CustomIcon
                      name="tickIcon"
                      size={14}
                      color={colors.white}
                    />
                  </View>
                )}
              </TouchableOpacity>

              <View
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                <View style={{flex: 1}}>
                  <Text
                    style={{color: 'black', fontSize: 17, fontWeight: '600'}}>
                    {item?.name}
                  </Text>
                  <Text
                    style={{color: colors.gray, fontSize: 12, marginTop: 2}}
                    numberOfLines={1}>
                    {item?.message}
                  </Text>
                </View>
                <Text style={{color: colors.gray, fontSize: 11}}>
                  {item?.timeStamp}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        );
      }}
      ListFooterComponent={<View style={{height: 20}} />}
    />
  );

  // ✅ Yaha bas AppHeader toggle kiya hai
  const renderHeader = () => {
    return (
      <View>
        {selectedChats.length > 0 ? (
          <AppHeader
            headingText={`${selectedChats.length}`}
            leftIcon={ICONS.backIcon}
            onLeftIconPress={() => setSelectedChats([])}
            rightIcon={ICONS.notificationIcon}
            onRightIconPress={() => console.log('notificationIcon')}
            secondRightIcon={ICONS.threedotIcon}
            thirdRightIcon={ICONS.deleteIcon}
            onSecondRightIconPress={() => console.log('deleteIcon')}
          />
        ) : (
          <View
            style={{
              borderBottomWidth: 1,
              borderBottomColor: colors.border,
            }}>
            <AppHeader
              tabHeading="WhatsApp"
              tabheadingColor={colors.success}
              rightIcon={ICONS.profileIcon}
              onRightIconPress={openCamera}
              secondRightIcon={ICONS.threedotIcon}
              isMenu={true}
              isShowMenuIcon={true}
              menuContent={menuItems}
            />
          </View>
        )}

        {/* ✅ Search aur Tabs hamesha dikhte rahenge */}
        <View style={{paddingHorizontal: 15, paddingVertical: 25}}>
          <CustomSearchInput
            firstIcon={ICONS.searchIcon}
            placeholder="Ask Meta AI or Search"
            onEndIconPress={() => console.log('Mic pressed')}
            containerColor="#e9e9e9"
            br={30}
          />
        </View>

        <FlatList
          data={tabsData}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingVertical: 6,
            paddingHorizontal: 10,
          }}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item}) => (
            <TouchableOpacity
              onPress={() => {
                if (item === '+') {
                  setBottomModalVisible(true);
                } else {
                  setActiveTab(item);
                }
              }}
              style={{
                backgroundColor:
                  activeTab === item ? colors.primary : colors.border,
                marginRight: 5,
                borderRadius: 20,
                paddingVertical: 8,
                paddingHorizontal: 19,
              }}>
              <Text
                style={{
                  color: activeTab === item ? colors.white : colors.gary,
                  fontWeight: activeTab === item ? '600' : '400',
                }}>
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>
    );
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: colors.white}}>
      <StatusBar backgroundColor={colors.white} barStyle={'dark-content'} />
      {renderHeader()}

      {activeTab === 'All' && <AllChats />}
      {activeTab === 'Unread' && (
        <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
          <Text style={{fontSize: 16, color: colors.black}}>
            Unread messages
          </Text>
        </View>
      )}

      {activeTab === 'Favourite' && (
        <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
          <Text style={{fontSize: 16, color: colors.black}}>
            Add to Favourite
          </Text>
        </View>
      )}

      {activeTab === 'Groups' && (
        <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
          <Text style={{fontSize: 16, color: colors.black}}>Add to Group</Text>
        </View>
      )}

      {/* 🟢 Bottom Modal for "+" tab */}
      <Modal
        visible={bottomModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setBottomModalVisible(false)}>
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.3)',
            justifyContent: 'flex-end',
          }}>
          <View
            style={{
              backgroundColor: colors.white,
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              height: '100%',
              overflow: 'hidden',
            }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: 15,
                paddingVertical: 12,
              }}>
              <TouchableOpacity onPress={() => setBottomModalVisible(false)}>
                <CustomIcon name="backIcon" />
              </TouchableOpacity>
              <Text
                style={{
                  flex: 1,
                  textAlign: 'center',
                  fontSize: 18,
                  fontWeight: '600',
                }}>
                New list
              </Text>
              <View style={{width: 50}} />
            </View>

            {/* Add state to store text */}
            {/* 👇 Add this inside your component (above return): const [listName, setListName] = useState(''); */}

            <View style={{flex: 1, padding: 20}}>
              <Text style={{fontSize: 16, marginBottom: 10}}>List name</Text>
              <CustomSearchInput
                placeholder="Example: Work, Friends"
                containerColor={colors.border}
                value={listName}
                onChangeText={text => setListName(text)}
              />
              <Text style={{fontSize: 12, fontWeight: '300', marginTop: 10}}>
                Any list you create becomes a filter at top of your chats tab
              </Text>
            </View>

            {/* 👇 Button only visible if text is not empty */}
            {listName.trim().length > 0 && (
              <View style={{padding: 20}}>
                <CustomButton
                  title="Add people or group"
                  onPress={() => {
                    setBottomModalVisible(false); // modal close
                    navigation.navigate('Addtolist'); // navigate to screen
                  }}
                />
              </View>
            )}
          </View>
        </View>
      </Modal>

      <CustomFAB
        buttons={[
          {
            iconName: 'metaIcon',
            size: 40,
            bgColor: colors.light,
            borderRadius: 10,
            onPress: () => console.log('Meta pressed'),
          },
          {
            iconName: 'messageIcon',
            size: 60,
            bgColor: colors.primary,
            iconColor: colors.white,
            borderRadius: 20,
            onPress: () => navigation.navigate('NewChatScreen'),
          },
        ]}
      />

      <Modal visible={previewVisible} transparent animationType="fade">
        <TouchableWithoutFeedback onPress={() => setPreviewVisible(false)}>
          <View
            style={{
              flex: 1,
              backgroundColor: 'rgba(0,0,0,0.5)',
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
                width: '60%',
                marginBottom: 250,
              }}>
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
                onPress={() =>
                  navigation.navigate('ProfilePictureScreen', {
                    profileImage: selectedUser?.Image,
                  })
                }>
                <Image
                  source={selectedUser?.Image}
                  style={{
                    width: 150,
                    height: 150,
                    resizeMode: 'contain',
                    borderRadius: 20,
                    marginBottom: 15,
                  }}
                />
              </TouchableOpacity>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  width: '80%',
                  marginTop: 15,
                }}>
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

                <TouchableOpacity
                  onPress={() => {
                    setPreviewVisible(false);
                    navigation.navigate('CallingScreen', {});
                  }}>
                  <CustomIcon name="callIcon" />
                </TouchableOpacity>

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
                  <CustomIcon name="infoIcon" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </SafeAreaView>
  );
}

export default ChatScreen;
