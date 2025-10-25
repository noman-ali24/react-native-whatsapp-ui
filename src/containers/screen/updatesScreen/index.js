import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  Modal,
  Pressable,
} from 'react-native';
import {ICONS, IMAGES} from '../../../assets';
import AppHeader from '../../../components/customheader';
import CustomFAB from '../../../components/customFab';
import {colors} from '../../../constants';
import CustomSearchInput from '../../../components/customTextfield';
import ImageCropPicker from 'react-native-image-crop-picker';

const UpdateScreen = ({navigation}) => {
  const [user, setUser] = useState(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false); // ✅ Pause/Resume state
  const timerRef = useRef(null);

  const updates = [
    {
      id: '1',
      name: 'Raza',
      time: 'Today, 8:00 AM',
      image: IMAGES.profile5Icon,
      statuses: [IMAGES.profile1Icon, IMAGES.profile3Icon],
    },
    {
      id: '2',
      name: 'Tariq',
      time: 'Today, 7:33 PM',
      image: IMAGES.profile4Icon,
      statuses: [IMAGES.profile1Icon, IMAGES.profile5Icon],
    },
  ];

  // ✅ Auto play with pause support
  useEffect(() => {
    if (!user || paused) return;
    timerRef.current = setTimeout(() => next(), 3000);
    return () => clearTimeout(timerRef.current);
  }, [user, index, paused]);

  const next = () => {
    if (index < user.statuses.length - 1) setIndex(index + 1);
    else close();
  };

  const prev = () => {
    if (index > 0) setIndex(index - 1);
    else close();
  };

  const open = item => {
    setUser(item);
    setIndex(0);
  };

  const close = () => {
    setUser(null);
    setIndex(0);
    setPaused(false);
  };

  const fromGallery = () =>
    ImageCropPicker.openPicker({
      width: 300,
      height: 400,
      cropping: true,
    });

  const menuItems = [
    {
      title: 'Status Privacy',
      icon: ICONS.privucyIcon,
      onPress: () => navigation.navigate('StatusPrivacyScreen'),
    },
    {
      title: 'Starred',
      icon: ICONS.starredIcon,
      onPress: () => navigation.navigate(''),
    },
    {
      title: 'Settings',
      icon: ICONS.settingIcon,
      onPress: () => navigation.navigate('SettingsScreen'),
    },
  ];

  return (
    <View style={{flex: 1, backgroundColor: colors.white}}>
      {/* Header */}
      <View style={{borderBottomWidth: 1, borderBottomColor: colors.border}}>
        <AppHeader
          tabHeading="Updates"
          rightIcon={ICONS.searchIcon}
          secondRightIcon={ICONS.threedotIcon}
          isMenu={true}
          isShowMenuIcon={true}
          menuContent={menuItems}
        />
      </View>

      {/* My Status */}
      <TouchableOpacity
        style={{flexDirection: 'row', alignItems: 'center', padding: 10}}
        onPress={() => fromGallery()}>
        <Image
          source={IMAGES.profile1Icon}
          style={{width: 55, height: 55, borderRadius: 28}}
        />
        <View style={{marginLeft: 12}}>
          <Text style={{fontSize: 16, fontWeight: 'bold'}}>My Status</Text>
          <Text style={{fontSize: 12, color: colors.gray}}>
            Disappears after 24 hours
          </Text>
        </View>
      </TouchableOpacity>

      {/* Updates List */}
      <View style={{marginHorizontal: 10, marginTop: 10, marginBottom: 10}}>
        <Text style={{fontSize: 12, fontWeight: '600', color: colors.gray}}>
          Recent updates
        </Text>
      </View>

      <FlatList
        data={updates}
        renderItem={({item}) => (
          <TouchableOpacity
            style={{flexDirection: 'row', alignItems: 'center', padding: 10}}
            onPress={() => open(item)}>
            <Image
              source={item?.image}
              style={{
                width: 50,
                height: 50,
                borderRadius: 25,
                borderWidth: 2,
                borderColor: colors.primary,
              }}
            />
            <View style={{marginLeft: 12}}>
              <Text style={{fontSize: 16, fontWeight: '600'}}>{item.name}</Text>
              <Text style={{fontSize: 12, color: colors.gray}}>{item.time}</Text>
            </View>
          </TouchableOpacity>
        )}
      />

      {/* Status Modal */}
      <Modal visible={!!user} transparent>
        {user && (
          <View style={{flex: 1, backgroundColor: colors.black}}>
            {/* Top Bar */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                padding: 10,
                marginTop: 30,
              }}>
              <TouchableOpacity onPress={close}>
                <Image
                  source={ICONS.backIcon}
                  style={{width: 22, height: 22, tintColor: colors.white}}
                />
              </TouchableOpacity>
              <Image
                source={user.image}
                style={{
                  width: 45,
                  height: 45,
                  borderRadius: 20,
                  marginLeft: 20,
                }}
              />
              <View>
                <Text
                  style={{
                    color: colors.white,
                    fontSize: 18,
                    marginLeft: 10,
                    fontWeight: '600',
                  }}>
                  {user.name}
                </Text>
                <Text
                  style={{
                    color: colors.gray,
                    fontSize: 12,
                    marginLeft: 10,
                  }}>
                  {user.time}
                </Text>
              </View>
            </View>

            {/* Reply Box */}
            <View
              style={{
                flexDirection: 'row',
                position: 'absolute',
                zIndex: 9,
                bottom: 15,
              }}>
              <View style={{width: '80%', left: 15}}>
                <CustomSearchInput
                  placeholder={'Reply'}
                  br={30}
                  containerColor={colors.gray}
                  placeholderColor={colors.white}
                  onFocus={() => setPaused(true)} // ✅ pause when typing
                  onBlur={() => setPaused(false)} // ✅ resume when blur
                />
              </View>
              <View
                style={{
                  backgroundColor: colors.gray,
                  height: 50,
                  width: 50,
                  borderRadius: 100,
                  left: 40,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <TouchableOpacity>
                  <Image
                    source={ICONS.favroiteIcon}
                    tintColor={colors.white}
                    style={{height: 24, width: 24}}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Status Image with prev/next + LongPress pause */}
            <View style={{flex: 1, flexDirection: 'row'}}>
              <Pressable
                style={{flex: 1}}
                onPress={prev}
                onLongPress={() => setPaused(true)} // ✅ long press → pause
                onPressOut={() => setPaused(false)} // ✅ release → resume
              />
              <Image
                source={user.statuses[index]}
                style={{width: '100%', height: '100%', position: 'absolute'}}
                resizeMode="contain"
              />
              <Pressable
                style={{flex: 1}}
                onPress={next}
                onLongPress={() => setPaused(true)} // ✅ long press → pause
                onPressOut={() => setPaused(false)} // ✅ release → resume
              />
            </View>

            {/* Progress Bar */}
            <View
              style={{
                flexDirection: 'row',
                position: 'absolute',
                top: 10,
                left: 0,
                right: 0,
                paddingHorizontal: 5,
              }}>
              {user.statuses.map((_, i) => (
                <View
                  key={i}
                  style={{
                    flex: 1,
                    height: 3,
                    marginHorizontal: 2,
                    backgroundColor: i <= index ? colors.gray : colors.clay,
                  }}
                />
              ))}
            </View>
          </View>
        )}
      </Modal>

      {/* Floating Action Button */}
      <CustomFAB
        buttons={[
          {
            iconName: 'penIcon',
            size: 40,
            bgColor: colors.light,
            borderRadius: 10,
            onPress: () => console.log(''),
          },
          {
            iconName: 'profileIcon',
            size: 60,
            bgColor: colors.primary,
            iconColor: colors.white,
            borderRadius: 20,
            onPress: () => fromGallery(),
          },
        ]}
      />
    </View>
  );
};

export default UpdateScreen;
