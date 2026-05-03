import React, { Component } from 'react'
import { Text, View, ActivityIndicator,TouchableOpacity, Dimensions } from 'react-native'
import FontIcon from 'react-native-vector-icons/FontAwesome'
import CustomFoodText from '../CustomComp/customSingleItem/CustomFoodText'
import CustomIcon from '../CustomComp/customSingleItem/CustomIcon'
import {config_app,width, height,fontFamilies,themeColor,fontSizes} from '../__config'

export default class CustomReButton extends Component {
    render() {
        return (
            <View style={{ flexDirection:'row',marginVertical:fontSizes.containerSpace }}>
                <View style={{ flex:1,}}>
                    {
                        this.props.loader == true ? 
                        <View style={{ flexDirection:'row',backgroundColor: this.props.btnColor,borderRadius:fontSizes.containerSpace/2,alignItems:'center',justifyContent:'center',height:width * 0.123 }}>
                            <View>
                                <CustomFoodText
                                    heading  = {true}
                                    headingPress = {false}
                                    textStyle ={[{fontSize:(fontSizes.bodySize), color:themeColor.white,fontFamily: fontFamilies.headingFont,marginRight:fontSizes.containerSpace}]}
                                    textData = {this.props.btnText} />
                            </View>
                            <View>
                                <ActivityIndicator size='small' color={themeColor.white} /> 
                            </View>
                        </View>
                        :
                        <TouchableOpacity onPress={ ()=> this.props._getTable()}>
                            <View style={{ flexDirection:'row',borderRadius:5,alignItems:'center',justifyContent:'center',paddingHorizontal:20,paddingVertical:10, backgroundColor: this.props.btnColor,height:width * 0.123 }}>
                                <View>
                                    <CustomFoodText
                                        heading  = {true}
                                        headingPress = {false}
                                        textStyle ={[{fontSize:(fontSizes.bodySize), color:themeColor.white,fontFamily: fontFamilies.headingFont,marginRight:fontSizes.containerSpace}]}
                                        textData = {this.props.btnText} />
                                </View>
                                <View>
                                    <CustomIcon
                                        iconsName = {this.props.rightIcon}
                                        colorIcon = {themeColor.white}
                                        iconSize  = {fontSizes.iconSize * .9}
                                        iconType  = 'font_icon' />
                                </View>
                            </View>
                        </TouchableOpacity>
                    }
                </View>
            </View>
        )
    }
}
