import React, {Component} from 'react';
import {Text, View} from 'react-native';
import {ScrollView, TouchableOpacity} from 'react-native-gesture-handler';
import {fontFamilies, fontSizes, themeColor, width} from '../__config';
import CustomFoodText from './customSingleItem/CustomFoodText';

export default class TimeModalBox extends Component {
  state = {
    hourCount: [
      '00',
      '01',
      '02',
      '03',
      '04',
      '05',
      '06',
      '07',
      '08',
      '09',
      '10',
      '11',
      '12',
      '13',
      '14',
      '15',
      '16',
      '17',
      '18',
      '19',
      '20',
      '21',
      '22',
      '23',
      '24',
    ],
    minCount: ['00', '30'],
    activeMin: '00',
    activeHour: '00',
  };
  render() {
    return (
      <View
        style={{
          paddingHorizontal: fontSizes.containerSpace,
          paddingVertical: fontSizes.containerSpace,
        }}>
        <CustomFoodText
          heading={false}
          headingPress={false}
          itemData={null}
          textStyle={[
            {
              fontSize: fontSizes.headingSize * 0.95,
              color: themeColor.black,
              fontFamily: fontFamilies.menuFont,
              textAlign: 'center',
            },
          ]}
          textData={`Select Pickup Time`}
        />
        <View style={{width: width - fontSizes.containerSpace * 2}}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              marginTop: fontSizes.containerSpace * 2,
            }}>
            <View
              style={{
                width: 80,
                height: 60,
                backgroundColor: '#EEE',
                borderRadius: fontSizes.containerSpace / 2,
              }}>
              <ScrollView
                scrollEventThrottle={16}
                snapToInterval={60}
                showsVerticalScrollIndicator={false}
                onScroll={e => {
                  if (e.nativeEvent.contentOffset != 0) {
                    const indexVal = e.nativeEvent.contentOffset.y / 60;
                    this.setState({activeHour: this.state.hourCount[indexVal]});
                    // console.warn(this.state.hourCount[indexVal],'active hour')
                  } else {
                    // console.warn(e.nativeEvent.contentOffset,'00')
                    this.setState({activeHour: this.state.hourCount[0]});
                  }
                }}>
                {this.state.hourCount.map((hour, index) => {
                  return (
                    <View
                      style={{width: 80, height: 60, justifyContent: 'center'}}>
                      <CustomFoodText
                        heading={false}
                        headingPress={false}
                        itemData={null}
                        textStyle={[
                          {
                            fontSize: fontSizes.bodySize * 1.7,
                            color: themeColor.black,
                            fontFamily: fontFamilies.menuFont,
                            textAlign: 'center',
                          },
                        ]}
                        textData={`${hour}`}
                      />
                    </View>
                  );
                })}
              </ScrollView>
            </View>
            <View>
              <View style={{width: 30, height: 60, justifyContent: 'center'}}>
                <CustomFoodText
                  heading={false}
                  headingPress={false}
                  itemData={null}
                  textStyle={[
                    {
                      fontSize: fontSizes.bodySize * 2.5,
                      color: themeColor.black,
                      fontFamily: fontFamilies.menuFont,
                      textAlign: 'center',
                    },
                  ]}
                  textData={`:`}
                />
              </View>
            </View>
            <View
              style={{
                width: 80,
                height: 60,
                backgroundColor: '#EEE',
                borderRadius: fontSizes.containerSpace / 2,
              }}>
              <ScrollView
                scrollEventThrottle={16}
                snapToInterval={60}
                showsVerticalScrollIndicator={false}
                onScroll={e => {
                  if (e.nativeEvent.contentOffset != 0) {
                    const indexVal = Math.round(
                      e.nativeEvent.contentOffset.y / 60,
                    );
                    console.warn(indexVal);
                    this.setState({activeMin: this.state.minCount[indexVal]});
                  } else {
                    this.setState({activeMin: this.state.minCount[0]});
                  }
                }}>
                {this.state.minCount.map((min, index) => {
                  return (
                    <View
                      style={{width: 80, height: 60, justifyContent: 'center'}}>
                      <CustomFoodText
                        heading={false}
                        headingPress={false}
                        itemData={null}
                        textStyle={[
                          {
                            fontSize: fontSizes.bodySize * 1.7,
                            color: themeColor.black,
                            fontFamily: fontFamilies.menuFont,
                            textAlign: 'center',
                          },
                        ]}
                        textData={`${min}`}
                      />
                    </View>
                  );
                })}
              </ScrollView>
            </View>
          </View>
          <View
            style={{
              alignItems: 'center',
              marginTop: fontSizes.containerSpace * 2,
            }}>
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => {
                // console.warn(this.state)
                this.props.setCustomTime(
                  `${this.state.activeHour}:${this.state.activeMin}:00`,
                );
                // console.warn(`${this.state.activeHour}:${this.state.activeMin}:00`)
              }}>
              <View
                style={{
                  backgroundColor: themeColor.primary,
                  alignItems: 'center',
                  paddingHorizontal: fontSizes.containerSpace * 4,
                  borderRadius: fontSizes.containerSpace / 2,
                  height: width * 0.123,
                  justifyContent: 'center',
                }}>
                <CustomFoodText
                  heading={false}
                  headingPress={false}
                  itemData={null}
                  textStyle={[
                    {
                      fontSize: fontSizes.headingSize * 0.75,
                      color: themeColor.white,
                      fontFamily: fontFamilies.menuFont,
                      textAlign: 'center',
                    },
                  ]}
                  textData={`Set Time`}
                />
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }
}
