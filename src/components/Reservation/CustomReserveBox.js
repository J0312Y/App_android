import React, {Component} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import {
  config_app,
  width,
  height,
  fontFamilies,
  themeColor,
  fontSizes,
} from '../__config';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CustomFoodText from '../CustomComp/customSingleItem/CustomFoodText';
import CustomIcon from '../CustomComp/customSingleItem/CustomIcon';

export default class CustomReserveBox extends Component {
  render() {
    return (
      <View
        style={{
          backgroundColor: this.props.bgColor,
          marginVertical: fontSizes.containerSpace,
          paddingHorizontal: fontSizes.containerSpace,
          height: width * 0.125,
          justifyContent: 'center',
          borderRadius: fontSizes.containerSpace / 2,
        }}>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <View style={{justifyContent: 'center'}}>
            <CustomFoodText
              heading={false}
              headingPress={false}
              itemData={null}
              textStyle={[
                {
                  fontSize: fontSizes.bodySize * 0.85,
                  color: themeColor.black,
                  fontFamily: fontFamilies.headingFont,
                  marginRight: fontSizes.containerSpace,
                },
              ]}
              textData={`${this.props.reservePerson} Persons`}
            />
          </View>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginVertical: fontSizes.containerSpace / 2,
            }}>
            <View>
              <View
                style={{
                  width: 130,
                  justifyContent: 'center',
                  alignItems: 'center',
                  backgroundColor: '#FFF',
                  borderRadius: 4,
                  paddingHorizontal: 13,
                  height: 40,
                  marginTop: 0,
                  zIndex: 100,
                }}>
                <View style={{flexDirection: 'row'}}>
                  <View
                    style={{
                      flex: 1,
                      justifyContent: 'center',
                      alignItems: 'flex-start',
                    }}>
                    <TouchableOpacity
                      onPress={() => this.props.decReserverPerson()}>
                      <CustomIcon
                        iconsName={'remove-circle-sharp'}
                        colorIcon={themeColor.black}
                        iconSize={fontSizes.iconSize * 1.3}
                        iconType="ionicons"
                      />
                    </TouchableOpacity>
                  </View>
                  <View
                    style={{
                      flex: 1,
                      justifyContent: 'center',
                      alignItems: 'flex-end',
                    }}>
                    <TouchableOpacity
                      onPress={() => this.props.incReserverPerson()}>
                      <CustomIcon
                        iconsName={'add-circle-sharp'}
                        colorIcon={themeColor.black}
                        iconSize={fontSizes.iconSize * 1.3}
                        iconType="ionicons"
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
              <View
                style={{
                  position: 'absolute',
                  width: 130,
                  backgroundColor: 'rgba(0,0,0,.1)',
                  height: 40,
                  borderRadius: 4,
                  top: 1,
                  left: 1.8,
                }}
              />
            </View>
          </View>
        </View>
      </View>
    );
  }
}
