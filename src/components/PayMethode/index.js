import React, {Component} from 'react';
import {
  Text,
  View,
  ScrollView,
  RefreshControl,
  Dimensions,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  ToastAndroid,
  Platform,
} from 'react-native';
import CustomHeader from '../CustomComp/customHeader';
import Spinner from 'react-native-spinkit';
import styles from '../StyleSheet';
import {connect} from 'react-redux';
import CustomFavouriteList from '../CustomComp/customFavouriteList';
import Icon from 'react-native-vector-icons/FontAwesome';
import {
  callPaymentMethod,
  setSelectedPayInfo,
  setOrderDetails,
  setAllCartItem,
  startPlaceOrderActLoad,
  resetSelectedPay,
  resetCoupnCode,
  setDatePickerVal,
  _handleTimePicked,
  onchangeNote,
  onchangeTableNum,
  callFoodListItems,
  startToastActivity,
  setOrderDetailsFOrOnline,
  callPointData,
} from '../../redux';
import ModalBox from '../CustomComp/ModalBox';
import Modal from 'react-native-modalbox';
import moment from 'moment';
import DateTimePicker from '@react-native-community/datetimepicker';
import CustomProceedBtn from '../CustomComp/customProceedBtn';
import {
  config_app,
  width,
  height,
  fontFamilies,
  themeColor,
  fontSizes,
} from '../__config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-simple-toast';
import CustomFoodText from '../CustomComp/customSingleItem/CustomFoodText';
import CustomToastComp from '../CustomComp/CustomToastComp';
import CustomIcon from '../CustomComp/customSingleItem/CustomIcon';

class PayMethode extends Component {
  componentDidMount = () => {
    this.props.callPaymentMethod();
  };

  _placeOrder = () => {
    console.warn(
      `${moment.utc(this.props.checkout.date).format('YYYY-MM-DD')} ${
        this.props.checkout.time
      }`,
    );
    // console.warn(this.props.checkout.membership_card)
    // console.warn((parseFloat(this.props.checkout.discount) + parseFloat(this.props.checkout.membership_card)))
    this.props.startPlaceOrderActLoad(true);
    if (this.props.pay.selectedPay == null) {
      this.props.startToastActivity(`Please Select Payment Method`, '2');
      this.props.startPlaceOrderActLoad(false);
    } else {
      // if(this.props.pay.selectedPay.item.Pay_type == 4){
      let Dta = JSON.stringify(this.props.cart.cartdata);

      let formData = new FormData();

      formData.append('customer_id', this.props.login.userProfile.customer_id);
      formData.append('full_name', this.props.login.userProfile.customer_name);

      formData.append('ordre_notes', this.props.checkout.notes);

      formData.append('CouponCode', this.props.checkout.couponCO.couponCode);
      formData.append('CouponPrice', this.props.checkout.couponAmount);
      formData.append('Pay_type', this.props.pay.selectedPay.item.Pay_type);
      formData.append(
        'SubtotalTotal',
        parseFloat(this.props.checkout.sub_total),
      );
      formData.append(
        'service_charge',
        parseFloat(this.props.checkout.service),
      );
      formData.append('vat', parseFloat(this.props.checkout.vat));
      formData.append(
        'grandtotal',
        parseFloat(this.props.checkout.grand_total) -
          parseFloat(this.props.checkout.couponAmount),
      );
      formData.append(
        'invoice_discount',
        parseFloat(this.props.checkout.discount) +
          parseFloat(this.props.checkout.membership_card) +
          parseFloat(this.props.checkout.couponAmount),
      );
      formData.append('CartData', Dta);
      formData.append('shippingtype', this.props.cart.check_box.ship_id);
      formData.append(
        'how_many_people',
        this.props.cart.check_box.shiptype == 1
          ? parseInt(this.props.checkout.people_numb)
          : '',
      );
      formData.append(
        'shippingdate',
        this.props.cart.check_box.shiptype != 3
          ? `${moment.utc(this.props.checkout.date).format('YYYY-MM-DD')} ${
              this.props.checkout.time
            }`
          : '',
      );

      formData.append('ISshiping', this.props.checkout.checkboxVal ? 1 : 0);

      if (this.props.checkout.checkboxVal) {
        formData.append('city', this.props.checkout.city2);
        formData.append('phone', this.props.checkout.contact2);
        formData.append('district', this.props.checkout.district2);
        formData.append('email', this.props.checkout.email2);
        formData.append('address2', this.props.checkout.a_address2);
        formData.append('postcode', this.props.checkout.postCode2);
        formData.append('billing_address', this.props.checkout.a_address);
      } else {
        formData.append('city', this.props.checkout.city);
        formData.append('phone', this.props.login.userProfile.customer_phone);
        formData.append('district', this.props.checkout.district);
        formData.append('email', this.props.checkout.email);
        formData.append('address2', this.props.checkout.address2);
        formData.append('postcode', this.props.checkout.postCode);
        formData.append('billing_address', this.props.checkout.address);
      }

      fetch(`${config_app.base_url}/placeorder`, {
        method: 'POST',
        body: formData,
      })
        .then(response => response.json())
        .catch(error => console.error('Error:', error))
        .then(data => {
          if (data.status_code == 1) {
            if (this.props.pay.selectedPay.item.Pay_type == 4) {
              this.props.callPointData(this.props.login.userProfile);
              AsyncStorage.removeItem(`${config_app.app_name}-cartData`);
              const data = [];
              this.props.setAllCartItem(data);
              this.props.resetSelectedPay();
              this.props.resetCoupnCode();

              this.props.setDatePickerVal('', '');
              this.props._handleTimePicked('');
              this.props.onchangeNote('');
              this.props.onchangeTableNum('');

              this.props.startPlaceOrderActLoad(false);
              this.props.callFoodListItems(this.props.food.activeRoute);
              this.props.navigation.navigate('OrederSuccess');
            } else {
              console.warn(data);
              this.props.startPlaceOrderActLoad(false);
              this.props.setOrderDetailsFOrOnline(
                this.props.pay.selectedPay.item.Pay_type,
                data.data.Orderid,
              );
              this.props.navigation.navigate('OnlinePayment');
            }
          } else {
            this.props.resetSelectedPay();
            this.props.resetCoupnCode();

            this.props.setDatePickerVal('', '');
            this.props._handleTimePicked('');
            this.props.onchangeNote('');
            this.props.onchangeTableNum('');

            this.props.startPlaceOrderActLoad(false);
            this.props.callFoodListItems(this.props.food.activeRoute);
            this.props.navigation.navigate('OrederFail');
          }
        });
      // }else{
      //     this.props.startPlaceOrderActLoad(false)
      //     this.props.navigation.navigate('OnlinePayment')
      // }
    }
  };

  //   <TouchableOpacity
  //   activeOpacity={0.9}
  //   key={`${index}-shipping-Method`}
  //   onPress={() => {
  //     if (
  //       this.props.checkStatus.ShippingName !=
  //       shippMathod.ShippingName
  //     ) {
  //       this.props.changeCheckStatus(shippMathod);
  //     }
  //   }}>
  //   <View
  //     style={{
  //       flexDirection: 'row',
  //       marginVertical: fontSizes.containerSpace / 4,
  //     }}
  //     key={`shipMethode-${shippMathod.id}`}>

  //     <CustomFoodText
  //       heading={true}
  //       headingPress={false}
  //       textStyle={[
  //         {
  //           fontSize: width * 0.041,
  //           color: themeColor.black,
  //           fontFamily: fontFamilies.subHeadingFont,
  //           marginLeft: fontSizes.containerSpace / 2,
  //         },
  //       ]}
  //       textData={`${shippMathod.ShippingName}`}
  //     />
  //   </View>
  // </TouchableOpacity>

  renderItem = item => {
    let data = item.item;
    return (
      <View
        style={{
          borderBottomColor: '#ddd',
          borderBottomWidth: 1,
          paddingTop:
            item.index == 0
              ? fontSizes.containerSpace * 2.5
              : fontSizes.containerSpace,
          paddingBottom: fontSizes.containerSpace,
        }}>
        {this.props.pay.selectedPay == null ? (
          <TouchableOpacity
            onPress={() => {
              this.props.setSelectedPayInfo(item);
            }}>
            <View style={{flexDirection: 'row'}}>
              <View style={{marginRight: 10}}>
                <CustomIcon
                  iconsName={
                    this.props.pay.selectedPay !== null
                      ? 'checkbox-marked'
                      : 'checkbox-blank-outline'
                  }
                  colorIcon={themeColor.primary}
                  iconSize={fontSizes.iconSize}
                  iconType="mat_com"
                />
              </View>
              <View style={{flex: 1}}>
                <CustomFoodText
                  heading={true}
                  headingPress={false}
                  textStyle={[
                    {
                      fontSize: fontSizes.bodySize,
                      color: themeColor.black,
                      fontFamily: fontFamilies.subHeadingFont,
                      textTransform: 'capitalize',
                    },
                  ]}
                  textData={data.Pay_name}
                />
              </View>
            </View>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={() => {
              this.props.setSelectedPayInfo(item);
            }}>
            <View style={{flexDirection: 'row'}}>
              <View style={{marginRight: 10}}>
                <CustomIcon
                  iconsName={
                    this.props.pay.selectedPay.item.Pay_name == data.Pay_name
                      ? 'checkbox-marked'
                      : 'checkbox-blank-outline'
                  }
                  colorIcon={themeColor.primary}
                  iconSize={fontSizes.iconSize}
                  iconType="mat_com"
                />
              </View>
              <View style={{flex: 1}}>
                <CustomFoodText
                  heading={true}
                  headingPress={false}
                  textStyle={[
                    {
                      fontSize: fontSizes.bodySize,
                      color:
                        this.props.pay.selectedPay.item.Pay_name ==
                        data.Pay_name
                          ? themeColor.primary
                          : themeColor.black,
                      fontFamily: fontFamilies.subHeadingFont,
                      textTransform: 'capitalize',
                    },
                  ]}
                  textData={data.Pay_name}
                />
              </View>
            </View>
          </TouchableOpacity>
        )}
      </View>
    );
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
            middleText={'Payment'}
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
            refreshControl={
              <RefreshControl refreshing={false} onRefresh={this._onRefresh} />
            }>
            {this.props.pay.isLoader ? (
              <View
                style={{
                  width: width,
                  height: height - 70,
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
              <View
                style={{
                  backgroundColor: '#fff',
                  borderRadius: 0,
                  marginHorizontal: fontSizes.containerSpace,
                  marginVertical: fontSizes.containerSpace,
                  paddingHorizontal: fontSizes.containerSpace * 2,
                  paddingVertical: fontSizes.containerSpace * 2,
                  borderRadius: fontSizes.containerSpace / 2,
                }}>
                <View>
                  <CustomFoodText
                    heading={true}
                    headingPress={false}
                    textStyle={[
                      {
                        fontSize: fontSizes.headingSize,
                        color: themeColor.black,
                        fontFamily: fontFamilies.headingFont,
                        textTransform: 'uppercase',
                      },
                    ]}
                    textData={'Payment Options'}
                  />
                </View>
                <FlatList
                  showsVerticalScrollIndicator={false}
                  data={this.props.pay.payData}
                  renderItem={item => this.renderItem(item)}
                  keyExtractor={(item, index) => index.toString()}
                />
              </View>
            )}
          </ScrollView>
          <View style={{}}>
            {this.props.pay.isLoader ? null : (
              <View style={{height: 60}}>
                <CustomProceedBtn
                  confirmBookingOne={() => this._placeOrder()}
                  isActivityLoading={this.props.pay.isActivityLoading}
                  buttonText="Place Order"
                />
              </View>
            )}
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
  console.warn(JSON.stringify(state.pay));
  return {
    favourite: state.favourite,
    offer: state.offer,
    food: state.food,
    theme: state.theme,
    modalItem: state.modalItem,
    checkout: state.checkout,
    cart: state.cart,
    pay: state.pay,
    login: state.login,
    toastModal: state.toastModal,
  };
};

const mapDispatchToProps = dispatch => {
  return {
    callPaymentMethod: () => dispatch(callPaymentMethod()),
    callPointData: key => dispatch(callPointData(key)),
    resetSelectedPay: () => dispatch(resetSelectedPay()),
    resetCoupnCode: () => dispatch(resetCoupnCode()),
    setSelectedPayInfo: item => dispatch(setSelectedPayInfo(item)),
    setOrderDetails: info => dispatch(setOrderDetails(info)),
    setAllCartItem: data => dispatch(setAllCartItem(data)),
    startPlaceOrderActLoad: status => dispatch(startPlaceOrderActLoad(status)),

    onchangeTableNum: t_num => dispatch(onchangeTableNum(t_num)),
    onchangeNote: note => dispatch(onchangeNote(note)),
    _handleTimePicked: time => dispatch(_handleTimePicked(time)),
    callFoodListItems: route => dispatch(callFoodListItems(route)),
    setDatePickerVal: (event, date) => dispatch(setDatePickerVal(event, date)),
    startToastActivity: (value, color) =>
      dispatch(startToastActivity(value, color)),
    setOrderDetailsFOrOnline: (pay_type, order_id) =>
      dispatch(setOrderDetailsFOrOnline(pay_type, order_id)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(PayMethode);
