import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import TabNavigation from '../tabnavigation';
import CallScreen from '../../containers/screen/CallsScreen';
import ChatScreen from '../../containers/screen/chatsScreen';
import NewChatScreen from '../../containers/detailscreen/newChatScreen';
import ChatDetailScreen from '../../containers/detailscreen/chatdetal';
import CallDetailScreen from '../../containers/detailscreen/calldetail';
import SettingsScreen from '../../containers/detailscreen/settingsScreen';
import Newgroup from '../../containers/detailscreen/newgroup';
import Linkeddevices from '../../containers/detailscreen/linkeddevices';
import Starred from '../../containers/detailscreen/starred';
import Account from '../../containers/detailscreen/account';
import { colors } from '../../constants';
import ProfileScreen from '../../containers/detailscreen/profile';
import SecurityNotificationScreen from '../../containers/detailscreen/securitynotification';
import PrivacyScreen from '../../containers/detailscreen/privacy';
import CreateCommunityScreen from '../../containers/detailscreen/newcommunity';
import BroadcastsScreen from '../../containers/detailscreen/boardcastlists';
import DeleteAccountScreen from '../../containers/detailscreen/deleteaccount';
import RemoveAccountScreen from '../../containers/detailscreen/accountremove';
import RequestAccountInfoScreen from '../../containers/detailscreen/requestaccountinfo';
import TwoStepScreen from '../../containers/detailscreen/twostepverification';
import EmailScreen from '../../containers/detailscreen/emailaddress';
import PasskeysScreen from '../../containers/detailscreen/passkey';
import AvatarScreen from '../../containers/detailscreen/avatar';
import ListScreen from '../../containers/detailscreen/list';
import Chat from '../../containers/detailscreen/chat';
import ChatSettingsScreen from '../../containers/detailscreen/chat';
import NotificationScreen from '../../containers/detailscreen/notification';
import StorageScreen from '../../containers/detailscreen/storage';
import accessibiltyScreen from '../../containers/detailscreen/accessibility';
import AccessibiltyScreen from '../../containers/detailscreen/accessibility';
import HelpScreen from '../../containers/detailscreen/help';
import AppupdateScreen from '../../containers/detailscreen/appupdate';
import InviteFriendScreen from '../../containers/detailscreen/invitefriend';
import NewCallScreen from '../../containers/detailscreen/newcall';
import Favourite from '../../containers/detailscreen/favourite';
import LastSeenScreen from '../../containers/detailscreen/lastSeenScreen';
import ProfilePhotoScreen from '../../containers/detailscreen/profilephoto';
import AboutPrivacyScreen from '../../containers/detailscreen/about';
import StatusPrivacyScreen from '../../containers/detailscreen/status';
import ProfileInfoScreen from '../../containers/detailscreen/profileinfo';
import CallingScreen from '../../containers/detailscreen/callingscreen';
import AllGroupsScreen from '../../containers/detailscreen/allgroupscreen';
import VideoCallScreen from '../../containers/detailscreen/videocallingscreen';
import NameScreen from '../../containers/detailscreen/NameScreen';
import NewContactScreen from '../../containers/detailscreen/newcontactscreen';
import AboutScreen from '../../containers/detailscreen/aboutscreen';
import ProfilePictureScreen from '../../containers/detailscreen/profilepicturescreen/iindex';
import ChangenumberScreen from '../../containers/detailscreen/changenumber/index.';
import DefaulttimerScreen from '../../containers/detailscreen/defaulttimerscreen';
import GroupPrivacyScreen from '../../containers/detailscreen/GroupPrivacyScreen';
import CreateNewCommunity from '../../containers/detailscreen/createnewcommunity';
import DisappearingMessage from '../../containers/detailscreen/disappearingmessage';
import Notificationinfo from '../../containers/detailscreen/profilenotificationinfo';
import VerifyEncryption from '../../containers/detailscreen/verifyencryption';
import AdvanceChatPrivacy from '../../containers/detailscreen/advancechatprivacy';
import EditContactScreen from '../../containers/detailscreen/editinfo';
import ShareContactScreen from '../../containers/detailscreen/shareinfo';
import Addtolist from '../../containers/detailscreen/addtolist';

const Stack = createStackNavigator();

const AppStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="TabNavigation"
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: colors.light },
      }}
    >
      <Stack.Screen name="TabNavigation" component={TabNavigation} />
      <Stack.Screen name="CallScreen" component={CallScreen} />
      <Stack.Screen name="CallDetailScreen" component={CallDetailScreen} />
      <Stack.Screen name="ChatScreen" component={ChatScreen} />
      <Stack.Screen name="ChatDetailScreen" component={ChatDetailScreen} />
      <Stack.Screen name="NewChatScreen" component={NewChatScreen} />
      <Stack.Screen name="SettingsScreen" component={SettingsScreen} />
      <Stack.Screen name="Newgroup" component={Newgroup} />
      <Stack.Screen name="CreateCommunityScreen" component={CreateCommunityScreen} />
      <Stack.Screen name="BroadcastsScreen" component={BroadcastsScreen} />
      <Stack.Screen name="Linkeddevices" component={Linkeddevices} />
      <Stack.Screen name="Starred" component={Starred} />
      <Stack.Screen name="Account" component={Account} />
      <Stack.Screen name="ProfileScreen" component={ProfileScreen}/>
      <Stack.Screen name="SecurityNotificationScreen" component={SecurityNotificationScreen}/>
      <Stack.Screen name="PrivacyScreen" component={PrivacyScreen}/>
      <Stack.Screen name="DeleteAccountScreen" component={DeleteAccountScreen}/>
      <Stack.Screen name="RemoveAccountScreen" component={RemoveAccountScreen}/>
      <Stack.Screen name="RequestAccountInfoScreen" component={RequestAccountInfoScreen}/>
      <Stack.Screen name="TwoStepScreen" component={TwoStepScreen}/>
      <Stack.Screen name="EmailScreen" component={EmailScreen}/>
      <Stack.Screen name="PasskeysScreen" component={PasskeysScreen}/>
      <Stack.Screen name="AvatarScreen" component={AvatarScreen}/>
      <Stack.Screen name="ListScreen" component={ListScreen}/>
      <Stack.Screen name="ChatSettingsScreen" component={ChatSettingsScreen}/>
      <Stack.Screen name="NotificationScreen" component={NotificationScreen}/>
      <Stack.Screen name="StorageScreen" component={StorageScreen}/>
      <Stack.Screen name="AccessibiltyScreen" component={AccessibiltyScreen}/>
      <Stack.Screen name="HelpScreen" component={HelpScreen}/>
      <Stack.Screen name="AppupdateScreen" component={AppupdateScreen}/>
      <Stack.Screen name="InviteFriendScreen" component={InviteFriendScreen}/>
      <Stack.Screen name="NewCallScreen" component={NewCallScreen}/>
      <Stack.Screen name="Favourite" component={Favourite}/>
      <Stack.Screen name="LastSeenScreen" component={LastSeenScreen}/>
      <Stack.Screen name="ProfilePhotoScreen" component={ProfilePhotoScreen}/>
      <Stack.Screen name="AboutPrivacyScreen" component={AboutPrivacyScreen}/>
      <Stack.Screen name="StatusPrivacyScreen" component={StatusPrivacyScreen}/>
      <Stack.Screen name="ProfileInfoScreen" component={ProfileInfoScreen}/>
      <Stack.Screen name="CallingScreen" component={CallingScreen}/>
      <Stack.Screen name="AllGroupsScreen" component={AllGroupsScreen}/>
      <Stack.Screen name="VideoCallScreen" component={VideoCallScreen}/>
      <Stack.Screen name="NameScreen" component={NameScreen}/>
      <Stack.Screen name="NewContactScreen" component={NewContactScreen}/>
      <Stack.Screen name="AboutScreen" component={AboutScreen}/>
      <Stack.Screen name="ProfilePictureScreen" component={ProfilePictureScreen}/>
      <Stack.Screen name="ChangenumberScreen" component={ChangenumberScreen}/>
      <Stack.Screen name="DefaulttimerScreen" component={DefaulttimerScreen}/>
      <Stack.Screen name="GroupPrivacyScreen" component={GroupPrivacyScreen}/>
      <Stack.Screen name="CreateNewCommunity" component={CreateNewCommunity}/>
      <Stack.Screen name="DisappearingMessage" component={DisappearingMessage}/>
      <Stack.Screen name="Notificationinfo" component={Notificationinfo}/>
      <Stack.Screen name="VerifyEncryption" component={VerifyEncryption}/>
      <Stack.Screen name="AdvanceChatPrivacy" component={AdvanceChatPrivacy}/>
      <Stack.Screen name="EditContactScreen" component={EditContactScreen}/>
      <Stack.Screen name="ShareContactScreen" component={ShareContactScreen}/>
      <Stack.Screen name="Addtolist" component={Addtolist}/>








    </Stack.Navigator>
  );
};

export default AppStack;
