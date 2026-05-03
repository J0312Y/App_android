import React, { Component } from 'react'
import TimePicker from 'react-native-modal-datetime-picker'
import { Text, View, Dimensions, TouchableOpacity } from 'react-native'
import {config_app,width, height,fontFamilies,themeColor,fontSizes} from '../__config'
import moment from 'moment'
import CustomFoodText from '../CustomComp/customSingleItem/CustomFoodText'

export default class SelectReserveTime extends Component {
    render() {
        return (
            <View style={{flexDirection:'row',backgroundColor: themeColor.white,height:width * 0.125,marginVertical:fontSizes.containerSpace,paddingHorizontal:fontSizes.containerSpace, justifyContent:'center', borderRadius:fontSizes.containerSpace/2}}>
                <View style={{flex:3, justifyContent:'center'}}>
                    <TouchableOpacity onPress={() =>{
                        this.props.fixer == 'time' ?
                        this.props._hideDateTimePicker(true)
                        :
                        this.props.toggle_datePicker(true)
                    }}>
                        <CustomFoodText
                            heading  = {false}
                            headingPress = {false}
                            itemData = {null}
                            textStyle ={[{fontSize:(fontSizes.bodySize *.85), color:themeColor.black,fontFamily: fontFamilies.headingFont,marginRight:fontSizes.containerSpace}]}
                            textData = {`${this.props.leftText}`} />
                    </TouchableOpacity>
                </View>
                {
                    this.props.fixer == 'time' ?
                    <TimePicker
                        isVisible={this.props.reserve.isDateTimePickerVisible}
                        onConfirm={date => this.props._handleTimePicked(date)}
                        onCancel={() => this.props._hideDateTimePicker(false)}
                        mode = {'time'}
                        is24Hour = {true}
                    />
                    :
                    null

                }

                {
                    this.props.fixer == 'time' ?
                    <View style={{flex:2,justifyContent:'center', alignItems:'flex-end'}}>
                        {
                            (this.props.reserve.time != '') ? 
                            <CustomFoodText
                                heading  = {false}
                                headingPress = {false}
                                itemData = {null}
                                textStyle ={[{fontSize:(fontSizes.bodySize *.85), color:themeColor.black,fontFamily: fontFamilies.headingFont,marginRight:fontSizes.containerSpace}]}
                                textData = {`${this.props.reserve.time}`} />
                            :
                            <Text></Text>
                        }
                    </View>
                    :
                    <View style={{flex:2,justifyContent:'center', alignItems:'flex-end'}}>
                        {
                            (this.props.reserve.date != '') ? 
                            <CustomFoodText
                                heading  = {false}
                                headingPress = {false}
                                itemData = {null}
                                textStyle ={[{fontSize:(fontSizes.bodySize *.85), color:themeColor.black,fontFamily: fontFamilies.headingFont,marginRight:fontSizes.containerSpace}]}
                                textData = {`${moment.utc(this.props.reserve.date).format('YYYY-MM-DD')}`} />
                            :
                            <Text></Text>
                        }
                    </View>
                }
            </View>
        )
    }
}
