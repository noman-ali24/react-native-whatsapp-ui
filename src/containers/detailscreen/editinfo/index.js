import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Switch,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import {colors} from '../../../constants';
import AppHeader from '../../../components/customheader';
import {ICONS} from '../../../assets';
import {useNavigation} from '@react-navigation/native';
import CustomIcon from '../../../components/customicons';
import CustomButton from '../../../components/custombutton';
import PhoneInput from 'react-native-phone-number-input';

const EditContactScreen = () => {
  const navigation = useNavigation();

  const menuItems = [
    {title: 'Delete contact', onPress: () => navigation.navigate('')},
  ];

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: colors.white}}>
      <StatusBar backgroundColor={colors.white} barStyle={'dark-content'} />

      {/* Header */}
      <View style={{borderBottomWidth: 1, borderBottomColor: colors.border ,
        
      }}>
        <AppHeader
          leftIcon={ICONS.backIcon}
          onLeftIconPress={() => navigation.goBack()}
          headingText={'Edit contact'}
          secondRightIcon={ICONS.threedotIcon}
          isMenu={true}
          isShowMenuIcon={true}
          menuContent={menuItems}
        />
      </View>

      {/* Content */}
      <ScrollView style={{padding: 20}}>
        {/* First name */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 20,
          }}>
          <CustomIcon name="userIcon" style={{marginRight: 10}} />
          <View style={{flex: 1, marginLeft: 15}}>
            <Text style={{fontSize: 14, color: '#666'}}>First name</Text>
            <TextInput
              placeholder="First name"
              style={{
                borderWidth: 1,
                borderColor: '#ccc',
                fontSize: 16,
                paddingVertical: 15,
              }}
            />
          </View>
        </View>

        {/* Last name */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 20,
          }}>
          <CustomIcon name="userIcon" style={{marginRight: 10}} />
          <View style={{flex: 1, marginLeft: 15}}>
            <Text style={{fontSize: 14, color: '#666'}}>Last name</Text>
            <TextInput
              placeholder="Last name"
              style={{
                borderWidth: 1,
                borderColor: '#ccc',
                fontSize: 16,
                paddingVertical: 15,
              }}
            />
          </View>
        </View>

        {/* Phone */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 20,
          }}>
          <CustomIcon name="callIcon" style={{marginRight: 10}} />
          <View
            style={{
              flex: 1,
              marginLeft: 15,

              flexDirection: 'row',
            }}>
            {/* Country */}
            <View style={{}}>
              <Text style={{fontSize: 14, color: '#666'}}>Country</Text>
              <PhoneInput
                defaultCode="PK"
                layout="first"
                autoFocus
                flagButtonStyle={{
                  borderWidth: 1,
                  borderColor: colors.border,
                  height: 50,
                }}
                textContainerStyle={{
                  borderWidth: 1,
                  borderColor: colors.border,
                  height: 50,
                  paddingVertical: 0,
                  left: 5,
                  backgroundColor: colors.white,
                }}
              />
            </View>
          </View>
        </View>

        {/* Sync toggle */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 25,
          }}>
          <View
            style={{
              flexDirection: 'row',
              marginLeft: 15,
              alignItems: 'center',
            }}>
            <CustomIcon name="syncIcon" style={{marginRight: 10}} />
            <Text style={{fontSize: 16, color: '#333'}}>
              Sync contact to phone
            </Text>
          </View>
          <Switch
            trackColor={{false: '#ccc', true: '#4CAF50'}}
            thumbColor={'#fff'}
          />
        </View>

        {/* Sync account */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 40,
          }}>
          <CustomIcon name="emailIcon" style={{marginRight: 10}} />
          <View
            style={{
              flex: 1,
              paddingVertical: 15,
              marginLeft: 15,

              borderWidth: 1,
              borderColor: '#ccc',
            }}>
            <Text style={{fontSize: 14, color: '#666'}}>Sync to</Text>
          </View>
        </View>
      </ScrollView>

      {/* Save button fixed bottom */}
      <View style={{padding: 20}}>
        <CustomButton fullWidth={true} title={'Save'} />
      </View>
    </SafeAreaView>
  );
};

export default EditContactScreen;
