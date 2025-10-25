import {
  createStackNavigator,
  HeaderStyleInterpolators,
  TransitionSpecs,
} from '@react-navigation/stack';
import PhonenumberScreen from './screen/loginscreen';
import WhatsAppVerifyScreen from './screen/verifyscreen';
import WelcomeScreen from './screen/welcomescreen';
import OTPScreen from './screen/otpScreen';

const Stack = createStackNavigator();

export const MyTransition = {
  gestureDirection: 'horizontal',
  transitionSpec: {
    open: TransitionSpecs.TransitionIOSSpec,
    close: TransitionSpecs.TransitionIOSSpec,
  },
  headerStyleInterpolator: HeaderStyleInterpolators.forFade,
  cardStyleInterpolator: ({current, next, layouts}) => {
    return {
      cardStyle: {
        transform: [
          {
            translateX: current.progress.interpolate({
              inputRange: [0, 1],
              outputRange: [layouts.screen.width, 0],
            }),
          },
        ],
      },
      overlayStyle: {
        opacity: current.progress.interpolate({
          inputRange: [0, 1],
          outputRange: [0, 0.5],
        }),
      },
    };
  },
};

function AuthStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animationEnabled: true,
        ...MyTransition,
      }}>
        <Stack.Screen
        options={{
          headerShown: false,
          tabBarVisible: false,
        }}
        name="WelcomeScreen"
        component={WelcomeScreen}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          tabBarVisible: false,
        }}
        name="PhonenumberScreen"
        component={PhonenumberScreen}
      />
      
      <Stack.Screen
        options={{
          headerShown: false,
          tabBarVisible: false,
        }}
        name="WhatsAppVerifyScreen"
        component={WhatsAppVerifyScreen}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          tabBarVisible: false,
        }}
        name="OTPScreen"
        component={OTPScreen}
      />
    </Stack.Navigator>
  );
}

export default AuthStack;
