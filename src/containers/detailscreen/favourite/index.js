import React from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { ICONS, IMAGES } from '../../../assets';
import AppHeader from '../../../components/customheader';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../../../constants';
import CustomIcon from '../../../components/customicons';
import CustomFAB from '../../../components/customFab';

const DATA = [
  { type: 'header', title: 'Frequently Contected' },
  {
    type: 'group',
    id: '1',
    name: 'Ahsan Raza',
    status: 'Stay positive, work hard, make it happen 💪',
    avatar: IMAGES.profile1Icon
  },
  {
    type: 'group',
    id: '2',
    name: 'Hira 💙',
    status: 'Coffee + Code = Perfect Morning ☕👩‍💻',
    initials: 'H',
    bgColor: colors.light,
  },
  {
    type: 'group',
    id: '3',
    name: 'Saad',
    status: 'Patience is power ✨',
    avatar: IMAGES.profile2Icon
  },
  {
    type: 'group',
    id: '4',
    name: 'Faitma',
    status: 'Always learning 📚',
    avatar: IMAGES.profile3Icon
  },
  {
    type: 'group',
    id: '5',
    name: 'Huzaifa',
    status: 'Work hard in silence, let success be your noise 🚀',
    avatar: IMAGES.profile4Icon
  },
  { type: 'header', title: 'Contacts on WhatsApp' },
  {
    type: 'group',
    id: '6',
    name: 'Abdullah',
    status: "Comfort zones kill dreams 🌱",
    avatar: IMAGES.profile5Icon
  },
  {
    type: 'group',
    id: '7',
    name: 'Sana',
    status: 'Grateful. Always. ❤️',
    initials: 'S',
    bgColor: colors.light,
  },
  {
    type: 'group',
    id: '8',
    name: 'Ahmed (Dev)',
    status: 'Always coding 👨‍💻',
    avatar: IMAGES.profile2Icon
  },
  {
    type: 'group',
    id: '9',
    name: 'Ali Khan',
    status: 'Creative mind 🎨',
    initials: 'A',
    bgColor: colors.light,
  },
  {
    type: 'group',
    id: '10',
    name: 'Tanveer',
    status: 'Capturing moments 📸',
    avatar: IMAGES.profile1Icon
  },
  {
    type: 'group',
    id: '11',
    name: 'Javeria',
    status: 'Family First ❤️',
    avatar: IMAGES.profile3Icon
  },
  {
    type: 'group',
    id: '12',
    name: 'Salman',
    status: 'UI/UX Designer 🎤',
    initials: 'S',
    bgColor: colors.light,
  },
];

const ContactItem = ({ name, status, avatar, initials, bgColor }) => (
  <View style={styles.itemContainer}>
    {avatar ? (
      <Image source={avatar} style={styles.avatar} />
    ) : (
      <View style={[styles.initialsCircle, { backgroundColor: bgColor || colors.light }]}>
        <Text style={styles.initialsText}>{initials}</Text>
      </View>
    )}
    <View style={styles.textContainer}>
      <Text style={styles.name}>{name}</Text>
      {status ? <Text style={styles.status} numberOfLines={1}>{status}</Text> : null}
    </View>
  </View>
);

const Favourite = () => {
  const navigation = useNavigation(); // ✅ yeh add kiya

  const renderItem = ({ item }) => {
    if (item.type === 'header') {
      return <Text style={styles.sectionHeader}>{item.title}</Text>;
    }
    return (
      <TouchableOpacity activeOpacity={0.6}>
        <ContactItem {...item} />
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <AppHeader
  leftIcon={ICONS.backIcon}
  headingText="Add favourite"
  rightIcon={ICONS.searchIcon}
        onLeftIconPress={() => navigation.goBack()}
/>

      <FlatList
        data={DATA}
        renderItem={renderItem}
        keyExtractor={(item, index) => item.id ?? `header-${index}`}
        showsVerticalScrollIndicator={false}
      />
      <CustomFAB
          buttons={[
            {
              iconName: "tickIcon",
              size: 60,
              bgColor: colors.primary,
              borderRadius: 15,
            //   onPress: () => navigation.navigate("NewCallScreen"),
            },
          ]}
        />
    </View>
  );
};

export default Favourite;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: colors.white,
  },
  sectionHeader: {
    fontWeight: '600',
    fontSize: 14,
    color: colors.text,
    marginVertical: 10,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  initialsCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  initialsText: {
    fontWeight: '700',
    fontSize: 16,
    color: colors.white,
  },
  textContainer: {
    marginLeft: 12,
    flex: 1,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  status: {
    color: colors.text,
    fontSize: 14,
    marginTop: 2,
  },
});
