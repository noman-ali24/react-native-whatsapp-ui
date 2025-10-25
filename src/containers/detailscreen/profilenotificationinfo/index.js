import {ScrollView, StatusBar, Text, View, Switch} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {colors} from '../../../constants';
import AppHeader from '../../../components/customheader';
import {ICONS} from '../../../assets';
import React, {useState} from 'react';

const Notificationinfo = ({navigation}) => {
  const [muteChat, setMuteChat] = useState(false);

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: colors.white}}>
      <StatusBar backgroundColor={colors.white} barStyle={'dark-content'} />

      {/* Header */}
      <View style={{borderBottomWidth: 1, borderBottomColor: colors.border}}>
        <AppHeader
          leftIcon={ICONS.backIcon}
          onLeftIconPress={() => navigation.goBack()}
          headingText={'Notifications'}
        />
      </View>

      {/* Content */}
      <ScrollView>
        {/* Messages Section */}
        <View
          style={{
            paddingHorizontal: 16,
            paddingVertical: 12,
          }}>
          <Text
            style={{
              fontSize: 13,
              fontWeight: '600',
              color: colors.text,
              marginBottom: 10,
            }}>
            Messages
          </Text>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingVertical: 14,
            }}>
            <Text style={{fontSize: 15, color: colors.black}}>Mute</Text>
            <Switch
              value={muteChat}
              onValueChange={setMuteChat}
              thumbColor={muteChat ? colors.success : colors.border}
            />
          </View>

          <View
            style={{
              flexDirection: 'column',
              paddingVertical: 14,
            }}>
            <Text style={{fontSize: 15, color: colors.black}}>
              Notification tone
            </Text>
            <Text style={{fontSize: 14, color: colors.gray}}>Default</Text>
          </View>

          <View
            style={{
              flexDirection: 'column',
              paddingVertical: 14,
            }}>
            <Text style={{fontSize: 15, color: colors.black}}>Vibrate</Text>
            <Text style={{fontSize: 14, color: colors.gray}}>Default</Text>
            
          </View>
        </View>

        {/* Advanced */}
        <View
          style={{
            padding: 16,
            
              borderBottomWidth: 1,
              borderBottomColor: colors.border,
          }}>
          <Text style={{fontSize: 13, fontWeight: '600', color: colors.text}}>
            Advanced settings
          </Text>
        </View>

        {/* Calls Section */}
        <View
          style={{
            paddingHorizontal: 16,
            paddingVertical: 12,
          }}>
          <Text
            style={{
              fontSize: 13,
              fontWeight: '600',
              color: colors.text,
              marginBottom: 10,
            }}>
            Calls
          </Text>

          <View
            style={{
              flexDirection: 'column',
              paddingVertical: 14,
            }}>
            <Text style={{fontSize: 15, color: colors.black}}>Ringtone</Text>
            <Text style={{fontSize: 14, color: colors.gray}}>Default</Text>
          </View>

          <View
            style={{
              flexDirection: 'column',
              paddingVertical: 14,
            }}>
            <Text style={{fontSize: 15, color: colors.black}}>Vibrate</Text>
            <Text style={{fontSize: 14, color: colors.gray}}>Default</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Notificationinfo;
