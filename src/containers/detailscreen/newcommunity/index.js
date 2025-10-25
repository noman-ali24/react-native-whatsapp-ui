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
    image: ICONS.communityIcon,
    title: 'Create a new community',
    description:
      'Bring together a neighbourhood, school or more. Create topic-based groups for members, and easily send them admin announcements.',
    linkText: 'See example',
    linkText1:'communities',
  },
];

const CommunityItem = ({ item }) => (
  <View style={{ alignItems: 'center', marginBottom: 40 }}>
    {/* Top Icon */}
    <Image
      source={item.image}
      resizeMode="contain"
      style={{ width: 220, height: 220, marginBottom: 25 }}
    />

    {/* Title */}
    <Text
      style={{
        fontWeight: '600',
        fontSize: 22,
        textAlign: 'center',
        marginBottom: 15,
        color: colors.black,
      }}
    >
      {item.title}
    </Text>

    {/* Description */}
    <Text
      style={{
        textAlign: 'center',
        color: colors.grayDark,
        fontSize: 15,
        paddingHorizontal: 25,
        lineHeight: 22,
        marginBottom: 20,
      }}
    >
      {item.description}
    </Text>

    {/* Example Link */}
    <TouchableOpacity activeOpacity={0.7}>
      <Text
        style={{
          color: colors.link,
          fontWeight: '500',
          fontSize: 16,
          textAlign: 'center',
        }}
      >
        {item.linkText}
      </Text>
    </TouchableOpacity>
    <TouchableOpacity activeOpacity={0.7}>
      <Text
        style={{
          color: colors.link,
          fontWeight: '500',
          fontSize: 16,
          textAlign: 'center',
        }}
      >
        {item.linkText1}
      </Text>
    </TouchableOpacity>
  </View>
);

const CreateCommunityScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      {/* Header */}
      <AppHeader
        leftIcon={ICONS.backIcon}
        onLeftIconPress={() => navigation.goBack()}
      />

      {/* Content */}
      <FlatList
        contentContainerStyle={{ padding: 20, flexGrow: 1, justifyContent: 'center' }}
        data={DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CommunityItem item={item} />}
        showsVerticalScrollIndicator={false}
      />

      {/* Fixed Button at Bottom */}
      <View style={{ padding: 20 }}>
        <CustomButton
          title="Get started"
          onPress={() => navigation.navigate('CreateNewCommunity')}
        />
      </View>
    </View>
  );
};

export default CreateCommunityScreen;
