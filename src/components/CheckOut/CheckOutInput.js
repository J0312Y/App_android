import React, {Component} from 'react';
import {Text, View, TouchableOpacity} from 'react-native';
import {TextInput} from 'react-native-gesture-handler';
import styles from '../StyleSheet';
import TimePicker from 'react-native-modal-datetime-picker';
import moment from 'moment';
import {width, fontFamilies, themeColor, fontSizes} from '../__config';
import CheckBox from 'react-native-check-box';
import CustomFoodText from '../CustomComp/customSingleItem/CustomFoodText';
import CustomIcon from '../CustomComp/customSingleItem/CustomIcon';

export default class CheckOutInput extends Component {
  render() {
    return (
      <View
        style={{
          marginHorizontal: fontSizes.containerSpace,
          borderRadius: fontSizes.containerSpace / 2,
        }}>
        <View style={{marginTop: fontSizes.containerSpace * 1.5}}>
          <CustomFoodText
            heading={true}
            headingPress={false}
            textStyle={[
              {
                fontSize: fontSizes.headingSize * 0.9,
                color: themeColor.black,
                fontFamily: fontFamilies.menuFont,
              },
            ]}
            textData={`BILLING INFORMATION`}
          />
        </View>
        {this.props.delevaryMethode.shiptype != 3 ? (
          <View>
            <View
              style={{
                height: width * 0.123,
                width: width - fontSizes.containerSpace * 2,
                backgroundColor: themeColor.white,
                paddingHorizontal: fontSizes.containerSpace,
                borderRadius: fontSizes.containerSpace / 2,
                marginBottom: fontSizes.containerSpace,
                borderColor: '#E3E3E3',
                borderWidth: 0.85,
                marginTop: fontSizes.containerSpace,
              }}>
              <View style={{flexDirection: 'row'}}>
                <View
                  style={{
                    flex: 3,
                    justifyContent: 'center',
                    height: width * 0.123,
                  }}>
                  <TouchableOpacity
                    onPress={() => {
                      this.props.showTimePickerCustom();
                      // this.props._hideDateTimePicker(true)
                    }}>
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
                      textData={`Select ${this.props.delevaryMethode.ShippingName} Time*`}
                    />
                  </TouchableOpacity>
                </View>
                <TimePicker
                  isVisible={this.props.checkoutData.isDateTimePickerVisible}
                  onConfirm={date => this.props._handleTimePicked(date)}
                  onCancel={() => this.props._hideDateTimePicker(false)}
                  mode={'time'}
                  is24Hour={true}
                />
                <View
                  style={{
                    flex: 2,
                    alignItems: 'flex-end',
                    justifyContent: 'center',
                    height: width * 0.123,
                  }}>
                  {this.props.checkoutData.time != '' ? (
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
                      textData={`${this.props.checkoutData.time}`}
                    />
                  ) : (
                    <Text></Text>
                  )}
                </View>
              </View>
            </View>

            <View
              style={{
                height: width * 0.123,
                width: width - fontSizes.containerSpace * 2,
                backgroundColor: themeColor.white,
                paddingHorizontal: fontSizes.containerSpace,
                borderRadius: fontSizes.containerSpace / 2,
                marginBottom: fontSizes.containerSpace,
                borderColor: '#E3E3E3',
                borderWidth: 0.85,
                marginTop: fontSizes.containerSpace / 4,
              }}>
              <View style={{flexDirection: 'row'}}>
                <View
                  style={{
                    flex: 3,
                    justifyContent: 'center',
                    height: width * 0.123,
                  }}>
                  <TouchableOpacity
                    onPress={() => this.props.toggle_datePicker(true)}>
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
                      textData={`Select ${this.props.delevaryMethode.ShippingName} Date*`}
                    />
                  </TouchableOpacity>
                </View>
                <View
                  style={{
                    flex: 2,
                    alignItems: 'flex-end',
                    justifyContent: 'center',
                    height: width * 0.123,
                  }}>
                  {this.props.checkoutData.date != '' ? (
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
                      textData={`${moment
                        .utc(this.props.checkoutData.date)
                        .format('YYYY-MM-DD')}`}
                    />
                  ) : (
                    <Text></Text>
                  )}
                </View>
              </View>
            </View>
          </View>
        ) : (
          <View></View>
        )}

        {this.props.delevaryMethode.shiptype == 1 ? (
          <View
            style={{
              paddingHorizontal: fontSizes.containerSpace,
              borderRadius: fontSizes.containerSpace / 2,
              marginBottom: fontSizes.containerSpace,
              borderColor: '#E3E3E3',
              borderWidth: 0.85,
              width: width - fontSizes.containerSpace * 2,
              backgroundColor: '#FFF',
              marginTop: fontSizes.containerSpace / 2,
            }}>
            <TextInput
              style={{
                height: width * 0.123,
                fontSize: fontSizes.bodySize * 0.8,
                fontFamily: fontFamilies.paraFont,
                color: '#2C2C2C',
              }}
              autoCorrect={false}
              autoCapitalize="none"
              keyboardType="numeric"
              value={this.props.checkoutData.people_numb}
              onChangeText={text =>
                this.props.onChangeChkTxt(text, 'people_numb')
              }
              placeholder="How many people*"
              placeholderTextColor="#2C2C2C"
            />

            <View
              style={{
                position: 'absolute',
                right: fontSizes.containerSpace * 1.5,
                top: 0,
                height: width * 0.123,
                justifyContent: 'center',
                backgroundColor: '#FFF',
              }}>
              <CustomIcon
                iconsName={'users'}
                colorIcon={themeColor.primary}
                iconSize={fontSizes.iconSize * 0.8}
                iconType="feather"
              />
            </View>
          </View>
        ) : null}
        <View
          style={{
            paddingHorizontal: fontSizes.containerSpace,
            borderRadius: fontSizes.containerSpace / 2,
            marginBottom: fontSizes.containerSpace,
            borderColor: '#E3E3E3',
            borderWidth: 0.85,
            width: width - fontSizes.containerSpace * 2,
            backgroundColor: '#FFF',
            marginTop: fontSizes.containerSpace / 2,
          }}>
          <TextInput
            style={{
              height: width * 0.123,
              fontSize: fontSizes.bodySize * 0.8,
              fontFamily: fontFamilies.paraFont,
              color: '#2C2C2C',
            }}
            autoCorrect={false}
            autoCapitalize="none"
            value={this.props.checkoutData.f_name}
            onChangeText={text => this.props.onChangeChkTxt(text, 'f_name')}
            placeholder="Enter your Full Name*"
            placeholderTextColor="#2C2C2C"
          />

          <View
            style={{
              position: 'absolute',
              right: fontSizes.containerSpace * 1.5,
              top: 0,
              height: width * 0.123,
              justifyContent: 'center',
              backgroundColor: '#FFF',
            }}>
            <CustomIcon
              iconsName={'user'}
              colorIcon={themeColor.primary}
              iconSize={fontSizes.iconSize * 0.8}
              iconType="feather"
            />
          </View>
        </View>
        <View
          style={{
            paddingHorizontal: fontSizes.containerSpace,
            borderRadius: fontSizes.containerSpace / 2,
            marginBottom: fontSizes.containerSpace,
            borderColor: '#E3E3E3',
            borderWidth: 0.85,
            width: width - fontSizes.containerSpace * 2,
            backgroundColor: '#FFF',
            marginTop: fontSizes.containerSpace / 4,
          }}>
          <TextInput
            style={{
              height: width * 0.123,
              fontSize: fontSizes.bodySize * 0.8,
              fontFamily: fontFamilies.paraFont,
              color: '#2C2C2C',
            }}
            autoCorrect={false}
            autoCapitalize="none"
            keyboardType="numeric"
            value={this.props.checkoutData.contact}
            onChangeText={text => this.props.onChangeChkTxt(text, 'contact')}
            placeholder="Contact No*"
            placeholderTextColor="#2C2C2C"
          />

          <View
            style={{
              position: 'absolute',
              right: fontSizes.containerSpace * 1.5,
              top: 0,
              height: width * 0.123,
              justifyContent: 'center',
              backgroundColor: '#FFF',
            }}>
            <CustomIcon
              iconsName={'smartphone'}
              colorIcon={themeColor.primary}
              iconSize={fontSizes.iconSize * 0.8}
              iconType="feather"
            />
          </View>
        </View>
        <View
          style={{
            paddingHorizontal: fontSizes.containerSpace,
            borderRadius: fontSizes.containerSpace / 2,
            marginBottom: fontSizes.containerSpace,
            borderColor: '#E3E3E3',
            borderWidth: 0.85,
            width: width - fontSizes.containerSpace * 2,
            backgroundColor: '#FFF',
            marginTop: fontSizes.containerSpace / 4,
          }}>
          <TextInput
            style={{
              height: width * 0.123,
              fontSize: fontSizes.bodySize * 0.8,
              fontFamily: fontFamilies.paraFont,
              color: '#2C2C2C',
            }}
            autoCorrect={false}
            autoCapitalize="none"
            value={this.props.checkoutData.email}
            onChangeText={text => this.props.onChangeChkTxt(text, 'email')}
            placeholder="Enter Your Email*"
            placeholderTextColor="#2C2C2C"
          />

          <View
            style={{
              position: 'absolute',
              right: fontSizes.containerSpace * 1.5,
              top: 0,
              height: width * 0.123,
              justifyContent: 'center',
              backgroundColor: '#FFF',
            }}>
            <CustomIcon
              iconsName={'envelope'}
              colorIcon={themeColor.primary}
              iconSize={fontSizes.iconSize * 0.8}
              iconType="sample"
            />
          </View>
        </View>
        <View
          style={{
            paddingHorizontal: fontSizes.containerSpace,
            borderRadius: fontSizes.containerSpace / 2,
            marginBottom: fontSizes.containerSpace,
            borderColor: '#E3E3E3',
            borderWidth: 0.85,
            width: width - fontSizes.containerSpace * 2,
            backgroundColor: '#FFF',
            marginTop: fontSizes.containerSpace / 4,
          }}>
          <TextInput
            style={{
              height: width * 0.123,
              fontSize: fontSizes.bodySize * 0.8,
              fontFamily: fontFamilies.paraFont,
              color: '#2C2C2C',
            }}
            autoCorrect={false}
            autoCapitalize="none"
            value={this.props.checkoutData.address}
            onChangeText={text => this.props.onChangeChkTxt(text, 'address')}
            placeholder="Enter Your Address*"
            placeholderTextColor="#2C2C2C"
          />

          <View
            style={{
              position: 'absolute',
              right: fontSizes.containerSpace * 1.5,
              top: 0,
              height: width * 0.123,
              justifyContent: 'center',
              backgroundColor: '#FFF',
            }}>
            <CustomIcon
              iconsName={'map-pin'}
              colorIcon={themeColor.primary}
              iconSize={fontSizes.iconSize * 0.8}
              iconType="feather"
            />
          </View>
        </View>
        <View
          style={{
            paddingHorizontal: fontSizes.containerSpace,
            borderRadius: fontSizes.containerSpace / 2,
            marginBottom: fontSizes.containerSpace,
            borderColor: '#E3E3E3',
            borderWidth: 0.85,
            width: width - fontSizes.containerSpace * 2,
            backgroundColor: '#FFF',
            marginTop: fontSizes.containerSpace / 4,
          }}>
          <TextInput
            style={{
              height: width * 0.123,
              fontSize: fontSizes.bodySize * 0.8,
              fontFamily: fontFamilies.paraFont,
              color: '#2C2C2C',
            }}
            autoCorrect={false}
            autoCapitalize="none"
            value={this.props.checkoutData.address2}
            onChangeText={text => this.props.onChangeChkTxt(text, 'address2')}
            placeholder="Enter Your Address 2"
            placeholderTextColor="#2C2C2C"
          />

          <View
            style={{
              position: 'absolute',
              right: fontSizes.containerSpace * 1.5,
              top: 0,
              height: width * 0.123,
              justifyContent: 'center',
              backgroundColor: '#FFF',
            }}>
            <CustomIcon
              iconsName={'map-pin'}
              colorIcon={themeColor.primary}
              iconSize={fontSizes.iconSize * 0.8}
              iconType="feather"
            />
          </View>
        </View>
        {/* <View
          style={{
            paddingHorizontal: fontSizes.containerSpace,
            borderRadius: fontSizes.containerSpace / 2,
            marginBottom: fontSizes.containerSpace,
            borderColor: '#E3E3E3',
            borderWidth: 0.85,
            width: width - fontSizes.containerSpace * 2,
            backgroundColor: '#FFF',
            marginTop: fontSizes.containerSpace / 4,
          }}>
          <TextInput
            style={{
              height: width * 0.123,
              fontSize: fontSizes.bodySize * 0.8,
              fontFamily: fontFamilies.paraFont,
              color: '#2C2C2C',
            }}
            autoCorrect={false}
            autoCapitalize="none"
            value={this.props.checkoutData.city}
            onChangeText={text => this.props.onChangeChkTxt(text, 'city')}
            placeholder="City/State"
            placeholderTextColor="#E3E3E3"
          />
        </View> */}
        {/* <View
          style={{
            paddingHorizontal: fontSizes.containerSpace,
            borderRadius: fontSizes.containerSpace / 2,
            marginBottom: fontSizes.containerSpace,
            borderColor: '#E3E3E3',
            borderWidth: 0.85,
            width: width - fontSizes.containerSpace * 2,
            backgroundColor: '#FFF',
            marginTop: fontSizes.containerSpace / 4,
          }}>
          <TextInput
            style={{
              height: width * 0.123,
              fontSize: fontSizes.bodySize * 0.8,
              fontFamily: fontFamilies.paraFont,
              color: '#2C2C2C',
            }}
            autoCorrect={false}
            autoCapitalize="none"
            value={this.props.checkoutData.district}
            onChangeText={text => this.props.onChangeChkTxt(text, 'district')}
            placeholder="District"
            placeholderTextColor="#E3E3E3"
          />
        </View> */}
        {/* <View
          style={{
            paddingHorizontal: fontSizes.containerSpace,
            borderRadius: fontSizes.containerSpace / 2,
            marginBottom: fontSizes.containerSpace,
            borderColor: '#E3E3E3',
            borderWidth: 0.85,
            width: width - fontSizes.containerSpace * 2,
            backgroundColor: '#FFF',
            marginTop: fontSizes.containerSpace / 4,
          }}>
          <TextInput
            style={{
              height: width * 0.123,
              fontSize: fontSizes.bodySize * 0.8,
              fontFamily: fontFamilies.paraFont,
              color: '#2C2C2C',
            }}
            autoCorrect={false}
            autoCapitalize="none"
            value={this.props.checkoutData.postCode}
            onChangeText={text => this.props.onChangeChkTxt(text, 'postCode')}
            placeholder="Post Code"
            placeholderTextColor="#E3E3E3"
          />
        </View> */}
        <View
          style={{
            paddingHorizontal: fontSizes.containerSpace,
            borderRadius: fontSizes.containerSpace / 2,
            marginBottom: fontSizes.containerSpace,
            borderColor: '#E3E3E3',
            borderWidth: 0.85,
            width: width - fontSizes.containerSpace * 2,
            backgroundColor: '#FFF',
            marginTop: fontSizes.containerSpace / 4,
          }}>
          <TextInput
            style={{
              height: width * 0.123 * 1.7,
              fontSize: fontSizes.bodySize * 0.8,
              fontFamily: fontFamilies.paraFont,
              color: '#2C2C2C',
            }}
            autoCorrect={false}
            autoCapitalize="none"
            multiline={true}
            numberOfLines={3}
            textAlignVertical="top"
            value={this.props.checkoutData.notes}
            onChangeText={text => this.props.onchangeNote(text)}
            placeholder="Notes (if any)"
            placeholderTextColor="#2C2C2C"
          />

          <View
            style={{
              position: 'absolute',
              right: fontSizes.containerSpace * 1.5,
              top: 0,
              height: width * 0.123 * 1.7,
              justifyContent: 'center',
              backgroundColor: '#FFF',
            }}>
            <CustomIcon
              iconsName={'message-square'}
              colorIcon={themeColor.primary}
              iconSize={fontSizes.iconSize * 0.8}
              iconType="feather"
            />
          </View>
        </View>

        {this.props.delevaryMethode.shiptype != 3 ? null : (
          <View style={{marginBottom: fontSizes.containerSpace}}>
            <CheckBox
              style={{}}
              onClick={() => {
                this.props.toggleShipAnother();
              }}
              isChecked={this.props.checkoutData.checkboxVal}
              rightText={`Ship Different Address`}
              rightTextStyle={{
                fontSize: 13,
                fontFamily: fontFamilies.headingFont,
              }}
              checkBoxColor={themeColor.primary}
            />
          </View>
        )}

        {this.props.checkoutData.checkboxVal ? (
          <View>
            <View style={{marginTop: fontSizes.containerSpace * 1.5}}>
              <CustomFoodText
                heading={true}
                headingPress={false}
                textStyle={[
                  {
                    fontSize: fontSizes.headingSize * 0.9,
                    color: themeColor.black,
                    fontFamily: fontFamilies.menuFont,
                  },
                ]}
                textData={`SHIPPING INFORMATION`}
              />
            </View>
            <View
              style={{
                paddingHorizontal: fontSizes.containerSpace,
                borderRadius: fontSizes.containerSpace / 2,
                marginBottom: fontSizes.containerSpace,
                borderColor: '#E3E3E3',
                borderWidth: 0.85,
                width: width - fontSizes.containerSpace * 2,
                backgroundColor: '#FFF',
                marginTop: fontSizes.containerSpace / 2,
              }}>
              <TextInput
                style={{
                  height: width * 0.123,
                  fontSize: fontSizes.bodySize * 0.8,
                  fontFamily: fontFamilies.paraFont,
                  color: '#2C2C2C',
                }}
                autoCorrect={false}
                autoCapitalize="none"
                value={this.props.checkoutData.f_name2}
                onChangeText={text =>
                  this.props.onChangeChkTxt(text, 'f_name2')
                }
                placeholder="Enter Full Name*"
                placeholderTextColor="#2C2C2C"
              />

              <View
                style={{
                  position: 'absolute',
                  right: fontSizes.containerSpace * 1.5,
                  top: 0,
                  height: width * 0.123,
                  justifyContent: 'center',
                  backgroundColor: '#FFF',
                }}>
                <CustomIcon
                  iconsName={'user'}
                  colorIcon={themeColor.primary}
                  iconSize={fontSizes.iconSize * 0.8}
                  iconType="feather"
                />
              </View>
            </View>
            <View
              style={{
                paddingHorizontal: fontSizes.containerSpace,
                borderRadius: fontSizes.containerSpace / 2,
                marginBottom: fontSizes.containerSpace,
                borderColor: '#E3E3E3',
                borderWidth: 0.85,
                width: width - fontSizes.containerSpace * 2,
                backgroundColor: '#FFF',
                marginTop: fontSizes.containerSpace / 4,
              }}>
              <TextInput
                style={{
                  height: width * 0.123,
                  fontSize: fontSizes.bodySize * 0.8,
                  fontFamily: fontFamilies.paraFont,
                  color: '#2C2C2C',
                }}
                autoCorrect={false}
                autoCapitalize="none"
                keyboardType="numeric"
                value={this.props.checkoutData.contact2}
                onChangeText={text =>
                  this.props.onChangeChkTxt(text, 'contact2')
                }
                placeholder="Contact No*"
                placeholderTextColor="#2C2C2C"
              />

              <View
                style={{
                  position: 'absolute',
                  right: fontSizes.containerSpace * 1.5,
                  top: 0,
                  height: width * 0.123,
                  justifyContent: 'center',
                  backgroundColor: '#FFF',
                }}>
                <CustomIcon
                  iconsName={'smartphone'}
                  colorIcon={themeColor.primary}
                  iconSize={fontSizes.iconSize * 0.8}
                  iconType="feather"
                />
              </View>
            </View>
            <View
              style={{
                paddingHorizontal: fontSizes.containerSpace,
                borderRadius: fontSizes.containerSpace / 2,
                marginBottom: fontSizes.containerSpace,
                borderColor: '#E3E3E3',
                borderWidth: 0.85,
                width: width - fontSizes.containerSpace * 2,
                backgroundColor: '#FFF',
                marginTop: fontSizes.containerSpace / 4,
              }}>
              <TextInput
                style={{
                  height: width * 0.123,
                  fontSize: fontSizes.bodySize * 0.8,
                  fontFamily: fontFamilies.paraFont,
                  color: '#2C2C2C',
                }}
                autoCorrect={false}
                autoCapitalize="none"
                value={this.props.checkoutData.email2}
                onChangeText={text => this.props.onChangeChkTxt(text, 'email2')}
                placeholder="Enter Email*"
                placeholderTextColor="#2C2C2C"
              />

              <View
                style={{
                  position: 'absolute',
                  right: fontSizes.containerSpace * 1.5,
                  top: 0,
                  height: width * 0.123,
                  justifyContent: 'center',
                  backgroundColor: '#FFF',
                }}>
                <CustomIcon
                  iconsName={'envelope'}
                  colorIcon={themeColor.primary}
                  iconSize={fontSizes.iconSize * 0.8}
                  iconType="sample"
                />
              </View>
            </View>
            <View
              style={{
                paddingHorizontal: fontSizes.containerSpace,
                borderRadius: fontSizes.containerSpace / 2,
                marginBottom: fontSizes.containerSpace,
                borderColor: '#E3E3E3',
                borderWidth: 0.85,
                width: width - fontSizes.containerSpace * 2,
                backgroundColor: '#FFF',
                marginTop: fontSizes.containerSpace / 4,
              }}>
              <TextInput
                style={{
                  height: width * 0.123,
                  fontSize: fontSizes.bodySize * 0.8,
                  fontFamily: fontFamilies.paraFont,
                  color: '#2C2C2C',
                }}
                autoCorrect={false}
                autoCapitalize="none"
                value={this.props.checkoutData.a_address}
                onChangeText={text =>
                  this.props.onChangeChkTxt(text, 'a_address')
                }
                placeholder="Enter Shipping Address*"
                placeholderTextColor="#2C2C2C"
              />
              <View
                style={{
                  position: 'absolute',
                  right: fontSizes.containerSpace * 1.5,
                  top: 0,
                  height: width * 0.123,
                  justifyContent: 'center',
                  backgroundColor: '#FFF',
                }}>
                <CustomIcon
                  iconsName={'map-pin'}
                  colorIcon={themeColor.primary}
                  iconSize={fontSizes.iconSize * 0.8}
                  iconType="feather"
                />
              </View>
            </View>
            <View
              style={{
                paddingHorizontal: fontSizes.containerSpace,
                borderRadius: fontSizes.containerSpace / 2,
                marginBottom: fontSizes.containerSpace,
                borderColor: '#E3E3E3',
                borderWidth: 0.85,
                width: width - fontSizes.containerSpace * 2,
                backgroundColor: '#FFF',
                marginTop: fontSizes.containerSpace / 4,
              }}>
              <TextInput
                style={{
                  height: width * 0.123,
                  fontSize: fontSizes.bodySize * 0.8,
                  fontFamily: fontFamilies.paraFont,
                  color: '#2C2C2C',
                }}
                autoCorrect={false}
                autoCapitalize="none"
                value={this.props.checkoutData.city2}
                onChangeText={text => this.props.onChangeChkTxt(text, 'city2')}
                placeholder="City/State"
                placeholderTextColor="#2C2C2C"
              />
            </View>
            <View
              style={{
                paddingHorizontal: fontSizes.containerSpace,
                borderRadius: fontSizes.containerSpace / 2,
                marginBottom: fontSizes.containerSpace,
                borderColor: '#E3E3E3',
                borderWidth: 0.85,
                width: width - fontSizes.containerSpace * 2,
                backgroundColor: '#FFF',
                marginTop: fontSizes.containerSpace / 4,
              }}>
              <TextInput
                style={{
                  height: width * 0.123,
                  fontSize: fontSizes.bodySize * 0.8,
                  fontFamily: fontFamilies.paraFont,
                  color: '#2C2C2C',
                }}
                autoCorrect={false}
                autoCapitalize="none"
                value={this.props.checkoutData.district2}
                onChangeText={text =>
                  this.props.onChangeChkTxt(text, 'district2')
                }
                placeholder="District"
                placeholderTextColor="#2C2C2C"
              />
            </View>
            <View
              style={{
                paddingHorizontal: fontSizes.containerSpace,
                borderRadius: fontSizes.containerSpace / 2,
                marginBottom: fontSizes.containerSpace,
                borderColor: '#E3E3E3',
                borderWidth: 0.85,
                width: width - fontSizes.containerSpace * 2,
                backgroundColor: '#FFF',
                marginTop: fontSizes.containerSpace / 4,
              }}>
              <TextInput
                style={{
                  height: width * 0.123,
                  fontSize: fontSizes.bodySize * 0.8,
                  fontFamily: fontFamilies.paraFont,
                  color: '#2C2C2C',
                }}
                autoCorrect={false}
                autoCapitalize="none"
                // keyboardType='numeric'
                value={this.props.checkoutData.postCode2}
                onChangeText={text =>
                  this.props.onChangeChkTxt(text, 'postCode2')
                }
                placeholder="Post Code"
                placeholderTextColor="#2C2C2C"
              />
            </View>
          </View>
        ) : null}
      </View>
    );
  }
}
