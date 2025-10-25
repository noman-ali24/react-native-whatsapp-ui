import {
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import AppHeader from '../../../components/customheader';
import CustomButton from '../../../components/custombutton';
import {ICONS} from '../../../assets';
import {colors} from '../../../constants';
import PhoneInput from 'react-native-phone-number-input';
import { useDispatch } from 'react-redux';
import { setUserData } from '../../../redux/store/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const DeleteAccountScreen = () => {
    const dispatch = useDispatch();

  return (
    <View style={{flex: 1, backgroundColor: colors.white}}>
      <AppHeader
        leftIcon={ICONS.backIcon}
        headingText={'Delete this account'}
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* Warning */}
        <View style={{flexDirection: 'row', alignItems: 'center', padding: 16}}>
          <Image
            source={ICONS.warning}
            tintColor={colors.danger}
            style={{height: 28, width: 28, marginRight: 12}}
          />
          <Text style={{fontSize: 16, fontWeight: '500', color: colors.danger}}>
            If you delete this account:
          </Text>
        </View>

        {/* Warning Details */}
        <View style={{paddingHorizontal: 20, marginBottom: 12}}>
          <Text style={{fontSize: 14, color: colors.grayDark, lineHeight: 20}}>
            • The account will be deleted from WhatsApp and all your devices
          </Text>
          <Text style={{fontSize: 14, color: colors.grayDark, lineHeight: 20}}>
            • Your message history will be erased
          </Text>
          <Text style={{fontSize: 14, color: colors.grayDark, lineHeight: 20}}>
            • You will be removed from all your WhatsApp groups
          </Text>
          <Text style={{fontSize: 14, color: colors.grayDark, lineHeight: 20}}>
            • Your Google storage backup will be deleted
          </Text>
          <Text style={{fontSize: 14, color: colors.grayDark, lineHeight: 20}}>
            • Any channels you created will be deleted
          </Text>
        </View>

        <View style={{borderBottomWidth: 1, borderColor: colors.clay, marginVertical: 12}} />

        {/* Change number */}
        <View style={{flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginTop: 10}}>
          <Image
            source={ICONS.mobilearrow}
            tintColor={colors.grayDark}
            style={{height: 28, width: 28, marginRight: 12}}
          />
          <Text style={{fontSize: 16, fontWeight: '500', color: colors.black}}>
            Change number instead?
          </Text>
        </View>

        <View style={{ paddingHorizontal:20,alignItems: 'center', borderBottomWidth: 1, borderColor: colors.clay, paddingVertical: 15}}>
          <CustomButton
            title={'Change number'}
          />
        </View>

        {/* Info */}
        <View style={{paddingHorizontal: 20, marginTop: 20}}>
          <Text style={{color: colors.grayDark, fontSize: 14, lineHeight: 20}}>
            To delete your account, confirm your country code and enter your phone number.
          </Text>
        </View>

        {/* Country */}
        <View style={{paddingHorizontal: 20, marginTop: 25, marginBottom: 10}}>
          <Text style={{color: colors.grayDark, fontSize: 13, marginBottom: 5}}>Country</Text>
          <TouchableOpacity style={{flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, borderColor: colors.clay, paddingVertical: 8}}>
            <Text style={{fontSize: 16, color: colors.black}}>Pakistan</Text>
            <Image
              source={ICONS.dropdown}
              tintColor={colors.gray}
              style={{height: 18, width: 18}}
            />
          </TouchableOpacity>
        </View>

        {/* Phone Input */}
        <View style={{paddingHorizontal: 20, marginTop: 20}}>
          <Text style={{color: colors.grayDark, fontSize: 13, marginBottom: 5}}>Phone</Text>
          <PhoneInput
            defaultCode="PK"
            layout="first"
            autoFocus
            flagButtonStyle={{
              borderBottomWidth: 1,
              borderColor: colors.primary,
              height: 50,
            }}
            textContainerStyle={{
              borderBottomWidth: 1,
              borderColor: colors.primary,
              height: 50,
              paddingVertical: 0,
              left: 15,
              backgroundColor: colors.white,
            }}
          />
        </View>

        {/* Delete Button */}
        <View style={{marginTop: 40, alignItems: 'center', paddingBottom: 40}}>
          <CustomButton
            title={'Delete account'}
            onPress={() => {
          dispatch(setUserData(null));
          AsyncStorage.removeItem('userData');
        }}
            fullWidth={false}
            bgColor={colors.danger}
            textColor={colors.white}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default DeleteAccountScreen;
