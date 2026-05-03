import React, {Component} from 'react';
import {
  Text,
  View,
  ScrollView,
  RefreshControl,
  Dimensions,
  BackHandler,
  TouchableOpacity,
} from 'react-native';
import CustomHeader from '../CustomComp/customHeader';
import Spinner from 'react-native-spinkit';
import styles from '../StyleSheet';
import {connect} from 'react-redux';
import {
  callOredrListItem,
  setSingleFoodList,
  setOrderRefreshStart,
  setActiveRoute,
} from '../../redux';
import {FlatList} from 'react-native-gesture-handler';
import {
  config_app,
  width,
  height,
  fontFamilies,
  themeColor,
  fontSizes,
} from '../__config';
import NetworkConnection from '../NetworkConnection';
import CustomFoodText from '../CustomComp/customSingleItem/CustomFoodText';
import CustomIcon from '../CustomComp/customSingleItem/CustomIcon';
import CustomToastComp from '../CustomComp/CustomToastComp';

class OrderList extends Component {
  componentDidMount = () => {
    this.props.callOredrListItem(this.props.login.userProfile.customer_id);
  };

  _onRefresh = () => {
    this.props.setOrderRefreshStart(true);
    this.props.callOredrListItem(this.props.login.userProfile.customer_id);
  };

  renderItem = item => {
    const data = item.item;
    return (
      <View
        style={{
          paddingVertical: fontSizes.containerSpace,
          flexDirection: 'row',
          backgroundColor:
            item.index % 2 == 0 ? '#f7f7f7' : themeColor.secondary,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <View style={{flex: 1, alignItems: 'center'}}>
          <CustomFoodText
            heading={true}
            headingPress={false}
            textStyle={[
              {
                fontSize: fontSizes.bodySize * 0.85,
                color: themeColor.black,
                fontFamily: fontFamilies.menuFont,
              },
            ]}
            textData={data.orderdate}
          />
        </View>
        <View style={{flex: 1, alignItems: 'center'}}>
          <CustomFoodText
            heading={true}
            headingPress={false}
            textStyle={[
              {
                fontSize: fontSizes.bodySize * 0.85,
                color:
                  data.status == 'Cancel'
                    ? themeColor.danger
                    : data.status == 'Pending'
                    ? themeColor.black
                    : themeColor.primary,
                fontFamily: fontFamilies.subHeadingFont,
              },
            ]}
            textData={data.status}
          />
        </View>
        <View style={{flex: 1}}>
          <TouchableOpacity
            onPress={() => {
              this.props.setSingleFoodList(data);
              this.props.navigation.navigate('SIngleOrderView');
            }}>
            <View style={{justifyContent: 'center', alignItems: 'center'}}>
              <View
                style={{
                  flexDirection: 'row',
                  backgroundColor: themeColor.primary,
                  paddingHorizontal: fontSizes.containerSpace,
                  paddingVertical: fontSizes.containerSpace * 0.7,
                  borderRadius: fontSizes.containerSpace / 2,
                }}>
                <View style={{justifyContent: 'center'}}>
                  <CustomIcon
                    iconsName={'eye'}
                    colorIcon={themeColor.white}
                    iconSize={fontSizes.iconSize * 0.65}
                    iconType="mat_com"
                  />
                </View>
                <View style={{justifyContent: 'center'}}>
                  <CustomFoodText
                    heading={true}
                    headingPress={false}
                    textStyle={[
                      {
                        fontSize: fontSizes.bodySize * 0.65,
                        color: themeColor.white,
                        fontFamily: fontFamilies.menuFont,
                        textTransform: 'uppercase',
                        marginLeft: fontSizes.containerSpace / 2,
                      },
                    ]}
                    textData={`View`}
                  />
                </View>
              </View>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    );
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
            middleText={'Order List'}
            rightOneShow={false}
            rightOneIcon="search"
            rightOnePress={() => this.props.toggleSearch(true)}
            rightTwoShow={true}
            rightTwoIcon="cart"
            rightTwoPress={() => {
              this.props.navigation.navigate('MyCart');
            }}
          />
          <ScrollView
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={this.props.orderlist.isRefresh}
                onRefresh={this._onRefresh}
              />
            }>
            {this.props.orderlist.isLoader ? (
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
            ) : !this.props.orderlist.isLoader &&
              !this.props.orderlist.isNetworkStatus ? (
              <NetworkConnection />
            ) : (
              <View>
                {this.props.orderlist.orderList.length > 0 ? (
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        borderBottomColor: '#ffb094',
                        backgroundColor: themeColor.primary,
                        borderBottomWidth: 0,
                        justifyContent: 'center',
                        alignItems: 'center',
                        paddingVertical: fontSizes.containerSpace * 1.3,
                      }}>
                      <View style={{flex: 1, alignItems: 'center'}}>
                        <CustomFoodText
                          heading={true}
                          headingPress={false}
                          textStyle={[
                            {
                              fontSize: fontSizes.bodySize * 0.85,
                              color: themeColor.white,
                              fontFamily: fontFamilies.menuFont,
                            },
                          ]}
                          textData={'Date'}
                        />
                      </View>
                      <View style={{flex: 1, alignItems: 'center'}}>
                        <CustomFoodText
                          heading={true}
                          headingPress={false}
                          textStyle={[
                            {
                              fontSize: fontSizes.bodySize * 0.85,
                              color: themeColor.white,
                              fontFamily: fontFamilies.menuFont,
                            },
                          ]}
                          textData={'Product Status'}
                        />
                      </View>
                      <View style={{flex: 1, alignItems: 'center'}}>
                        <CustomFoodText
                          heading={true}
                          headingPress={false}
                          textStyle={[
                            {
                              fontSize: fontSizes.bodySize * 0.85,
                              color: themeColor.white,
                              fontFamily: fontFamilies.menuFont,
                            },
                          ]}
                          textData={'Action'}
                        />
                      </View>
                    </View>
                    <FlatList
                      showsVerticalScrollIndicator={false}
                      data={this.props.orderlist.orderList}
                      renderItem={item => this.renderItem(item)}
                      keyExtractor={(item, index) => index.toString()}
                    />
                  </View>
                ) : (
                  <View
                    style={{
                      flex: 1,
                      alignItems: 'center',
                      justifyContent: 'center',
                      height: height - width * 0.185,
                    }}>
                    <CustomFoodText
                      heading={true}
                      headingPress={false}
                      textStyle={[
                        {
                          fontSize: fontSizes.bodySize * 0.85,
                          color: themeColor.black,
                          fontFamily: fontFamilies.menuFont,
                        },
                      ]}
                      textData={'Order Your First Food'}
                    />
                  </View>
                )}
              </View>
            )}
          </ScrollView>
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
    theme: state.theme,
    login: state.login,
    orderlist: state.orderList,
    toastModal: state.toastModal,
  };
};

const mapDispatchToProps = dispatch => {
  return {
    callOredrListItem: customer_id => dispatch(callOredrListItem(customer_id)),
    setSingleFoodList: item => dispatch(setSingleFoodList(item)),
    setOrderRefreshStart: val => dispatch(setOrderRefreshStart(val)),
    setActiveRoute: val => dispatch(setActiveRoute(val)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(OrderList);
