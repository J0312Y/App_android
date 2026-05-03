import React, {Component} from 'react';
import {
  Text,
  View,
  ScrollView,
  RefreshControl,
  Dimensions,
  BackHandler,
} from 'react-native';
import CustomHeader from '../CustomComp/customHeader';
import {
  config_app,
  width,
  height,
  fontFamilies,
  themeColor,
  fontSizes,
} from '../__config';
import Spinner from 'react-native-spinkit';
import {connect} from 'react-redux';
import CustomOfferList from '../CustomComp/customOfferList';
import {
  callOfferFood,
  setFoodDetails,
  setActiveRoute,
  setRefreshOffer,
  foodPageIncOffer,
  foodPageDecOffer,
  callCartItemData,
  modaldecrementVal,
  modalincrementVal,
  resetModalsData,
  setModalsData,
  cartItemAdd,
} from '../../redux';
import styles from '../StyleSheet';
import NetworkConnection from '../NetworkConnection';
import CustomFoodText from '../CustomComp/customSingleItem/CustomFoodText';
import ModalBox from '../CustomComp/ModalBox';
import Modal from 'react-native-modalbox';
import CustomToastComp from '../CustomComp/CustomToastComp';
import ViewCartComponent from '../NavigationComp/ViewCartComponent';

class MyOffer extends Component {
  componentDidMount = () => {
    this.props.callOfferFood(123, this.props.login.userProfile);
  };

  _onRefresh = () => {
    this.props.setRefreshOffer(true);
    this.props.callOfferFood(123, this.props.login.userProfile);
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
            middleText={'Offers'}
            rightOneShow={false}
            rightOneIcon="search"
            rightOnePress={() => this.props.toggleSearch(true)}
            rightTwoShow={true}
            rightTwoIcon="cart"
            rightTwoPress={() => {
              this.props.setActiveRoute('MY CART');
              this.props.navigation.navigate('MyCart');
            }}
          />
          <ScrollView
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={this.props.offer.isRefresh}
                onRefresh={this._onRefresh}
              />
            }>
            {this.props.offer.isLoader ? (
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
            ) : !this.props.offer.isLoader && !this.props.offer.isNetwork ? (
              <NetworkConnection checkActionNetwork={() => this._onRefresh()} />
            ) : (
              <View>
                {this.props.offer.offerFoodItem.length > 0 ? (
                  <CustomOfferList
                    navToSIngle={item => {
                      this.props.setFoodDetails(
                        item,
                        this.props.login.userProfile,
                      );
                      this.props.navigation.navigate('FoodItemDetails');
                    }}
                    foodPageInc={index => {
                      this.props.foodPageIncOffer(index);
                    }}
                    foodPageDec={index => {
                      this.props.foodPageDecOffer(index);
                    }}
                    cartItems={this.props.cart.cartdata}
                    cartItemAdd={item => {
                      if (item.addons == 0) {
                        this.props.cartItemAdd(item);
                      } else {
                        this.props.resetModalsData();
                        this.props.setModalsData(item);
                        this.refs.modal6.open();
                      }
                    }}
                    CurrencyIcon={this.props.food.CurrencyIcon}
                    offerData={this.props.offer.offerFoodItem}
                  />
                ) : (
                  <View
                    style={{
                      flex: 1,
                      alignItems: 'center',
                      justifyContent: 'center',
                      height: height - 70,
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
                      textData={'No Offer Item Available'}
                    />
                  </View>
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
        </View>
      </>
    );
  }
}

const mapStateToProps = state => {
  return {
    offer: state.offer,
    food: state.food,
    theme: state.theme,
    login: state.login,
    cart: state.cart,
    modalItem: state.modalItem,
    toastModal: state.toastModal,
    favourite: state.favourite,
  };
};

const mapDispatchToProps = dispatch => {
  return {
    callOfferFood: (key, user_id) => dispatch(callOfferFood(key, user_id)),
    setFoodDetails: (food, customer) =>
      dispatch(setFoodDetails(food, customer)),
    setRefreshOffer: val => dispatch(setRefreshOffer(val)),
    foodPageIncOffer: val => dispatch(foodPageIncOffer(val)),
    foodPageDecOffer: val => dispatch(foodPageDecOffer(val)),
    modalincrementVal: item => dispatch(modalincrementVal(item)),
    modaldecrementVal: item => dispatch(modaldecrementVal(item)),
    cartItemAdd: item => dispatch(cartItemAdd(item)),
    resetModalsData: () => dispatch(resetModalsData()),
    setModalsData: item => dispatch(setModalsData(item)),
    setActiveRoute: val => dispatch(setActiveRoute(val)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(MyOffer);
