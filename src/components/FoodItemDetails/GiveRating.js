import React, { Component } from 'react'
import { Text, View,TouchableOpacity,TextInput, Dimensions, ActivityIndicator } from 'react-native'
import styles from '../StyleSheet'
import FAIcon from 'react-native-vector-icons/FontAwesome' 
import {config_app,width, height,fontFamilies,themeColor,fontSizes} from '../__config'
import MatComIcon from 'react-native-vector-icons/MaterialCommunityIcons'
import CustomProceedBtn from '../CustomComp/customProceedBtn'
import CustomFoodText from '../CustomComp/customSingleItem/CustomFoodText'
import CustomIcon from '../CustomComp/customSingleItem/CustomIcon'

export default class GiveRating extends Component {
    render() {
        return (
            <View>
                <CustomFoodText
                    heading  = {false}
                    headingPress = {false}
                    textStyle ={[{fontSize:(fontSizes.bodySize), color:themeColor.black,fontFamily: fontFamilies.headingFont, marginTop:fontSizes.containerSpace,marginBottom:fontSizes.containerSpace/2}]}
                    textData = {`Rate It :`} />
                <View style={{flexDirection:'row'}}>
                    <View>
                        <TouchableOpacity onPress={()=> this.props.onpressStar(1.0)}>
                            <FAIcon name='star' color={this.props.stars > 0 ?themeColor.primary :'#e3e3e3'} size={width < 390 ? 18 : 24} />
                        </TouchableOpacity>
                    </View>
                    <View>
                    <TouchableOpacity onPress={()=> this.props.onpressStar(2.0)}>
                            <FAIcon name='star' color={this.props.stars > 1 ?themeColor.primary :'#e3e3e3'} size={width < 390 ? 18 : 24} />
                        </TouchableOpacity>
                    </View>
                    <View>
                    <TouchableOpacity onPress={()=> this.props.onpressStar(3.0)}>
                            <FAIcon name='star' color={this.props.stars > 2 ?themeColor.primary :'#e3e3e3'} size={width < 390 ? 18 : 24} />
                        </TouchableOpacity>
                    </View>
                    <View>
                    <TouchableOpacity onPress={()=> this.props.onpressStar(4.0)}>
                            <FAIcon name='star' color={this.props.stars > 3 ?themeColor.primary :'#e3e3e3'} size={width < 390 ? 18 : 24} />
                        </TouchableOpacity>
                    </View>
                    <View>
                    <TouchableOpacity onPress={()=> this.props.onpressStar(5.0)}>
                            <FAIcon name='star' color={this.props.stars > 4 ?themeColor.primary :'#e3e3e3'} size={width < 390 ? 18 : 24} />
                        </TouchableOpacity>
                    </View>
                </View>
                <CustomFoodText
                    heading  = {false}
                    headingPress = {false}
                    textStyle ={[{fontSize:(fontSizes.bodySize), color:themeColor.black,fontFamily: fontFamilies.headingFont, marginTop:fontSizes.containerSpace,marginBottom:fontSizes.containerSpace/2}]}
                    textData = {`Review :`} />
                <View style={{  flexDirection:'row',paddingHorizontal:10,borderRadius:5,marginBottom:fontSizes.containerSpace,paddingVertical:3,width:'100%', backgroundColor:themeColor.white}}> 
                    <View style={{ flex:1 }} >
                        <TextInput 
                            style={{height:width * 0.110, fontSize:fontSizes.bodySize * .9}}
                            value={this.props.review}
                            onChangeText={text =>this.props.changeReview(text)}
                            placeholder="Please write your review"
                            placeholderTextColor="#D1D1D1"
                        />
                    </View>
                </View>
                <View style={{ flex:1, marginBottom:15}}>
                    {
                        this.props.isReviewBtn == true ? 
                        <View style={{ flexDirection:'row',borderRadius:fontSizes.containerSpace/2,alignItems:'center',justifyContent:'center',paddingHorizontal:fontSizes.containerSpace,paddingVertical:fontSizes.containerSpace, backgroundColor: themeColor.primary, }}>
                            <View>
                                <CustomFoodText
                                    heading  = {false}
                                    headingPress = {false}
                                    textStyle ={[{fontSize:(fontSizes.bodySize), color:themeColor.white,fontFamily: fontFamilies.headingFont}]}
                                    textData = {`Submit Review`} />
                            </View>
                        <View>
                            <ActivityIndicator style={{marginLeft:fontSizes.containerSpace * 1.5}} size='small' color="#FFFFFF" /> 
                        </View>
                        </View>
                        :
                        <TouchableOpacity onPress={ ()=>this.props._submitReview()}>
                            <View style={{ flexDirection:'row',borderRadius:fontSizes.containerSpace/2,alignItems:'center',justifyContent:'center',paddingHorizontal:fontSizes.containerSpace,paddingVertical:fontSizes.containerSpace,backgroundColor: themeColor.primary, }}>
                                <View>
                                    <CustomFoodText
                                        heading  = {false}
                                        headingPress = {false}
                                        textStyle ={[{fontSize:(fontSizes.bodySize), color:themeColor.white,fontFamily: fontFamilies.headingFont}]}
                                        textData = {`Submit Review`} />
                                </View>
                            <View style={{marginLeft:fontSizes.containerSpace * 1.5}}>
                                <CustomIcon
                                    iconsName = {'chevron-double-right'}
                                    colorIcon = {themeColor.white}
                                    iconSize  = {fontSizes.iconSize}
                                    iconType  = 'mat_com' />
                            </View>
                            </View>
                        </TouchableOpacity>
                        }
                </View>
            </View>
        )
    }
}
