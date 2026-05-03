import React, { Component } from 'react'
import { Text, View, Dimensions, FlatList, TouchableOpacity} from 'react-native'
import styles from '../StyleSheet'
import CustomFoodImage from './customSingleItem/CustomFoodImage'
import CustomFoodText from './customSingleItem/CustomFoodText'
import CustomFoodRatings from './customSingleItem/CustomFoodRatings'
import CustomIcon from './customSingleItem/CustomIcon'
import {config_app,width, height,fontFamilies,themeColor,fontSizes} from '../__config'

const ICON_WIDTH_SIZE = (fontSizes.iconSize * 1.9)
const regex = /(<([^>]+)>)/ig;
export default class CustomOfferList extends Component {
    renderItem = ({item,index}) =>{
        const cart = this.props.cartItems
        const cartColor = cart.length != 0 ? cart.filter(d => d.ProductsID == item.ProductsID && d.variantid == item.variantid ) : []
        return  <View style={{width: (width - 40)/ 2, marginHorizontal:5, marginBottom:10}}>
                    <View style={[styles.fontpageFoodItem]}>
                        <View style={{paddingBottom:fontSizes.containerSpace/2}}>
                            <CustomFoodImage
                                imgData={item.ProductImage}
                                itemData = {item}
                                call_page= 'home'
                                onpressImg={item => this.props.navToSIngle(item)} />
                        </View>

                        <View style={{ paddingHorizontal:fontSizes.containerSpace/1.5,position:'relative',paddingBottom:10,}}>
                            <CustomFoodText 
                                heading  = {true}
                                headingPress = {true}
                                itemData = {item}
                                onPressHeading = {item => this.props.navToSIngle(item) }
                                textStyle ={[{fontSize:(fontSizes.bodySize), color:themeColor.black,fontFamily: fontFamilies.headingFont}]}
                                numofCol = {1}
                                textData = {item.ProductName.replace(regex, '')} />

                            <View style={{flexDirection:'row', justifyContent:'space-between',marginVertical:fontSizes.containerSpace/4}}>
                                <CustomFoodRatings
                                    ratingsCount ={item.rating}
                                    reviewText   ={`( ${item.review} reviews )`} />

                                <CustomFoodText 
                                    heading  = {true}
                                    headingPress = {false}
                                    itemData = {item}
                                    textStyle ={[{fontSize:(fontSizes.bodySize * .85), color:themeColor.primary,fontFamily: fontFamilies.paraFont,textTransform:'uppercase'}]}
                                    textData = {item.variantName == '' ? 'N/A' : item.variantName} />

                            </View>

                            <View style={{flexDirection:'row', justifyContent:'space-between'}}>

                                <View>
                                    <View style={{justifyContent:'center'}}>
                                        <CustomFoodText 
                                            heading  = {false}
                                            headingPress = {false}
                                            itemData = {item}
                                            textStyle ={[{fontSize:(fontSizes.bodySize), color:themeColor.danger,fontFamily: fontFamilies.headingFont,textDecorationLine: 'line-through', textDecorationStyle: 'solid'}]}
                                            textData = {`${this.props.CurrencyIcon} ${item.price}`} />
                                    </View>
                                    <View style={{justifyContent:'center'}}>
                                        <CustomFoodText 
                                            heading  = {false}
                                            headingPress = {false}
                                            itemData = {item}
                                            textStyle ={[{fontSize:(fontSizes.bodySize), color:themeColor.black,fontFamily: fontFamilies.headingFont}]}
                                            textData = {`${this.props.CurrencyIcon} ${parseFloat( parseFloat(item.price) - (parseFloat(item.price) * (parseFloat(item.OffersRate)/100) ) ).toFixed(2) }`} />
                                    </View>
                                </View>

                                <View style={{justifyContent:'center'}}>
                                    <View style={[{backgroundColor : themeColor.primary,color:'#fff',justifyContent:'center', paddingHorizontal:width * 0.015,paddingVertical: (width * 0.015) * .7, borderRadius:fontSizes.containerSpace/3}]}>
                                        <CustomFoodText 
                                            heading  = {false}
                                            headingPress = {false}
                                            textStyle ={[{fontSize:(fontSizes.bodySize * .6), color:themeColor.white,fontFamily: fontFamilies.headingFont}]}
                                            textData = {`${item.OffersRate}% OFF`} />
                                    </View>
                                </View>
                            </View>

                            <View style={{flexDirection:'row', justifyContent:'space-between',marginTop:10}}>
                                <View style={{justifyContent:'center'}}>
                                    <View>
                                        <View style={{width:(width * .205),justifyContent:'center', alignItems:'center',backgroundColor: '#FFF', borderRadius:4, paddingHorizontal:(width * .025), height:(width * .08), marginTop:0, zIndex: 100,}}>
                                            <View style={{flexDirection:'row'}}>
                                                <View style={{flex:1.5,justifyContent:'center', alignItems:'flex-start'}}>
                                                    <TouchableOpacity onPress={()=> this.props.foodPageDec(index)}>
                                                        <CustomIcon
                                                            iconsName = {'minus-circle'}
                                                            colorIcon = {themeColor.black}
                                                            iconSize  = {(fontSizes.iconSize * .85)}
                                                            iconType  = 'font_icon' />
                                                    </TouchableOpacity>
                                                </View>
                                                <View style={{flex:2,justifyContent:'center', alignItems:'center'}}>
                                                    <CustomFoodText 
                                                        heading  = {true}
                                                        headingPress = {false}
                                                        textStyle ={[{fontSize:(fontSizes.bodySize * .85 ), color:themeColor.primary,fontFamily: fontFamilies.headingFont}]}
                                                        textData = {parseInt(item.count)} />
                                                </View>
                                                <View style={{flex:1.5,justifyContent:'center',alignItems:'flex-end'}}>
                                                    <TouchableOpacity onPress={()=> this.props.foodPageInc(index)}>
                                                        <CustomIcon
                                                            iconsName = {'plus-circle'}
                                                            colorIcon = {themeColor.black}
                                                            iconSize  = {(fontSizes.iconSize * .85)}
                                                            iconType  = 'font_icon' />
                                                    </TouchableOpacity>
                                                </View>
                                            </View>
                                        </View>
                                        <View style={{position:'absolute',width:(width * .205),backgroundColor: 'rgba(0,0,0,.1)',height:(width * .08), borderRadius:4,top:1, left:1.8}} />
                                    </View>
                                </View>

                                <View>
                                    <View style={{zIndex:100}}>
                                        <TouchableOpacity
                                            activeOpacity={0.8}
                                            onPress={()=> this.props.cartItemAdd(item)}
                                            >
                                            <View style={[styles.favIcon,{backgroundColor: 
                                                cartColor.length == 0 ? themeColor.white : 
                                                themeColor.primary
                                                ,width:(ICON_WIDTH_SIZE * 1.3), height:ICON_WIDTH_SIZE, justifyContent:'center', alignItems:'center',borderRadius : ICON_WIDTH_SIZE/2}]}>
                                                <CustomIcon
                                                    iconsName = {'cart'}
                                                    colorIcon = {
                                                        cartColor.length == 0 ? themeColor.black : 
                                                        themeColor.white
                                                    }
                                                    iconSize  = {fontSizes.iconSize}
                                                    iconType  = 'evelicon' />
                                            </View>
                                        </TouchableOpacity>
                                    </View>
                                    <View style={[styles.favIcon,{backgroundColor: 'rgba(0,0,0,.10)',width:(ICON_WIDTH_SIZE * 1.3), height:ICON_WIDTH_SIZE, justifyContent:'center', alignItems:'center',borderRadius : ICON_WIDTH_SIZE/2, position:'absolute',top:1, left:1.5}]} />
                                </View>
                            </View>

                        </View>
                    </View>
                </View>
    }

    render() {
        return (
            <View style={{paddingHorizontal:10,paddingBottom:80, paddingTop:15}}>
                <FlatList
                    showsVerticalScrollIndicator={false}
                    data={this.props.offerData}
                    bounces={false}
                    numColumns={2}
                    renderItem={(item) => this.renderItem(item)}
                    keyExtractor={(item, index) => index.toString()} />
            </View>
        )
    }
}
