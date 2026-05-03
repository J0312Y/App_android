import React, {Component} from 'react';
import {View, TouchableOpacity, TextInput} from 'react-native';
import styles from '../StyleSheet';
import Dash from 'react-native-dash';
import {themeColor, fontSizes} from '../__config';
import CustomFoodText from '../CustomComp/customSingleItem/CustomFoodText';
import CustomIcon from '../CustomComp/customSingleItem/CustomIcon';

export default class ApplycoupnCode extends Component {
  render() {
    let {
      changeshowCoupnCode,
      showCoupnCode,
      couponCode,
      coupnChange,
      ApplyCoupnFunc,
      CurrencyIcon,
      grand_total,
      couponAmount,
    } = this.props;

    return (
      <View style={styles.applyCoupnWrapV11}>
        <View style={styles.applyCoupnTopV11}>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => changeshowCoupnCode()}>
            <CustomFoodText
              heading={true}
              headingPress={false}
              textStyle={styles.applyCoupnTextV11}
              textData={`Apply Coupon Code`}
            />
          </TouchableOpacity>
          <View style={styles.applyDeviderV11}>
            <TouchableOpacity onPress={() => changeshowCoupnCode()}>
              <CustomIcon
                iconsName={
                  showCoupnCode ? 'keyboard-arrow-up' : 'keyboard-arrow-down'
                }
                colorIcon={themeColor.white}
                iconSize={fontSizes.iconSize * 1.2}
                iconType="mat_icons"
              />
            </TouchableOpacity>
          </View>
        </View>
        {showCoupnCode ? (
          <View style={styles.applyCoupnBottomV11}>
            <View style={styles.applyBtmLeftWrapV11}>
              <View style={styles.applyCodeLeftTopV11}>
                <View style={styles.applyCodeTextWrapV11}>
                  <TextInput
                    style={styles.applyCodeInputTxtV11}
                    defaultValue={couponCode}
                    onChangeText={code => coupnChange({code})}
                    placeholder="Enter Code"
                    maxLength={15}
                    placeholderTextColor="#2c2c2c"
                  />
                </View>
                <TouchableOpacity onPress={() => ApplyCoupnFunc()}>
                  <View style={styles.applyTextWrapLV11}>
                    <CustomFoodText
                      heading={false}
                      headingPress={false}
                      textStyle={styles.applyCodeTextStyleV11}
                      textData={`Apply`}
                    />
                  </View>
                </TouchableOpacity>
              </View>
            </View>
            <Dash dashColor="#F1F2F6" style={styles.applyDashV11} />
            <View style={styles.bottomDashWrapV11} />
            <View style={styles.bottomDashWrapAnoV11} />
            <View style={styles.priceCalculateWrapV11}>
              <View style={styles.priceWrapV11}>
                <View style={styles.applyRowDirV11}>
                  <View style={styles.applyFlexTwoV11}>
                    <CustomFoodText
                      heading={false}
                      headingPress={false}
                      textStyle={styles.grandTotalApplyV11}
                      textData={`Grand Total`}
                    />
                  </View>
                  <View style={styles.flexOne}>
                    <CustomFoodText
                      heading={false}
                      headingPress={false}
                      textStyle={styles.grantTotalValV11}
                      textData={`: ${
                        CurrencyIcon != '' ? CurrencyIcon : '$'
                      } ${parseFloat(grand_total).toFixed(2)}`}
                    />
                  </View>
                </View>
                <View style={styles.applyRowDirV11}>
                  <View style={styles.applyFlexTwoV11}>
                    <CustomFoodText
                      heading={false}
                      headingPress={false}
                      textStyle={styles.grandTotalApplyV11}
                      textData={`Coupon Discount`}
                    />
                  </View>
                  <View style={styles.flexOne}>
                    <CustomFoodText
                      heading={false}
                      headingPress={false}
                      textStyle={styles.grantTotalValV11}
                      textData={`: ${
                        CurrencyIcon != '' ? CurrencyIcon : '$'
                      } ${parseFloat(couponAmount).toFixed(2)}`}
                    />
                  </View>
                </View>
                <View style={styles.grandApplyTotalCalBotV11}>
                  <View style={styles.applyRowDirV11}>
                    <CustomFoodText
                      heading={false}
                      headingPress={false}
                      textStyle={styles.grandTotalApplyV11}
                      textData={`Grand Total`}
                    />
                  </View>
                  <View style={styles.flexOne}>
                    <CustomFoodText
                      heading={false}
                      headingPress={false}
                      textStyle={styles.grantTotalValV11}
                      textData={`: ${
                        CurrencyIcon != '' ? CurrencyIcon : '$'
                      } ${(
                        parseFloat(grand_total) - parseFloat(couponAmount)
                      ).toFixed(2)}`}
                    />
                  </View>
                </View>
              </View>
            </View>
          </View>
        ) : (
          <View></View>
        )}
      </View>
    );
  }
}
