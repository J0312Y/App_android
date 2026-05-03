import React, { Component } from 'react'
import { Text, View } from 'react-native'
import styles from '../StyleSheet'
import {width, themeColor, fontSizes, fontFamilies, height} from '../__config'
import CustomFoodText from './customSingleItem/CustomFoodText'

export default class CustomToastComp extends Component {
    render() {
        // console.warn(this.props.bgColor)
        return (
            <View style={{width, height: 80, position:'absolute', bottom:height * 0.0225, alignItems:'center', zIndex:9999}}>
                <View style={{backgroundColor:this.props.bgColor == '1' ? themeColor.primaryToast : themeColor.dangerToast,width:width * .8, borderRadius:25, paddingHorizontal:fontSizes.containerSpace/2}}>
                    <CustomFoodText
                        heading  = {true}
                        headingPress = {false}
                        itemData = {null}
                        textStyle ={[styles.orderLList,{fontSize:(fontSizes.headingSize * .64), color:themeColor.white,fontFamily: fontFamilies.paraFont, }]}
                        textData = {this.props.toastText} />
                </View>
            </View>
        )
    }
}
