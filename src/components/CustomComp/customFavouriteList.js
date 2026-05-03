import React, { Component } from 'react'
import { View, TouchableOpacity,  Dimensions, FlatList,Text} from 'react-native'
import styles from '../StyleSheet'
import FontIcon from 'react-native-vector-icons/FontAwesome'
import CustomFoodImage from './customSingleItem/CustomFoodImage'
import CustomFoodText from './customSingleItem/CustomFoodText'
import CustomFoodRatings from './customSingleItem/CustomFoodRatings'
import CustomButton from './customSingleItem/customButton'
import {config_app,width, height,fontFamilies,themeColor,fontSizes} from '../__config'
import CustomIcon from './customSingleItem/CustomIcon'

const ICON_WIDTH_SIZE = (fontSizes.iconSize * 1.9)

export default class CustomFavouriteList extends Component {
    renderItem = item =>{
        const data = item.item
        return  <View style={{alignItems:'center', paddingTop: item.index == 0 ? fontSizes.containerSpace : 0}}>
        <View style={[styles.singleFood,{paddingVertical:0}]}>
            <View style={{ position:'absolute',top:5,left:5,paddingBottom:10,zIndex:1000}}>
                <View style={{zIndex:100}}>
                    <TouchableOpacity 
                        activeOpacity={0.8}
                        onPress={()=> this.props.removeItem(data)}>
                        <View style={[styles.favIcon,{backgroundColor: themeColor.white,width:ICON_WIDTH_SIZE, height:ICON_WIDTH_SIZE, justifyContent:'center', alignItems:'center',borderRadius : ICON_WIDTH_SIZE/2}]}>
                            
                                <CustomIcon
                                    iconsName = {'trash'}
                                    colorIcon = {themeColor.danger}
                                    iconSize  = {fontSizes.iconSize * .9}
                                    iconType  = 'font_icon' />
                        </View>
                    </TouchableOpacity>
                </View>
                <View style={[styles.favIcon,{backgroundColor: 'rgba(0,0,0,.10)',width:ICON_WIDTH_SIZE, height:ICON_WIDTH_SIZE, justifyContent:'center', alignItems:'center',borderRadius : ICON_WIDTH_SIZE/2, position:'absolute',top:1, left:1.5}]} />
            </View>

            <View style={[styles.flexRowDirec,{zIndex:100}]}>
                <View style={[
                    styles.renderImg,
                    {justifyContent:'center'}]}>
                    <CustomFoodImage
                        imgData={data.ProductImage}
                        itemData = {data}
                        call_page= 'favourite'
                        onpressImg={data => this.props.navToSIngle(data)} />
                </View>

                <View style={[styles.renderItemText,{justifyContent:'center', marginVertical:fontSizes.containerSpace/2}]}>
                    <CustomFoodText 
                        heading  = {true}
                        headingPress = {true}
                        itemData = {data}
                        onPressHeading = {data => this.props.navToSIngle(data)}
                        textStyle ={[{fontSize:(fontSizes.bodySize), color:themeColor.black,fontFamily: fontFamilies.headingFont}]}
                        textData = {data.ProductName} />

                    <View style={{flexDirection:'row', justifyContent:'space-between',marginVertical:fontSizes.containerSpace/4}}>

                        <CustomFoodRatings
                            ratingsCount ={data.rating}
                            reviewText   ={`( ${data.review} reviews )`} />

                        <CustomFoodText 
                            heading  = {true}
                            headingPress = {false}
                            itemData = {null}
                            textStyle ={[{fontSize:(fontSizes.bodySize), color:themeColor.primary,fontFamily: fontFamilies.paraFont,textTransform:'uppercase'}]}
                            textData = {data.variantName == '' ? 'N/A' : data.variantName} />

                    </View>

                    <View style={{flexDirection:'row', justifyContent:'space-between', marginTop:fontSizes.containerSpace/2}}>

                        <View style={{justifyContent:'center'}}>
                            <CustomFoodText 
                                heading  = {false}
                                headingPress = {false}
                                itemData = {data}
                                textStyle ={[{fontSize:(fontSizes.bodySize), color:themeColor.black,fontFamily: fontFamilies.headingFont}]}
                                textData = {`${this.props.CurrencyIcon} ${data.price}`} />
                        </View>

                        <View style={{justifyContent:'center'}}>
                            <TouchableOpacity onPress={() => this.props.cartItemAdd(data)}>
                                <View style={{flexDirection:'row',backgroundColor: themeColor.primary,paddingHorizontal:width * 0.033,paddingVertical: (width * 0.020) * .7, borderRadius:fontSizes.containerSpace/3}}>
                                    <View style={{justifyContent:'center'}}>
                                        <CustomIcon
                                            iconsName = {'cart'}
                                            colorIcon = {themeColor.white}
                                            iconSize  = {(fontSizes.iconSize * .8)}
                                            iconType  = 'evelicon' />
                                    </View>
                                    <View>
                                        <CustomFoodText 
                                            heading  = {false}
                                            headingPress = {false}
                                            itemData = {data}
                                            textStyle ={[{fontSize:(fontSizes.bodySize * .75), color:themeColor.white,fontFamily: fontFamilies.headingFont}]}
                                            textData = {` Cart`} />
                                    </View>
                                </View>
                            </TouchableOpacity>
                        </View>
                    </View>

                </View>
            </View>
        </View>
    </View>
    }

    render() {
        return (
            <View style={styles.foddListContainer}>
                <FlatList
                    showsVerticalScrollIndicator={false}
                    data={this.props.favData}
                    renderItem={(item) => this.renderItem(item)}
                    keyExtractor={(item, index) => index.toString()} />
            </View>
        )
    }
}
