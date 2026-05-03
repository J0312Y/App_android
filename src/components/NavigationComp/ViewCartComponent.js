import React, {Component} from 'react';
import {View, Text, StyleSheet, Dimensions} from 'react-native';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontIcon from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
let width = Dimensions.get('screen').width;
import {
  config_app,
  fontFamilies,
  themeColor,
  fontSizes,
} from './../__config/index';
import CustomCartItemLength from '../CustomComp/customCartItemLength';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {connect} from 'react-redux';

class ViewCartComponent extends Component {
  billToTal = () => {
    let totalNumber = 0.0;
    for (let i = 0; i < this.props.data.length; i++) {
      totalNumber += parseFloat(this.props.data[i].total);

      if (this.props.data[i].addons != 0) {
        for (let j = 0; j < this.props.data[i].addonsinfo.length; j++) {
          totalNumber += parseFloat(this.props.data[i].addonsinfo[j].total);
        }
      }
    }
    return parseFloat(totalNumber);
  };

  VatToTal = () => {
    if (this.props.Restaurantvat == 0) {
      let totalTax = 0.0;
      for (let k = 0; k < this.props.data.length; k++) {
        let tax =
          parseFloat(this.props.data[k].total) *
          (parseFloat(this.props.data[k].productvat) / 100);
        totalTax += parseFloat(tax);
      }
      return parseFloat(totalTax);
    } else {
      let totalNumber = 0.0;
      for (let l = 0; l < this.props.data.length; l++) {
        totalNumber += parseFloat(this.props.data[l].total);
        if (this.props.data[l].addons != 0) {
          for (let j = 0; j < this.props.data[l].addonsinfo.length; j++) {
            totalNumber += parseFloat(this.props.data[l].addonsinfo[j].total);
          }
        }
      }
      let totalTax =
        parseFloat(totalNumber) * (parseFloat(this.props.Restaurantvat) / 100);
      return parseFloat(totalTax);
    }
  };

  serviceChargeToTal = () => {
    return parseFloat(this.props.servicecharge);
  };

  deliveryChargeTotal = () => {
    return this.props.checkStatus.Shippingrate;
  };

  _discountTotal = () => {
    let totalOffer = 0.0;
    for (let i = 0; i < this.props.data.length; i++) {
      let offerRate =
        parseFloat(this.props.data[i].price) *
        (parseFloat(this.props.data[i].OffersRate) / 100) *
        parseFloat(this.props.data[i].count);

      // let offerRate = (parseFloat(this.props.data[i].total) * (parseFloat(this.props.data[i].OffersRate) / 100))

      totalOffer += parseFloat(offerRate);
    }
    return parseFloat(totalOffer);
  };

  _membershipDiscountTotal = () => {
    if (this.props.membershipData != null) {
      return this.billToTal() * (this.props.membershipData.DiscountRate / 100);
    } else {
      return 0.0;
    }
  };

  _grandTotal = () => {
    return parseFloat(this.billToTal());
    //   parseFloat(this.VatToTal()) +
    //   parseFloat(this.deliveryChargeTotal()) -
    //   // - parseFloat(this._discountTotal())
    //   parseFloat(this._membershipDiscountTotal())
  };

  render() {
    return (
      <View
        style={{
          height: width * 0.146,
          paddingHorizontal: width * 0.027,
          paddingVertical: width * 0.027,
        }}>
        <View style={{flexDirection: 'row'}}>
          <View style={{flex: 1}}>
            <Text
              style={{
                color: '#fff',
                fontSize: width * 0.038,
                fontFamily: fontFamilies.subHeadingFont,
              }}>
              Your Order (
              {this.props.cart.cartdata.length > 0 &&
              this.props.cart.cartdata.length < 10 ? (
                <Text style={{color: '#fff'}}>
                  {this.props.cart.cartdata.length}
                </Text>
              ) : this.props.cart.cartdata.length > 9 ? (
                <Text style={{color: '#fff', fontSize: width < 390 ? 8 : 13}}>
                  9+
                </Text>
              ) : null}
              )
            </Text>
            <Text
              style={{
                color: '#fff',
                fontSize: width * 0.038,
                fontFamily: fontFamilies.subHeadingFont,
              }}>
              Total Cost (
              {`${parseFloat(this._grandTotal()).toFixed(2)} ${
                this.props.CurrencyIcon != '' ? this.props.CurrencyIcon : '$'
              }`}
              )
            </Text>
          </View>
          <View
            style={{flex: 1, justifyContent: 'center', alignItems: 'flex-end'}}>
            <TouchableOpacity
              onPress={() => this.props.navigation.navigate('MyCart')}>
              <View
                style={{
                  borderColor: themeColor.white,
                  borderWidth: 1,
                  height: width * 0.111,
                  width: width * 0.27,
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: 10,
                }}>
                <Text
                  style={{
                    color: themeColor.white,
                    fontFamily: fontFamilies.paraFont,
                  }}>
                  Place Order
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }
}

const mapStateToProps = state => {
  // console.warn(state.login.userProfile);
  return {
    login: state.login,
    cart: state.cart,
  };
};

const mapDispatchToProps = dispatch => {
  return {
    setActiveRoute: val => dispatch(setActiveRoute(val)),
    // startToastActivity  : (val, pre) => dispatch(startToastActivity(val,pre)),
    // setMenuItems    : ()    => dispatch(setMenuItems()),
    // loaderActivity  : ()    => dispatch(loaderActivity()),
    // reSetUserTONull : ()    => dispatch(reSetUserTONull()),
    // resetPointSystem: ()    => dispatch(resetPointSystem()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(ViewCartComponent);
