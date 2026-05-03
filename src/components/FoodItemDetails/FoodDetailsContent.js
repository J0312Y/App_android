import React, { Component } from 'react'
import { Text, View, Dimensions, TouchableOpacity } from 'react-native'
import styles from '../StyleSheet'
import CustomFoodText from '../CustomComp/customSingleItem/CustomFoodText'
import CustomFoodRatings from '../CustomComp/customSingleItem/CustomFoodRatings'
import FontIcon from 'react-native-vector-icons/FontAwesome'
import {config_app,width, height,fontFamilies,themeColor,fontSizes} from '../__config'
import CustomIcon from '../CustomComp/customSingleItem/CustomIcon'

const regex = /(<([^>]+)>)/ig;

export default class FoodDetailsContent extends Component {
    render() {
        return (
            <View style={{width: width,paddingTop:fontSizes.containerSpace}}>
                {
                    this.props.contentData.component === '' ?
                    null
                    :
                    <CustomFoodText
                        heading  = {false}
                        headingPress = {false}
                        onPressHeading = {data => this.props.navToSIngle(data) }
                        textStyle ={[{fontSize:(fontSizes.bodySize * 0.70), color:themeColor.black,fontFamily: fontFamilies.menuFont, textTransform: 'uppercase',marginBottom : fontSizes.containerSpace}]}
                        textData = {this.props.contentData.component.replace(regex, '')} />
                }
                <CustomFoodText 
                    heading  = {true}
                    headingPress = {false}
                    textStyle ={[{fontSize:(fontSizes.bodySize), color:themeColor.black,fontFamily: fontFamilies.headingFont, textTransform:'capitalize'}]}
                    textData = {this.props.contentData.ProductName.replace(regex, '')} />

                <View style={{flexDirection:'row'}}>
                    <View style={{width:width * 0.6}}>

                        <View style={{flexDirection:'row', marginVertical:fontSizes.containerSpace}}>
                            <View style={{flex:1,alignItems:'flex-start'}}>
                                <CustomFoodRatings
                                ratingsCount ={this.props.contentData.rating}
                                reviewText   ={`( ${this.props.contentData.review} reviews )`} />
                            </View>
                            <View style={{flex:1,alignItems:'center'}}>
                            <CustomFoodText 
                                heading  = {false}
                                headingPress = {false}
                                textStyle ={[{fontSize:(fontSizes.bodySize), color:themeColor.primary,fontFamily: fontFamilies.paraFont,textTransform:'uppercase'}]}
                                textData = {this.props.contentData.variantName == '' ?'N/A' : this.props.contentData.variantName} />
                            </View>
                        </View>
                    
                        <View style={{flexDirection:'row'}}>
                            <View style={{flex:1,alignItems:'flex-start'}}>
                                {
                                    this.props.contentData.OffersRate != 0 ?
                                    <View>
                                        <CustomFoodText 
                                            heading  = {false}
                                            headingPress = {false}
                                            textStyle ={[{fontSize:(fontSizes.bodySize), color:themeColor.danger,fontFamily: fontFamilies.headingFont,textDecorationLine: 'line-through', textDecorationStyle: 'solid'}]}
                                            textData = {`${this.props.CurrencyIcon} ${this.props.contentData.price}`} />
                                        <CustomFoodText 
                                            heading  = {false}
                                            headingPress = {false}
                                            textStyle ={[{fontSize:(fontSizes.bodySize), color:themeColor.black,fontFamily: fontFamilies.headingFont}]}
                                            textData = {`${this.props.CurrencyIcon} ${(parseFloat(this.props.contentData.price) - (parseFloat(this.props.contentData.price) * (parseFloat(this.props.contentData.OffersRate)/100))).toFixed(2)}`} />
                                    </View>
                                    :
                                    <CustomFoodText 
                                        heading  = {false}
                                        headingPress = {false}
                                        textStyle ={[{fontSize:(fontSizes.bodySize), color:themeColor.black,fontFamily: fontFamilies.headingFont}]}
                                        textData = {`${this.props.CurrencyIcon} ${this.props.contentData.price}`} />
                                }
                                
                            </View>
                            {
                                (this.props.contentData.OffersRate != 0) ?
                                <View style={{flex:1,alignItems:'center'}}>
                                    <View style={[{backgroundColor : themeColor.primary,color:'#fff',justifyContent:'center', paddingHorizontal:width * 0.015,paddingVertical: (width * 0.015) * .7, borderRadius:fontSizes.containerSpace/3}]}>
                                        <CustomFoodText 
                                            heading  = {false}
                                            headingPress = {false}
                                            textStyle ={[{fontSize:(fontSizes.bodySize * .6), color:themeColor.white,fontFamily: fontFamilies.headingFont}]}
                                            textData = {`${this.props.contentData.OffersRate}% OFF`} />
                                    </View>
                                </View>
                                :
                                null
                            }
                        </View>
                    </View>

                    
                    <View style={{width:width * 0.4}}>
                    <View style={{width:(width * .230),justifyContent:'center', alignItems:'center',backgroundColor: '#FFF', borderRadius:4, paddingHorizontal:(width * .025), height:(width * .08), marginTop:0, zIndex: 100,}}>
                            <View style={{flexDirection:'row'}}>
                                <View style={{flex:1.5,justifyContent:'center', alignItems:'flex-start'}}>
                                    <TouchableOpacity onPress={()=> this.props.modaldetailsdecrementVal(this.props.contentData)}>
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
                                        textData = {parseInt(this.props.contentData.count)} />
                                </View>
                                <View style={{flex:1.5,justifyContent:'center',alignItems:'flex-end'}}>
                                    <TouchableOpacity onPress={()=> this.props.modaldetailsincrementVal(this.props.contentData)}>
                                        <CustomIcon
                                            iconsName = {'plus-circle'}
                                            colorIcon = {themeColor.black}
                                            iconSize  = {(fontSizes.iconSize * .85)}
                                            iconType  = 'font_icon' />
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                        <View style={{position:'absolute',width:(width * .230),backgroundColor: 'rgba(0,0,0,.1)',height:(width * .08), borderRadius:4,top:1, left:1.8}} />
                    </View>
                </View>

                <View style={{marginTop:fontSizes.containerSpace, width:width - (fontSizes.containerSpace * 2)}}>
                    <CustomFoodText 
                        heading  = {false}
                        headingPress = {false}
                        textStyle ={[{fontSize:(fontSizes.bodySize), color:themeColor.black,fontFamily: fontFamilies.paraFont}]}
                        textData = {this.props.contentData.Description.replace(regex, '')} />
                </View>

            </View>
        )
    }
}
