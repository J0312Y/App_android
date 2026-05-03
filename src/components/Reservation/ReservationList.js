import React, {Component} from 'react';
import {
  FlatList,
  Text,
  View,
  Dimensions,
  ScrollView,
  RefreshControl,
} from 'react-native';
import CustomHeader from '../CustomComp/customHeader';
import {connect} from 'react-redux';
import styles from '../StyleSheet';
import {callReservationList, setActiveRoute} from '../../redux';
import Spinner from 'react-native-spinkit';
import {
  config_app,
  width,
  height,
  fontFamilies,
  themeColor,
  fontSizes,
} from '../__config';
import CustomFoodText from '../CustomComp/customSingleItem/CustomFoodText';
import CustomToastComp from '../CustomComp/CustomToastComp';

class ReservationList extends Component {
  componentDidMount = () => {
    this.props.callReservationList(this.props.login.userProfile.customer_id);
  };
  render() {
    return (
      <>
        <View style={styles.statusBarStyle} />
        <View style={[styles.container, styles.marginTopForiOS]}>
          <CustomHeader
            leftShow={true}
            leftIcon="arrowleft"
            leftPress={() => {
              this.props.navigation.goBack();
              this.props.setActiveRoute('MENU');
            }}
            middleShow={true}
            middleText={'Reservation List'}
            rightOneShow={false}
            rightOneIcon="search"
            rightOnePress={() => this.props.toggleSearch(true)}
            rightTwoShow={false}
            rightTwoIcon="cart"
            rightTwoPress={() => {
              this.props.navigation.navigate('MyCart');
            }}
          />

          {!this.props.reserve.listLoader &&
          this.props.reserve.reservationList.length > 0 ? (
            <View
              style={{flex: 1, paddingHorizontal: fontSizes.containerSpace}}>
              <ScrollView
                bounces={false}
                refreshControl={
                  <RefreshControl
                    refreshing={false}
                    onRefresh={this._onRefresh}
                  />
                }
                vertical={true}
                showsVerticalScrollIndicator={false}>
                {this.props.reserve.reservationList.map((list, j) => {
                  return (
                    <View
                      style={{
                        paddingTop: j == 0 ? fontSizes.containerSpace * 1.7 : 0,
                        marginBottom: fontSizes.containerSpace,
                      }}>
                      <View
                        style={{
                          paddingHorizontal: fontSizes.containerSpace,
                          backgroundColor: '#DDD',
                          borderTopLeftRadius: fontSizes.containerSpace,
                          borderTopRightRadius: fontSizes.containerSpace,
                          paddingBottom: fontSizes.containerSpace * 1.5,
                        }}>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            paddingHorizontal: fontSizes.containerSpace / 2,
                            marginVertical: fontSizes.containerSpace / 2,
                          }}>
                          <CustomFoodText
                            heading={true}
                            headingPress={false}
                            textStyle={[
                              {
                                fontSize: fontSizes.bodySize * 0.85,
                                color: themeColor.black,
                                fontFamily: fontFamilies.headingFont,
                              },
                            ]}
                            textData={`Date : ${list.reserveday}`}
                          />
                          <CustomFoodText
                            heading={true}
                            headingPress={false}
                            textStyle={[
                              {
                                fontSize: fontSizes.bodySize * 0.85,
                                color:
                                  list.status == '1'
                                    ? themeColor.black
                                    : list.status == '2'
                                    ? themeColor.primary
                                    : themeColor.danger,
                                fontFamily: fontFamilies.subHeadingFont,
                              },
                            ]}
                            textData={
                              list.status == '1'
                                ? 'pending'
                                : list.status == '2'
                                ? 'Booked'
                                : 'cancel'
                            }
                          />
                        </View>
                      </View>
                      <View
                        style={{
                          paddingHorizontal: fontSizes.containerSpace,
                          backgroundColor: themeColor.white,
                          marginTop: fontSizes.containerSpace,
                          borderRadius: fontSizes.containerSpace,
                          marginTop: -(fontSizes.containerSpace * 1.5),
                          borderWidth: 0.8,
                          borderColor: '#DDD',
                          paddingVertical: fontSizes.containerSpace,
                        }}>
                        <View
                          style={{
                            flexDirection: 'row',
                            marginVertical: fontSizes.containerSpace / 3,
                          }}>
                          <View style={{flex: 3}}>
                            <CustomFoodText
                              heading={true}
                              headingPress={false}
                              textStyle={[
                                {
                                  fontSize: fontSizes.bodySize * 0.85,
                                  color: themeColor.black,
                                  fontFamily: fontFamilies.headingFont,
                                },
                              ]}
                              textData={`Table No`}
                            />
                          </View>
                          <View style={{flex: 1, alignItems: 'flex-end'}}>
                            <CustomFoodText
                              heading={true}
                              headingPress={false}
                              textStyle={[
                                {
                                  fontSize: fontSizes.bodySize * 0.85,
                                  color: themeColor.black,
                                  fontFamily: fontFamilies.headingFont,
                                },
                              ]}
                              textData={`${list.TableName}`}
                            />
                          </View>
                        </View>
                        <View
                          style={{
                            flexDirection: 'row',
                            marginVertical: fontSizes.containerSpace / 3,
                          }}>
                          <View style={{flex: 3}}>
                            <CustomFoodText
                              heading={true}
                              headingPress={false}
                              textStyle={[
                                {
                                  fontSize: fontSizes.bodySize * 0.85,
                                  color: themeColor.black,
                                  fontFamily: fontFamilies.headingFont,
                                },
                              ]}
                              textData={`Persons`}
                            />
                          </View>
                          <View style={{flex: 1, alignItems: 'flex-end'}}>
                            <CustomFoodText
                              heading={true}
                              headingPress={false}
                              textStyle={[
                                {
                                  fontSize: fontSizes.bodySize * 0.85,
                                  color: themeColor.black,
                                  fontFamily: fontFamilies.headingFont,
                                },
                              ]}
                              textData={`${list.Capacity} Persons`}
                            />
                          </View>
                        </View>
                        <View
                          style={{
                            flexDirection: 'row',
                            marginVertical: fontSizes.containerSpace / 3,
                          }}>
                          <View style={{flex: 3}}>
                            <CustomFoodText
                              heading={true}
                              headingPress={false}
                              textStyle={[
                                {
                                  fontSize: fontSizes.bodySize * 0.85,
                                  color: themeColor.black,
                                  fontFamily: fontFamilies.headingFont,
                                },
                              ]}
                              textData={`Start Time`}
                            />
                          </View>
                          <View style={{flex: 1, alignItems: 'flex-end'}}>
                            <CustomFoodText
                              heading={true}
                              headingPress={false}
                              textStyle={[
                                {
                                  fontSize: fontSizes.bodySize * 0.85,
                                  color: themeColor.black,
                                  fontFamily: fontFamilies.headingFont,
                                },
                              ]}
                              textData={`${list.formtime}`}
                            />
                          </View>
                        </View>
                        <View
                          style={{
                            flexDirection: 'row',
                            marginVertical: fontSizes.containerSpace / 3,
                          }}>
                          <View style={{flex: 3}}>
                            <CustomFoodText
                              heading={true}
                              headingPress={false}
                              textStyle={[
                                {
                                  fontSize: fontSizes.bodySize * 0.85,
                                  color: themeColor.black,
                                  fontFamily: fontFamilies.headingFont,
                                },
                              ]}
                              textData={`End Time`}
                            />
                          </View>
                          <View style={{flex: 1, alignItems: 'flex-end'}}>
                            <CustomFoodText
                              heading={true}
                              headingPress={false}
                              textStyle={[
                                {
                                  fontSize: fontSizes.bodySize * 0.85,
                                  color: themeColor.black,
                                  fontFamily: fontFamilies.headingFont,
                                },
                              ]}
                              textData={`${list.totime}`}
                            />
                          </View>
                        </View>
                      </View>
                    </View>
                  );
                })}
              </ScrollView>
            </View>
          ) : !this.props.reserve.listLoader &&
            this.props.reserve.reservationList.length == 0 ? (
            <View
              style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
              <CustomFoodText
                heading={true}
                headingPress={false}
                textStyle={[
                  {
                    fontSize: fontSizes.bodySize * 0.85,
                    color: themeColor.black,
                    fontFamily: fontFamilies.headingFont,
                  },
                ]}
                textData={`Reservation List Not Found`}
              />
            </View>
          ) : (
            <View
              style={{
                width: width,
                height: height - 70,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Spinner
                size={this.props.theme.spinSize}
                type={this.props.theme.spinType[1]}
                color={this.props.theme.spinColor}
              />
            </View>
          )}
          {this.props.toastModal.toastLoader &&
          this.props.toastModal.toastText != '' ? (
            <CustomToastComp
              bgColor={this.props.toastModal.bgColor}
              toastText={this.props.toastModal.toastText}
            />
          ) : null}
        </View>
      </>
    );
  }
}

const mapStateToProps = state => {
  return {
    login: state.login,
    theme: state.theme,
    reserve: state.reserve,
    toastModal: state.toastModal,
  };
};

const mapDispatchToProps = dispatch => {
  return {
    callReservationList: val => dispatch(callReservationList(val)),
    setActiveRoute: val => dispatch(setActiveRoute(val)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(ReservationList);
