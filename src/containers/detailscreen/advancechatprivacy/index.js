import {Image, StatusBar, Switch, Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import AppHeader from '../../../components/customheader';
import {ICONS} from '../../../assets';
import {colors} from '../../../constants';
import CustomIcon from '../../../components/customicons';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';

const AdvanceChatPrivacy = () => {
    const navigation = useNavigation()
      const [muteChat, setMuteChat] = useState(false);
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: colors.white}}>
      <StatusBar backgroundColor={colors.white} barStyle={'dark-content'} />

      <View style={{borderBottomWidth: 1, borderBottomColor: colors.border}}>
        <AppHeader
          leftIcon={ICONS.backIcon}
          onLeftIconPress={() => navigation.goBack()}
          headingText={'Advance chat privacy'}
        />
      </View>
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          paddingVertical: 20,
          paddingBottom: 10,
        }}>
        <Image
          source={ICONS.advancechatIcon}
          style={{
            width: 80,
            height: 80,
          }}
        />
      </View>
      <View
        style={{
          paddingHorizontal: 20,
          paddingVertical: 15,
        }}>
        <Text
          style={{
            fontSize: 15,
            color: colors.black,
            marginLeft: 15,
          }}>
          Limit how message and media from this chat can be shared outside of
          whatsapp
        </Text>
      </View>
      <View
        style={{
          paddingHorizontal: 20,
          paddingVertical: 5,
        }}>
        <Text
          style={{
            fontSize: 12,
            color: colors.text,
            marginLeft: 15,
          }}>
          Your personal message are protected with end-to-end encryption even if
          you don't turn on advanced chat privacy. no one outside of the chat,
          not even WhatsApp or Meta, can read listen to, share them.
        </Text>
      </View>
      <View
        style={{
          paddingHorizontal: 20,
          paddingVertical: 5,
        }}>
        <Text
          style={{
            fontSize: 14,
            color: colors.text,
            marginLeft: 15,
          }}>
          If you trun of this on, people in this chat
        </Text>
      </View>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 20,
          paddingVertical: 15,
        }}>
        <CustomIcon name="imageIcon" size={20} color={colors.primary} />
        <Text
          style={{
            fontSize: 15,
            color: colors.black,
            marginLeft: 15,
          }}>
            Can't save media to their device gallery automatically
        </Text>
      </View>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 20,
          paddingVertical: 15,
          paddingBottom: 30,
        }}>
        <CustomIcon name="aiIcon" size={20} color={colors.primary} />
        <Text
          style={{
            fontSize: 15,
            color: colors.black,
            marginLeft: 15,
          }}>
            Can't ise AI features like mentioning \@Meta AI or summarsing unread messages
        </Text>
      </View>
      
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 20,
          paddingVertical: 15,
          paddingBottom: 30,
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
        }}>
        <CustomIcon name="exportIcon" size={20} color={colors.primary} />
        <Text
          style={{
            fontSize: 15,
            color: colors.black,
            marginLeft: 15,
          }}>
            Can't export the chat
        </Text>
      </View>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingVertical: 14,
                    
          paddingHorizontal: 20,
          paddingBottom: 30,
                  }}>
                  <Text style={{fontSize: 15, color: colors.black}}>Advance chst privacy</Text>
                  <Switch
                    value={muteChat}
                    onValueChange={setMuteChat}
                    thumbColor={muteChat ? colors.success : colors.border}
                  />
                </View>
      
    </SafeAreaView>
  );
};
export default AdvanceChatPrivacy;
