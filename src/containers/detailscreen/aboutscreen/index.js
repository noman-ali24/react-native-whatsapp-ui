import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CustomIcon from '../../../components/customicons';
import { ICONS } from '../../../assets';
import { colors } from '../../../constants';
import CustomButton from '../../../components/custombutton';

const predefinedStatuses = [
  "Available",
  "Busy",
  "At work",
  "In a meeting",
  "Sleeping 😴",
  "At the gym 💪",
];

const AboutScreen = () => {
  const navigation = useNavigation();
  const [about, setAbout] = useState('Hey there! I am using WhatsApp Clone.');

  const selectStatus = (status) => {
    setAbout(status);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {/* Header */}
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <CustomIcon name="backIcon" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={{ flex: 1, textAlign: 'center', fontSize: 18, fontWeight: 'bold', color: colors.text }}>
            About
          </Text>
          <View style={{ width: 24 }} /> {/* Spacer */}
        </View>

        {/* About Input */}
        <View style={{ marginBottom: 30 }}>
          <Text style={{ fontSize: 14, color: colors.gray, marginBottom: 10 }}>About</Text>
          <TextInput
            style={{
              backgroundColor: colors.container,
              color: colors.text,
              paddingHorizontal: 15,
              paddingVertical: 12,
              borderRadius: 8,
              borderWidth: 1,
              borderColor: colors.border,
              textAlignVertical: 'top',
              minHeight: 80,
            }}
            multiline
            maxLength={140}
            placeholder="Tell something about yourself"
            placeholderTextColor={colors.gray}
            value={about}
            onChangeText={setAbout}
          />
          <Text style={{ alignSelf: 'flex-end', marginTop: 5, color: colors.gray }}>
            {about.length}/140
          </Text>
        </View>

        {/* Predefined Statuses */}
        <View>
          <Text style={{ fontSize: 14, color: colors.gray, marginBottom: 10 }}>Select Status</Text>
          {predefinedStatuses.map((status, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => selectStatus(status)}
              style={{
                paddingVertical: 12,
                paddingHorizontal: 10,
                backgroundColor: about === status ? colors.success : colors.container,
                borderRadius: 8,
                marginBottom: 10,
              }}
            >
              <Text style={{ color: about === status ? colors.white : colors.text }}>{status}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Save Button */}
        <View style={{ marginTop: 20 }}>
          <CustomButton
            title="Save"
            fullWidth
            onPress={() => navigation.goBack()}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AboutScreen;
