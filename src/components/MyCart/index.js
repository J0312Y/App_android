import React, {Component} from 'react';
import {
  Text,
  View,
  Dimensions,
  ScrollView,
  RefreshControl,
  Platform,
  ToastAndroid,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
} from 'react-native';
import styles from '../StyleSheet';
import Spinner from 'react-native-spinkit';
import CustomHeader from '../CustomComp/customHeader';
import {connect} from 'react-redux';
import {
  setActiveRoute,
  callCartItemData,
  increamentCartItem,
  decreamentCartItem,
  removeCartItem,
  decrementAddon,
  incrementAddon,
  changeCheckStatus,
  setTotalValue,
  setPreviousRoute,
  toggleCartLoader,
  PopupModelNotes,
  toggleAddNotes,
  onchangeNoteDetails,
  PopupModelNotes2,
  startToastActivity,
} from '../../redux';
import CustomCartItem from '../CustomComp/customCartPage/customCartItem';
import CustomPriceRender from '../CustomComp/customCartPage/customPriceRender';
import Toast from 'react-native-simple-toast';
import NetInfo from '@react-native-community/netinfo';
import MatIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  config_app,
  width,
  height,
  fontFamilies,
  themeColor,
  fontSizes,
} from '../__config';
import CustomIcon from '../CustomComp/customSingleItem/CustomIcon';
import CustomFoodText from '../CustomComp/customSingleItem/CustomFoodText';
import CustomToastComp from '../CustomComp/CustomToastComp';
import {SafeAreaView} from 'react-native';

class MyCart extends Component {
  componentDidMount = () => {
    this.props.callCartItemData();
    this.props.setPreviousRoute('FoodCatagory');
  };

  callCheckUserValidity = () => {
    this.props.toggleCartLoader(true);
    NetInfo.fetch().then(state => {
      if (state.isConnected == true) {
        let formData = new FormData();
        formData.append('memberid', this.props.login.userProfile.memberid);
        fetch(`${config_app.base_url}/profileinfo`, {
          method: 'POST',
          body: formData,
        })
          .then(response => response.json())
          .catch(error => console.error('Error:', error))
          .then(res => {
            if (res.status == 'success') {
              this.props.toggleCartLoader(false);
              this.props.navigation.navigate('CheckOut');
            } else {
              this.props.toggleCartLoader(false);
              this.props.startToastActivity(res.message, '2');
              // if(Platform.OS == 'ios'){
              //     Toast.show(res.message, Toast.LONG)
              //  }else{
              //     ToastAndroid.showWithGravityAndOffset(res.message,ToastAndroid.LONG,ToastAndroid.BOTTOM,25,50 )
              // }
            }
          });
      } else {
        this.props.toggleCartLoader(false);
        this.props.startToastActivity(
          `Please Check Your Network Connection`,
          '2',
        );
        // if(Platform.OS == 'ios'){
        //     Toast.show(`Please Check Your Network Connection`, Toast.LONG)
        //     }else{
        //     ToastAndroid.showWithGravityAndOffset(`Please Check Your Network Connection`,ToastAndroid.LONG,ToastAndroid.BOTTOM,25,50 )
        // }
      }
    });
  };

  render() {
    return (
      <SafeAreaView style={{flex: 1}}>
        <View style={styles.statusBarStyle} />
        <View style={[styles.container, styles.marginTopForiOS]}>
          <CustomHeader
            leftShow={true}
            leftIcon="arrowleft"
            leftPress={() => {
              this.props.navigation.goBack();
              this.props.setActiveRoute('MENU');
            }}
            middleShow={true}
            middleText={'Cart'}
            rightOneShow={false}
            rightOneIcon="search"
            rightOnePress={() => this.props.toggleSearch(true)}
            rightTwoShow={false}
            rightTwoIcon="cart"
            rightTwoPress={() => {
              this.props.navigation.navigate('MyCart');
            }}
          />
          {this.props.cart.isLoader ? (
            <View
              style={{
                width: width,
                height: height - width * 0.185,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Spinner
                size={this.props.theme.spinSize}
                type={this.props.theme.spinType[1]}
                color={this.props.theme.spinColor}
              />
            </View>
          ) : (
            <View style={{height: height - width * 0.185}}>
              {this.props.cart.cartdata.length > 0 ? (
                <View style={{height: height}}>
                  <View
                    style={{
                      height: (height - width * 0.155) * 0.41,
                      paddingHorizontal: fontSizes.containerSpace,
                    }}>
                    <ScrollView
                      bounces={false}
                      showsVerticalScrollIndicator={false}>
                      <CustomCartItem
                        CurrencyIcon={this.props.food.CurrencyIcon}
                        PopupModelNotes={(data, index) => {
                          this.props.PopupModelNotes(data, index);
                        }}
                        incrementVal={index =>
                          this.props.increamentCartItem(
                            index,
                            this.props.cart.cartdata,
                          )
                        }
                        decrementVal={index =>
                          this.props.decreamentCartItem(
                            index,
                            this.props.cart.cartdata,
                          )
                        }
                        decrementAddon={(i, keyIndex) =>
                          this.props.decrementAddon(
                            i,
                            keyIndex,
                            this.props.cart.cartdata,
                          )
                        }
                        incrementAddon={(i, keyIndex) =>
                          this.props.incrementAddon(
                            i,
                            keyIndex,
                            this.props.cart.cartdata,
                          )
                        }
                        removeCartItem={data =>
                          this.props.removeCartItem(
                            data,
                            this.props.cart.cartdata,
                          )
                        }
                        data={this.props.cart.cartdata}
                      />
                    </ScrollView>
                  </View>
                  <View
                    style={{
                      paddingHorizontal: fontSizes.containerSpace,
                      marginTop: 10,
                      justifyContent: 'flex-end',
                      alignItems: 'flex-end',
                    }}>
                    <TouchableOpacity
                      onPress={() =>
                        this.props.navigation.navigate('FoodCatagory')
                      }>
                      <View
                        style={{
                          width: width - width * 0.08,
                          height: width * 0.11,
                          borderRadius: 10,
                          justifyContent: 'center',
                          backgroundColor: '#ff3333',
                        }}>
                        <Text
                          style={{
                            textAlign: 'center',
                            color: '#fff',
                            fontSize: width * 0.046,
                          }}>
                          Add More Food
                        </Text>
                      </View>
                    </TouchableOpacity>
                  </View>
                  <View
                    style={{
                      height: (height - width * 0.185) * 0.54,
                      paddingBottom: Platform.OS == 'ios' ? 90 : 0,
                    }}>
                    <ScrollView
                      bounces={false}
                      style={{
                        paddingHorizontal: fontSizes.containerSpace,
                        marginTop: fontSizes.containerSpace,
                      }}
                      showsVerticalScrollIndicator={false}>
                      <CustomPriceRender
                        Restaurantvat={this.props.food.Restaurantvat}
                        servicecharge={this.props.food.servicecharge}
                        shippingInfo={this.props.food.shippinginfo}
                        totalBill={this.props.cart.totalBill}
                        goTocheckout={total => {
                          if (this.props.login.userProfile) {
                            this.props.setTotalValue(total);
                            this.props.navigation.navigate('CheckOut');
                          } else {
                            this.props.setPreviousRoute('MyCart');
                            this.props.setActiveRoute('LOGIN');
                            this.props.navigation.navigate('SignInSignUp');
                          }
                        }}
                        restaurantInfo={this.props.food.restaurantInfo}
                        data={this.props.cart.cartdata}
                        membershipData={this.props.login.pointData}
                        loaderStatus={this.props.cart.cartProceedLoader}
                        checkStatus={this.props.cart.check_box}
                        changeCheckStatus={status =>
                          this.props.changeCheckStatus(status)
                        }
                        CurrencyIcon={this.props.food.CurrencyIcon}
                      />
                      <View
                        style={{marginBottom: fontSizes.containerSpace * 3}}
                      />
                    </ScrollView>
                  </View>
                  {this.props.cart.showPopupNote ? (
                    <View
                      style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        alignItems: 'center',
                        backgroundColor: 'rgba(200,200,200,0.7)',
                      }}>
                      <View
                        style={{
                          width: width * 0.9,
                          borderRadius: fontSizes.containerSpace / 2,
                          backgroundColor: '#FFF',
                          marginTop: '25%',
                        }}>
                        <CustomFoodText
                          heading={false}
                          headingPress={false}
                          textStyle={[
                            {
                              fontSize: fontSizes.bodySize,
                              color: themeColor.black,
                              fontFamily: fontFamilies.menuFont,
                              textAlign: 'center',
                              paddingVertical: fontSizes.containerSpace * 1.4,
                            },
                          ]}
                          textData={`Note`}
                        />
                        <ScrollView
                          keyboardShouldPersistTaps={'handled'}
                          showsHorizontalScrollIndicator={false}>
                          <View
                            style={{
                              paddingHorizontal: fontSizes.containerSpace,
                              borderRadius: fontSizes.containerSpace / 2,
                              marginBottom: fontSizes.containerSpace,
                              borderColor: '#E3E3E3',
                              borderWidth: 0.85,
                              backgroundColor: '#FFF',
                              marginTop: fontSizes.containerSpace / 4,
                              marginHorizontal: fontSizes.containerSpace,
                            }}>
                            <TextInput
                              autoFocus={true}
                              ref={input => {
                                this.secondTextInput = input;
                              }}
                              style={{
                                height: width * 0.123 * 1.7,
                                fontSize: fontSizes.bodySize * 0.8,
                                fontFamily: fontFamilies.paraFont,
                                color: '#2C2C2C',
                              }}
                              autoCorrect={false}
                              autoCapitalize="none"
                              multiline={true}
                              numberOfLines={3}
                              textAlignVertical="top"
                              value={this.props.cart.noteDetails}
                              onChangeText={text =>
                                this.props.onchangeNoteDetails(text)
                              }
                              placeholder="Note Order Details"
                              placeholderTextColor="#E3E3E3"
                            />

                            <View
                              style={{
                                position: 'absolute',
                                right: fontSizes.containerSpace * 1.5,
                                top: 0,
                                height: width * 0.123 * 1.7,
                                justifyContent: 'center',
                                backgroundColor: '#FFF',
                              }}>
                              <CustomIcon
                                iconsName={'message-square'}
                                colorIcon={themeColor.primary}
                                iconSize={fontSizes.iconSize * 0.8}
                                iconType="feather"
                              />
                            </View>
                          </View>

                          <View
                            style={{
                              flex: 1,
                              alignItems: 'flex-end',
                              margin: 20,
                            }}>
                            <TouchableOpacity
                              onPress={() =>
                                this.props.PopupModelNotes2(
                                  this.props.cart.noteDetails,
                                  this.props.cart.noteIndex,
                                )
                              }>
                              <View
                                style={{
                                  backgroundColor: themeColor.primary,
                                  paddingHorizontal: fontSizes.containerSpace,
                                  paddingVertical:
                                    fontSizes.containerSpace / 1.5,
                                  borderRadius: fontSizes.containerSpace / 2,
                                  flexDirection: 'row',
                                }}>
                                <CustomIcon
                                  iconsName={'plus'}
                                  colorIcon={themeColor.white}
                                  iconSize={fontSizes.iconSize * 0.85}
                                  iconType="mat_com"
                                />
                                <CustomFoodText
                                  heading={false}
                                  headingPress={false}
                                  textStyle={[
                                    {
                                      fontSize: fontSizes.bodySize * 0.85,
                                      color: themeColor.white,
                                      fontFamily: fontFamilies.paraFont,
                                      marginLeft: fontSizes.containerSpace / 2,
                                    },
                                  ]}
                                  textData={`Add Note`}
                                />
                              </View>
                            </TouchableOpacity>
                          </View>
                        </ScrollView>
                        <View
                          style={{position: 'absolute', right: -15, top: -15}}>
                          <TouchableOpacity
                            onPress={() => this.props.toggleAddNotes(false)}>
                            <View
                              style={{
                                backgroundColor: themeColor.danger,
                                height: fontSizes.containerSpace * 3.5,
                                width: fontSizes.containerSpace * 3.5,
                                borderRadius:
                                  (fontSizes.containerSpace * 3.5) / 2,
                                justifyContent: 'center',
                                alignItems: 'center',
                                transform: [{rotate: '130deg'}],
                              }}>
                              <CustomIcon
                                iconsName={'plus'}
                                colorIcon={themeColor.white}
                                iconSize={fontSizes.iconSize * 1.3}
                                iconType="mat_com"
                              />
                            </View>
                          </TouchableOpacity>
                        </View>
                      </View>
                    </View>
                  ) : null}
                </View>
              ) : (
                <View
                  style={{
                    flex: 1,
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: height - width * 0.185,
                  }}>
                  <CustomFoodText
                    heading={false}
                    headingPress={false}
                    textStyle={[
                      {
                        fontSize: fontSizes.bodySize * 0.85,
                        color: themeColor.black,
                        fontFamily: fontFamilies.paraFont,
                      },
                    ]}
                    textData={`Please Add Food on Your Cart`}
                  />
                </View>
              )}
            </View>
          )}
          {this.props.toastModal.toastLoader &&
          this.props.toastModal.toastText != '' ? (
            <CustomToastComp
              bgColor={this.props.toastModal.bgColor}
              toastText={this.props.toastModal.toastText}
            />
          ) : null}
        </View>
      </SafeAreaView>
    );
  }
}

const mapStateToProps = state => {
  /**
   * console.log(
    state.food.shippinginfo.shippingInfo,
    'food.shippinginfo.shippingInfo9900990',
  );
   */
  return {
    theme: state.theme,
    cart: state.cart,
    food: state.food,
    login: state.login,
    toastModal: state.toastModal,
  };
};

const mapDispatchToProps = dispatch => {
  return {
    callCartItemData: () => dispatch(callCartItemData()),
    increamentCartItem: (i, d) => dispatch(increamentCartItem(i, d)),
    decreamentCartItem: (i, d) => dispatch(decreamentCartItem(i, d)),
    changeCheckStatus: i => dispatch(changeCheckStatus(i)),
    setTotalValue: i => dispatch(setTotalValue(i)),
    toggleAddNotes: i => dispatch(toggleAddNotes(i)),
    PopupModelNotes: (i, d) => dispatch(PopupModelNotes(i, d)),
    PopupModelNotes2: (i, d) => dispatch(PopupModelNotes2(i, d)),
    toggleCartLoader: i => dispatch(toggleCartLoader(i)),
    setPreviousRoute: i => dispatch(setPreviousRoute(i)),
    onchangeNoteDetails: i => dispatch(onchangeNoteDetails(i)),
    removeCartItem: (data, all_cart) =>
      dispatch(removeCartItem(data, all_cart)),
    incrementAddon: (i, keyIndex, d) =>
      dispatch(incrementAddon(i, keyIndex, d)),
    decrementAddon: (i, keyIndex, d) =>
      dispatch(decrementAddon(i, keyIndex, d)),
    startToastActivity: (value, color) =>
      dispatch(startToastActivity(value, color)),
    setActiveRoute: val => dispatch(setActiveRoute(val)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(MyCart);
