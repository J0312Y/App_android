import React, {Component} from 'react';
import {
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  TextInput,
  ActivityIndicator,
  ToastAndroid,
  Keyboard,
} from 'react-native';
import CustomHeader from '../CustomComp/customHeader';
import Icon from 'react-native-vector-icons/FontAwesome';
import styles from '../StyleSheet';
import base64 from 'react-native-base64';
import NetInfo from '@react-native-community/netinfo';
import {
  base_url,
  one_signaiID,
  app_name,
  fontFamilies,
  themeColor,
  width,
  height,
} from '../__config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {connect} from 'react-redux';
import {
  changeVCode,
  loaderEnableVerify,
  setOneSignalToken,
  setSuccessUserLogin,
  setMenuItems,
  setActiveRoute,
  changeMCode,
} from '../../redux';
// import Toast, {DURATION} from 'react-native-easy-toast'
import Toast from 'react-native-simple-toast';
import OneSignal from 'react-native-onesignal';

class Verification extends Component {
  componentDidMount = () => {
    OneSignal.setAppId(config_app.one_signaiID);

    OneSignal.setNotificationWillShowInForegroundHandler(
      notificationReceivedEvent => {
        this.onReceived(notificationReceivedEvent);
      },
    );
    this.onIds();

    OneSignal.setNotificationOpenedHandler(notification => {
      this.onOpened(notification);
    });
  };

  // componentWillUnmount() {
  //   OneSignal.removeEventListener('ids', this.onIds);
  //   OneSignal.removeEventListener('received', this.onReceived);
  //   OneSignal.removeEventListener('opened', this.onOpened);
  // }

  onIds = async device => {
    const deviceState = (await OneSignal.getDeviceState()).pushToken;
    console.log(deviceState);
    this.props.setOneSignalToken(deviceState);
  };

  onReceived = notification => {
    console.log('Notification received: ', notification);
  };

  onOpened = openResult => {
    // console.log('Message: ', openResult.notification.payload.body);
    // console.log('Data: ', openResult.notification.payload.additionalData);
    // console.log('isActive: ', openResult.notification.isAppInFocus);
    // console.log('openResult: ', openResult);
  };

  _customerLogin = () => {
    Keyboard.dismiss();
    if (this.props.login.verify_code == '') {
      if (Platform.OS == 'ios') {
        Toast.show(`Please Enter OTP`, Toast.LONG);
      } else {
        ToastAndroid.showWithGravityAndOffset(
          `Please Enter OTP`,
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      }
    } else {
      let passDecode = base64.decode(this.props.login.userInfo.secret_key);
      if (passDecode == this.props.login.verify_code) {
        this.props.loaderEnableVerify(true);
        NetInfo.fetch().then(state => {
          if (state.isConnected == true) {
            let formData = new FormData();
            formData.append('memberid', this.props.login.membership_code);
            //ADD TOKEN FROM ONESIGNAL
            formData.append('token', this.props.login.onesignalInfo.userId);
            fetch(`${base_url}/sign_in`, {
              method: 'POST',
              body: formData,
            })
              .then(response => response.json())
              .catch(error => console.error('Error:', error))
              .then(res => {
                if (res.status == 'success') {
                  this.props.loaderEnableVerify(false);
                  this.props.setSuccessUserLogin(res.data);
                  AsyncStorage.setItem(
                    `${app_name}-login-key`,
                    JSON.stringify(res.data),
                  );
                  this.props.setMenuItems();
                  this.props.changeVCode('');
                  this.props.changeMCode('');
                  this.props.navigation.navigate(this.props.login.prev_route);
                  this.props.setActiveRoute(
                    this.props.login.prev_route == 'FoodCatagory'
                      ? 'MENU'
                      : 'MY CART',
                  );
                  if (Platform.OS == 'ios') {
                    Toast.show(res.message, Toast.LONG);
                  } else {
                    ToastAndroid.showWithGravityAndOffset(
                      res.message,
                      ToastAndroid.LONG,
                      ToastAndroid.BOTTOM,
                      25,
                      50,
                    );
                  }
                } else {
                  this.props.loaderEnableVerify(false);
                  if (Platform.OS == 'ios') {
                    Toast.show(res.message, Toast.LONG);
                  } else {
                    ToastAndroid.showWithGravityAndOffset(
                      res.message,
                      ToastAndroid.LONG,
                      ToastAndroid.BOTTOM,
                      25,
                      50,
                    );
                  }
                }
              });
          } else {
            this.props.loaderEnableVerify(false);
            if (Platform.OS == 'ios') {
              Toast.show(`Please Check Your Network Connection`, Toast.LONG);
            } else {
              ToastAndroid.showWithGravityAndOffset(
                `Please Check Your Network Connection`,
                ToastAndroid.LONG,
                ToastAndroid.BOTTOM,
                25,
                50,
              );
            }
          }
        });
      } else {
        if (Platform.OS == 'ios') {
          Toast.show('Verification Code Did not Match', Toast.LONG);
        } else {
          ToastAndroid.showWithGravityAndOffset(
            'Verification Code Did not Match',
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
            25,
            50,
          );
        }
      }
    }
  };

  renderStar = length => {
    const generatedStar = length - 7;

    let star = '';

    for (let x = 0; x < generatedStar; x++) {
      star += '*';
    }

    return star;
  };

  render() {
    return (
      <>
        <View style={styles.statusBarStyle} />
        <View style={[styles.container, styles.marginTopForiOS]}>
          <CustomHeader
            leftShow={true}
            leftIcon="arrowleft"
            leftPress={() => this.props.navigation.goBack()}
            middleShow={true}
            middleText={'Verification'}
            rightOneShow={false}
            rightOneIcon="heart"
            rightOnePress={() => this.props.toggleSearch(true)}
            rightTwoShow={false}
            rightTwoIcon="cart"
            rightTwoPress={() => {
              this.props.navigation.navigate('MyCart');
            }}
          />

          <View
            style={{
              height: height - 70,
              alignItems: 'center',
              marginTop: (height - 70) * 0.2,
            }}>
            <View style={{marginHorizontal: width * 0.1, marginBottom: 10}}>
              <Text
                style={{
                  textAlign: 'center',
                  fontFamily: fontFamilies.headingFont,
                  fontSize: 17,
                }}>{`Please check you Verification code following Phone number : `}</Text>
              <Text
                style={{
                  textAlign: 'center',
                  fontFamily: fontFamilies.priceFont,
                  fontSize: 22,
                }}>{`${this.props.login.userInfo.customer_phone.substring(
                0,
                5,
              )} ${this.renderStar(
                this.props.login.userInfo.customer_phone.length,
              )} ${this.props.login.userInfo.customer_phone.substring(
                this.props.login.userInfo.customer_phone.length - 2,
                this.props.login.userInfo.customer_phone.length,
              )}`}</Text>
            </View>
            <View
              style={{
                paddingHorizontal: 10,
                borderRadius: 5,
                marginBottom: 10,
                paddingVertical: 7,
                borderColor: themeColor.primary,
                borderWidth: 1,
                width: width * 0.9,
              }}>
              <TextInput
                style={{
                  height: width < 360 ? 35 : 48,
                  fontSize: width < 390 ? 15 : 18,
                  fontFamily: fontFamilies.priceFont,
                }}
                autoCorrect={false}
                autoCapitalize="none"
                value={this.props.login.verify_code}
                onChangeText={text => this.props.changeVCode(text)}
                placeholder="Enter Your Verification Code"
                placeholderTextColor="#000"
              />
            </View>
            <View style={{marginTop: 10}}>
              {this.props.login.isLoader2 ? (
                <View
                  style={{
                    width: width * 0.9,
                    backgroundColor: themeColor.primary,
                    flexDirection: 'row',
                    borderRadius: 5,
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingHorizontal: 20,
                    paddingVertical: width < 360 ? 8 : 10,
                  }}>
                  <View>
                    <Text
                      style={{
                        fontFamily: fontFamilies.headingFont,
                        textTransform: 'capitalize',
                        color: '#fff',
                        fontSize: width < 390 ? 15 : 20,
                        fontWeight: '900',
                      }}>
                      Login
                    </Text>
                  </View>
                  <View>
                    <ActivityIndicator
                      style={{marginLeft: 30}}
                      size="small"
                      color="#fff"
                    />
                  </View>
                </View>
              ) : (
                <TouchableOpacity onPress={() => this._customerLogin()}>
                  <View
                    style={{
                      width: width * 0.9,
                      flexDirection: 'row',
                      backgroundColor: themeColor.primary,
                      borderRadius: 5,
                      alignItems: 'center',
                      justifyContent: 'center',
                      paddingHorizontal: 20,
                      paddingVertical: width < 360 ? 8 : 10,
                    }}>
                    <View>
                      <Text
                        style={{
                          fontFamily: fontFamilies.headingFont,
                          textTransform: 'capitalize',
                          color: '#fff',
                          fontSize: width < 390 ? 15 : 20,
                          fontWeight: '900',
                        }}>
                        Login
                      </Text>
                    </View>
                    <View>
                      <Icon
                        style={{
                          marginLeft: 30,
                          color: '#fff',
                          fontSize: width < 390 ? 17 : 22,
                        }}
                        name="arrow-circle-right"
                      />
                    </View>
                  </View>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </>
    );
  }
}

const mapStateToProps = state => {
  return {
    login: state.login,
  };
};

const mapDispatchToProps = dispatch => {
  return {
    changeVCode: text => dispatch(changeVCode(text)),
    changeMCode: text => dispatch(changeMCode(text)),
    loaderEnableVerify: val => dispatch(loaderEnableVerify(val)),
    setOneSignalToken: val => dispatch(setOneSignalToken(val)),
    setSuccessUserLogin: val => dispatch(setSuccessUserLogin(val)),
    setActiveRoute: val => dispatch(setActiveRoute(val)),
    setMenuItems: () => dispatch(setMenuItems()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Verification);
