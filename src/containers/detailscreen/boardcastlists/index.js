import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  Image,
} from 'react-native';
import { ICONS } from '../../../assets';
import AppHeader from '../../../components/customheader';
import { colors } from '../../../constants';
import CustomFAB from '../../../components/customFab';

const broadcasts = []; // empty broadcasts list

const BroadcastsScreen = ({ navigation }) => {
  const sent = 0;
  const remaining = 35;

  const renderItem = ({ item }) => (
    <View
      style={{
        padding: 16,
        borderBottomWidth: 1,
        borderColor: '#eee',
      }}
    >
      <Text style={{ fontSize: 16 }}>{item.title}</Text>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white, paddingHorizontal: 16 }}>
      {/* Header */}
      <AppHeader
        leftIcon={ICONS.backIcon}
        headingText={'Broadcast'}
        onLeftIconPress={() => navigation.goBack()}
      />

      {/* Stats */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: 12,
        }}
      >
        <Text style={{ fontWeight: '600', fontSize: 14, color: colors.black }}>This month</Text>
        <Text style={{ fontWeight: '600', fontSize: 14, color: colors.black }}>01 Sept - 30 Sept</Text>
      </View>

      {/* Counts */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginTop: 8,
          marginBottom: 8,
        }}
      >
        <View style={{ alignItems: 'center', width: 80 }}>
          <Text style={{ fontWeight: '600', fontSize: 24, color: colors.black }}>{sent}</Text>
          <Text style={{ fontSize: 12, color: colors.text }}>Sent</Text>
        </View>

        <View style={{ flex: 1 }} />

        <View style={{ alignItems: 'center', width: 80 }}>
          <Text style={{ fontWeight: '600', fontSize: 24, color: colors.black }}>{remaining}</Text>
          <Text style={{ fontSize: 12, color: colors.text }}>Remaining</Text>
        </View>
      </View>

      {/* Progress Bar */}
      <View
        style={{
          height: 8,
          backgroundColor: colors.clay,
          borderRadius: 8,
          overflow: 'hidden',
          marginVertical: 8,
        }}
      >
        <View
          style={{
            height: '100%',
            backgroundColor: colors.gray,
            borderRadius: 8,
            width: '0%', // set dynamically later when percent logic is added
          }}
        />
      </View>

      {/* Info Text */}
      <Text style={{ fontSize: 13, color: colors.text, marginBottom: 12 }}>
        Send up to 35 broadcasts per month.{' '}
        <Text style={{ color: 'green', fontWeight: '700' }}>Learn more</Text>
      </Text>

      {/* List */}
      <FlatList
        data={broadcasts}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ flexGrow: 1 }}
        ListEmptyComponent={
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: 60,
            }}
          >
            <Text style={{ fontSize: 16, color: colors.black }}>No broadcasts</Text>
          </View>
        }
      />

      {/* Floating Button */}
     <CustomFAB
  buttons={[
    {
      iconName: "plusIcon",
      size: 60,
      bgColor: colors.primary,
      borderRadius: 20,
      // onPress: () =>
        // navigation.navigate("NewChatScreen",),
    },
  ]}
/>

    </SafeAreaView>
  );
};

export default BroadcastsScreen;
