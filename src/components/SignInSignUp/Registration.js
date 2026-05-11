import React, {Component} from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Text,
  TouchableWithoutFeedback,
} from 'react-native';
import CustomHeader from '../CustomComp/customHeader';
import styles from '../StyleSheet';
import {Avatar} from 'react-native-elements';
import {connect} from 'react-redux';
import {
  changeMCode,
  changeMCode2,
  setUserInfo,
  loaderEnable,
  setUserRegImg,
  changeCReg,
  startToastActivity,
} from '../../redux';
import NetInfo from '@react-native-community/netinfo';
import ImagePicker from 'react-native-image-crop-picker';
import {
  config_app,
  width,
  height,
  fontFamilies,
  themeColor,
  fontSizes,
} from '../__config';
import Modal from 'react-native-modalbox';
import CustomIcon from '../CustomComp/customSingleItem/CustomIcon';
import CustomFoodText from '../CustomComp/customSingleItem/CustomFoodText';
import CustomToastComp from '../CustomComp/CustomToastComp';
import messaging from '@react-native-firebase/messaging';

class Registration extends Component {
  constructor(props) {
    super(props);
    this.state = {
      passShowEnable: true,
      passShowEnable2: true,
      showModal: false,
      PinNumber: '',
      loadings: false,
      ActiveResend: false,
      on: false,
      times: 0,
    };
    this.timerId = 0;
    // this.startTimer();
  }

  // =================

  //updated timer
  update = () => {
    this.setState({
      times: (this.state.times += 1),
    });
    if (this.state.times == 59) {
      this.clearTimer();
      this.setState({
        times: 0,
        on: false,
      });
    }
  };

  //start timer
  startTimer = () => {
    this.setState({on: true});
    this.timerId = setInterval(() => {
      this.update();
    }, 1000);
  };

  componentWillUnmount = () => {
    this.clearTimer();
  };

  //clear timer
  clearTimer = () => {
    clearInterval(this.timerId);
  };

  // stop timer
  stoptimer = () => {
    this.setState({
      on: false,
    });
  };

  // ==============

  addImageAvater = () => {
    this.refs.modal6.open();
  };
  openCropIngPicker = item => {
    let {setUserRegImg} = this.props;
    if (item == 'Camera') {
      ImagePicker.openCamera({
        width: 400,
        height: 400,
        cropping: true,
        includeBase64: true,
      }).then(image => {
        setUserRegImg(image);
        this.refs.modal6.close();
      });
    } else {
      ImagePicker.openPicker({
        width: 400,
        height: 400,
        cropping: true,
        includeBase64: true,
      }).then(image => {
        setUserRegImg(image);
        this.refs.modal6.close();
      });
    }
  };
  getUserInfo = async () => {
    Keyboard.dismiss();
    this.props.loaderEnable(true);

    try {
      const customer_token = await messaging().getToken();
      console.log("Le token du l'utilisateur ", customer_token);

      this.startTimer();
      NetInfo.fetch().then(state => {
        if (state.isConnected == true) {
          let formData = new FormData();
          formData.append('customer_name', this.props.login.ca_name);
          formData.append('email', this.props.login.ca_email);
          formData.append('mobile', this.props.login.ca_mobile);
          formData.append('password', this.props.login.ca_pass);
          formData.append('Address', this.props.login.ca_address);
          formData.append('favouriteaddress', this.props.login.ca_address2);
          formData.append('UserPicture', this.props.login.imgRawDta);
          formData.append('token', customer_token);
          // console.warn(this.props.login.imgRawDta);

          fetch(`${config_app.base_url}/sign_up`, {
            method: 'POST',
            body: formData,
          })
            .then(response => response.json())
            .catch(error => console.error('Error:', error))
            .then(res => {
              console.warn(res);
              if (res.status == 'success') {
                // if (res.data.is_active == 1) {
                //   this.setState({showModal: true});
                // } else {
                //   this.setState({showModal: true});
                // }
                this.props.loaderEnable(false);
                this.props.setUserInfo(res.data);
                this.props.navigation.navigate('SignInSignUp');
                // this.props.startToastActivity(
                //   `Pin number send to your phone number`,
                //   '1',
                // );
                this.props.startToastActivity(
                  `Registration successfull !`,
                  '1',
                );
              } else {
                this.props.loaderEnable(false);
                this.props.startToastActivity(res.message, '2');
              }
            });
        } else {
          this.props.loaderEnable(false);
          this.props.startToastActivity(
            `Please Check Your Network Connection`,
            '2',
          );
        }
      });
    } catch (error) {
      console.error('Une merde vient de surgir ', error);
    }
  };

  sendVerificationNumber = () => {
    Keyboard.dismiss();
    this.setState({
      loadings: true,
    });
    NetInfo.fetch().then(state => {
      if (state.isConnected == true) {
        let formData = new FormData();
        formData.append('Customerid', this.props.login.userInfo.customer_id);
        formData.append('otp', this.state.PinNumber);
        fetch(`${config_app.base_url}/checkotp`, {
          method: 'POST',
          body: formData,
        })
          .then(response => response.json())
          .catch(error => console.error('Error:', error))
          .then(res => {
            this.setState({
              loadings: false,
            });
            if (res.status == 'success') {
              this.setState({showModal: false});
              this.props.navigation.navigate('SignInSignUp');
              this.props.startToastActivity(res.message, '1');
            } else {
              this.props.startToastActivity(res.message, '2');
            }
          });
      } else {
        this.props.loaderEnable(false);
        this.props.startToastActivity(
          `Please Check Your Network Connection`,
          '2',
        );
      }
    });
  };

  resendVerificationNumber = () => {
    // console.log(this.props.login, 'userInfo');
    this.startTimer();
    NetInfo.fetch().then(state => {
      if (state.isConnected == true) {
        let formData = new FormData();
        formData.append('Customerid', this.props.login.userInfo.customer_id);
        // formData.append('otp', this.state.PinNumber);
        fetch(`${config_app.base_url}/resendotp`, {
          method: 'POST',
          body: formData,
        })
          .then(response => response.json())
          .catch(error => console.error('Error:', error))
          .then(res => {
            if (res.status == 'success') {
              this.props.startToastActivity(res.message, '1');
            } else {
              this.props.startToastActivity(res.message, '2');
            }
          });
      } else {
        this.props.loaderEnable(false);
        this.props.startToastActivity(
          `Please Check Your Network Connection`,
          '2',
        );
      }
    });
  };

  render() {
    return (
      <KeyboardAvoidingView
        behavior={Platform.OS == 'ios' ? 'padding' : 'height'}
        style={{flex: 1}}>
        <View style={{flex: 1}}>
          <View style={styles.statusBarStyle} />
          <View style={[styles.container, styles.marginTopForiOS]}>
            <CustomHeader
              leftShow={true}
              leftIcon="arrowleft"
              leftPress={() => this.props.navigation.goBack()}
              middleShow={true}
              middleText={'Registration'}
              rightOneShow={false}
              rightOneIcon="search"
              rightOnePress={() => this.props.toggleSearch(true)}
              rightTwoShow={false}
              rightTwoIcon="cart"
              rightTwoPress={() => {
                this.props.navigation.navigate('MyCart');
              }}
            />

            <ScrollView
              showsVerticalScrollIndicator={false}
              style={{paddingHorizontal: fontSizes.containerSpace}}>
              <View
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  paddingVertical: fontSizes.containerSpace * 3,
                }}>
                <Avatar
                  rounded
                  size="large"
                  containerStyle={{padding: 5, backgroundColor: '#CBCBCB'}}
                  // showEditButton = {true}
                  showAccessory={true}
                  onAccessoryPress={() => this.addImageAvater()}
                  onEditPress={() => this.addImageAvater()}
                  source={
                    this.props.login.profile_pic == ''
                      ? require('../../assets/images/user-avatar.png')
                      : {
                          uri: this.props.login.profile_pic,
                        }
                  }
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
                  defaultValue={this.props.login.ca_name}
                  onChangeText={text => this.props.changeCReg(text, 'ca_name')}
                  placeholder="Enter your Full Name"
                  placeholderTextColor="#2C2C2C"
                />
                {this.props.login.ca_name == '' ? (
                  <View
                    style={{
                      position: 'absolute',
                      right: width * 0.509,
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
                    iconsName={'user'}
                    colorIcon={themeColor.primary}
                    iconSize={fontSizes.iconSize * 0.8}
                    iconType="feather"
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
                  defaultValue={this.props.login.ca_email}
                  onChangeText={text => this.props.changeCReg(text, 'ca_email')}
                  placeholder="Enter your Email (optional)"
                  placeholderTextColor="#2C2C2C"
                />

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
                  keyboardType="phone-pad"
                  autoCapitalize="none"
                  defaultValue={this.props.login.ca_mobile}
                  onChangeText={text =>
                    this.props.changeCReg(text, 'ca_mobile')
                  }
                  placeholder="Enter your Mobile"
                  placeholderTextColor="#2C2C2C"
                />
                {this.props.login.ca_mobile == '' ? (
                  <View
                    style={{
                      position: 'absolute',
                      right: width * 0.56,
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
                    iconsName={'smartphone'}
                    colorIcon={themeColor.primary}
                    iconSize={fontSizes.iconSize * 0.8}
                    iconType="feather"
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
                  textContentType={'newPassword'}
                  defaultValue={this.props.login.ca_pass}
                  secureTextEntry={this.state.passShowEnable}
                  onChangeText={text => this.props.changeCReg(text, 'ca_pass')}
                  placeholder="Enter your Password"
                  placeholderTextColor="#2C2C2C"
                />
                {this.props.login.ca_pass == '' ? (
                  <View
                    style={{
                      position: 'absolute',
                      right: width * 0.5,
                      top: width * 0.03,
                      justifyContent: 'center',
                    }}>
                    <Text style={{color: themeColor.primary}}>*</Text>
                  </View>
                ) : null}
                <View
                  style={{
                    position: 'absolute',
                    right: fontSizes.bodySize * 0.8,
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
                  textContentType={'newPassword'}
                  autoCapitalize="none"
                  defaultValue={this.props.login.ca_confirm}
                  secureTextEntry={this.state.passShowEnable2}
                  onChangeText={text =>
                    this.props.changeCReg(text, 'ca_confirm')
                  }
                  placeholder="Confirm your Password"
                  placeholderTextColor="#2C2C2C"
                />
                {this.props.login.ca_confirm == '' ? (
                  <View
                    style={{
                      position: 'absolute',
                      right: width * 0.45,
                      top: width * 0.03,
                      justifyContent: 'center',
                    }}>
                    <Text style={{color: themeColor.primary}}>*</Text>
                  </View>
                ) : null}
                <View
                  style={{
                    position: 'absolute',
                    right: fontSizes.bodySize * 0.8,
                    top: 0,
                    height: width * 0.123,
                    justifyContent: 'center',
                    backgroundColor: '#FFF',
                  }}>
                  {this.state.passShowEnable2 == true ? (
                    <TouchableOpacity
                      onPress={() => this.setState({passShowEnable2: false})}>
                      <CustomIcon
                        iconsName={'unlock'}
                        colorIcon={themeColor.primary}
                        iconSize={fontSizes.iconSize * 0.8}
                        iconType="feather"
                      />
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      onPress={() => this.setState({passShowEnable2: true})}>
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
                  defaultValue={this.props.login.ca_address}
                  onChangeText={text =>
                    this.props.changeCReg(text, 'ca_address')
                  }
                  placeholder="Enter your Address"
                  placeholderTextColor="#2C2C2C"
                />

                {this.props.login.ca_address == '' ? (
                  <View
                    style={{
                      position: 'absolute',
                      right: width * 0.53,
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
                    iconsName={'map-pin'}
                    colorIcon={themeColor.primary}
                    iconSize={fontSizes.iconSize * 0.8}
                    iconType="feather"
                  />
                </View>
              </View>
              {/* <View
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
                    fontSize: fontSizes.bodySize * 0.8,
                    fontFamily: fontFamilies.paraFont,
                    color: '#2C2C2C',
                  }}
                  autoCorrect={false}
                  autoCapitalize="none"
                  defaultValue={this.props.login.ca_address2}
                  onChangeText={text =>
                    this.props.changeCReg(text, 'ca_address2')
                  }
                  placeholder="Enter your Address 2"
                  placeholderTextColor="#2C2C2C"
                />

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
                    iconsName={'map-pin'}
                    colorIcon={themeColor.primary}
                    iconSize={fontSizes.iconSize * 0.8}
                    iconType="feather"
                  />
                </View>
              </View> */}

              <View
                style={{
                  marginTop: fontSizes.containerSpace,
                  alignItems: 'center',
                  marginBottom: fontSizes.containerSpace * 5,
                }}>
                {this.props.login.isLoader ? (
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
                        textData={'Registration'}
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
                          textData={'Registration'}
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
            </ScrollView>
            {this.state.showModal == true ? (
              <View
                style={{
                  position: 'absolute',
                  height: height,
                  width: width,
                  top: 0,
                  left: 0,
                  paddingHorizontal: 10,
                  backgroundColor: 'rgba(0,0,0,.8)',
                  justifyContent: 'center',
                }}>
                <View
                  style={{
                    backgroundColor: '#fff',
                    height: width * 0.59,
                    borderRadius: width * 0.027,
                  }}>
                  <View style={{padding: width * 0.027}}>
                    <View style={{flexDirection: 'row'}}>
                      <View style={{flex: 1}}>
                        <Text>Please Enter pinCode number</Text>
                      </View>
                      <View>
                        <TouchableOpacity
                          onPress={() => {
                            this.setState({
                              showModal: false,
                            });
                          }}>
                          <View>
                            <Text style={{color: 'red'}}>Cancel</Text>
                          </View>
                        </TouchableOpacity>
                      </View>
                    </View>
                    <View style={{}}>
                      <TextInput
                        style={{
                          borderWidth: 1,
                          borderColor: '#ddd',
                          marginTop: width * 0.041,
                          borderRadius: width * 0.021,
                        }}
                        onChangeText={e => {
                          this.setState({
                            PinNumber: e,
                          });
                        }}
                        value={this.state.PinNumber}
                        placeholder="Enter Pin Number"
                        keyboardType="default"
                      />
                    </View>
                    <View style={{marginTop: width * 0.056}}>
                      <TouchableOpacity
                        onPress={() => {
                          this.state.loadings
                            ? {}
                            : this.sendVerificationNumber();
                        }}>
                        <View
                          style={{
                            backgroundColor: themeColor.primary2,
                            paddingVertical: width * 0.036,
                            borderRadius: width * 0.027,
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}>
                          <Text style={{textAlign: 'center', color: '#fff'}}>
                            Submit
                          </Text>
                          {this.state.loadings ? (
                            <ActivityIndicator
                              style={{
                                marginLeft: fontSizes.containerSpace * 1.4,
                              }}
                              size="small"
                              color="#fff"
                            />
                          ) : null}
                        </View>
                      </TouchableOpacity>
                    </View>
                    <View
                      style={{marginTop: width * 0.026, alignItems: 'center'}}>
                      <View>
                        <Text>
                          {this.state.on == true
                            ? `00:${this.state.times}s`
                            : `00:0s`}
                        </Text>
                      </View>
                      <TouchableWithoutFeedback
                        onPress={() =>
                          this.state.on == false
                            ? this.resendVerificationNumber()
                            : {}
                        }>
                        <View>
                          <Text style={{fontSize: 15}}>
                            Did't get any pin ?{' '}
                            <Text
                              style={{
                                color:
                                  this.state.on == false ? '#36A000' : '#000',
                                fontWeight: 'bold',
                              }}>
                              Re-send
                            </Text>
                          </Text>
                        </View>
                      </TouchableWithoutFeedback>
                    </View>
                  </View>
                </View>
              </View>
            ) : null}
            <Modal
              style={[styles.modal, styles.modal44]}
              position={'bottom'}
              ref={'modal6'}
              swipeArea={20}>
              <View style={{alignItems: 'center'}}>
                <View style={{width: width * 0.8}}>
                  <CustomFoodText
                    heading={true}
                    headingPress={false}
                    textStyle={[
                      {
                        fontSize: fontSizes.bodySize,
                        color: themeColor.primary,
                        fontFamily: fontFamilies.headingFont,
                        marginRight: fontSizes.containerSpace,
                        textAlign: 'center',
                        paddingVertical: height * 0.02,
                      },
                    ]}
                    textData="Select Prefered Option"
                  />
                  <CustomFoodText
                    heading={true}
                    headingPress={true}
                    onPressHeading={() => this.openCropIngPicker('Camera')}
                    textStyle={[
                      {
                        fontSize: fontSizes.bodySize,
                        color: themeColor.black,
                        fontFamily: fontFamilies.headingFont,
                        marginRight: fontSizes.containerSpace,
                        textAlign: 'center',
                        paddingVertical: height * 0.01,
                        borderBottomWidth: 0.8,
                        borderBottomColor: themeColor.secondary,
                      },
                    ]}
                    textData="Open Camera"
                  />
                  <CustomFoodText
                    heading={true}
                    headingPress={true}
                    onPressHeading={() => this.openCropIngPicker('Library')}
                    textStyle={[
                      {
                        fontSize: fontSizes.bodySize,
                        color: themeColor.black,
                        fontFamily: fontFamilies.headingFont,
                        marginRight: fontSizes.containerSpace,
                        textAlign: 'center',
                        paddingVertical: height * 0.01,
                      },
                    ]}
                    textData="Select From Library"
                  />
                </View>
              </View>
            </Modal>
            {this.props.toastModal.toastLoader &&
            this.props.toastModal.toastText != '' ? (
              <CustomToastComp
                bgColor={this.props.toastModal.bgColor}
                toastText={this.props.toastModal.toastText}
              />
            ) : null}
          </View>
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
    setUserRegImg: val => dispatch(setUserRegImg(val)),
    changeCReg: (val, ref) => dispatch(changeCReg(val, ref)),
    startToastActivity: (value, color) =>
      dispatch(startToastActivity(value, color)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Registration);
