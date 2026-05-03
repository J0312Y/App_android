import React, {Component} from 'react';
import {
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  StatusBar,
  RefreshControl,
  Dimensions,
  Alert,
  TouchableWithoutFeedback,
} from 'react-native';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FAIcon from 'react-native-vector-icons/FontAwesome';
import CustomCartItemLength from './customCartItemLength';
import {
  config_app,
  width,
  height,
  fontFamilies,
  themeColor,
  fontSizes,
} from '../__config';
import styles from '../StyleSheet';
import CustomFoodText from './customSingleItem/CustomFoodText';
import CustomIcon from './customSingleItem/CustomIcon';
export default class CustomHeader extends Component {
  render() {
    return (
      <View
        style={[
          styles.customHedingContainer,
          {backgroundColor: this.props.bgColor ? this.props.bgColor : '#fff'},
        ]}>
        <View style={{flexDirection: 'row'}}>
          <View
            style={{
              flex: 1,
              alignItems: 'flex-start',
              justifyContent: 'center',
            }}>
            {this.props.leftShow && this.props.leftIcon == 'bars' ? (
              <TouchableOpacity
                activeOpacity={0.95}
                onPress={() => this.props.leftPress()}>
                <View style={{paddingLeft: 20, paddingRight: 10}}>
                  <Image
                    style={{
                      width: fontSizes.iconSize * 1.1,
                      height: fontSizes.iconSize * 1.1,
                      resizeMode: 'center',
                    }}
                    source={require('../../assets/images/menu.png')}
                  />
                </View>
              </TouchableOpacity>
            ) : this.props.leftShow && this.props.leftIcon != 'bars' ? (
              <TouchableOpacity
                activeOpacity={0.95}
                onPress={() => this.props.leftPress()}>
                <View style={{paddingLeft: 20, paddingRight: 10}}>
                  <CustomIcon
                    iconsName={this.props.leftIcon}
                    colorIcon={themeColor.black}
                    iconSize={fontSizes.iconSize * 1.3}
                    iconType="ant_design"
                  />
                </View>
              </TouchableOpacity>
            ) : null}
          </View>
          <View
            style={{flex: 2, justifyContent: 'center', alignItems: 'center'}}>
            {this.props.middleShow &&
            this.props.middleText != config_app.app_name ? (
              <CustomFoodText
                heading={true}
                headingPress={false}
                itemData={null}
                textStyle={[
                  styles.sideDrawerMenuTexts,
                  {
                    fontSize: fontSizes.headingSize * 0.95,
                    color: themeColor.primary,
                    fontFamily: fontFamilies.menuFont,
                  },
                ]}
                textData={this.props.middleText}
              />
            ) : this.props.middleShow &&
              this.props.middleText == config_app.app_name ? (
              <Image
                style={{
                  width: '68%',
                  height: width * 0.17,
                  resizeMode: 'contain',
                }}
                source={require('../../assets/images/BHOJON-LOGO2.png')}
              />
            ) : null}
          </View>
          <View style={{flex: 1, alignItems: 'flex-end'}}>
            <View
              style={{
                flexDirection: 'row',
                paddingRight: 10,
                alignItems: 'center',
                height: '100%',
              }}>
              {this.props.rightOneShow ? (
                <View style={{justifyContent: 'center', height: 70}}>
                  <EvilIcons
                    style={{
                      paddingHorizontal: width < 380 ? 0 : 0,
                      color: '#000',
                    }}
                    onPress={() => {
                      this.props.rightOnePress();
                    }}
                    name={this.props.rightOneIcon}
                    size={fontSizes.iconSize * 1.3}
                  />
                </View>
              ) : null}
              {this.props.rightTwoShow ? (
                <View style={{justifyContent: 'center', height: 70}}>
                  <CustomCartItemLength header_page={true} />
                  <EvilIcons
                    style={{
                      color: '#000',
                      paddingHorizontal: width < 380 ? 12 : 15,
                    }}
                    onPress={() => {
                      this.props.rightTwoPress();
                    }}
                    name={this.props.rightTwoIcon}
                    size={fontSizes.iconSize * 1.3}
                  />
                </View>
              ) : null}
            </View>
          </View>
        </View>
      </View>
    );
  }
}
