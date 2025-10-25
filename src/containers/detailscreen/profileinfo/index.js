import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import {
  Image,
  Linking,
  Modal,
  Pressable,
  ScrollView,
  Switch,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { ICONS, IMAGES } from '../../../assets';
import CustomButton from '../../../components/custombutton';
import AppHeader from '../../../components/customheader';
import CustomIcon from '../../../components/customicons';
import { colors } from '../../../constants';

const ProfileInfoScreen = ({route}) => {
  const navigation = useNavigation();

  // States for Modals
  const [mediaVisibleModal, setMediaVisibleModal] = useState(false);
  const [blockModal, setBlockModal] = useState(false);
  const [reportModal, setReportModal] = useState(false);
  const [addlistModal, setaddlistModal] = useState(false);

  const [mediaVisible, setMediaVisible] = useState('Yes');
  const [isFavourite, setIsFavourite] = useState(false);
  const [muteChat, setMuteChat] = useState(false);

  const user = route?.params?.user || {
    profile: null,
    name: 'Unknown',
    phone: '+92 XXXXXXXX',
    isOnline: false,
    lastSeen: '',
    about: 'Hey there! I am using WhatsApp.',
  };

  const actionButtons = [
    {
      icon: 'chatIcon',
      text: 'Messages',
      onPress: () =>
        navigation.navigate('ChatDetailScreen', {
          user: user,
          chatMessages: [],
        }),
    },
    {
      icon: 'phoneIcon',
      text: 'Voice Call',
      onPress: () =>
        navigation.navigate('CallingScreen', {
          user: {
            name: user.name,
            profile: user.profile,
            isOnline: user.isOnline,
            lastSeen: user.lastSeen,
          },
          type: 'voice',
        }),
    },
    {
      icon: 'videocallIcon',
      text: 'Video Call',
      onPress: () =>
        navigation.navigate('VideoCallScreen', {
          user: {
            name: user.name,
            profile: user.profile,
            isOnline: user.isOnline,
            lastSeen: user.lastSeen,
          },
          duration: '00:00',
        }),
    },
  ];

  const settingsItems = [
    {
      icon: 'notificationIcon',
      title: 'Notification',
      screen: 'Notificationinfo',
    },
    {icon: 'imageIcon', title: 'Media visible'},
    {
      icon: 'privucyIcon',
      title: 'Encryption',
      desc: 'Messages and calls are end-to-end encrypted. Tap to verify.',
      screen: 'VerifyEncryption',
    },
    {
      icon: 'reprtintoIcon',
      title: 'Disappearing message',
      desc: 'Off',
      screen: 'DisappearingMessage',
    },
    {
      icon: 'privucyIcon',
      title: 'Chat Lock',
      desc: 'Lock and hide this chat on this device',
      renderRight: () => (
        <Switch
          value={muteChat}
          onValueChange={setMuteChat}
          thumbColor={muteChat ? colors.success : colors.border}
        />
      ),
    },
    {
      icon: 'securityIcon',
      title: 'Advanced Chat privacy',
      desc: 'Off',
      screen: 'AdvanceChatPrivacy',
    },
    {
      icon: isFavourite ? 'addfavIcon' : 'favroiteIcon',
      title: isFavourite ? 'Remove from favourite' : 'Add to favourite',
      onPress: () => setIsFavourite(prev => !prev),
    },
    {icon: 'newgroupIcon', title: 'Add to list'},
    {icon: 'blockIcon', title: 'Block', color: colors.danger},
    {icon: 'dislikeIcon', title: 'Report', color: colors.danger},
  ];

  const menuItems = [
    {title: 'Share', onPress: () => navigation.navigate('ShareContactScreen')},
    {title: 'Edit', onPress: () => navigation.navigate('EditContactScreen')},
    {
  title: 'View in address book',
  onPress: () => {
    const contactId = user.phone; // replace with the actual contact ID
    Linking.openURL(`content://contacts/people/${contactId}`);
  },
},

    {
      title: 'Verify security',
      onPress: () => navigation.navigate('VerifyEncryption'),
    },
  ];

  const [checked1, setChecked1] = useState(false);
  const [checked2, setChecked2] = useState(false);
  return (
    <ScrollView style={{flex: 1, backgroundColor: colors.white}}>
      {/* Header */}
      <AppHeader
        leftIcon={ICONS.backIcon}
        onLeftIconPress={() => navigation.goBack()}
        secondRightIcon={ICONS.threedotIcon}
        isMenu={true}
        menuContent={menuItems}
      />

      {/* Profile Image */}
      <View style={{alignItems: 'center', paddingVertical: 30}}>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('ProfilePictureScreen', {
              profileImage: user.profile,
            })
          }>
          <Image
            source={
              user.profile
                ? typeof user.profile === 'string'
                  ? {uri: user.profile}
                  : user.profile
                : IMAGES.profile1Icon
            }
            style={{
              width: 140,
              height: 140,
              borderRadius: 100,
              marginBottom: 15,
            }}
          />
        </TouchableOpacity>
        <Text style={{fontSize: 20, fontWeight: '700', color: colors.black}}>
          {user.name}
        </Text>
        <Text style={{fontSize: 14, color: colors.gray, marginTop: 5}}>
          {user.isOnline
            ? 'online'
            : user.lastSeen
            ? `last seen ${user.lastSeen}`
            : ''}
        </Text>
        <Text style={{fontSize: 14, color: colors.gray, marginTop: 2}}>
          {user?.phone ? user.phone : '+92 3484622870'}
        </Text>
      </View>

      {/* Action Buttons */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
          paddingHorizontal: 16,
          marginTop: 10,
          paddingBottom: 20,
          borderBottomWidth: 10,
          borderBottomColor: colors.light,
        }}>
        {actionButtons.map((btn, index) => (
          <TouchableOpacity
            key={index}
            activeOpacity={0.8}
            onPress={btn.onPress}
            style={{
              flex: 1,
              alignItems: 'center',
              paddingVertical: 14,
              marginHorizontal: 10,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: colors.lightGray,
            }}>
            <View
              style={{
                height: 44,
                width: 44,
                borderRadius: 22,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <CustomIcon name={btn.icon} size={22} color={colors.primary} />
            </View>
            <Text style={{marginTop: 8, fontWeight: '600'}}>{btn.text}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* About Section */}
      <View
        style={{
          padding: 15,
          borderBottomWidth: 10,
          borderBottomColor: colors.light,
        }}>
        <Text style={{fontSize: 14, color: colors.gray}}>
          {user?.about ? user.about : 'Hey there! I am using WhatsApp.'}
        </Text>
      </View>

      {/* Settings / Options */}
      <View>
        {settingsItems.map((item, idx) => (
          <TouchableOpacity
            key={idx}
            onPress={() => {
              if (item.title === 'Media visible') {
                setMediaVisibleModal(true);
              } else if (item.title === 'Block') {
                setBlockModal(true);
              } else if (item.title === 'Report') {
                setReportModal(true);
              } else if (item.title === 'Add to list') {
                setaddlistModal(true);
              } else if (item.onPress) {
                item.onPress();
              } else if (item.screen) {
                navigation.navigate(item.screen);
              }
            }}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              padding: 15,
              borderBottomWidth: idx === 1 || idx === 5 || idx === 9 ? 10 : 0,
              borderBottomColor: colors.light,
            }}
            activeOpacity={0.7}>
            <CustomIcon name={item.icon} color={colors.primary} />
            <View style={{flex: 1, flexDirection: 'column', marginLeft: 15}}>
              <Text style={{fontSize: 14, color: item.color || colors.gray}}>
                {item.title}
              </Text>
              {item.desc && (
                <Text style={{fontSize: 12, color: colors.gray, marginTop: 2}}>
                  {item.desc}
                </Text>
              )}
            </View>
            {item.renderRight && <View>{item.renderRight()}</View>}
          </TouchableOpacity>
        ))}
      </View>

      <Modal
        animationType="fade"
        transparent
        visible={mediaVisibleModal}
        onRequestClose={() => setMediaVisibleModal(false)}>
        <Pressable
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(0,0,0,0.5)',
            padding: 30,
          }}
          onPress={() => setMediaVisibleModal(false)} // background dabane se band ho
        >
          <Pressable
            style={{
              backgroundColor: colors.white,
              padding: 20,
              borderRadius: 15,
              width: '90%',
            }}
            onPress={() => {}} // andar click karne se band na ho
          >
            {/* Title */}

            <Text
              style={{
                fontSize: 18,
                color: colors.black,
                marginBottom: 20,
                fontWeight: '600',
              }}>
              Show newly downloaded media from this chat in your phone’s
              gallery?
            </Text>

            {/* Options */}
            {['Default (Yes)', 'Yes', 'No'].map((option, i) => (
              <TouchableOpacity
                key={i}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingVertical: 10,
                }}
                onPress={() => {
                  console.log('Selected:', option);
                }}>
                <View
                  style={{
                    height: 20,
                    width: 20,
                    borderRadius: 10,
                    borderWidth: 2,
                    borderColor: colors.primary,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 10,
                  }}>
                  {/* Example: default select first option */}
                  {i === 0 && (
                    <View
                      style={{
                        height: 10,
                        width: 10,
                        borderRadius: 5,
                        backgroundColor: colors.primary,
                      }}
                    />
                  )}
                </View>
                <Text style={{fontSize: 16, color: colors.black}}>
                  {option}
                </Text>
              </TouchableOpacity>
            ))}

            {/* Buttons */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-end',
                marginTop: 20,
              }}>
              <TouchableOpacity
                onPress={() => setMediaVisibleModal(false)}
                style={{marginRight: 20}}>
                <Text
                  style={{
                    color: colors.primary,
                    fontSize: 16,
                    marginRight: 20,
                  }}>
                  CANCEL
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  console.log('Saved!');
                  setMediaVisibleModal(false);
                }}>
                <Text
                  style={{
                    color: colors.primary,
                    fontSize: 16,
                    marginRight: 30,
                  }}>
                  OK
                </Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      <Modal
        transparent
        visible={addlistModal}
        onRequestClose={() => setaddlistModal(false)}
        animationType="slide">
        <Pressable
          style={{
            flex: 1,
            justifyContent: 'flex-end', // 👈 bottom me show hoga
            backgroundColor: 'rgba(0,0,0,0.5)',
          }}
          onPress={() => setaddlistModal(false)} // background touch -> close
        >
          <Pressable
            style={{
              backgroundColor: colors.white,
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              paddingBottom: 20,
              paddingTop: 10,
            }}
            onPress={() => {}} // andar tap karne se close na ho
          >
            {/* Header */}
            <Text
              style={{
                textAlign: 'center',
                fontSize: 18,
                fontWeight: '600',
                marginVertical: 15,
              }}>
              Choose list
            </Text>

            {/* Options */}
            {['New list', 'Favourite'].map((item, index) => (
              <TouchableOpacity
                key={index}
                style={{
                  paddingVertical: 15,
                  paddingHorizontal: 20,
                }}
                onPress={() => {
                  console.log('Selected:', item);
                  setaddlistModal(false);
                }}>
                <Text style={{fontSize: 16, color: colors.black}}>{item}</Text>
              </TouchableOpacity>
            ))}

            {/* Cancel Button */}
            <TouchableOpacity
              onPress={() => setaddlistModal(false)}
              style={{
                paddingVertical: 15,
                marginTop: 10,
                alignItems: 'center',
                padding: 20,
              }}>
              <CustomButton fullWidth={true} title={'done'} />
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>

      {/* Block Modal */}
      <Modal
        transparent
        visible={blockModal}
        onRequestClose={() => setBlockModal(false)}
        animationType="fade">
        <Pressable
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(0,0,0,0.5)',
          }}
          onPress={() => setBlockModal(false)}>
          <View
            style={{
              backgroundColor: colors.white,
              padding: 20,
              borderRadius: 12,
              width: '80%',
            }}>
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: 20,
              }}>
              <CustomIcon name="blockIcon" />
            </View>

            <Text
              style={{
                alignSelf: 'center',
                fontSize: 18,
                fontWeight: '600',
                marginBottom: 20,
              }}>
              Block {user.name}?
            </Text>
            <Text
              style={{
                alignSelf: 'center',
                fontSize: 14,
                marginBottom: 20,
                padding: 10,
              }}>
              This person won't be able to message or call you. They won't know
              you blocked or report them
            </Text>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                padding: 30,
              }}>
              <TouchableOpacity
                style={{flexDirection: 'row', alignItems: 'flex-start'}}
                onPress={() => setChecked1(!checked1)}>
                {/* Checkbox */}
                <View
                  style={{
                    width: 20,
                    height: 20,
                    borderWidth: 1.5,
                    borderColor: colors.primary,
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginRight: 30,
                    marginTop: 2, // align better with text
                    backgroundColor: checked1 ? colors.primary : 'transparent',
                  }}>
                  {checked1 && (
                    <Text style={{color: 'white', fontSize: 14}}>✓</Text>
                  )}
                </View>

                {/* Text Column */}
                <View style={{flexDirection: 'column'}}>
                  <Text
                    style={{fontSize: 14, fontWeight: '600', marginBottom: 3}}>
                    Report to WhatsApp
                  </Text>
                  <Text style={{fontSize: 12, color: colors.text}}>
                    The last 5 messages in this chat {'\n'} will be sent to
                    WhatsApp
                  </Text>
                </View>
              </TouchableOpacity>
            </View>

            <View
              style={{
                flexDirection: 'row',
                padding: 10,
                justifyContent: 'flex-end',
              }}>
              <TouchableOpacity
                onPress={() => setBlockModal(false)}
                style={{marginRight: 15}}>
                <Text style={{color: colors.primary}}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  console.log('Blocked!');
                  setBlockModal(false);
                }}>
                <Text style={{color: colors.primary}}>Block</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Pressable>
      </Modal>
      {/* Report Modal */}

      <Modal
        transparent
        visible={reportModal}
        onRequestClose={() => setReportModal(false)}
        animationType="fade">
        <Pressable
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(0,0,0,0.5)',
          }}
          onPress={() => setReportModal(false)}>
          <View
            style={{
              backgroundColor: colors.white,
              padding: 20,
              borderRadius: 12,
              width: '80%',
            }}>
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: 20,
              }}>
              <CustomIcon name="dislikeIcon" />
            </View>

            <Text
              style={{
                alignSelf: 'center',
                fontSize: 18,
                fontWeight: '600',
                marginBottom: 20,
              }}>
              Report to WhatsApp
            </Text>
            <Text
              style={{
                alignSelf: 'center',
                fontSize: 14,
                marginBottom: 20,
                padding: 10,
              }}>
              The last messages in this chat will be sent to WhatsApp. This
              person won't know you reported or blocked them.
            </Text>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                padding: 30,
              }}>
              <TouchableOpacity
                style={{flexDirection: 'row', alignItems: 'flex-start'}}
                onPress={() => setChecked1(!checked1)}>
                {/* Checkbox */}
                <View
                  style={{
                    width: 20,
                    height: 20,
                    borderWidth: 1.5,
                    borderColor: colors.primary,
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginRight: 30,
                    marginTop: 2, // align better with text
                    backgroundColor: checked1 ? colors.primary : 'transparent',
                  }}>
                  {checked1 && (
                    <Text style={{color: 'white', fontSize: 14}}>✓</Text>
                  )}
                </View>

                {/* Text Column */}
                <View style={{flexDirection: 'column'}}>
                  <Text
                    style={{fontSize: 14, fontWeight: '600', marginBottom: 3}}>
                    Block {user.name}
                  </Text>
                  <Text style={{fontSize: 12, color: colors.text}}>
                    THis person won't be able to {'\n'} message or call you
                  </Text>
                </View>
              </TouchableOpacity>
            </View>

            <View
              style={{
                flexDirection: 'row',
                padding: 10,
                justifyContent: 'flex-end',
              }}>
              <TouchableOpacity
                onPress={() => setBlockModal(false)}
                style={{marginRight: 15}}>
                <Text style={{color: colors.primary}}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  console.log('Blocked!');
                  setBlockModal(false);
                }}>
                <Text style={{color: colors.primary}}>Report</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Pressable>
      </Modal>
    </ScrollView>
  );
};

export default ProfileInfoScreen;
