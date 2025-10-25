import React from 'react';
import {View, Text, FlatList, Image, TouchableOpacity} from 'react-native';
import {ICONS, IMAGES} from '../../../assets';
import AppHeader from '../../../components/customheader';
import {useNavigation} from '@react-navigation/native';
import {colors} from '../../../constants';
import CustomFAB from '../../../components/customFab';

const DATA = [
  {type: 'header', title: 'Frequently Contacted'},
  {
    type: 'group',
    id: '1',
    name: 'Ahsan Raza',
    status: 'Stay positive, work hard, make it happen 💪',
    avatar: IMAGES.profile1Icon,
  },
  {
    type: 'group',
    id: '2',
    name: 'Hira 💙',
    status: 'Coffee + Code = Perfect Morning ☕👩‍💻',
    initials: 'H',
    bgColor: '#fcd3dc',
  },
  {
    type: 'group',
    id: '3',
    name: 'Saad',
    status: 'Patience is power ✨',
    avatar: IMAGES.profile2Icon,
  },
  {
    type: 'group',
    id: '4',
    name: 'Faitma',
    status: 'Always learning 📚',
    avatar: IMAGES.profile3Icon,
  },
  {
    type: 'group',
    id: '5',
    name: 'Huzaifa',
    status: 'Work hard in silence, let success be your noise 🚀',
    avatar: IMAGES.profile4Icon,
  },
  {type: 'header', title: 'Contacts on WhatsApp'},
  {
    type: 'group',
    id: '6',
    name: 'Abdullah',
    status: 'Comfort zones kill dreams 🌱',
    avatar: IMAGES.profile5Icon,
  },
  {
    type: 'group',
    id: '7',
    name: 'Sana',
    status: 'Grateful. Always. ❤️',
    initials: 'S',
    bgColor: '#fcd3dc',
  },
  {
    type: 'group',
    id: '8',
    name: 'Ahmed (Dev)',
    status: 'Always coding 👨‍💻',
    avatar: IMAGES.profile2Icon,
  },
  {
    type: 'group',
    id: '9',
    name: 'Ali Khan',
    status: 'Creative mind 🎨',
    initials: 'A',
    bgColor: '#f9e5c7',
  },
  {
    type: 'group',
    id: '10',
    name: 'Tanveer',
    status: 'Capturing moments 📸',
    avatar: IMAGES.profile1Icon,
  },
  {
    type: 'group',
    id: '11',
    name: 'Javeria',
    status: 'Family First ❤️',
    avatar: IMAGES.profile3Icon,
  },
  {
    type: 'group',
    id: '12',
    name: 'Salman',
    status: 'UI/UX Designer 🎤',
    initials: 'S',
    bgColor: '#f9e5c7',
  },
];

const ContactItem = ({name, status, avatar, initials, bgColor}) => (
  <View
    style={{flexDirection: 'row', alignItems: 'center', marginVertical: 10}}>
    {avatar ? (
      <Image
        source={avatar}
        style={{width: 44, height: 44, borderRadius: 22}}
      />
    ) : (
      <View
        style={{
          width: 44,
          height: 44,
          borderRadius: 22,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: bgColor || colors.light,
        }}>
        <Text style={{fontWeight: '700', fontSize: 16, color: colors.white}}>
          {initials}
        </Text>
      </View>
    )}
    <View style={{marginLeft: 12, flex: 1}}>
      <Text style={{fontWeight: 'bold', fontSize: 16}}>{name}</Text>
      {status && (
        <Text
          style={{color: colors.text, fontSize: 14, marginTop: 2}}
          numberOfLines={1}>
          {status}
        </Text>
      )}
    </View>
  </View>
);

const Addtolist = () => {
  const navigation = useNavigation();

  const renderItem = ({item}) => {
    if (item.type === 'header') {
      return (
        <Text
          style={{
            fontWeight: '600',
            fontSize: 14,
            color: colors.text,
            marginVertical: 10,
          }}>
          {item.title}
        </Text>
      );
    }
    return (
      <TouchableOpacity activeOpacity={0.6}>
        <ContactItem {...item} />
      </TouchableOpacity>
    );
  };

  return (
    <View style={{flex: 1, backgroundColor: colors.white}}>
      <View style={{borderBottomWidth: 1, borderBottomColor: colors.border}}>
        <AppHeader
          leftIcon={ICONS.backIcon}
          headingText="Add to list"
          secondRightIcon={ICONS.searchIcon}
          onLeftIconPress={() => navigation.goBack()}
        />
      </View>
      <View style={{borderBottomWidth: 1, borderBottomColor: colors.border}}>
        <Text
          style={{
            fontSize: 14,
            color: colors.textGray,
            paddingHorizontal: 20,
            paddingVertical: 12,
            lineHeight: 20,
          }}>
          Add as many people or groups as you want. Only you can see who's
          included on your list.
        </Text>
      </View>

      <FlatList
        data={DATA}
        renderItem={renderItem}
        keyExtractor={(item, index) => item.id ?? `header-${index}`}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 10,
          paddingVertical: 10,
        }}
      />
      <CustomFAB
        buttons={[
          {
            iconName: 'tickIcon',
            size: 60,
            bgColor: colors.primary,
            borderRadius: 10,
          },
        ]}
      />
    </View>
  );
};

export default Addtolist;
