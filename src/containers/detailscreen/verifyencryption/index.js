import {
  Image,
  SafeAreaView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import AppHeader from '../../../components/customheader';
import {ICONS} from '../../../assets';
import {colors} from '../../../constants';
import CustomIcon from '../../../components/customicons';
import {useNavigation} from '@react-navigation/native';

const VerifyEncryption = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: colors.white}}>
      <StatusBar backgroundColor={colors.white} barStyle={'dark-content'} />

      <View style={{borderBottomWidth: 1, borderBottomColor: colors.border}}>
        <AppHeader
          leftIcon={ICONS.backIcon}
          onLeftIconPress={() => navigation.goBack()}
          headingText={'Verify Encryption'}
        />
      </View>

      <View
        style={{
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          paddingVertical: 20,
          paddingBottom: 50,
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
        }}>
        <Image
          source={ICONS.verfyerpIcon}
          style={{
            width: 150,
            height: 150,
          }}
        />
        <Text style={{fontSize: 16, paddingTop: 20, color: colors.black}}>
          End-to-end Encryption was automatically verified
        </Text>
      </View>

      <View>
        <Text
          style={{
            fontSize: 14,
            color: colors.text,
            paddingVertical: 30,
            paddingHorizontal: 20,
          }}>
          Other ways to verify Encryption
        </Text>
      </View>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 20,
          paddingVertical: 15,
        }}>
        <CustomIcon name="qrIcon" size={20} color={colors.primary} />
        <Text
          style={{
            fontSize: 14,
            color: colors.black,
            marginLeft: 15,
          }}>
          Scan a QR code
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
        <CustomIcon name="inputemojiIcon" size={20} color={colors.primary} />
        <Text
          style={{
            fontSize: 14,
            color: colors.black,
            marginLeft: 15,
          }}>
          Compare a 60-digit number
        </Text>
      </View>
      <TouchableOpacity
        activeOpacity={0.7}
        style={{
          padding: 40,
          alignItems: 'center',
        }}>
        <Text style={{fontSize: 14, color: colors.primary, fontWeight: '500'}}>
          Learn how this works
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default VerifyEncryption;
