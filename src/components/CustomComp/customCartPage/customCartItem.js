import React, { Component } from 'react'
import { Text, View,FlatList, TouchableOpacity, Image,Dimensions } from 'react-native'
import styles from '../../StyleSheet'
import FontIcon from 'react-native-vector-icons/FontAwesome'
import MatIcon from 'react-native-vector-icons/MaterialCommunityIcons'
import {config_app,width, height,fontFamilies,themeColor,fontSizes} from '../../__config'
import CustomFoodText from '../customSingleItem/CustomFoodText'
import CustomIcon from '../customSingleItem/CustomIcon'

const ICON_WIDTH_SIZE = (fontSizes.iconSize * 1.9)

export default class CustomCartItem extends Component {
    _AddonsItemsRe = (data,keyIndex) => {
        if(data.addons == 0){
        }else{
            return data.addonsinfo.map((addon, i)=>{
                return <View key={`TTadons${addon.addonsid}-i${i}`} style={styles.addonsCon}>
                            
                <View style={{flex:2, paddingLeft:5,justifyContent:'center'}}>
                    <CustomFoodText
                        heading  = {false}
                        headingPress = {false}
                        textStyle ={[{fontSize:(fontSizes.bodySize * .85), color:themeColor.black,fontFamily: fontFamilies.headingFont}]}
                        textData = {`${addon.add_on_name} (${this.props.CurrencyIcon} ${addon.addonsprice})`} />
                </View>
                
                <View style={{flex:2, justifyContent:'center', alignItems:'center', marginVertical:fontSizes.containerSpace/2}}>
                    <View>
                        <View style={{width:(width * .230),justifyContent:'center', alignItems:'center',backgroundColor: '#FFF', borderRadius:4, paddingHorizontal:(width * .02), height:(width * .08), marginTop:0, zIndex: 100,}}>
                            <View style={{flexDirection:'row'}}>
                                <View style={{flex:1.5,justifyContent:'center', alignItems:'flex-start'}}>
                                    <TouchableOpacity onPress={()=> this.props.decrementAddon(i,keyIndex)}>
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
                                        textData = {parseInt(addon.count)} />
                                </View>
                                <View style={{flex:1.5,justifyContent:'center',alignItems:'flex-end'}}>
                                    <TouchableOpacity onPress={()=> this.props.incrementAddon(i,keyIndex)}>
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
                <View style={{flex:1, justifyContent:'center'}}>
                    <CustomFoodText
                        heading  = {false}
                        headingPress = {false}
                        textStyle ={[{fontSize:(fontSizes.bodySize * .85), color:themeColor.black,fontFamily: fontFamilies.headingFont}]}
                        textData = {`${this.props.CurrencyIcon} ${parseFloat(addon.total).toFixed(2)}`} />
                </View>
            </View>
            })
        }
    }

    renderItem = item =>{
        const data = item.item
        const index = item.index

        return  <View style={styles.cartsingle}>
                    <View style={{flex:1, flexDirection:'row'}}>
                        <View style={{flex:1.5}}>
                            <Image
                                style={[styles.MyCartrenImage]}
                                source={
                                    data.ProductImage.includes('assets') || data.ProductImage.includes('images') ?
                                    {uri: data.ProductImage}
                                    :
                                    require('../../../assets/images/restaurant.png')
                                }
                            />
                        </View>
                        <View style={{flex:6, paddingLeft:fontSizes.containerSpace}}>
                            <View style={{flexDirection:'row'}}>
                                <View style={{ flex:7,alignItems:'flex-start'  }}>
                                    <CustomFoodText
                                        heading  = {false}
                                        headingPress = {false}
                                        textStyle ={[{fontSize:(fontSizes.bodySize), color:themeColor.black,fontFamily: fontFamilies.headingFont}]}
                                        textData = {`${data.ProductName} ( ${this.props.CurrencyIcon} ${data.price} )`} />
                                    <CustomFoodText
                                        heading  = {false}
                                        headingPress = {false}
                                        textStyle ={[{fontSize:(fontSizes.bodySize), color:themeColor.primary,fontFamily: fontFamilies.paraFont}]}
                                        textData = {`${data.variantName == '' ? 'N/A' : data.variantName}`} />
                                </View>
                                <View style={{ flex:1,alignItems:'flex-end' }}>
                                    <View style={{zIndex:100}}>
                                        <TouchableOpacity 
                                            activeOpacity={0.8}
                                            onPress={()=> this.props.removeCartItem(data)}>
                                            <View style={[styles.favIcon,{backgroundColor: themeColor.white,width:ICON_WIDTH_SIZE, height:ICON_WIDTH_SIZE, justifyContent:'center', alignItems:'center',borderRadius : ICON_WIDTH_SIZE/2}]}>
                                                
                                                <CustomIcon
                                                    iconsName = {'trash-2'}
                                                    colorIcon = {themeColor.danger}
                                                    iconSize  = {fontSizes.iconSize}
                                                    iconType  = 'feather' />
                                            </View>
                                        </TouchableOpacity>
                                    </View>
                                    <View style={[styles.favIcon,{backgroundColor: 'rgba(0,0,0,.30)',width:ICON_WIDTH_SIZE, height:ICON_WIDTH_SIZE, justifyContent:'center', alignItems:'center',borderRadius : ICON_WIDTH_SIZE/2, position:'absolute',top:1.3, right:-1.3}]} />
                                </View>
                            </View>
                            
                            <View style={{flexDirection:'row', justifyContent:'space-between', marginBottom:fontSizes.containerSpace}}>
                                <View style={{justifyContent:'center', alignItems:'center'}}>
                                    <View>
                                        <View style={{width:(width * .260),justifyContent:'center', alignItems:'center',backgroundColor: '#FFF', borderRadius:4, paddingHorizontal:(width * .025), height:(width * .08), marginTop:0, zIndex: 100,}}>
                                            <View style={{flexDirection:'row'}}>
                                                <View style={{flex:1.5,justifyContent:'center', alignItems:'flex-start'}}>
                                                    <TouchableOpacity onPress={()=> this.props.decrementVal(index)}>
                                                        <CustomIcon
                                                            iconsName = {'minus-circle'}
                                                            colorIcon = {themeColor.black}
                                                            iconSize  = {(fontSizes.iconSize)}
                                                            iconType  = 'font_icon' />
                                                    </TouchableOpacity>
                                                </View>
                                                <View style={{flex:2,justifyContent:'center', alignItems:'center'}}>
                                                    <CustomFoodText 
                                                        heading  = {true}
                                                        headingPress = {false}
                                                        textStyle ={[{fontSize:(fontSizes.bodySize ), color:themeColor.primary,fontFamily: fontFamilies.headingFont}]}
                                                        textData = {parseInt(data.count)} />
                                                </View>
                                                <View style={{flex:1.5,justifyContent:'center',alignItems:'flex-end'}}>
                                                    <TouchableOpacity onPress={()=> this.props.incrementVal(index)}>
                                                        <CustomIcon
                                                            iconsName = {'plus-circle'}
                                                            colorIcon = {themeColor.black}
                                                            iconSize  = {(fontSizes.iconSize)}
                                                            iconType  = 'font_icon' />
                                                    </TouchableOpacity>
                                                </View>
                                            </View>
                                        </View>
                                        <View style={{position:'absolute',width:(width * .260),backgroundColor: 'rgba(0,0,0,.1)',height:(width * .08), borderRadius:4,top:1, left:1.8}} />
                                    </View>
                                </View>
                                <View style={{justifyContent:'center', alignItems:'center'}}>
                                    <CustomFoodText
                                        heading  = {false}
                                        headingPress = {false}
                                        textStyle ={[{fontSize:(fontSizes.bodySize), color:themeColor.black,fontFamily: fontFamilies.headingFont}]}
                                        textData = {`${this.props.CurrencyIcon} ${parseFloat(data.total).toFixed(2)}`} />
                                </View>
                            </View>
                        </View>
                    </View>
                    {
                        data.itemnote == '' ?
                        <View style={{flex:1, alignItems:'flex-end', marginVertical:fontSizes.containerSpace}}>
                            <TouchableOpacity onPress={()=> this.props.PopupModelNotes('',index)}>
                                <View style={{backgroundColor: themeColor.primary,paddingHorizontal:fontSizes.containerSpace,paddingVertical:fontSizes.containerSpace/1.5,borderRadius:fontSizes.containerSpace/2,flexDirection:'row'}}>
                                    <CustomIcon
                                        iconsName = {'plus'}
                                        colorIcon = {themeColor.white}
                                        iconSize  = {(fontSizes.iconSize * .85)}
                                        iconType  = 'mat_com' />
                                    <CustomFoodText
                                        heading  = {false}
                                        headingPress = {false}
                                        textStyle ={[{fontSize:(fontSizes.bodySize * .85), color:themeColor.white,fontFamily: fontFamilies.paraFont,marginLeft: fontSizes.containerSpace/2}]}
                                        textData = {`Add Note`} />
                                </View>
                            </TouchableOpacity>
                        </View>
                        :
                        <View style={{flexDirection:'row',flex:1}}>
                            <View style={{flex:4, justifyContent:'center', paddingRight:fontSizes.containerSpace}}>
                                <CustomFoodText
                                    heading  = {false}
                                    headingPress = {false}
                                    textStyle ={[{fontSize:(fontSizes.bodySize * .75), color:themeColor.black,fontFamily: fontFamilies.paraFont,marginLeft: fontSizes.containerSpace/2}]}
                                    textData = {`Notes : ${data.itemnote}`} />
                            </View>
                            <View style={{flex:2, alignItems:'flex-end', marginVertical:fontSizes.containerSpace,}}>
                                <TouchableOpacity onPress={()=> this.props.PopupModelNotes(data.itemnote, index)}>
                                    <View style={{backgroundColor: themeColor.primary,paddingHorizontal:fontSizes.containerSpace,paddingVertical:fontSizes.containerSpace/1.5,borderRadius:fontSizes.containerSpace/2,flexDirection:'row'}}>
                                        <CustomIcon
                                            iconsName = {'note-text'}
                                            colorIcon = {themeColor.white}
                                            iconSize  = {(fontSizes.iconSize * .85)}
                                            iconType  = 'mat_com' />
                                        <CustomFoodText
                                            heading  = {false}
                                            headingPress = {false}
                                            textStyle ={[{fontSize:(fontSizes.bodySize * .85), color:themeColor.white,fontFamily: fontFamilies.paraFont,marginLeft: fontSizes.containerSpace/2}]}
                                            textData = {`Edit Note`} />
                                    </View>
                                </TouchableOpacity>
                            </View>
                        </View>
                    }
                    
                        {this._AddonsItemsRe(data,index)}
                </View>
    }
    render() {
        return (
            <View style={{paddingBottom:fontSizes.containerSpace * 1.5,paddingTop:fontSizes.containerSpace}}>
                <FlatList
                    showsVerticalScrollIndicator={false}
                    data={this.props.data}
                    renderItem={(item) => this.renderItem(item)}
                    keyExtractor={(item, index) => index.toString()} />
            </View>
        )
    }
}
