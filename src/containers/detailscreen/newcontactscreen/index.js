import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Switch,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppHeader from '../../../components/customheader';
import CustomIcon from '../../../components/customicons';
import { ICONS } from '../../../assets';
import { colors } from '../../../constants';
import CustomButton from '../../../components/custombutton';
import PhoneInput from 'react-native-phone-number-input';

const NewContactScreen = () => {
  const navigation = useNavigation();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [syncEnabled, setSyncEnabled] = useState(true);
  const [syncToEmail, setSyncToEmail] = useState();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
      <ScrollView contentContainerStyle={{ }}>
        {/* Header */}
        <View style={{ borderBottomWidth:1, borderBottomColor:colors.border }}>

        <AppHeader
          leftIcon={ICONS.backIcon}
          onLeftIconPress={() => navigation.goBack()}
          headingText="New contact"
        />
          </View>
        <View style={{ paddingHorizontal: 16, paddingTop: 10 }}>

        {/* Name Inputs */}
        <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 15 }}>
          <CustomIcon name="requestIcon" size={24} color={colors.text} />
          <View style={{ flex: 1, marginLeft: 10 }}>
            <TextInput
              style={{
                backgroundColor: colors.white,
                color: colors.black,
                borderRadius: 8,
                paddingHorizontal: 15,
                paddingVertical: 12,
                marginBottom: 10,
                borderWidth: 1,
                borderColor: colors.border,
              }}
              placeholder="First name"
              placeholderTextColor={colors.text}
              value={firstName}
              onChangeText={setFirstName}
            />
            <TextInput
              style={{
                backgroundColor: colors.white,
                color: colors.black,
                borderRadius: 8,
                paddingHorizontal: 15,
                paddingVertical: 12,
                borderWidth: 1,
                borderColor: colors.border,
              }}
              placeholder="Last name"
              placeholderTextColor={colors.text}
              value={lastName}
              onChangeText={setLastName}
            />
          </View>
        </View>

        {/* Phone Input */}
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
          <CustomIcon name="callIcon" size={24} color={colors.text} />
          <View style={{ flex: 1, marginLeft: 10 }}>
            <PhoneInput
              defaultCode="PK"
              layout="first"
              containerStyle={{
                width: '100%',
                height: 50,
                borderRadius: 8,
                borderWidth: 1,
                borderColor: colors.border,
                marginBottom: 10,
              }}
              textContainerStyle={{
                backgroundColor: colors.white,
                paddingVertical: 0,
                borderRadius: 8,
              }}
              value={phone}
              onChangeText={setPhone}
              textInputStyle={{ color: colors.black }}
            />
          </View>
        </View>

        {/* Sync Toggle */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 20,
          }}
        >
          <CustomIcon name="syncIcon" size={24} color="#aaa" />
          <Text style={{ flex: 1, color: colors.black, fontSize: 16, marginLeft: 10 }}>
            Sync contact to phone
          </Text>
          <Switch
            trackColor={{ false: colors.border, true: colors.success }}
            thumbColor={syncEnabled ? colors.success : colors.light}
            ios_backgroundColor={colors.gray}
            onValueChange={() => setSyncEnabled(prev => !prev)}
            value={syncEnabled}
          />
        </View>

        {/* Sync To */}
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 30 }}>
          <View style={{ width: 24 }} />
          <View
            style={{
              flex: 1,
              backgroundColor: colors.white,
              borderRadius: 8,
              paddingHorizontal: 15,
              paddingVertical: 10,
              borderWidth: 1,
              borderColor: colors.border,
            }}
          >
            <Text style={{ color: colors.text, fontSize: 12, marginBottom: 5 }}>Sync to</Text>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <TextInput
                style={{
                  flex: 1,
                  backgroundColor: colors.white,
                  color: colors.black,
                  borderRadius: 8,
                  paddingHorizontal: 15,
                  paddingVertical: 12,
                  borderWidth: 1,
                  borderColor: colors.border,
                  marginRight: 10,
                }}
                placeholder="Email"
                placeholderTextColor={colors.text}
                value={syncToEmail}
                onChangeText={setSyncToEmail}
              />
              <CustomIcon name="arrowDropDown" size={20} color="#888" />
            </View>
          </View>
        </View>
        </View>
      </ScrollView>

      {/* Save Button */}
      <View style={{ padding: 20 }}>
        <CustomButton title="Save" fullWidth={true} onPress={() => navigation.goBack()} />
      </View>
    </SafeAreaView>
  );
};

export default NewContactScreen;
