import React, {Component} from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  Image,
  Dimensions,
  FlatList,
} from 'react-native';
import styles from '../StyleSheet';
import CustomFoodImage from './customSingleItem/CustomFoodImage';
import CustomFoodText from './customSingleItem/CustomFoodText';
import CustomFoodRatings from './customSingleItem/CustomFoodRatings';
import CustomIcon from './customSingleItem/CustomIcon';
import {
  config_app,
  width,
  height,
  fontFamilies,
  themeColor,
  fontSizes,
} from '../__config';

const ICON_WIDTH_SIZE = fontSizes.iconSize * 1.9;
const regex = /(<([^>]+)>)/gi;
export default class CustomFoodList extends Component {
  renderItem = ({item, index}) => {
    const data = item;
    const fav = this.props.favouriteItems;
    const favItemCOlor =
      fav.length != 0
        ? fav.filter(
            d =>
              d.ProductsID == data?.ProductsID &&
              d.variantid == data?.variantid,
          )
        : [];

    const cart = this.props.cartItems;
    const cartColor =
      cart.length != 0
        ? cart.filter(
            d =>
              d.ProductsID == data?.ProductsID &&
              d.variantid == data?.variantid,
          )
        : [];

    return (
      <View
        style={[
          styles.singleFoodContainerItem,
          {marginRight: index % 2 == 0 ? fontSizes.containerSpace : 0},
        ]}>
        <View style={[styles.fontpageFoodItem]}>
          <View style={{paddingBottom: fontSizes.containerSpace / 2}}>
            <CustomFoodImage
              imgData={data?.ProductImage}
              // defaultSource={require('../../assets/images/images.png')}
              itemData={data}
              call_page="home"
              onpressImg={data => this.props.navToSIngle(data)}
            />
          </View>

          <View
            style={{
              paddingHorizontal: fontSizes.containerSpace / 1.5,
              position: 'relative',
              paddingBottom: 10,
            }}>
            <CustomFoodText
              heading={true}
              headingPress={true}
              itemData={data}
              onPressHeading={data => this.props.navToSIngle(data)}
              textStyle={[
                {
                  fontSize: fontSizes.bodySize,
                  color: themeColor.black,
                  fontFamily: fontFamilies.headingFont,
                },
              ]}
              numofCol={1}
              textData={data?.ProductName.replace(regex, '')}
            />

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginVertical: fontSizes.containerSpace / 4,
              }}>
              <CustomFoodRatings
                ratingsCount={data?.rating}
                reviewText={`( ${data?.review} reviews )`}
              />
            </View>

            <CustomFoodText
              heading={true}
              headingPress={false}
              itemData={null}
              textStyle={[
                {
                  fontSize: fontSizes.bodySize * 0.85,
                  color: themeColor.primary,
                  fontFamily: fontFamilies.subHeadingFont,
                  textTransform: 'uppercase',
                },
              ]}
              textData={
                data?.variantName == ''
                  ? 'N/A'
                  : data?.variantName?.length > 20
                  ? data?.variantName?.substring(0, 15)
                  : data?.variantName
              }
            />

            <View
              style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              {data?.OffersRate > 0 ? (
                <View>
                  <View style={{justifyContent: 'center'}}>
                    <CustomFoodText
                      heading={false}
                      headingPress={false}
                      itemData={data}
                      textStyle={[
                        {
                          fontSize: fontSizes.bodySize * 0.77,
                          color: themeColor.danger,
                          fontFamily: fontFamilies.headingFont,
                          textDecorationLine: 'line-through',
                          textDecorationStyle: 'solid',
                        },
                      ]}
                      textData={`${this.props.CurrencyIcon} ${data.price}`}
                    />
                  </View>
                  <View style={{justifyContent: 'center'}}>
                    <CustomFoodText
                      heading={false}
                      headingPress={false}
                      itemData={data}
                      textStyle={[
                        {
                          fontSize: fontSizes.bodySize,
                          color: themeColor.black,
                          fontFamily: fontFamilies.headingFont,
                        },
                      ]}
                      textData={`${this.props.CurrencyIcon} ${parseFloat(
                        parseFloat(data.price) -
                          parseFloat(data.price) *
                            (parseFloat(data?.OffersRate) / 100),
                      ).toFixed(2)}`}
                    />
                  </View>
                </View>
              ) : (
                <View>
                  <View style={{justifyContent: 'center'}}>
                    <CustomFoodText
                      heading={false}
                      headingPress={false}
                      itemData={data}
                      textStyle={[
                        {
                          fontSize: fontSizes.bodySize * 1.18,
                          color: themeColor.black,
                          fontFamily: fontFamilies.headingFont,
                          paddingVertical: fontSizes.bodySize / 2,
                        },
                      ]}
                      textData={`${this.props.CurrencyIcon} ${data?.price}`}
                    />
                  </View>
                </View>
              )}

              {data?.OffersRate > 0 ? (
                <View style={{justifyContent: 'center'}}>
                  <View
                    style={[
                      {
                        backgroundColor: themeColor.primary,
                        color: '#fff',
                        justifyContent: 'center',
                        paddingHorizontal: width * 0.015,
                        paddingVertical: width * 0.015 * 0.7,
                        borderRadius: fontSizes.containerSpace / 3,
                      },
                    ]}>
                    <CustomFoodText
                      heading={false}
                      headingPress={false}
                      textStyle={[
                        {
                          fontSize: fontSizes.bodySize * 0.6,
                          color: themeColor.white,
                          fontFamily: fontFamilies.headingFont,
                        },
                      ]}
                      textData={`${data?.OffersRate}% OFF`}
                    />
                  </View>
                </View>
              ) : null}
            </View>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 10,
              }}>
              <View style={{justifyContent: 'center'}}>
                <View>
                  <View
                    style={{
                      width: width * 0.205,
                      justifyContent: 'center',
                      alignItems: 'center',
                      backgroundColor: '#FFF',
                      borderRadius: 4,
                      paddingHorizontal: width * 0.025,
                      height: width * 0.08,
                      marginTop: 0,
                      zIndex: 100,
                    }}>
                    <View style={{flexDirection: 'row'}}>
                      <View
                        style={{
                          flex: 1.5,
                          justifyContent: 'center',
                          alignItems: 'flex-start',
                        }}>
                        <TouchableOpacity
                          onPress={() => this.props.foodPageDec(index)}>
                          <CustomIcon
                            iconsName={'minus-circle'}
                            colorIcon={themeColor.black}
                            iconSize={fontSizes.iconSize * 0.8}
                            iconType="font_icon"
                          />
                        </TouchableOpacity>
                      </View>
                      <View
                        style={{
                          flex: 2,
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}>
                        <CustomFoodText
                          heading={true}
                          headingPress={false}
                          textStyle={[
                            {
                              fontSize: fontSizes.bodySize * 0.85,
                              color: themeColor.primary,
                              fontFamily: fontFamilies.headingFont,
                            },
                          ]}
                          textData={parseInt(data?.count)}
                        />
                      </View>
                      <View
                        style={{
                          flex: 1.5,
                          justifyContent: 'center',
                          alignItems: 'flex-end',
                        }}>
                        <TouchableOpacity
                          onPress={() => this.props.foodPageInc(index)}>
                          <CustomIcon
                            iconsName={'plus-circle'}
                            colorIcon={themeColor.black}
                            iconSize={fontSizes.iconSize * 0.8}
                            iconType="font_icon"
                          />
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                  <View
                    style={{
                      position: 'absolute',
                      width: width * 0.205,
                      backgroundColor: 'rgba(0,0,0,.1)',
                      height: width * 0.08,
                      borderRadius: 4,
                      top: 1,
                      left: 1.8,
                    }}
                  />
                </View>
              </View>

              <View>
                <View style={{zIndex: 100}}>
                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => this.props.cartItemAdd(data)}>
                    <View
                      style={[
                        styles.favIcon,
                        {
                          backgroundColor:
                            cartColor.length == 0
                              ? themeColor.white
                              : themeColor.primary,
                          width: ICON_WIDTH_SIZE * 1.3,
                          height: ICON_WIDTH_SIZE,
                          justifyContent: 'center',
                          alignItems: 'center',
                          borderRadius: ICON_WIDTH_SIZE / 2,
                        },
                      ]}>
                      <CustomIcon
                        iconsName={'cart'}
                        colorIcon={
                          cartColor.length == 0
                            ? themeColor.black
                            : themeColor.white
                        }
                        iconSize={fontSizes.iconSize}
                        iconType="evelicon"
                      />
                    </View>
                  </TouchableOpacity>
                </View>
                <View
                  style={[
                    styles.favIcon,
                    {
                      backgroundColor: 'rgba(0,0,0,.10)',
                      width: ICON_WIDTH_SIZE * 1.3,
                      height: ICON_WIDTH_SIZE,
                      justifyContent: 'center',
                      alignItems: 'center',
                      borderRadius: ICON_WIDTH_SIZE / 2,
                      position: 'absolute',
                      top: 1,
                      left: 1.5,
                    },
                  ]}
                />
              </View>
            </View>
          </View>
          <View
            style={{position: 'absolute', top: 5, left: 5, paddingBottom: 10}}>
            <View style={{zIndex: 100}}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => this.props.FavIconPress(data)}>
                <View
                  style={[
                    styles.favIcon,
                    {
                      backgroundColor: themeColor.white,
                      width: ICON_WIDTH_SIZE,
                      height: ICON_WIDTH_SIZE,
                      justifyContent: 'center',
                      alignItems: 'center',
                      borderRadius: ICON_WIDTH_SIZE / 2,
                    },
                  ]}>
                  <CustomIcon
                    iconsName={favItemCOlor.length == 0 ? 'heart-o' : 'heart'}
                    colorIcon={
                      favItemCOlor.length == 0
                        ? themeColor.black
                        : themeColor.primary
                    }
                    iconSize={fontSizes.iconSize}
                    iconType="font_icon"
                  />
                </View>
              </TouchableOpacity>
            </View>
            <View
              style={[
                styles.favIcon,
                {
                  backgroundColor: 'rgba(0,0,0,.10)',
                  width: ICON_WIDTH_SIZE,
                  height: ICON_WIDTH_SIZE,
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: ICON_WIDTH_SIZE / 2,
                  position: 'absolute',
                  top: 1,
                  left: 1.5,
                },
              ]}
            />
          </View>
        </View>
      </View>
    );
  };
  render() {
    return (
      <View style={styles.foddListContainer}>
        <FlatList
          showsVerticalScrollIndicator={false}
          data={this.props.foodItemList}
          numColumns={2}
          renderItem={item => this.renderItem(item)}
          keyExtractor={(item, index) => index.toString()}
        />
      </View>
    );
  }
}
