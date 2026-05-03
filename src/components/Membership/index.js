/* eslint-disable no-undef */
/* eslint-disable react-native/no-inline-styles */
import React, {Component} from 'react';
import {
  Text,
  View,
  Platform,
  ToastAndroid,
  Dimensions,
  TouchableOpacity,
  KeyboardAvoidingView,
} from 'react-native';
import styles from '../StyleSheet';
import NetInfo from '@react-native-community/netinfo';
import CustomHeader from '../CustomComp/customHeader';
import {
  config_app,
  width,
  height,
  fontFamilies,
  themeColor,
  fontSizes,
} from '../__config';
import Modal from 'react-native-modalbox';
import ImagePicker from 'react-native-image-crop-picker';
import {WebView} from 'react-native-webview';
import Toast from 'react-native-simple-toast';
import {Avatar} from 'react-native-elements';
import {connect} from 'react-redux';
import Spinner from 'react-native-spinkit';
import {ScrollView, TextInput} from 'react-native-gesture-handler';
import Icon from 'react-native-vector-icons/FontAwesome';
import CustomReButton from '../Reservation/CustomReButton';
import {
  setActiveRoute,
  setProfileValue,
  updateProfileText,
  updateBtnPressed,
  setProfileUpdateImg,
} from '../../redux';
import CustomIcon from '../CustomComp/customSingleItem/CustomIcon';
import CustomToastComp from '../CustomComp/CustomToastComp';
import CustomFoodText from '../CustomComp/customSingleItem/CustomFoodText';

class Membership extends Component {
  state = {
    passShowEnable: true,
    passShowEnable1: true,
  };
  componentDidMount = () => {
    this.props.setProfileValue(this.props.login);
  };
  addImageAvater = () => {
    this.refs.modal6.open();
  };
  openCropIngPicker = item => {
    let {setProfileUpdateImg} = this.props;
    if (item == 'Camera') {
      ImagePicker.openCamera({
        width: 400,
        height: 400,
        cropping: true,
        includeBase64: true,
      }).then(image => {
        setProfileUpdateImg(image);
        this.refs.modal6.close();
      });
    } else {
      ImagePicker.openPicker({
        width: 400,
        height: 400,
        cropping: true,
        includeBase64: true,
      }).then(image => {
        setProfileUpdateImg(image);
        this.refs.modal6.close();
      });
    }
  };
  render() {
    return (
      <KeyboardAvoidingView
        behavior={Platform.OS == 'ios' ? 'padding' : 'height'}
        style={{flex: 1}}>
        <View style={[styles.container, styles.marginTopForiOS]}>
          <CustomHeader
            leftShow={true}
            leftIcon="arrowleft"
            leftPress={() => {
              this.props.navigation.goBack();
              this.props.setActiveRoute('MENU');
            }}
            middleShow={true}
            middleText={'Profile'}
            rightOneShow={false}
            rightOneIcon="search"
            rightOnePress={() => this.props.toggleSearch(true)}
            rightTwoShow={false}
            rightTwoIcon="cart"
            rightTwoPress={() => {
              this.props.navigation.navigate('MyCart');
            }}
          />
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={{alignItems: 'center'}}>
              <View style={{paddingVertical: fontSizes.containerSpace * 3}}>
                {this.props.profile.profile_pic == null ? (
                  <Avatar
                    rounded
                    size="large"
                    containerStyle={{padding: 5, backgroundColor: '#CBCBCB'}}
                    // showEditButton = {true}
                    showAccessory={true}
                    onAccessoryPress={() => this.addImageAvater()}
                    onEditPress={() => this.addImageAvater()}
                    source={require('../../assets/images/user-avatar.png')}
                  />
                ) : (
                  <Avatar
                    rounded
                    size="large"
                    containerStyle={{padding: 5, backgroundColor: '#CBCBCB'}}
                    // showEditButton = {true}
                    showAccessory={true}
                    onAccessoryPress={() => this.addImageAvater()}
                    onEditPress={() => this.addImageAvater()}
                    source={{
                      uri: this.props.profile.profile_pic,
                    }}
                  />
                )}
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
                    fontSize: fontSizes.bodySize * 0.8,
                    fontFamily: fontFamilies.paraFont,
                    color: '#2C2C2C',
                    marginRight: fontSizes.containerSpace * 2,
                    opacity: 0.5,
                  }}
                  autoCorrect={false}
                  autoCapitalize="none"
                  editable={false}
                  value={this.props.profile.email}
                  onChangeText={text =>
                    this.props.updateProfileText(text, 'email')
                  }
                  placeholder="Enter Your Email"
                  placeholderTextColor="#2c2c2c"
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
                    fontSize: fontSizes.bodySize * 0.8,
                    fontFamily: fontFamilies.paraFont,
                    color: '#2C2C2C',
                    marginRight: fontSizes.containerSpace * 2,
                  }}
                  autoCorrect={false}
                  autoCapitalize="none"
                  value={this.props.profile.name}
                  onChangeText={text =>
                    this.props.updateProfileText(text, 'name')
                  }
                  placeholder="Enter Your Name"
                  placeholderTextColor="#2c2c2c"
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
                    fontSize: fontSizes.bodySize * 0.8,
                    fontFamily: fontFamilies.paraFont,
                    color: '#2C2C2C',
                    marginRight: fontSizes.containerSpace * 2,
                  }}
                  autoCorrect={false}
                  autoCapitalize="none"
                  value={this.props.profile.contact}
                  onChangeText={text =>
                    this.props.updateProfileText(text, 'contact')
                  }
                  placeholder="Enter Your Contact"
                  placeholderTextColor="#2c2c2c"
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
                    fontSize: fontSizes.bodySize * 0.8,
                    fontFamily: fontFamilies.paraFont,
                    color: '#2C2C2C',
                    marginRight: fontSizes.containerSpace * 2,
                  }}
                  autoCorrect={false}
                  autoCapitalize="none"
                  value={this.props.profile.address}
                  onChangeText={text =>
                    this.props.updateProfileText(text, 'address')
                  }
                  placeholder="Enter Your Address"
                  placeholderTextColor="#2c2c2c"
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
                    fontSize: fontSizes.bodySize * 0.8,
                    fontFamily: fontFamilies.paraFont,
                    color: '#2C2C2C',
                    marginRight: fontSizes.containerSpace * 2,
                  }}
                  autoCorrect={false}
                  autoCapitalize="none"
                  value={this.props.profile.address2}
                  onChangeText={text =>
                    this.props.updateProfileText(text, 'address2')
                  }
                  placeholder="Enter Your Address 2"
                  placeholderTextColor="#2c2c2c"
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
                    fontSize: fontSizes.bodySize * 0.8,
                    fontFamily: fontFamilies.paraFont,
                    color: '#2C2C2C',
                    marginRight: fontSizes.containerSpace * 2,
                  }}
                  autoCorrect={false}
                  autoCapitalize="none"
                  value={this.props.profile.pass}
                  secureTextEntry={this.state.passShowEnable1}
                  onChangeText={text =>
                    this.props.updateProfileText(text, 'pass')
                  }
                  placeholder="Enter Your Password"
                  placeholderTextColor="#2c2c2c"
                />

                <View
                  style={{
                    position: 'absolute',
                    right: fontSizes.bodySize * 0.8,
                    top: 0,
                    height: width * 0.123,
                    justifyContent: 'center',
                    backgroundColor: '#FFF',
                  }}>
                  {this.state.passShowEnable1 == true ? (
                    <TouchableOpacity
                      onPress={() => this.setState({passShowEnable1: false})}>
                      <CustomIcon
                        iconsName={'unlock'}
                        colorIcon={themeColor.primary}
                        iconSize={fontSizes.iconSize * 0.8}
                        iconType="feather"
                      />
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      onPress={() => this.setState({passShowEnable1: true})}>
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
                    fontSize: fontSizes.bodySize * 0.8,
                    fontFamily: fontFamilies.paraFont,
                    color: '#2C2C2C',
                    marginRight: fontSizes.containerSpace * 2,
                  }}
                  autoCorrect={false}
                  autoCapitalize="none"
                  secureTextEntry={this.state.passShowEnable}
                  value={this.props.profile.newPass}
                  onChangeText={text =>
                    this.props.updateProfileText(text, 'confirm')
                  }
                  placeholder="Enter New Password if Update"
                  placeholderTextColor="#2c2c2c"
                />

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
                  width: width - fontSizes.containerSpace * 2,
                  marginBottom: fontSizes.containerSpace * 3,
                }}>
                <CustomReButton
                  btnColor={themeColor.primary}
                  btnText={'Update'}
                  rightIcon={'arrow-circle-right'}
                  _getTable={() =>
                    this.props.updateBtnPressed(this.props.profile)
                  }
                  loader={this.props.profile.isActivityLoading}
                />
              </View>
            </View>
          </ScrollView>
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
      </KeyboardAvoidingView>
    );
  }
}

const mapStateToProps = state => {
  return {
    login: state.login,
    theme: state.theme,
    profile: state.profile,
    toastModal: state.toastModal,
  };
};

const mapDispatchToProps = dispatch => {
  return {
    setProfileValue: details => dispatch(setProfileValue(details)),
    updateBtnPressed: details => dispatch(updateBtnPressed(details)),
    setProfileUpdateImg: details => dispatch(setProfileUpdateImg(details)),
    updateProfileText: (text, prefix) =>
      dispatch(updateProfileText(text, prefix)),
    setActiveRoute: val => dispatch(setActiveRoute(val)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Membership);
