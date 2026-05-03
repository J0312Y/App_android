import React, {Component} from 'react';
import {Text, View, Dimensions} from 'react-native';
import FAIcon from 'react-native-vector-icons/FontAwesome';
import styles from '../../StyleSheet';
import {
  config_app,
  width,
  height,
  fontFamilies,
  themeColor,
  fontSizes,
} from '../../__config';
import CustomFoodText from './CustomFoodText';
import CustomIcon from './CustomIcon';

export default class CustomFoodRatings extends Component {
  render() {
    return (
      <View
        style={{
          flexDirection: 'row',
          height: fontSizes.containerSpace * 2,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <View style={{marginRight: fontSizes.containerSpace * 0.8}}>
          <CustomIcon
            iconsName={'star'}
            colorIcon={themeColor.primary}
            iconSize={fontSizes.iconSize * 0.8}
            iconType="font_icon"
          />
        </View>
        <View>
          <CustomFoodText
            heading={true}
            headingPress={false}
            itemData={null}
            textStyle={[
              {
                fontSize: fontSizes.bodySize,
                color: themeColor.black,
                fontFamily: fontFamilies.paraFont,
                lineHeight: fontSizes.bodySize * 1.25,
              },
            ]}
            textData={`( ${this.props.ratingsCount?.toFixed(1)} )`}
          />
        </View>
      </View>
    );
  }
}
