/* eslint-disable react-native/no-inline-styles */
/**
 * Outputs queried addresses from an input string.
 * @author lmk
 * @updated 20 Jan 2025
 * @Developed_by joeldy tsina
 * @__version__ 1.0.1
 * @__Platform_Confirm 'android'
 * @__modify_meta design,api,pattern,updated RN Version, Redux
 */
import 'react-native-gesture-handler';
import React, {Component} from 'react';
import {View, Image, LogBox, Platform, StatusBar, Alert} from 'react-native';
import NavigationComp from './src/components/NavigationComp';
import {Provider} from 'react-redux';
import store from './src/redux/store';
import {themeColor} from './src/components/__config';
import styles from './src/components/StyleSheet';
import {SafeAreaView} from 'react-native';
import messaging from '@react-native-firebase/messaging';

LogBox.ignoreAllLogs();

export default class App extends Component {
  state = {
    loadSplash: Platform.OS == 'ios' ? false : true,
  };
  componentDidMount = () => {
    setTimeout(() => {
      this.setState({loadSplash: false});
    }, 2500);
  };

  requestUserPermission = async () => {
    try {
      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

      if (enabled) {
        console.log('Authorization autorisées:', authStatus);
      } else {
        console.log('Notification rejected ', enabled);
      }

      const customer_fcm_key = await messaging().getToken();
      console.log('Le fameux token tant attendu ', customer_fcm_key);

      this.setState({fcmToken: customer_fcm_key});
      // le back-end va prendre dans sa gueule

      // Check si firebase a refais le token
      this.customerTokenRefresh = messaging().onTokenRefresh(newToken => {
        console.log('Cet utiisateur a un nouveau token ', newToken);
        this.setState({fcmToken: newToken});
        // envoi au backend du token
      });

      // Test interne
      this.testMessaging = messaging().onMessage(async remoteMessage => {
        console.log('Un message en foreground est arrivé ', remoteMessage);
        Alert.alert(
          remoteMessage.notification?.title || 'Une nouvelle notification ',
          remoteMessage.notification?.body || 'Un corps vide ',
        );
      });
    } catch (error) {
      console.error(
        'Fire-base a un putain de problème, je deviens de plus en plus hystérique',
        error,
      );
    }
  };

  render() {
    let {loadSplash} = this.state;
    let splashBg = require('./src/assets/images/BHOJON-SPLASH.png');
    let splashLogo = require('./src/assets/images/BHOJON-LOGO.png');

    if (loadSplash) {
      return (
        <View style={styles.splashWrapperV11}>
          <StatusBar
            backgroundColor={themeColor.statusbarColorv11}
            barStyle="light-content"
            translucent={Platform.OS == 'ios' ? true : false}
          />
          <Image style={styles.splashbgV11} source={splashBg} />
          <View style={styles.splashLogoWrapV11}>
            <Image style={styles.splashLogoV11} source={splashLogo} />
          </View>
        </View>
      );
    } else {
      return (
        <Provider store={store}>
          <SafeAreaView style={styles.flexOne}>
            <StatusBar
              backgroundColor={themeColor.primaryToast}
              barStyle="light-content"
            />
            <NavigationComp />
          </SafeAreaView>
        </Provider>
      );
    }
  }
}

// import * as React from 'react';
// import {Button, View} from 'react-native';
// import {createDrawerNavigator} from '@react-navigation/drawer';
// import {NavigationContainer} from '@react-navigation/native';

// function HomeScreen({navigation}) {
//   return (
//     <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
//       <Button
//         onPress={() => navigation.navigate('Notifications')}
//         title="Go to notifications"
//       />
//     </View>
//   );
// }

// function NotificationsScreen({navigation}) {
//   return (
//     <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
//       <Button onPress={() => navigation.goBack()} title="Go back home" />
//     </View>
//   );
// }

// const Drawer = createDrawerNavigator();

// export default function App() {
//   return (
//     <NavigationContainer>
//       <Drawer.Navigator initialRouteName="Home">
//         <Drawer.Screen name="Home" component={HomeScreen} />
//         <Drawer.Screen name="Notifications" component={NotificationsScreen} />
//       </Drawer.Navigator>
//     </NavigationContainer>
//   );
// }
