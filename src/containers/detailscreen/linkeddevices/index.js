import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppHeader from '../../../components/customheader';
import { ICONS } from '../../../assets';
import { colors } from '../../../constants';
import CustomButton from '../../../components/custombutton';

const devices = [
  {
    id: '1',
    name: 'Google Chrome (Windows)',
    lastActive: 'Last active today at 2:31 pm',
    icon: ICONS.chromeIcon
  },
];

const Linkeddevices = () => {
  const navigation = useNavigation();

  const renderDeviceItem = ({ item }) => (
    <TouchableOpacity
      style={{
        flexDirection: 'row',
        paddingHorizontal: 16,
        paddingVertical: 14,
        alignItems: 'center',
        backgroundColor:colors.light
      }}
      onPress={() => console.log(`Log out from ${item.name}`)}
      activeOpacity={0.7}
    >
      <Image
        source={item.icon }
        style={{ width: 36, height: 36, resizeMode: 'contain', borderRadius: 5 }}
      />
      <View style={{ marginLeft: 12 }}>
        <Text style={{ fontWeight: '500', fontSize: 16, color: colors.black }}>
          {item.name}
        </Text>
        <Text style={{ fontSize: 13, color: colors.text, marginTop: 2 }}>
          {item.lastActive}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const renderHeader = () => (
    <>
      <AppHeader
        leftIcon={ICONS.backIcon}
        headingText="Linked Device"
        onLeftIconPress={() => navigation.goBack()}
      />

      {/* Illustration */}
      <View style={{ alignItems: 'center', marginVertical: 24 }}>
        <Image
          source={ICONS.linkedeviceIcon}
          style={{ width: 120, height: 120, resizeMode: 'contain' }}
        />
      </View>

      {/* Description */}
      <View style={{ paddingHorizontal: 16,marginBottom:20 }}>
        <Text style={{ fontSize: 14, color: colors.text, textAlign: 'center' }}>
          You can link other devices to this account.{' '}
          <Text style={{ color: colors.link }}>Learn more</Text>
        </Text>
      </View>

      {/* Link a device button */}
      <CustomButton
        title="Link a Device"
        onPress={() => console.log('Clicked')}
      />

      {/* Device status */}
      <View style={{ marginTop: 32, paddingHorizontal: 16, backgroundColor: colors.light }}>
        <Text style={{ fontWeight: '600', fontSize: 14, color: colors.text }}>
          Device Status
        </Text>
        <Text style={{ fontSize: 12, color: colors.text, marginTop: 4 }}>
          Tap a device to log out.
        </Text>
      </View>
    </>
  );

  const renderFooter = () => (
    <View
  style={{
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 30,
    marginHorizontal: 16,
  }}
>
  <Text
    style={{
      fontSize: 13,
      color: colors.text,
      flexShrink: 1,
      textAlign: 'center',
    }}
  >
    Your personal messages are{' '}
    <Text style={{ color: colors.primary, fontWeight: 'bold' }}>
      end-to-end encrypted
    </Text>{' '}
    on all your devices.
  </Text>
</View>

  );

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: colors.white, paddingHorizontal: 16 }}
    >
      <FlatList
        data={devices}
        keyExtractor={(item) => item.id}
        renderItem={renderDeviceItem}
        ListHeaderComponent={renderHeader}
        ListFooterComponent={renderFooter}
        ItemSeparatorComponent={() => (
          <View
            style={{ height: 1, backgroundColor: colors.border, marginHorizontal: 16 }}
          />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
};

export default Linkeddevices;
