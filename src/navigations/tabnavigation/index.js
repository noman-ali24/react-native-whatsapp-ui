import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {ICONS} from '../../assets';
import UpdatesScreen from '../../containers/screen/updatesScreen';
import ChatScreen from '../../containers/screen/chatsScreen';
import CommuniteScreen from '../../containers/screen/CommunitiesScreen';
import CallScreen from '../../containers/screen/CallsScreen';
import TabIcon from '../../components/custoombottomnavigations';
import { colors } from '../../constants';

const Tab = createBottomTabNavigator();

const TabNavigation = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false, // ✅ Text apne custom TabIcon me handle ho raha hai
        tabBarStyle: {
          backgroundColor: colors.white,
          borderTopWidth: 0.5,
          borderTopColor: colors.clay,
          elevation: 5,
          height: 70,
        },
      }}>
      <Tab.Screen
        name="Chats"
        component={ChatScreen}
        options={{
          tabBarIcon: ({focused}) => (
            <TabIcon icon={ICONS.chatIcon} label="Chats" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Updates"
        component={UpdatesScreen}
        options={{
          tabBarIcon: ({focused}) => (
            <TabIcon
              icon={ICONS.socailIcon}
              label="Updates"
              focused={focused}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Communities"
        component={CommuniteScreen}
        options={{
          tabBarIcon: ({focused}) => (
            <TabIcon
              icon={ICONS.userIcon}
              label="Communities"
              focused={focused}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Calls"
        component={CallScreen}
        options={{
          tabBarIcon: ({focused}) => (
            <TabIcon icon={ICONS.phoneIcon} label="Calls" focused={focused} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigation;
