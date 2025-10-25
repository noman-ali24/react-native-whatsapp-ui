import React from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ICONS } from '../../../assets';
import AppHeader from '../../../components/customheader';
import { colors } from '../../../constants';
import CustomButton from '../../../components/custombutton';

const DATA = [
  {
    id: '1',
    image: ICONS.simIcon,
    title: 'Changing your phone number will migrate your account info, groups & settings.',
    description:
      'Before processing please confirm that you are able to receive SMS or calls at your new number.',
    description2: 'If you have both a new phone & a new number, first change your number on your old mobile.',
  },
];

const CommunityItem = ({ item }) => (
  <View style={{ alignItems: 'center', marginTop: 40, marginBottom: 20 }}>
    <Image
      source={item.image}
      resizeMode="contain"
      style={{ width: 70, height: 70, marginBottom: 30 }}
    />
    <Text
      style={{
        fontWeight: 'bold',
        fontSize: 18,
        // textAlign: 'center',
        marginBottom: 15,
        paddingHorizontal: 20,
      }}
    >
      {item.title}
    </Text>
    <Text
      style={{
        // textAlign: 'center',
        color: colors.text,
        fontSize: 14,
        lineHeight: 20,
        paddingHorizontal: 25,
        marginBottom: 10,
      }}
    >
      {item.description}
    </Text>
    <Text
      style={{
        // textAlign: 'center',
        color: colors.text,
        fontSize: 14,
        lineHeight: 20,
        paddingHorizontal: 25,
      }}
    >
      {item.description2}
    </Text>
  </View>
);

const ChangenumberScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      {/* Header */}
    <View style={{ borderBottomWidth:1,borderBottomColor:colors.border }}>

      <AppHeader
        leftIcon={ICONS.backIcon}
        onLeftIconPress={() => navigation.goBack()}
        headingText="Change number"
      />
      </View>

      {/* FlatList */}
      <FlatList
        contentContainerStyle={{ padding: 0 }}
        data={DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CommunityItem item={item} />}
        showsVerticalScrollIndicator={false}
      />

      {/* Fixed Button at Bottom */}
      <View style={{ padding: 20 }}>
        <CustomButton
          title="Next"
          onPress={() => console.log('Next pressed')}
          fullWidth={false} // WhatsApp style button full width
        />
      </View>
    </View>
  );
};

export default ChangenumberScreen;
