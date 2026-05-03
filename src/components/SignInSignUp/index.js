import React, {Component} from 'react';
import {
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  BackHandler,
  TextInput,
  ActivityIndicator,
  ToastAndroid,
  Keyboard,
  KeyboardAvoidingView,
  Image,
  Platform,
} from 'react-native';
import CustomHeader from '../CustomComp/customHeader';
import Icon from 'react-native-vector-icons/FontAwesome';
import styles from '../StyleSheet';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {connect} from 'react-redux';
import {
  changeMCode,
  changeMCode2,
  setUserInfo,
  loaderEnable,
  setOneSignalToken,
  changeVCode,
  loaderEnableVerify,
  setSuccessUserLogin,
  setMenuItems,
  setActiveRoute,
  setpointSystem,
  startToastActivity,
} from '../../redux';
import base64 from 'react-native-base64';
import NetInfo from '@react-native-community/netinfo';
import {
  config_app,
  width,
  height,
  fontFamilies,
  themeColor,
  fontSizes,
} from '../__config';
// import Toast, {DURATION} from 'react-native-easy-toast'
import Toast from 'react-native-simple-toast';
import OneSignal from 'react-native-onesignal';
import Feather from 'react-native-vector-icons/Feather';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import CustomFoodText from '../CustomComp/customSingleItem/CustomFoodText';
import CustomIcon from '../CustomComp/customSingleItem/CustomIcon';
import CustomToastComp from '../CustomComp/CustomToastComp';

const keyboardVerticalOffset = Platform.OS === 'ios' ? 40 : 0;

class SignInSignUp extends Component {
  componentDidMount = () => {
    OneSignal.setAppId(config_app.one_signaiID);
    console.log('warn');
    OneSignal.setNotificationWillShowInForegroundHandler(
      notificationReceivedEvent => {
        this.onReceived(notificationReceivedEvent);
      },
    );

    OneSignal.setNotificationOpenedHandler(notification => {
      this.onOpened(notification);
    });

    this.onIds();
  };

  onIds = async device => {
    const deviceState = (await OneSignal.getDeviceState()).userId;
    console.log(deviceState);
    this.props.setOneSignalToken(deviceState);
  };

  onReceived = notification => {
    // console.log('Notification received: ', notification);
  };

  onOpened = openResult => {
    // console.log('Message: ', openResult.notification.payload.body);
    // console.log('Data: ', openResult.notification.payload.additionalData);
    // console.log('isActive: ', openResult.notification.isAppInFocus);
    // console.log('openResult: ', openResult);
  };

  state = {
    passShowEnable: true,
  };

  getUserInfo = () => {
    Keyboard.dismiss();
    if (this.props.login.email == '' || this.props.login.password == '') {
      this.props.startToastActivity(
        `Email & password Field should not be empty`,
        '2',
      );
      // ToastAndroid.showWithGravityAndOffset('Email & password Field should not be empty',ToastAndroid.LONG,ToastAndroid.BOTTOM,25,50 )
    } else {
      this.props.loaderEnable(true);
      NetInfo.fetch().then(state => {
        if (state.isConnected == true) {
          let formData = new FormData();
          formData.append('customer_email', this.props.login.email);
          formData.append('password', this.props.login.password);
          formData.append('token', this.props.login.onesignalInfo);
          fetch(`${config_app.base_url}/sign_in`, {
            method: 'POST',
            body: formData,
          })
            .then(response => response.json())
            .catch(error => console.error('Error:', error))
            .then(res => {
              // console.warn(res, 'this is test');
              if (res.status == 'success') {
                this.callPointingSystem(res.data.customer_id);
                this.props.loaderEnable(false);
                this.props.setSuccessUserLogin(res.data);
                AsyncStorage.setItem(
                  `${config_app.app_name}-login-key`,
                  JSON.stringify(res.data),
                );
                this.props.setMenuItems();
                this.props.navigation.navigate(this.props.login.prev_route);
                this.props.setActiveRoute(
                  this.props.login.prev_route == 'FoodCatagory'
                    ? 'MENU'
                    : this.props.login.prev_route == 'Reservation'
                    ? 'Reservation'
                    : 'MY CART',
                );
                this.props.startToastActivity(res.message, '1');
                // if(Platform.OS == 'ios'){
                //     Toast.show(res.message, Toast.LONG)
                // }else{
                //     ToastAndroid.showWithGravityAndOffset(res.message,ToastAndroid.LONG,ToastAndroid.BOTTOM,25,50 )
                // }
              } else {
                this.props.loaderEnable(false);
                this.props.startToastActivity(res.message, '2');
                // if(Platform.OS == 'ios'){
                //     Toast.show(res.message, Toast.LONG)
                // }else{
                //     ToastAndroid.showWithGravityAndOffset(res.message,ToastAndroid.LONG,ToastAndroid.BOTTOM,25,50 )
                // }
              }
            });
        } else {
          this.props.loaderEnable(false);
          this.props.startToastActivity(
            `Please Check Your Network Connection`,
            '2',
          );
          // if(Platform.OS == 'ios'){
          //     Toast.show(`Please Check Your Network Connection`, Toast.LONG)
          // }else{
          //     ToastAndroid.showWithGravityAndOffset(`Please Check Your Network Connection`,ToastAndroid.LONG,ToastAndroid.BOTTOM,25,50 )
          // }
        }
      });
    }
  };
  callPointingSystem = user_id => {
    NetInfo.fetch().then(state => {
      if (state.isConnected == true) {
        let formData = new FormData();
        formData.append('customer_id', user_id);
        fetch(`${config_app.base_url}/pointing`, {
          method: 'POST',
          body: formData,
        })
          .then(response => response.json())
          .catch(error => console.error('Error:', error))
          .then(res => {
            if (res.status == 'success') {
              const pontSystem = res.data;
              this.props.setpointSystem(pontSystem);
            } else {
              this.props.startToastActivity(res.message, '2');
              // if(Platform.OS == 'ios'){
              //     Toast.show(res.message, Toast.LONG)
              // }else{
              //     ToastAndroid.showWithGravityAndOffset(res.message,ToastAndroid.LONG,ToastAndroid.BOTTOM,25,50 )
              // }
            }
          });
      } else {
        this.props.startToastActivity(
          `Please Check Your Network Connection`,
          '2',
        );
        // if(Platform.OS == 'ios'){
        //     Toast.show(`Please Check Your Network Connection`, Toast.LONG)
        // }else{
        //     ToastAndroid.showWithGravityAndOffset(`Please Check Your Network Connection`,ToastAndroid.LONG,ToastAndroid.BOTTOM,25,50 )
        // }
      }
    });
  };

  render() {
    return (
      <KeyboardAvoidingView
        behavior={Platform.OS == 'ios' ? 'padding' : 'height'}
        style={{flex: 1}}>
        <View style={styles.statusBarStyle} />
        <View
          style={[
            styles.container,
            styles.marginTopForiOS,
            {backgroundColor: '#FAFAFA'},
          ]}>
          {/* <KeyboardAvoidingView style={styles.container} behavior='position' keyboardVerticalOffset={keyboardVerticalOffset}> */}
          <CustomHeader
            leftShow={true}
            leftIcon="arrowleft"
            leftPress={() => {
              this.props.navigation.goBack();
              this.props.setActiveRoute('MENU');
            }}
            middleShow={true}
            middleText={'Login'}
            rightOneShow={false}
            rightOneIcon="search"
            rightOnePress={() => this.props.toggleSearch(true)}
            rightTwoShow={false}
            rightTwoIcon="cart"
            rightTwoPress={() => {
              this.props.navigation.navigate('MyCart');
            }}
          />

          <View style={{height: height - width * 0.185, alignItems: 'center'}}>
            <View>
              <Image
                source={require('../../assets/images/BHOJON-LOGO2.png')}
                style={{
                  width: width * 0.6,
                  height: width * 0.25,
                  resizeMode: 'contain',
                  marginVertical: fontSizes.containerSpace * 4,
                }}
              />
            </View>
            <View
              style={{
                paddingHorizontal: fontSizes.containerSpace,
                borderRadius: fontSizes.containerSpace / 2,
                marginBottom: fontSizes.containerSpace,
                borderColor: '#E3E3E3',
                borderWidth: 0.85,
                width: width - fontSizes.containerSpace * 2,
                backgroundColor: '#FFF',
              }}>
              <TextInput
                style={{
                  height: width * 0.123,
                  fontSize: fontSizes.bodySize,
                  fontFamily: fontFamilies.paraFont,
                  color: '#2C2C2C',
                }}
                autoCorrect={false}
                autoCapitalize="none"
                defaultValue={this.props.login.email}
                onChangeText={text => this.props.changeMCode(text)}
                placeholder="Enter your Email OR Phone number"
                placeholderTextColor="#2C2C2C"
              />
              {this.props.login.email == '' ? (
                <View
                  style={{
                    position: 'absolute',
                    right: width * 0.26,
                    top: width * 0.03,
                    justifyContent: 'center',
                  }}>
                  <Text style={{color: themeColor.primary}}>*</Text>
                </View>
              ) : null}
              <View
                style={{
                  position: 'absolute',
                  right: fontSizes.containerSpace * 1.5,
                  top: 0,
                  height: width * 0.123,
                  justifyContent: 'center',
                  backgroundColor: '#FFF',
                }}>
                <CustomIcon
                  iconsName={'envelope'}
                  colorIcon={themeColor.primary}
                  iconSize={fontSizes.iconSize * 0.8}
                  iconType="sample"
                />
              </View>
            </View>
            <View
              style={{
                paddingHorizontal: fontSizes.containerSpace,
                borderRadius: fontSizes.containerSpace / 2,
                marginBottom: fontSizes.containerSpace,
                borderColor: '#E3E3E3',
                borderWidth: 0.85,
                width: width - fontSizes.containerSpace * 2,
                backgroundColor: '#FFF',
              }}>
              <TextInput
                style={{
                  height: width * 0.123,
                  fontSize: fontSizes.bodySize,
                  fontFamily: fontFamilies.paraFont,
                  color: '#2C2C2C',
                }}
                autoCorrect={false}
                autoCapitalize="none"
                textContentType="oneTimeCode"
                defaultValue={this.props.login.password}
                secureTextEntry={this.state.passShowEnable}
                onChangeText={text => this.props.changeMCode2(text)}
                placeholder="Enter your Password"
                placeholderTextColor="#2C2C2C"
              />
              {this.props.login.password == '' ? (
                <View
                  style={{
                    position: 'absolute',
                    right: width * 0.499,
                    top: width * 0.03,
                    justifyContent: 'center',
                  }}>
                  <Text style={{color: themeColor.primary}}>*</Text>
                </View>
              ) : null}
              <View
                style={{
                  position: 'absolute',
                  right: fontSizes.containerSpace * 1.5,
                  top: 0,
                  height: width * 0.123,
                  justifyContent: 'center',
                  backgroundColor: '#FFF',
                }}>
                {this.state.passShowEnable == true ? (
                  <TouchableOpacity
                    onPress={() => this.setState({passShowEnable: false})}>
                    <CustomIcon
                      iconsName={'unlock'}
                      colorIcon={themeColor.primary}
                      iconSize={fontSizes.iconSize * 0.8}
                      iconType="feather"
                    />
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity
                    onPress={() => this.setState({passShowEnable: true})}>
                    <CustomIcon
                      iconsName={'lock'}
                      colorIcon={themeColor.primary}
                      iconSize={fontSizes.iconSize * 0.8}
                      iconType="feather"
                    />
                  </TouchableOpacity>
                )}
              </View>
            </View>
            <View style={{width: width * 0.9, alignItems: 'flex-end'}}>
              <TouchableOpacity
                onPress={() => this.props.navigation.navigate('Forget')}>
                <CustomFoodText
                  heading={true}
                  headingPress={false}
                  textStyle={[
                    {
                      fontSize: fontSizes.bodySize,
                      color: themeColor.primary,
                      fontFamily: fontFamilies.paraFont,
                    },
                  ]}
                  textData={'Forget Password'}
                />
              </TouchableOpacity>
            </View>
            <View style={{paddingVertical: 4}}></View>
            <View style={{marginTop: 10}}>
              {this.props.login.isLoader ? (
                <View
                  style={{
                    width: width - fontSizes.containerSpace * 2,
                    flexDirection: 'row',
                    backgroundColor: themeColor.primary,
                    borderRadius: fontSizes.containerSpace / 2,
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: width * 0.123,
                  }}>
                  <View>
                    <CustomFoodText
                      heading={true}
                      headingPress={false}
                      textStyle={[
                        {
                          fontSize: fontSizes.bodyincrease,
                          color: themeColor.white,
                          fontFamily: fontFamilies.headingFont,
                          marginRight: fontSizes.containerSpace,
                        },
                      ]}
                      textData={'Continue'}
                    />
                  </View>
                  <View>
                    <ActivityIndicator
                      style={{marginLeft: fontSizes.containerSpace * 1.4}}
                      size="small"
                      color="#fff"
                    />
                  </View>
                </View>
              ) : (
                <TouchableOpacity
                  onPress={() => {
                    this.getUserInfo();
                  }}>
                  <View
                    style={{
                      width: width * 0.9,
                      flexDirection: 'row',
                      backgroundColor: themeColor.primary,
                      borderRadius: fontSizes.containerSpace / 2,
                      alignItems: 'center',
                      justifyContent: 'center',
                      height: width * 0.123,
                    }}>
                    <View>
                      <CustomFoodText
                        heading={true}
                        headingPress={false}
                        textStyle={[
                          {
                            fontSize: fontSizes.bodyincrease,
                            color: themeColor.white,
                            fontFamily: fontFamilies.headingFont,
                            marginRight: fontSizes.containerSpace,
                          },
                        ]}
                        textData={'Continue'}
                      />
                    </View>
                    <View>
                      <CustomIcon
                        iconsName={'arrow-circle-right'}
                        colorIcon={themeColor.white}
                        iconSize={fontSizes.iconSize * 0.9}
                        iconType="font_icon"
                      />
                    </View>
                  </View>
                </TouchableOpacity>
              )}
            </View>
            <View>
              <View
                style={{
                  flexDirection: 'row',
                  marginTop: fontSizes.containerSpace * 3,
                }}>
                <View>
                  <CustomFoodText
                    heading={false}
                    headingPress={false}
                    textStyle={[
                      {
                        fontSize: fontSizes.bodySize * 0.75,
                        color: themeColor.black,
                        fontFamily: fontFamilies.paraFont,
                      },
                    ]}
                    textData={`Don't have an account? `}
                  />
                </View>
                <View>
                  <TouchableOpacity
                    onPress={() =>
                      this.props.navigation.navigate('Registration')
                    }>
                    <CustomFoodText
                      heading={true}
                      headingPress={false}
                      textStyle={[
                        {
                          fontSize: fontSizes.bodySize * 0.8,
                          color: themeColor.primary,
                          fontFamily: fontFamilies.paraFont,
                        },
                      ]}
                      textData={'Registration Here'}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
          {this.props.toastModal.toastLoader &&
          this.props.toastModal.toastText != '' ? (
            <CustomToastComp
              bgColor={this.props.toastModal.bgColor}
              toastText={this.props.toastModal.toastText}
            />
          ) : null}
        </View>
      </KeyboardAvoidingView>
    );
  }
}

const mapStateToProps = state => {
  return {
    login: state.login,
    toastModal: state.toastModal,
  };
};

const mapDispatchToProps = dispatch => {
  return {
    changeMCode: text => dispatch(changeMCode(text)),
    changeMCode2: text => dispatch(changeMCode2(text)),
    setUserInfo: data => dispatch(setUserInfo(data)),
    loaderEnable: val => dispatch(loaderEnable(val)),
    setOneSignalToken: val => dispatch(setOneSignalToken(val)),

    changeVCode: text => dispatch(changeVCode(text)),
    loaderEnableVerify: val => dispatch(loaderEnableVerify(val)),
    setSuccessUserLogin: val => dispatch(setSuccessUserLogin(val)),
    setpointSystem: val => dispatch(setpointSystem(val)),
    setMenuItems: () => dispatch(setMenuItems()),
    startToastActivity: (value, color) =>
      dispatch(startToastActivity(value, color)),
    setActiveRoute: val => dispatch(setActiveRoute(val)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(SignInSignUp);
