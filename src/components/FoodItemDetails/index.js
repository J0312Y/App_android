import React, {Component} from 'react';
import {
  Text,
  View,
  ScrollView,
  RefreshControl,
  Dimensions,
  TouchableOpacity,
  Image,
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
import styles from '../StyleSheet';
import FoodReviewContent from './FoodReviewContent';
import FoodDetailsContent from './FoodDetailsContent';
import {
  callRatingsData,
  setModalsData,
  resetModalsData,
  cartItemAdd,
  resetSingleItem,
  modaldecrementVal,
  modalincrementVal,
  modaldetailsdecrementVal,
  modaldetailsincrementVal,
  cartItemAddDetails,
  setActiveRoute,
  changeReview,
  onpressStar,
  _submitReview,
} from '../../redux';
import Modal from 'react-native-modalbox';
import ModalBox from '../CustomComp/ModalBox';
import NetworkConnection from '../NetworkConnection';
import CustomIcon from '../CustomComp/customSingleItem/CustomIcon';
import CustomFoodText from '../CustomComp/customSingleItem/CustomFoodText';
import CustomToastComp from '../CustomComp/CustomToastComp';

class FoodItemDetails extends Component {
  _onRefresh = () => {
    this.props.navigation.goBack();
  };
  _singleItemImg = () => {
    let splitImg = this.props.details.foodDetails.ProductImage.split('.');
    let lastTag = splitImg[splitImg.length - 1];
    return (
      <View style={{width: width, height: height / 3.15}}>
        <Image
          style={{
            width: width,
            height: height / 3.15,
            resizeMode:
              lastTag == 'png' || lastTag == 'PNG' ? 'contain' : 'cover',
            backgroundColor: '#FFF',
          }}
          source={{uri: this.props.details.foodDetails.ProductImage}}
        />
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
              this.props.resetSingleItem();
              this.props.navigation.goBack();
            }}
            middleShow={true}
            middleText={'Food Details'}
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

          {this.props.details.isLoader ||
          this.props.details.foodDetails == '' ? (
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
          ) : !this.props.details.isLoader &&
            !this.props.details.isNetworkStatus ? (
            <NetworkConnection checkActionNetwork={() => this._onRefresh()} />
          ) : (
            <View style={{height: height - (width * 0.185 + width * 0.185)}}>
              <View
                style={{
                  height: height - (width * 0.185 + width * 0.185),
                  width: width,
                  paddingBottom: 5,
                }}>
                <View style={{flex: 1}}>
                  <View>
                    <ScrollView
                      bounces={false}
                      showsVerticalScrollIndicator={false}>
                      <View>{this._singleItemImg()}</View>
                      <View
                        style={{paddingHorizontal: fontSizes.containerSpace}}>
                        <FoodDetailsContent
                          modaldetailsdecrementVal={data =>
                            this.props.modaldetailsdecrementVal(data)
                          }
                          modaldetailsincrementVal={data =>
                            this.props.modaldetailsincrementVal(data)
                          }
                          CurrencyIcon={this.props.food.CurrencyIcon}
                          contentData={this.props.details.foodDetails}
                        />
                        <FoodReviewContent
                          ratingList={this.props.details.ratingsList}
                          stars={this.props.details.stars}
                          review={this.props.details.review}
                          _submitReview={() =>
                            this.props._submitReview(
                              this.props.details,
                              this.props.login.userProfile,
                            )
                          }
                          isReviewBtn={this.props.details.isReviewBtn}
                          changeReview={val => this.props.changeReview(val)}
                          onpressStar={val => this.props.onpressStar(val)}
                          contentData={this.props.details}
                        />
                      </View>
                    </ScrollView>
                  </View>
                </View>
              </View>
            </View>
          )}
          {this.props.details.isLoader ||
          (!this.props.details.isLoader &&
            !this.props.details.isNetworkStatus) ||
          this.props.details.foodDetails == '' ? null : (
            <View style={{position: 'absolute', bottom: 0, width: width}}>
              <View
                style={[
                  {
                    height: width * 0.185,
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    backgroundColor: '#FFF',
                    paddingHorizontal: fontSizes.containerSpace * 1.5,
                  },
                ]}>
                <View style={{justifyContent: 'center', flex: 1}}>
                  <TouchableOpacity
                    onPress={() => {
                      if (this.props.details.foodDetails.addons == '0') {
                        this.props.cartItemAddDetails(
                          this.props.details.foodDetails,
                          this.props.navigation,
                        );
                      } else {
                        this.props.resetModalsData();
                        this.props.setModalsData(
                          this.props.details.foodDetails,
                        );
                        this.refs.modal6.open();
                      }
                    }}>
                    <View
                      style={{
                        flexDirection: 'row',
                        borderRadius: 0,
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: themeColor.primary,
                        borderRadius: fontSizes.containerSpace / 2,
                        height: width * 0.135,
                      }}>
                      <View style={{flexDirection: 'row'}}>
                        <View style={{justifyContent: 'center'}}>
                          <CustomIcon
                            iconsName={'cart'}
                            colorIcon={themeColor.white}
                            iconSize={fontSizes.iconSize * 1.1}
                            iconType="evelicon"
                          />
                        </View>
                        <CustomFoodText
                          heading={false}
                          headingPress={false}
                          textStyle={[
                            {
                              fontSize: fontSizes.bodySize,
                              color: themeColor.white,
                              fontFamily: fontFamilies.headingFont,
                              marginLeft: fontSizes.containerSpace / 1.5,
                            },
                          ]}
                          textData={`Add to Cart`}
                        />
                      </View>
                    </View>
                  </TouchableOpacity>
                </View>
                <View
                  style={{
                    justifyContent: 'center',
                    alignItems: 'flex-end',
                    flex: 1,
                  }}>
                  <CustomFoodText
                    heading={false}
                    headingPress={false}
                    textStyle={[
                      {
                        fontSize: fontSizes.bodySize,
                        color: themeColor.black,
                        fontFamily: fontFamilies.headingFont,
                      },
                    ]}
                    textData={`Total Price`}
                  />
                  <CustomFoodText
                    heading={false}
                    headingPress={false}
                    textStyle={[
                      {
                        fontSize: fontSizes.bodySize,
                        color: themeColor.black,
                        fontFamily: fontFamilies.headingFont,
                      },
                    ]}
                    textData={`${this.props.food.CurrencyIcon} ${parseFloat(
                      this.props.details.foodDetails.total,
                    ).toFixed(2)}`}
                  />
                </View>
              </View>
            </View>
          )}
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
                  this.props.cartItemAddDetails(
                    this.props.modalItem.modalData,
                    this.props.navigation,
                  );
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
        </View>
      </>
    );
  }
}

const mapStateToProps = state => {
  // console.warn(state.details.foodDetails);
  return {
    modalItem: state.modalItem,
    details: state.details,
    offer: state.offer,
    food: state.food,
    theme: state.theme,
    login: state.login,
    toastModal: state.toastModal,
  };
};

const mapDispatchToProps = dispatch => {
  return {
    callRatingsData: (limit, id) => dispatch(callRatingsData(limit, id)),
    setModalsData: item => dispatch(setModalsData(item)),
    resetModalsData: () => dispatch(resetModalsData()),
    resetSingleItem: () => dispatch(resetSingleItem()),
    cartItemAdd: item => dispatch(cartItemAdd(item)),
    cartItemAddDetails: (item, nav) => dispatch(cartItemAddDetails(item, nav)),
    modalincrementVal: item => dispatch(modalincrementVal(item)),
    modaldecrementVal: item => dispatch(modaldecrementVal(item)),
    modaldetailsdecrementVal: item => dispatch(modaldetailsdecrementVal(item)),
    modaldetailsincrementVal: item => dispatch(modaldetailsincrementVal(item)),
    setActiveRoute: val => dispatch(setActiveRoute(val)),
    changeReview: val => dispatch(changeReview(val)),
    onpressStar: val => dispatch(onpressStar(val)),
    _submitReview: (details, user) => dispatch(_submitReview(details, user)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(FoodItemDetails);
