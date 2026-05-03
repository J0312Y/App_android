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
} from 'react-native';
import CustomHeader from '../CustomComp/customHeader';
import Spinner from 'react-native-spinkit';
import styles from '../StyleSheet';
import {connect} from 'react-redux';
import CustomFavouriteList from '../CustomComp/customFavouriteList';
import Icon from 'react-native-vector-icons/FontAwesome';
import {
  setAllCartItem,
  resetSelectedPay,
  resetCoupnCode,
  setDatePickerVal,
  _handleTimePicked,
  onchangeNote,
  onchangeTableNum,
  callFoodListItems,
  resetOredrFoodCustomer,
  callPointData,
} from '../../redux';
import ModalBox from '../CustomComp/ModalBox';
import Modal from 'react-native-modalbox';
import moment from 'moment';
import DateTimePicker from '@react-native-community/datetimepicker';
import CustomProceedBtn from '../CustomComp/customProceedBtn';
import {config_app} from '../__config';
import {WebView} from 'react-native-webview';
import AsyncStorage from '@react-native-async-storage/async-storage';

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

class OnlinePayment extends Component {
  componentDidMount = () => {
    console.warn('==========');
    // console.warn(this.props.pay.selectedPay.item.Pay_type)
    // console.warn(this.props.pay.onlineOrderID)
  };
  state = {
    trans_id: '',
  };
  _placeOrder = transId => {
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
    this.props.resetOredrFoodCustomer();

    this.props.callFoodListItems(this.props.food.activeRoute);
    this.props.navigation.navigate('OrederSuccess');

    // let Dta = JSON.stringify(this.props.cart.cartdata);
    // let formData = new FormData();

    // formData.append('transid', transId);
    // formData.append('customer_id', this.props.login.userProfile.customer_id);
    // formData.append('full_name', this.props.login.userProfile.customer_name);

    // formData.append('phone', this.props.login.userProfile.customer_phone);
    // formData.append('tableno', this.props.checkout.tableNumb);
    // formData.append('ordre_notes', this.props.checkout.notes);

    // formData.append('CouponCode', this.props.checkout.couponCO.couponCode);
    // formData.append('CouponPrice', this.props.checkout.couponAmount);
    // formData.append('Pay_type', this.props.pay.selectedPay.item.Pay_type);
    // formData.append('SubtotalTotal', parseFloat(this.props.checkout.sub_total));
    // formData.append('service_charge', parseFloat(this.props.checkout.service));
    // formData.append('vat', parseFloat(this.props.checkout.vat));
    // formData.append(
    //   'grandtotal',
    //   parseFloat(this.props.checkout.grand_total) -
    //     parseFloat(this.props.checkout.couponAmount),
    // );
    // formData.append(
    //   'invoice_discount',
    //   parseFloat(this.props.checkout.discount),
    // );
    // formData.append('CartData', Dta);
    // formData.append('shippingtype', this.props.cart.check_box ? 1 : 2);
    // formData.append(
    //   'shippingdate',
    //   !this.props.cart.check_box
    //     ? `${moment.utc(this.props.checkout.date).format('YYYY-MM-DD')} ${
    //         this.props.checkout.time
    //       }`
    //     : '',
    // );

    // fetch(`${config_app.base_url}/placeorder`, {
    //   method: 'POST',
    //   body: formData,
    // })
    //   .then((response) => response.json())
    //   .catch((error) => console.error('Error:', error))
    //   .then((data) => {
    //     if (data.status_code == 1) {
    //       AsyncStorage.removeItem(`${config_app.app_name}-cartData`);
    //       const data = [];
    //       this.props.setAllCartItem(data);
    //       this.props.resetSelectedPay();
    //       this.props.resetCoupnCode();

    //       this.props.setDatePickerVal('', '');
    //       this.props._handleTimePicked('');
    //       this.props.onchangeNote('');
    //       this.props.onchangeTableNum('');

    //       this.props.callFoodListItems(this.props.food.activeRoute);
    //       this.props.navigation.navigate('OrederSuccess');
    //     } else {
    //       this.props.resetSelectedPay();
    //       this.props.resetCoupnCode();

    //       this.props.setDatePickerVal('', '');
    //       this.props._handleTimePicked('');
    //       this.props.onchangeNote('');
    //       this.props.onchangeTableNum('');

    //       this.props.callFoodListItems(this.props.food.activeRoute);
    //       this.props.navigation.navigate('OrederFail');
    //     }
    //   });
  };

  handleWebViewNavigationStateChange = newNavState => {
    const {url} = newNavState;
    if (!url) {
      return;
    }
    if (url.includes('android/successful')) {
      let splitData = url.split('/');
      let transId = splitData[splitData.length - 1];
      if (this.state.trans_id !== transId) {
        this._placeOrder(transId);
      }
      this.setState({trans_id: transId});
    }

    if (url.includes('android/fail')) {
      this.props.navigation.navigate('OrederFail');
    }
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
            middleText={'Online Payment'}
            rightOneShow={false}
            rightOneIcon="search"
            rightOnePress={() => this.props.toggleSearch(true)}
            rightTwoShow={false}
            rightTwoIcon="cart"
            rightTwoPress={() => {
              this.props.navigation.navigate('MyCart');
            }}
          />
          {this.props.pay.selectedPay == null ? (
            <Text>KSP Restaurant</Text>
          ) : (
            <WebView
              source={{
                uri: `${config_app.base_url}/onlinepayment?Orderid=${this.props.pay.onlineOrderID}&Paymentid=${this.props.pay.selectedPay.item.Pay_type}`,
              }}
              onNavigationStateChange={newNavState =>
                this.handleWebViewNavigationStateChange(newNavState)
              }
            />
          )}
        </View>
      </>
    );
  }
}

const mapStateToProps = state => {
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
  };
};

const mapDispatchToProps = dispatch => {
  return {
    setAllCartItem: data => dispatch(setAllCartItem(data)),
    callPointData: key => dispatch(callPointData(key)),
    resetSelectedPay: () => dispatch(resetSelectedPay()),
    resetCoupnCode: () => dispatch(resetCoupnCode()),
    resetOredrFoodCustomer: () => dispatch(resetOredrFoodCustomer()),
    callFoodListItems: route => dispatch(callFoodListItems(route)),
    onchangeTableNum: t_num => dispatch(onchangeTableNum(t_num)),
    onchangeNote: note => dispatch(onchangeNote(note)),
    _handleTimePicked: time => dispatch(_handleTimePicked(time)),
    setDatePickerVal: (event, date) => dispatch(setDatePickerVal(event, date)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(OnlinePayment);
