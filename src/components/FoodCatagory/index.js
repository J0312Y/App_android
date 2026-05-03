import React, {Component} from 'react';
import {
  View,
  ScrollView,
  RefreshControl,
  StatusBar,
  Alert,
  Platform,
} from 'react-native';
import CustomHeader from '../CustomComp/customHeader';
import Spinner from 'react-native-spinkit';
import {connect} from 'react-redux';
import CustomSearch from '../CustomComp/customSearch';
import {
  toggleSearch,
  onTextChange,
  callAllFoodItems,
  callFoodListItems,
  setFoodItemWithFilter,
  setFoodDetails,
  addFavSingleItem,
  callAllFavItems,
  cartItemAdd,
  callCartItemData,
  setModalsData,
  resetModalsData,
  modaldecrementVal,
  modalincrementVal,
  setActiveRoute,
  startRefreshItems,
  callOredrListItem,
  foodPageInc,
  foodPageDec,
  callPointData,
  callEstimateServeTime,
} from '../../redux';
import CustomSlider from '../CustomComp/customSlider';
import CustomSliderLower from '../CustomComp/CustomSliderLower';
import CustomCatagory from '../CustomComp/customCatagory';
import CustomFoodList from '../CustomComp/customFoodList';
import ModalBox from '../CustomComp/ModalBox';
import Modal from 'react-native-modalbox';
import styles from '../StyleSheet';
import {
  config_app,
  width,
  height,
  fontFamilies,
  themeColor,
  fontSizes,
} from '../__config';
import NetworkConnection from '../NetworkConnection';
import OneSignal from 'react-native-onesignal';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CustomFoodText from '../CustomComp/customSingleItem/CustomFoodText';
import CustomToastComp from '../CustomComp/CustomToastComp';
import TabBarComponent from '../NavigationComp/TabBarComponent';
import ViewCartComponent from '../NavigationComp/ViewCartComponent';

// console.warn(getSystemVersion(), 'text arse');

class FoodCatagory extends Component {
  componentDidMount = () => {
    console.log(this.props.food.foodListItem, 'this.props.food.foodListItem');

    OneSignal.setAppId(config_app.one_signaiID);
    OneSignal.promptForPushNotificationsWithUserResponse();

    OneSignal.setNotificationWillShowInForegroundHandler(
      notificationReceivedEvent => {
        // this.onReceived(notificationReceivedEvent);

        console.log(
          'OneSignal: notification will show in foreground:',
          notificationReceivedEvent,
        );
        let notification = notificationReceivedEvent.getNotification();
        console.log('notification: ', notification);
        const data = notification.additionalData;
        console.log('additionalData: ', data);
        // Complete with null means don't show a notification.
        notificationReceivedEvent.complete(notification);
      },
    );

    OneSignal.setNotificationOpenedHandler(notification => {
      this.onOpened(notification);
    });
    // OneSignal.setLogLevel(
    //   OneSignal.LOG_LEVEL.VERBOSE,
    //   OneSignal.LOG_LEVEL.NONE,
    // );

    this.callAllApisFromLocal();
    this.props.callEstimateServeTime();
  };

  // componentWillUnmount() {
  //   OneSignal.removeNotification ('received', this.onReceived);
  //   OneSignal.removeEventListener('opened', this.onOpened);
  // }

  callAllApisFromLocal = () => {
    AsyncStorage.getItem(`${config_app.app_name}-login-key`)
      .then(res => {
        if (res != null) {
          const user_data = JSON.parse(res);
          this.props.callPointData(user_data);
          this.props.callAllFoodItems(123, user_data);
          this.props.callAllFavItems();
          this.props.callCartItemData();
        } else {
          this.props.callAllFoodItems(123, this.props.login.userProfile);
          this.props.callAllFavItems();
          this.props.callCartItemData();
        }
      })
      .catch(err => console.log(err));
  };

  onReceived = notification => {
    if (notification.payload.additionalData.type == 'order place') {
      Alert.alert(
        notification.payload.title,
        notification.payload.body,
        [
          {
            text: 'Order List',
            onPress: () => {
              this.props.callOredrListItem(
                this.props.login.userProfile.customer_id,
              );
              this.props.navigation.navigate('OrderList');
              this.props.setActiveRoute('ORDERLIST');
            },
          },
          {
            text: 'OK',
            onPress: () => console.log('Cancel Pressed'),
            style: 'cancel',
          },
        ],
        {cancelable: false},
      );
    }
  };

  onOpened = openResult => {
    if (this.props.login.userProfile != null) {
      this.props.callOredrListItem(this.props.login.userProfile.customer_id);
      this.props.navigation.navigate('OrderList');
      this.props.setActiveRoute('ORDERLIST');
    }
  };

  _onRefresh = () => {
    // console.warn(this.props.login.userProfile)
    this.props.startRefreshItems(true);
    if (this.props.login.userProfile != null) {
      this.props.callPointData(this.props.login.userProfile);
    }
    this.props.callAllFoodItems(123, this.props.login.userProfile);
    this.props.callAllFavItems();
    this.props.callCartItemData();
  };

  searchFilterFunction = text => {
    const newData = this.props.food?.foodListItemcopy.filter(item => {
      const itemData = `${item?.ProductName.toUpperCase()}${item?.component.toUpperCase()}`;
      const textData = text.toUpperCase();
      return itemData.indexOf(textData) > -1;
    });
    if (newData.length > 0) {
      this.props.setFoodItemWithFilter(newData);
    } else {
      const newData = [];
      this.props.setFoodItemWithFilter(newData);
    }
  };

  render() {
    return (
      <>
        <View style={[styles.container, styles.marginTopForiOS]}>
          <StatusBar
            backgroundColor={themeColor.primaryToast}
            barStyle="dark-content"
            translucent={Platform.OS == 'ios' ? true : false}
          />
          {this.props.food.search ? (
            <CustomSearch
              searchText={this.props.searchText}
              searchPlaceholder="Search Food"
              onTextChange={text => {
                this.props.onTextChange(text);
                this.searchFilterFunction(text);
              }}
              secondTextInput={input => {
                this.secondTextInput = input;
              }}
              rightIcon="search"
              leftIcon="arrowleft"
              leftPress={() => {
                this.props.toggleSearch(false);
              }}
            />
          ) : (
            <CustomHeader
              leftShow={true}
              leftIcon="bars"
              leftPress={() => this.props.navigation.openDrawer()}
              middleShow={true}
              middleText={config_app.app_name}
              rightOneShow={true}
              rightOneIcon="search"
              rightOnePress={() => {
                this.props.toggleSearch(true);
              }}
              rightTwoShow={true}
              rightTwoIcon="cart"
              rightTwoPress={() => {
                this.props.setActiveRoute('MY CART');
                this.props.navigation.navigate('MyCart');
              }}
            />
          )}
          <ScrollView
            showsVerticalScrollIndicator={false}
            bounces={false}
            refreshControl={
              <RefreshControl
                refreshing={this.props.food.isRefresh}
                onRefresh={this._onRefresh}
              />
            }>
            {this.props.food.isLoader ? (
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
            ) : !this.props.food.isLoader &&
              !this.props.food.isNetworkStatus ? (
              <NetworkConnection checkActionNetwork={() => this._onRefresh()} />
            ) : (
              <View>
                {this.props.food.sliderinfo.length == 0 ? null : Platform.OS ==
                    'ios' || Platform.OS == 'android' ? (
                  <CustomSlider dataSlider={this.props.food.sliderinfo} />
                ) : (
                  <CustomSliderLower dataSlider={this.props.food.sliderinfo} />
                )}

                {/* <CustomSliderLower dataSlider={this.props.food.sliderinfo} /> */}

                <CustomCatagory
                  activeRoute={this.props.food.activeRoute}
                  onPressCat={route =>
                    this.props.callFoodListItems(
                      route,
                      this.props.login.userProfile,
                    )
                  }
                  dataCatagory={this.props.food.Category}
                />

                {this.props.food.foodLoader ? (
                  <View
                    style={{
                      width: width,
                      height:
                        height -
                        (width * 0.185 + width * 0.32 * 0.7 + height / 3.15),
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <CustomFoodText
                      heading={true}
                      headingPress={false}
                      itemData={null}
                      textStyle={[
                        styles.orderLList,
                        {
                          fontSize: fontSizes.headingSize * 0.75,
                          color: themeColor.black,
                          fontFamily: fontFamilies.headingFont,
                        },
                      ]}
                      textData={'Please wait ....'}
                    />
                  </View>
                ) : !this.props.food.foodLoader &&
                  this.props.food.foodListItem.length == 0 ? (
                  <View
                    style={{
                      width: width,
                      height:
                        height -
                        (width * 0.185 + width * 0.32 * 0.7 + height / 3.15),
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <CustomFoodText
                      heading={true}
                      headingPress={false}
                      itemData={null}
                      textStyle={[
                        styles.orderLList,
                        {
                          fontSize: fontSizes.headingSize * 0.75,
                          color: themeColor.black,
                          fontFamily: fontFamilies.headingFont,
                        },
                      ]}
                      textData={'Food Not Available'}
                    />
                  </View>
                ) : (
                  <CustomFoodList
                    navToSIngle={item => {
                      this.props.setFoodDetails(
                        item,
                        this.props.login.userProfile,
                      );
                      this.props.navigation.navigate('FoodItemDetails');
                    }}
                    FavIconPress={item => this.props.addFavSingleItem(item)}
                    cartItemAdd={item => {
                      if (item.addons == 0) {
                        this.props.cartItemAdd(item);
                      } else {
                        this.props.resetModalsData();
                        this.props.setModalsData(item);
                        this.refs.modal6.open();
                      }
                    }}
                    favouriteItems={this.props.favourite.favourite}
                    cartItems={this.props.cart.cartdata}
                    foodPageInc={index => {
                      this.props.foodPageInc(index);
                    }}
                    foodPageDec={index => this.props.foodPageDec(index)}
                    CurrencyIcon={this.props.food.CurrencyIcon}
                    foodItemList={this.props.food.foodListItem}
                  />
                )}
              </View>
            )}
          </ScrollView>
          {
            <Modal
              style={[styles.modal, styles.modal4]}
              position={'bottom'}
              ref={'modal6'}
              swipeArea={20}>
              <ModalBox
                modalItem={this.props.modalItem}
                theme={this.props.theme}
                modaldecrementVal={index => this.props.modaldecrementVal(index)}
                modalincrementVal={index => this.props.modalincrementVal(index)}
                CurrencyIcon={this.props.food.CurrencyIcon}
                addtocartItem={() => {
                  this.props.cartItemAdd(this.props.modalItem.modalData);
                  this.refs.modal6.close();
                }}
                closeModal={() => this.refs.modal6.close()}
              />
            </Modal>
          }
          {this.props.toastModal.toastLoader &&
          this.props.toastModal.toastText != '' ? (
            <CustomToastComp
              bgColor={this.props.toastModal.bgColor}
              toastText={this.props.toastModal.toastText}
            />
          ) : null}
          {this.props.cart.cartdata.length == 0 ? null : (
            <View style={{backgroundColor: themeColor.danger}}>
              <ViewCartComponent
                Restaurantvat={this.props.food.Restaurantvat}
                servicecharge={this.props.food.servicecharge}
                shippingInfo={this.props.food.shippinginfo}
                totalBill={this.props.cart.totalBill}
                restaurantInfo={this.props.food.restaurantInfo}
                data={this.props.cart.cartdata}
                membershipData={this.props.login.pointData}
                loaderStatus={this.props.cart.cartProceedLoader}
                CurrencyIcon={this.props.food.CurrencyIcon}
                navigation={this.props.navigation}
                checkStatus={this.props.cart.check_box}
              />
            </View>
          )}
          <View style={{backgroundColor: themeColor.black}}>
            <TabBarComponent
              navOffers={() => this.props.navigation.navigate('MyOffer')}
              navAccount={() => {
                if (this.props.login.userProfile !== null) {
                  this.props.navigation.navigate('Membership');
                } else {
                  this.props.navigation.navigate('SignInSignUp');
                }
              }}
              navCart={() => this.props.navigation.navigate('MyCart')}
              navmenu={() => this.props.navigation.navigate('FoodCatagory')}
              active="1"
            />
          </View>
        </View>
      </>
    );
  }
}

const mapStateToProps = state => {
  return {
    food: state.food,
    theme: state.theme,
    favourite: state.favourite,
    cart: state.cart,
    modalItem: state.modalItem,
    login: state.login,
    toastModal: state.toastModal,
  };
};

const mapDispatchToProps = dispatch => {
  return {
    toggleSearch: val => dispatch(toggleSearch(val)),
    onTextChange: val => dispatch(onTextChange(val)),
    callAllFoodItems: (key, id) => dispatch(callAllFoodItems(key, id)),
    setFoodDetails: (food, customer) =>
      dispatch(setFoodDetails(food, customer)),
    callFoodListItems: (route, user_id) =>
      dispatch(callFoodListItems(route, user_id)),
    setFoodItemWithFilter: data => dispatch(setFoodItemWithFilter(data)),
    addFavSingleItem: item => dispatch(addFavSingleItem(item)),
    callAllFavItems: () => dispatch(callAllFavItems()),
    callOredrListItem: customer_id => dispatch(callOredrListItem(customer_id)),
    setModalsData: item => dispatch(setModalsData(item)),
    resetModalsData: () => dispatch(resetModalsData()),
    callCartItemData: () => dispatch(callCartItemData()),
    cartItemAdd: item => dispatch(cartItemAdd(item)),
    modalincrementVal: item => dispatch(modalincrementVal(item)),
    modaldecrementVal: item => dispatch(modaldecrementVal(item)),
    setActiveRoute: val => dispatch(setActiveRoute(val)),
    startRefreshItems: val => dispatch(startRefreshItems(val)),
    foodPageInc: val => dispatch(foodPageInc(val)),
    foodPageDec: val => dispatch(foodPageDec(val)),
    callPointData: val => dispatch(callPointData(val)),
    callEstimateServeTime: () => dispatch(callEstimateServeTime()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(FoodCatagory);
