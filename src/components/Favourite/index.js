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
import Spinner from 'react-native-spinkit';
import styles from '../StyleSheet';
import {connect} from 'react-redux';
import CustomFavouriteList from '../CustomComp/customFavouriteList';
import {
  setFoodDetails,
  callAllFavItems,
  trashItem,
  cartItemAdd,
  setModalsData,
  resetModalsData,
  modaldecrementVal,
  modalincrementVal,
  setActiveRoute,
  setFavRefresh,
  foodPageIncFav,
  foodPageDecFav,
} from '../../redux';
import ModalBox from '../CustomComp/ModalBox';
import Modal from 'react-native-modalbox';
import CustomFoodText from '../CustomComp/customSingleItem/CustomFoodText';
import {
  config_app,
  width,
  height,
  fontFamilies,
  themeColor,
  fontSizes,
} from '../__config';
import CustomToastComp from '../CustomComp/CustomToastComp';
import ViewCartComponent from '../NavigationComp/ViewCartComponent';

class Favourite extends Component {
  componentDidMount = () => {
    this.props.callAllFavItems();
  };

  _onRefresh = () => {
    this.props.setFavRefresh(true);
    this.props.callAllFavItems();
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
            middleText={'Favourite'}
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
                refreshing={this.props.favourite.isRefresh}
                onRefresh={this._onRefresh}
              />
            }>
            {this.props.favourite.isLoader ? (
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
            ) : (
              <View>
                {this.props.favourite.favourite.length > 0 ? (
                  <CustomFavouriteList
                    navToSIngle={item => {
                      this.props.setFoodDetails(
                        item,
                        this.props.login.userProfile,
                      );
                      this.props.navigation.navigate('FoodItemDetails');
                    }}
                    cartItemAdd={item => {
                      if (item.addons == 0) {
                        this.props.cartItemAdd(item);
                      } else {
                        this.props.resetModalsData();
                        this.props.setModalsData(item);
                        this.refs.modal6.open();
                      }
                    }}
                    removeItem={item =>
                      this.props.trashItem(this.props.favourite.favourite, item)
                    }
                    CurrencyIcon={this.props.food.CurrencyIcon}
                    foodPageInc={index => this.props.foodPageIncFav(index)}
                    foodPageDec={index => this.props.foodPageDecFav(index)}
                    favData={this.props.favourite.favourite}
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
                      heading={false}
                      headingPress={false}
                      itemData={null}
                      textStyle={[
                        {
                          fontSize: fontSizes.bodySize * 0.85,
                          color: themeColor.black,
                          fontFamily: fontFamilies.paraFont,
                        },
                      ]}
                      textData={'No Favourite Item Available'}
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
    favourite: state.favourite,
    offer: state.offer,
    food: state.food,
    theme: state.theme,
    login: state.login,
    toastModal: state.toastModal,
    cart: state.cart,
    modalItem: state.modalItem,
  };
};

const mapDispatchToProps = dispatch => {
  return {
    setFoodDetails: (food, customer) =>
      dispatch(setFoodDetails(food, customer)),
    callAllFavItems: () => dispatch(callAllFavItems()),
    trashItem: (favList, item) => dispatch(trashItem(favList, item)),
    setModalsData: item => dispatch(setModalsData(item)),
    resetModalsData: () => dispatch(resetModalsData()),
    cartItemAdd: item => dispatch(cartItemAdd(item)),
    modalincrementVal: item => dispatch(modalincrementVal(item)),
    modaldecrementVal: item => dispatch(modaldecrementVal(item)),
    setActiveRoute: val => dispatch(setActiveRoute(val)),
    setFavRefresh: val => dispatch(setFavRefresh(val)),
    foodPageIncFav: val => dispatch(foodPageIncFav(val)),
    foodPageDecFav: val => dispatch(foodPageDecFav(val)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Favourite);
