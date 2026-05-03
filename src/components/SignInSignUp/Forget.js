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
} from 'react-native';
import CustomHeader from '../CustomComp/customHeader';
import Icon from 'react-native-vector-icons/FontAwesome';
import styles from '../StyleSheet';
import {connect} from 'react-redux';
import {
  changeMCode,
  changeMCode2,
  setUserInfo,
  loaderEnable,
  changeForgetPass,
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
import CustomIcon from '../CustomComp/customSingleItem/CustomIcon';
import CustomFoodText from '../CustomComp/customSingleItem/CustomFoodText';
import CustomToastComp from '../CustomComp/CustomToastComp';

const keyboardVerticalOffset = Platform.OS === 'ios' ? 40 : 0;

class Forget extends Component {
  getUserInfo = () => {
    // console.warn(this.props.login.forget_pass)
    Keyboard.dismiss();
    this.props.loaderEnable(true);
    NetInfo.fetch().then(state => {
      if (state.isConnected == true) {
        let formData = new FormData();
        formData.append('customer_email', this.props.login.forget_pass);
        fetch(`${config_app.base_url}/forgot_password`, {
          method: 'POST',
          body: formData,
        })
          .then(response => response.json())
          .catch(error => console.error('Error:', error))
          .then(res => {
            // console.warn(res)
            if (res.status == 'success') {
              this.props.loaderEnable(false);
              this.props.navigation.goBack();
              this.props.startToastActivity(res.message, '1');
              // if(Platform.OS == 'ios'){
              //     Toast.show(res.message, Toast.LONG)
              //  }else{
              //     ToastAndroid.showWithGravityAndOffset(res.message,ToastAndroid.LONG,ToastAndroid.BOTTOM,25,50 )
              // }
            } else {
              this.props.loaderEnable(false);
              this.props.startToastActivity(res.message, '2');
              // if(Platform.OS == 'ios'){
              //     Toast.show(res.message, Toast.LONG)
              //  }else{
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
        //  }else{
        //     ToastAndroid.showWithGravityAndOffset(`Please Check Your Network Connection`,ToastAndroid.LONG,ToastAndroid.BOTTOM,25,50 )
        // }
      }
    });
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
            middleText={'Forget Password'}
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
                value={this.props.login.forget_pass}
                onChangeText={text => this.props.changeForgetPass(text)}
                placeholder="Enter your email"
                placeholderTextColor="#2C2C2C"
                keyboardType="email-address"
              />
              {this.props.login.forget_pass == '' ? (
                <View
                  style={{
                    position: 'absolute',
                    right: width * 0.58,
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
                      textData={'Reset Password'}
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
                        textData={'Reset Password'}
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
          </View>
          {this.props.toastModal.toastLoader &&
          this.props.toastModal.toastText != '' ? (
            <CustomToastComp
              bgColor={this.props.toastModal.bgColor}
              toastText={this.props.toastModal.toastText}
            />
          ) : null}
        </View>
      </>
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
    changeForgetPass: text => dispatch(changeForgetPass(text)),
    changeMCode2: text => dispatch(changeMCode2(text)),
    setUserInfo: data => dispatch(setUserInfo(data)),
    loaderEnable: val => dispatch(loaderEnable(val)),
    startToastActivity: (value, color) =>
      dispatch(startToastActivity(value, color)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Forget);
