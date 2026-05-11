import React, {Component} from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  Image,
  ScrollView,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import FontIcon from 'react-native-vector-icons/FontAwesome';
import styles from '../../StyleSheet';
import CheckBox from 'react-native-check-box';
import {
  config_app,
  width,
  height,
  fontFamilies,
  themeColor,
  fontSizes,
} from '../../__config';
import CustomFoodText from '../customSingleItem/CustomFoodText';
import CustomIcon from '../customSingleItem/CustomIcon';

export default class CustomPriceRender extends Component {
  billToTal() {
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
  }

  VatToTal() {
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
  }

  serviceChargeToTal() {
    return parseFloat(this.props.servicecharge);
  }

  deliveryChargeTotal() {
    return this.props.checkStatus.Shippingrate;
  }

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
    return (
      parseFloat(this.billToTal()) +
      parseFloat(this.VatToTal()) +
      parseFloat(this.deliveryChargeTotal()) -
      // - parseFloat(this._discountTotal())
      parseFloat(this._membershipDiscountTotal())
    );
  };

  render() {
    return (
      <View style={{paddingBottom: fontSizes.containerSpace * 2}}>
        <View
          style={{
            width: '100%',
            backgroundColor: '#fff',
            paddingHorizontal: fontSizes.containerSpace,
            paddingTop: fontSizes.containerSpace,
            borderLeftWidth: 1,
            borderRightWidth: 1,
            borderBottomWidth: 1,
            borderBottomColor: '#e3e3e3',
            borderLeftColor: '#e3e3e3',
            borderRightColor: '#e3e3e3',
            borderTopLeftRadius: fontSizes.containerSpace / 2,
            borderTopRightRadius: fontSizes.containerSpace / 2,
            borderBottomWidth: 0,
          }}>
          <View style={{flexDirection: 'row'}}>
            <View style={{justifyContent: 'center', flex: 3}}>
              <CustomFoodText
                heading={true}
                headingPress={false}
                textStyle={[
                  {
                    fontSize: width * 0.041,
                    color: themeColor.black,
                    fontFamily: fontFamilies.menuFont,
                    textTransform: 'uppercase',
                  },
                ]}
                textData={'YOUR ORDER'}
              />
            </View>
            <View style={{flex: 3}}>
              {this.props.shippingInfo.map((shippMathod, index) => {
                return (
                  <TouchableOpacity
                    activeOpacity={0.9}
                    key={`${index}-shipping-Method`}
                    onPress={() => {
                      if (
                        this.props.checkStatus.ShippingName !=
                        shippMathod.ShippingName
                      ) {
                        this.props.changeCheckStatus(shippMathod);
                        {
                          /**console.log(shippMathod, 'checking shipping method'); */
                        }
                      }
                    }}>
                    <View
                      style={{
                        flexDirection: 'row',
                        marginVertical: fontSizes.containerSpace / 4,
                      }}
                      key={`shipMethode-${shippMathod.id}`}>
                      <CustomIcon
                        iconsName={
                          this.props.checkStatus.ShippingName ==
                          shippMathod.ShippingName
                            ? 'checkbox-marked'
                            : 'checkbox-blank-outline'
                        }
                        colorIcon={themeColor.primary}
                        iconSize={fontSizes.iconSize}
                        iconType="mat_com"
                      />
                      <CustomFoodText
                        heading={true}
                        headingPress={false}
                        textStyle={[
                          {
                            fontSize: width * 0.041,
                            color: themeColor.black,
                            fontFamily: fontFamilies.subHeadingFont,
                            marginLeft: fontSizes.containerSpace / 2,
                          },
                        ]}
                        textData={`${shippMathod.ShippingName}`}
                      />
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <View style={{paddingVertical: fontSizes.containerSpace}}>
            <CustomFoodText
              heading={true}
              headingPress={false}
              textStyle={[
                {
                  fontSize: width * 0.041,
                  color: themeColor.black,
                  fontFamily: fontFamilies.headingFont,
                  textAlign: 'center',
                  textTransform: 'capitalize',
                },
              ]}
              textData={
                this.props.checkStatus
                  ? `Estimate Food Serve Time will be ${
                      this.props.restaurantInfo.DelivarTime == ''
                        ? '0.45'
                        : this.props.restaurantInfo.DelivarTime
                    }`
                  : null
              }
            />
          </View>

          <View
            style={{
              flexDirection: 'row',
              borderBottomWidth: 1,
              borderBottomColor: '#eee',
              justifyContent: 'space-between',
              paddingHorizontal: fontSizes.containerSpace,
              paddingVertical: fontSizes.containerSpace / 2,
            }}>
            <CustomFoodText
              heading={true}
              headingPress={false}
              textStyle={[
                {
                  fontSize: fontSizes.bodySize * 0.95,
                  color: themeColor.black,
                  fontFamily: fontFamilies.headingFont,
                },
              ]}
              textData={'Bill Total'}
            />
            <CustomFoodText
              heading={true}
              headingPress={false}
              textStyle={[
                {
                  fontSize: fontSizes.bodySize * 0.95,
                  color: themeColor.black,
                  fontFamily: fontFamilies.headingFont,
                },
              ]}
              textData={`${parseFloat(this.billToTal()).toFixed(2)} ${
                this.props.CurrencyIcon != '' ? this.props.CurrencyIcon : '$'
              }`}
            />
          </View>

          <View
            style={{
              flexDirection: 'row',
              borderBottomWidth: 1,
              borderBottomColor: '#eee',
              justifyContent: 'space-between',
              paddingHorizontal: fontSizes.containerSpace,
              paddingVertical: fontSizes.containerSpace / 2,
            }}>
            <CustomFoodText
              heading={true}
              headingPress={false}
              textStyle={[
                {
                  fontSize: fontSizes.bodySize * 0.95,
                  color: themeColor.black,
                  fontFamily: fontFamilies.headingFont,
                },
              ]}
              textData={'Service Charge'}
            />
            <CustomFoodText
              heading={true}
              headingPress={false}
              textStyle={[
                {
                  fontSize: fontSizes.bodySize * 0.95,
                  color: themeColor.black,
                  fontFamily: fontFamilies.headingFont,
                },
              ]}
              textData={`${parseFloat(this.deliveryChargeTotal()).toFixed(2)} ${
                this.props.CurrencyIcon != '' ? this.props.CurrencyIcon : '$'
              }`}
            />
          </View>
          <View
            style={{
              flexDirection: 'row',
              borderBottomWidth: 1,
              borderBottomColor: '#eee',
              justifyContent: 'space-between',
              paddingHorizontal: fontSizes.containerSpace,
              paddingVertical: fontSizes.containerSpace / 2,
            }}>
            <CustomFoodText
              heading={true}
              headingPress={false}
              textStyle={[
                {
                  fontSize: fontSizes.bodySize * 0.95,
                  color: themeColor.black,
                  fontFamily: fontFamilies.headingFont,
                },
              ]}
              textData={'TAX'}
            />
            <CustomFoodText
              heading={true}
              headingPress={false}
              textStyle={[
                {
                  fontSize: fontSizes.bodySize * 0.95,
                  color: themeColor.black,
                  fontFamily: fontFamilies.headingFont,
                },
              ]}
              textData={`${parseFloat(this.VatToTal()).toFixed(2)} ${
                this.props.CurrencyIcon != '' ? this.props.CurrencyIcon : '$'
              }`}
            />
          </View>

          {this._discountTotal() > 0 ? (
            <View
              style={{
                flexDirection: 'row',
                borderBottomWidth: 1,
                borderBottomColor: '#eee',
                justifyContent: 'space-between',
                paddingHorizontal: fontSizes.containerSpace,
                paddingVertical: fontSizes.containerSpace / 2,
              }}>
              <CustomFoodText
                heading={true}
                headingPress={false}
                textStyle={[
                  {
                    fontSize: fontSizes.bodySize * 0.95,
                    color: themeColor.black,
                    fontFamily: fontFamilies.headingFont,
                  },
                ]}
                textData={'Discount'}
              />
              <CustomFoodText
                heading={true}
                headingPress={false}
                textStyle={[
                  {
                    fontSize: fontSizes.bodySize * 0.95,
                    color: themeColor.black,
                    fontFamily: fontFamilies.headingFont,
                  },
                ]}
                textData={`${parseFloat(this._discountTotal()).toFixed(2)} ${
                  this.props.CurrencyIcon != '' ? this.props.CurrencyIcon : '$'
                }`}
              />
            </View>
          ) : null}
          {this.props.membershipData != null &&
          this.props.membershipData.DiscountRate > 0 ? (
            <View
              style={{
                flexDirection: 'row',
                borderBottomWidth: 1,
                borderBottomColor: '#eee',
                justifyContent: 'space-between',
                paddingHorizontal: fontSizes.containerSpace,
                paddingVertical: fontSizes.containerSpace / 2,
              }}>
              <CustomFoodText
                heading={true}
                headingPress={false}
                textStyle={[
                  {
                    fontSize: fontSizes.bodySize * 0.95,
                    color: themeColor.black,
                    fontFamily: fontFamilies.headingFont,
                  },
                ]}
                textData={'Membership Discount'}
              />
              <CustomFoodText
                heading={true}
                headingPress={false}
                textStyle={[
                  {
                    fontSize: fontSizes.bodySize * 0.95,
                    color: themeColor.black,
                    fontFamily: fontFamilies.headingFont,
                  },
                ]}
                textData={`${parseFloat(
                  this._membershipDiscountTotal(),
                ).toFixed(2)} ${
                  this.props.CurrencyIcon != '' ? this.props.CurrencyIcon : '$'
                }`}
              />
            </View>
          ) : null}
        </View>
        <View style={{width: '100%'}}>
          <View
            style={{
              flexDirection: 'row',
              borderBottomWidth: 1,
              borderBottomColor: '#eee',
              justifyContent: 'space-between',
              paddingHorizontal: fontSizes.containerSpace,
              paddingVertical: fontSizes.containerSpace,
              backgroundColor: themeColor.primary2,
              borderBottomLeftRadius: fontSizes.containerSpace / 2,
              borderBottomRightRadius: fontSizes.containerSpace / 2,
            }}>
            <CustomFoodText
              heading={true}
              headingPress={false}
              textStyle={[
                {
                  fontSize: fontSizes.bodyincrease,
                  color: themeColor.white,
                  fontFamily: fontFamilies.headingFont,
                },
              ]}
              textData={'Grand Total'}
            />
            <CustomFoodText
              heading={true}
              headingPress={false}
              textStyle={[
                {
                  fontSize: fontSizes.bodyincrease,
                  color: themeColor.white,
                  fontFamily: fontFamilies.headingFont,
                },
              ]}
              textData={`${parseFloat(this._grandTotal()).toFixed(2)} ${
                this.props.CurrencyIcon != '' ? this.props.CurrencyIcon : '$'
              }`}
            />
          </View>
        </View>
        <View
          style={{
            justifyContent: 'center',
            marginVertical: fontSizes.containerSpace * 1.5,
          }}>
          <TouchableOpacity
            onPress={() => {
              const priceValue = {
                sub_total: parseFloat(this.billToTal()),
                vat: parseFloat(this.VatToTal()),
                total: parseFloat(this._grandTotal()),
                service: parseFloat(this.deliveryChargeTotal()),
                discount: parseFloat(this._discountTotal()),
                membership_card: parseFloat(this._membershipDiscountTotal()),
              };
              this.props.goTocheckout(priceValue);
            }}>
            <View
              style={{
                flexDirection: 'row',
                borderRadius: fontSizes.containerSpace / 2,
                alignItems: 'center',
                justifyContent: 'center',
                paddingVertical: fontSizes.containerSpace * 1.1,
                backgroundColor: themeColor.primary,
                width: '100%',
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
                  textData={`Check-out`}
                />
              </View>
              <View>
                {this.props.loaderStatus ? (
                  <ActivityIndicator
                    style={{marginLeft: 30}}
                    size="small"
                    color="#fff"
                  />
                ) : (
                  <CustomIcon
                    iconsName={'arrow-circle-right'}
                    colorIcon={themeColor.white}
                    iconSize={fontSizes.iconSize}
                    iconType="font_icon"
                  />
                )}
              </View>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    );
  }
}
