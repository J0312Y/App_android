import React, { Component } from 'react'
import { Text, View,Image, Dimensions } from 'react-native'
import styles from '../StyleSheet';
import {config_app,width, height,fontFamilies,themeColor,fontSizes} from '../__config'
import CustomFoodText from './customSingleItem/CustomFoodText';


export default class CustomSliderLower extends Component {
    render() {
        return (
            <View style={{width:width, height: (height / 3.15)}}>
                <Image
                    source={{uri:this.props.dataSlider[0].sliderimage}}
                    style={{ width:'100%',height:'100%',resizeMode:'cover' }} />
                    
                <View style={{ backgroundColor:'rgba(0,0,0,.5)',  width:'100%',height:'100%',position:'absolute',   justifyContent:'center',alignItems:'center', }}>
                    <CustomFoodText 
                        heading  = {true}
                        headingPress = {false}
                        itemData = {null}
                        textStyle ={[styles.sideDrawerMenuTexts,{fontSize:(fontSizes.headingSize * .90), color:themeColor.white,fontFamily: fontFamilies.menuFont, }]}
                        textData = {this.props.dataSlider[0].title} />
                    <CustomFoodText 
                        heading  = {true}
                        headingPress = {false}
                        itemData = {null}
                        textStyle ={[styles.sideDrawerMenuTexts,{fontSize:(fontSizes.headingSize * .65), color:themeColor.white,fontFamily: fontFamilies.paraFont,textTransform:'capitalize' }]}
                        textData = {this.props.dataSlider[0].subtitle} />
                </View>
            </View>
        )
    }
}
