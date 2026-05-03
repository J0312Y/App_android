import React, {Component} from 'react';
import {Text, View, TouchableOpacity} from 'react-native';
import styles from '../../StyleSheet';
import {
  fontSizes,
  themeColor,
  fontFamilies,
  config_app,
  width,
  height,
} from '../../__config';

const regex = /(<([^>]+)>)/gi;

export default class CustomFoodText extends Component {
  render() {
    if (this.props.heading && this.props.headingPress) {
      return (
        <TouchableOpacity
          onPress={() => this.props.onPressHeading(this.props.itemData)}>
          <Text
            numberOfLines={this.props.numofCol}
            style={[
              styles.monBold,
              styles.offerfoodName,
              {fontFamily: fontFamilies.headingFont, marginTop: 0},
              this.props.textStyle,
            ]}>
            {this.props.textData}
          </Text>
        </TouchableOpacity>
      );
    } else if (this.props.heading && !this.props.headingPress) {
      return (
        <Text
          style={[
            styles.monBold,
            styles.offerfoodName,
            {fontFamily: fontFamilies.headingFont, marginTop: 0},
            this.props.textStyle,
          ]}>
          {this.props.textData}
        </Text>
      );
    } else if (this.props.lineAnable) {
      return (
        <Text
          numberOfLines={this.props.maxLine}
          style={[
            styles.OnlyPrice,
            {
              color: this.props.textStyleColor,
              fontSize: width < 390 ? 12 : 16,
              marginTop: 5,
              fontFamily:
                this.props.propsStyle == 'priceText'
                  ? fontFamilies.headingFont
                  : fontFamilies.paraFont,
              marginTop: 0,
            },
            this.props.textStyle,
          ]}>
          {this.props.textData}
        </Text>
      );
    } else {
      return (
        <Text
          style={[
            styles.OnlyPrice,
            {
              color: this.props.textStyleColor,
              fontSize: width < 390 ? 12 : 16,
              marginTop: 5,
              fontFamily:
                this.props.propsStyle == 'priceText'
                  ? fontFamilies.headingFont
                  : fontFamilies.paraFont,
              marginTop: 0,
            },
            this.props.textStyle,
          ]}>
          {this.props.textData}
        </Text>
      );
    }
  }
}
