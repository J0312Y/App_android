import React, { Component } from 'react'
import { Text, View,ActivityIndicator,TouchableOpacity, Dimensions } from 'react-native'
import Icon from 'react-native-vector-icons/FontAwesome'
import {fontSizes, themeColor, fontFamilies,width,height} from '../__config'

export default class CustomProceedBtn extends Component {
    render() {
        return (
            <View style={{ flex:1, marginHorizontal:15}}>
                {
                    this.props.isActivityLoading ? 
                    <View style={{ flexDirection:'row',borderRadius:0,alignItems:'center',justifyContent:'center',paddingHorizontal:20,paddingVertical:10 ,backgroundColor: themeColor.primary,borderRadius:fontSizes.containerSpace/2}}>
                    <View>
                        <Text style={{fontFamily:fontFamilies.headingFont,color:themeColor.white,fontSize:width < 390 ? 15 : 20,fontWeight:'900'}}>{this.props.buttonText}</Text>
                    </View>
                    <View>
                        <ActivityIndicator style={{marginLeft:30}} size='small' color={themeColor.white} /> 
                    </View>
                    </View>
                    :
                    <TouchableOpacity onPress={ ()=>this.props.confirmBookingOne()}>
                        <View style={{ flexDirection:'row',borderRadius:0,alignItems:'center',justifyContent:'center',paddingHorizontal:20,paddingVertical:10, backgroundColor: themeColor.primary,borderRadius:fontSizes.containerSpace/2 }}>
                        <View>
                            <Text style={{fontFamily:fontFamilies.headingFont,textTransform:'capitalize',color:themeColor.white,fontSize:width<390 ? 15 : 20,fontWeight:'900'}}>{this.props.buttonText}</Text>
                        </View>
                        <View>
                            <Icon style={{ marginLeft:30,color:themeColor.white,fontSize:width < 390 ? 17 : 22 }} name="arrow-circle-right"/>
                        </View>
                        </View>
                    </TouchableOpacity>
                }
            </View>
        )
    }
}
