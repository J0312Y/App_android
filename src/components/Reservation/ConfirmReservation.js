import React, { Component } from 'react'
import { Text, View, ScrollView, Dimensions, TextInput, TouchableOpacity } from 'react-native'
import styles from '../StyleSheet'
import CustomHeader from '../CustomComp/customHeader'
import {config_app,width, height,fontFamilies,themeColor,fontSizes} from '../__config'
import { connect } from 'react-redux'
import {onChangeReserveText, _hideDateTimePicker3, _handleTimePicked3,reSetAllReserationData,setConfirmLoaderToggle,startToastActivity} from '../../redux'
import TimePicker from 'react-native-modal-datetime-picker'
import CustomReButton from './CustomReButton'
import NetInfo from "@react-native-community/netinfo";
import moment from 'moment'
import CustomIcon from '../CustomComp/customSingleItem/CustomIcon'
import CustomFoodText from '../CustomComp/customSingleItem/CustomFoodText'
import CustomToastComp from '../CustomComp/CustomToastComp'

class ConfirmReservation extends Component {
    _reserveTable = () =>{
        if(this.props.reserve.time3 == '' || this.props.reserve.reserve_name == '' || this.props.reserve.reserve_email == '' || this.props.reserve.reserve_contact == ''){
            if(this.props.reserve.time3 == ''){
                this.props.startToastActivity(`Please Select End Time`, '2')
            }else{
                this.props.startToastActivity(`Reservation Failed`, '2')
            }
        }else{
            this.props.setConfirmLoaderToggle(true)
            NetInfo.fetch().then(state => {
                if(state.isConnected == true){
                    let formData = new FormData();

                    formData.append('email', this.props.reserve.reserve_email);
                    formData.append('Name', this.props.reserve.reserve_name);
                    formData.append('Phone', this.props.reserve.reserve_contact);
                    formData.append('Tableid', this.props.reserve.selectedTableid);
                    formData.append('endtime', this.props.reserve.time3);
                    formData.append('person', this.props.reserve.reservePerson);
                    formData.append('reservedate', moment.utc(this.props.reserve.date).format('YYYY-MM-DD'));
                    formData.append('reservetime', this.props.reserve.time);
                    formData.append('message', this.props.reserve.reserve_message);
                    formData.append('customer_id', this.props.login.userProfile.customer_id);

                    fetch(`${config_app.base_url}/booking`, {
                        method: 'POST',
                        body: formData
                    })
                    .then(response => response.json())
                    .catch(error => console.error('Error:', error))
                    .then(res => {
                        this.props.setConfirmLoaderToggle(false)
                        if(res.status_code == 0){
                            this.props.startToastActivity(`Reservation Failed`, '2')
                        }else{
                            this.props.reSetAllReserationData()
                            this.props.navigation.navigate('SuccessReservation')
                        }
                    })
                }else{
                    this.props.setConfirmLoaderToggle(false)
                    this.props.startToastActivity(`Please Check Your Network Connection`, '2')
                }
            })
        }
    }

    render() {
        return (
            <>
            <View style={styles.statusBarStyle} />
            <View style={[styles.container,styles.marginTopForiOS]}>
                <CustomHeader
                    leftShow      = {true}
                    leftIcon      = 'arrowleft'
                    leftPress     = {() => this.props.navigation.goBack()}
                    middleShow    = {true}
                    middleText    = {'Reservation'}
                    rightOneShow  = {false}
                    rightOneIcon  = 'search'
                    rightOnePress = {()=> this.props.toggleSearch(true)}
                    rightTwoShow  = {false}
                    rightTwoIcon  = 'cart'
                    rightTwoPress = {()=> {
                        this.props.navigation.navigate('MyCart')
                    }} />
                
                <ScrollView style={{ paddingVertical:width*0.04, paddingBottom:fontSizes.containerSpace*2, }} showsVerticalScrollIndicator={false}>
                    <View style={{alignItems:'center'}}>
                        <View style={{paddingHorizontal:fontSizes.containerSpace,borderRadius:fontSizes.containerSpace/2,marginBottom:fontSizes.containerSpace,borderColor:'#E3E3E3',borderWidth:.85,width:(width -(fontSizes.containerSpace *2)),backgroundColor: '#FFF',}}> 
                            <TextInput 
                                style={{height:width * 0.123,fontSize:fontSizes.bodySize * .80,fontFamily:fontFamilies.paraFont,color:'#2C2C2C',marginRight:fontSizes.containerSpace * 2}}
                                autoCorrect={false}
                                autoCapitalize='none'
                                value={this.props.reserve.reserve_name}
                                onChangeText={(text)=>this.props.onChangeReserveText(text,'reserve_name')}
                                placeholder="Enter Your Name*"
                                placeholderTextColor="#E3E3E3" />

                            <View style={{position: 'absolute',right:fontSizes.containerSpace * 1.5, top:0, height:width * 0.123, justifyContent:'center', backgroundColor: '#FFF',}}>
                                <CustomIcon
                                    iconsName = {'user'}
                                    colorIcon = {themeColor.primary}
                                    iconSize  = {fontSizes.iconSize * .8}
                                    iconType  = 'feather' />
                            </View>
                        </View>
                        <View style={{paddingHorizontal:fontSizes.containerSpace,borderRadius:fontSizes.containerSpace/2,marginBottom:fontSizes.containerSpace,borderColor:'#E3E3E3',borderWidth:.85,width:(width -(fontSizes.containerSpace *2)),backgroundColor: '#FFF',}}> 
                            <TextInput 
                                style={{height:width * 0.123,fontSize:fontSizes.bodySize * .80,fontFamily:fontFamilies.paraFont,color:'#2C2C2C',marginRight:fontSizes.containerSpace * 2}}
                                autoCorrect={false}
                                autoCapitalize='none'
                                value={this.props.reserve.reserve_email}
                                onChangeText={(text)=>this.props.onChangeReserveText(text,'reserve_email')}
                                placeholder="Enter Your Email*"
                                placeholderTextColor="#E3E3E3" />

                            <View style={{position: 'absolute',right:fontSizes.containerSpace * 1.5, top:0, height:width * 0.123, justifyContent:'center', backgroundColor: '#FFF',}}>
                                <CustomIcon
                                    iconsName = {'envelope'}
                                    colorIcon = {themeColor.primary}
                                    iconSize  = {fontSizes.iconSize * .8}
                                    iconType  = 'sample' />
                            </View>
                        </View>
                        <View style={{paddingHorizontal:fontSizes.containerSpace,borderRadius:fontSizes.containerSpace/2,marginBottom:fontSizes.containerSpace,borderColor:'#E3E3E3',borderWidth:.85,width:(width -(fontSizes.containerSpace *2)),backgroundColor: '#FFF',}}> 
                            <TextInput 
                                style={{height:width * 0.123,fontSize:fontSizes.bodySize * .80,fontFamily:fontFamilies.paraFont,color:'#2C2C2C',marginRight:fontSizes.containerSpace * 2}}
                                autoCorrect={false}
                                autoCapitalize='none'
                                keyboardType='numeric'
                                value={this.props.reserve.reserve_contact}
                                onChangeText={(text)=>this.props.onChangeReserveText(text,'reserve_contact')}
                                placeholder="Enter Your Contact No*"
                                placeholderTextColor="#E3E3E3" />

                            <View style={{position: 'absolute',right:fontSizes.containerSpace * 1.5, top:0, height:width * 0.123, justifyContent:'center', backgroundColor: '#FFF',}}>
                                <CustomIcon
                                    iconsName = {'smartphone'}
                                    colorIcon = {themeColor.primary}
                                    iconSize  = {fontSizes.iconSize * .8}
                                    iconType  = 'feather' />
                            </View>
                        </View>
                        <View style={{paddingHorizontal:fontSizes.containerSpace,borderRadius:fontSizes.containerSpace/2,marginBottom:fontSizes.containerSpace,borderColor:'#E3E3E3',borderWidth:.85,width:(width -(fontSizes.containerSpace *2)),backgroundColor: '#FFF',}}> 
                            <TextInput 
                                style={{height:width * 0.123 * 1.7,fontSize:fontSizes.bodySize * .80,fontFamily:fontFamilies.paraFont,color:'#2C2C2C', marginRight:fontSizes.containerSpace * 2}}
                                autoCorrect={false}
                                autoCapitalize='none'
                                multiline={true}
                                numberOfLines={3}
                                textAlignVertical='top'
                                value={this.props.reserve.reserve_message}
                                onChangeText={(text)=>this.props.onChangeReserveText(text,'reserve_message')}
                                placeholder="Enter Your Message"
                                placeholderTextColor="#2C2C2C" />

                            <View style={{position: 'absolute',right:fontSizes.containerSpace * 1.5, top:0, height:width * 0.123 * 1.7, justifyContent:'center', backgroundColor: '#FFF',}}>
                                <CustomIcon
                                    iconsName = {'message-square'}
                                    colorIcon = {themeColor.primary}
                                    iconSize  = {fontSizes.iconSize * .8}
                                    iconType  = 'feather' />
                            </View>
                        </View>
                        <View style={{height:width * 0.123,width:(width -(fontSizes.containerSpace *2)), backgroundColor: themeColor.white,paddingHorizontal:fontSizes.containerSpace,borderRadius:fontSizes.containerSpace/2,marginBottom:fontSizes.containerSpace,borderColor:'#E3E3E3',borderWidth:.85}}>
                            <View style={{flexDirection:'row',marginBottom:20,alignItems:'center',height:width * 0.120}}>
                                <View style={{flex:3}}>
                                    <TouchableOpacity onPress={() =>this.props._hideDateTimePicker3(true)}>
                                        <CustomFoodText
                                            heading  = {false}
                                            headingPress = {false}
                                            itemData = {null}
                                            textStyle ={[{fontSize:(fontSizes.bodySize *.85), color:themeColor.black,fontFamily: fontFamilies.headingFont,marginRight:fontSizes.containerSpace}]}
                                            textData = {`Select End Time*`} />
                                    </TouchableOpacity>
                                </View>
                                <TimePicker
                                    isVisible={this.props.reserve.isDateTimePickerVisible3}
                                    onConfirm={date =>this.props._handleTimePicked3(date)}
                                    onCancel={() =>this.props._hideDateTimePicker3(false)}
                                    mode = {'time'}
                                    is24Hour = {true}
                                />
                                <View style={{flex:2,justifyContent:'flex-start', alignItems:'flex-end'}}>
                                    {
                                        (this.props.reserve.time3 != '') ? 
                                        <CustomFoodText
                                            heading  = {false}
                                            headingPress = {false}
                                            itemData = {null}
                                            textStyle ={[{fontSize:(fontSizes.bodySize *.85), color:themeColor.black,fontFamily: fontFamilies.headingFont,marginRight:fontSizes.containerSpace}]}
                                            textData = {`${this.props.reserve.time3}`} />
                                        :
                                        <Text></Text>
                                    }
                                </View>
                            </View>
                        </View>
                    </View>
                    <View style={{marginBottom:fontSizes.containerSpace * 3, marginHorizontal:fontSizes.containerSpace}}>
                        <CustomReButton
                            btnColor = {themeColor.primary}
                            btnText = {'Confirm Reservation'}
                            rightIcon = {'arrow-circle-right'}
                            _getTable = {() => this._reserveTable()}
                            loader = {this.props.reserve.isActivityLoading3} />
                    </View>
                </ScrollView>
                {
                    this.props.toastModal.toastLoader && this.props.toastModal.toastText != '' ?
                    <CustomToastComp
                        bgColor    = {this.props.toastModal.bgColor}
                        toastText = {this.props.toastModal.toastText} />
                    :
                    null
                }
            </View>
        
            </>
        )
    }
}

const mapStateToProps = state => {
    return {
        login     : state.login,
        reserve   : state.reserve,
        toastModal : state.toastModal
    }
}

const mapDispatchToProps = dispatch => {
    return {
        onChangeReserveText         : (text, pre)     => dispatch(onChangeReserveText(text, pre)),
        _hideDateTimePicker3        : val             => dispatch(_hideDateTimePicker3(val)),
        _handleTimePicked3          : val             => dispatch(_handleTimePicked3(val)),
        setConfirmLoaderToggle      : val             => dispatch(setConfirmLoaderToggle(val)),
        reSetAllReserationData      : ()              => dispatch(reSetAllReserationData()),
        startToastActivity  : (value,color)               => dispatch(startToastActivity(value,color)),
    }
}

export default connect(mapStateToProps,mapDispatchToProps)(ConfirmReservation)