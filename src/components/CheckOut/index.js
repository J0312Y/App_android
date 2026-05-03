import React, { Component } from 'react'
import { Text, View, ScrollView, RefreshControl, Dimensions, BackHandler,ToastAndroid, Animated } from 'react-native'
import CustomHeader from '../CustomComp/customHeader'
import Spinner from 'react-native-spinkit'
import styles from '../StyleSheet'
import { connect } from 'react-redux'
import CustomFavouriteList from '../CustomComp/customFavouriteList'
import {changeshowCoupnCodeStatus,coupnChange,ApplyCoupnFunc,onchangeTableNum,onchangeNote,_handleTimePicked,_hideDateTimePicker,toggle_datePicker,setDatePickerVal,checkTableValid,resetAllData,toggleShipAnother,onChangeChkTxt,setProfileDataOnCheckout,setSelectedTimeCustom,startToastActivity,hideDateTimePickerReqBho} from '../../redux'
import TimeModalBox from '../CustomComp/TimeModalBox'
import Modal from 'react-native-modalbox';
import DateTimePicker from '@react-native-community/datetimepicker';
import ApplycoupnCode from './ApplycoupnCode'
import CheckOutInput from './CheckOutInput'
import {config_app,width, height,fontFamilies,themeColor,fontSizes} from '../__config'
import CustomProceedBtn from '../CustomComp/customProceedBtn'
// import Toast, {DURATION} from 'react-native-easy-toast'
import Toast from 'react-native-simple-toast';
import moment from 'moment'
import CustomToastComp from '../CustomComp/CustomToastComp';
import { Platform } from 'react-native'
import { TouchableOpacity } from 'react-native'
import CustomFoodText from '../CustomComp/customSingleItem/CustomFoodText';

class CheckOut extends Component {
    state = {
        showPickerDate : false,
        show:false,
        mode:'time',
        value:new Date(),
        selectedTimeP : '',
        selectedDateP : new Date(),
        event : ''
    }
    componentDidMount = () =>{
        this.props.setProfileDataOnCheckout(this.props.login.userProfile)
    }

    _pressCheckOut = () =>{
        if(this.props.cart.check_box.shiptype == 3){
            this.props.navigation.navigate('PayMethode')
            this.props.resetAllData()
        }else{
            if(this.props.cart.check_box.shiptype == 2){
                if(this.props.checkout.time == '' || this.props.checkout.date == ''){
                    if(this.props.checkout.time == ''){
                        this.props.startToastActivity(`please Select Time`, '2')
                    }else{
                        this.props.startToastActivity(`please Select Date`, '2')
                    }
                }else{
                    this.props.navigation.navigate('PayMethode')
                    this.props.resetAllData()
                }
            }else{
                if(this.props.checkout.time == '' || this.props.checkout.date == '' || this.props.checkout.people_numb == ''){
                    if(this.props.checkout.time == ''){
                        this.props.startToastActivity(`please Select Time`, '2')
                    }else if(this.props.checkout.people_numb == ''){
                        this.props.startToastActivity(`Please Fill How many people`, '2')
                    }else{
                        this.props.startToastActivity(`please Select Date`, '2')
                    }
                }else{
                    this.props.navigation.navigate('PayMethode')
                    this.props.resetAllData()
                }
            }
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
                    leftPress     = {() => {
                        this.props.navigation.goBack()
                        this.props.resetAllData()
                    }}
                    middleShow    = {true}
                    middleText    = {'Checkout'}
                    rightOneShow  = {false}
                    rightOneIcon  = 'search'
                    rightOnePress = {()=> this.props.toggleSearch(true)}
                    rightTwoShow  = {false}
                    rightTwoIcon  = 'cart'
                    rightTwoPress = {()=> {
                        this.props.navigation.navigate('MyCart')
                    }} />
                <ScrollView showsVerticalScrollIndicator={false} refreshControl={<RefreshControl refreshing={false} onRefresh={this._onRefresh} />}>
                    {
                        this.props.checkout.isLoader ?
                        <View style={{width:width, height:height-70, justifyContent:'center', alignItems:'center'}}>
                            <Spinner
                                size={this.props.theme.spinSize}
                                type={this.props.theme.spinType[1]}
                                color={this.props.theme.spinColor} />
                        </View>
                        :
                        <View style={{paddingBottom:fontSizes.containerSpace * 3}}>
                            <ApplycoupnCode
                                couponCode  ={ this.props.checkout.couponCode}
                                coupnChange  ={ code => this.props.coupnChange(code)}
                                CurrencyIcon={this.props.food.CurrencyIcon}
                                showCoupnCode={this.props.checkout.showCoupnCode}
                                grand_total = { this.props.checkout.grand_total}
                                couponAmount = { this.props.checkout.couponAmount}
                                ApplyCoupnFunc = { () => {
                                    //console.warn(this.props.checkout.couponCode.code)
                                    this.props.ApplyCoupnFunc(this.props.checkout.couponCode.code)
                                }}
                                changeshowCoupnCode ={() => this.props.changeshowCoupnCodeStatus()} />

                            <CheckOutInput
                                showTimePickerCustom = {() => {
                                    // this.refs.modal6.open();
                                    this.setState({show : true})
                                }}
                                toggle_datePicker = { val => this.props.toggle_datePicker(val)}
                                _handleTimePicked = {date => this.props._handleTimePicked(date)}
                                _hideDateTimePicker = {val => this.props._hideDateTimePicker(val)}
                                delevaryMethode = {this.props.cart.check_box}
                                onchangeTableNum = {numb => this.props.onchangeTableNum(numb)}
                                onchangeNote = {note => this.props.onchangeNote(note)}
                                toggleShipAnother = {() => this.props.toggleShipAnother()}
                                onChangeChkTxt = {(text, prefix) => this.props.onChangeChkTxt(text, prefix)}
                                checkoutData ={this.props.checkout} />

                            {/* {
                                this.props.checkout.validateTable ? */}
                                <CustomProceedBtn
                                    confirmBookingOne = {() => this._pressCheckOut()}
                                    isActivityLoading = {this.props.checkout.isActivityLoading}
                                    buttonText = 'Payment' />
                                {/* :
                                <CustomProceedBtn
                                    confirmBookingOne = {() => this.props.checkTableValid(this.props.checkout.tableNumb)}
                                    isActivityLoading = {this.props.checkout.isActivityLoading}
                                    buttonText = 'Check Valid Table' />
                            } */}
                        </View>
                    }
                </ScrollView>
                {
                    this.props.checkout.show && Platform.OS == 'android' &&
                    <DateTimePicker
                    testID="dateTimePicker"
                    value={this.props.checkout.newDate}
                    minimumDate={Date.parse(new Date())}
                    mode={this.props.checkout.mode}
                    display={Platform.OS == 'android' ? "default" : 'spinner'}
                    onChange={(event, date) => this.props.setDatePickerVal(event, date)} />
                }
                {
                    this.props.checkout.show && Platform.OS == 'ios' ?
                    <>
                        <View style={{width: '100%', alignItems:'flex-end', paddingRight: fontSizes.bodySize * 1.3,paddingVertical: fontSizes.smallFOnt* 1.2, backgroundColor: 'lightgray',}}>
                            <View style={{ flexDirection:'row'}}>
                                <View style={{paddingRight: fontSizes.bodySize * 1.3}}>
                                    <TouchableOpacity onPress={()=> this.props.hideDateTimePickerReqBho(false)}>
                                        <CustomFoodText
                                            heading  = {false}
                                            headingPress = {false}
                                            textStyle ={styles.grandTotalApplyV11}
                                            textData = {`Cancel`} />
                                    </TouchableOpacity>
                                </View>
                                <View>
                                    <TouchableOpacity onPress={() => {
                                        // onChangeDtaek2('event', requisition.iosDateTime, requisition.iosDateOpt,requisition)
                                        // setTimeout(() => {
                                        //     this.setState({...this.state,dateOption : ''})
                                        // }, 200);
                                        // onDtaekiOSReset()
                                        this.props.setDatePickerVal(this.state.event, this.state.selectedDateP)
                                        this.props.hideDateTimePickerReqBho(false)
                                    }} >
                                        <CustomFoodText
                                            heading  = {false}
                                            headingPress = {false}
                                            textStyle ={styles.grandTotalApplyV11}
                                            textData = {`Done`} />
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                        <DateTimePicker
                            testID="dateTimePicker"
                            value={this.state.selectedDateP}
                            minimumDate={Date.parse(new Date())}
                            mode={this.props.checkout.mode}
                            display={Platform.OS == 'android' ? "default" : 'spinner'}
                            onChange={(event, date) => this.setState({selectedDateP : date,event : event})} />
                    </>
                    :
                    null
                }
                {this.state.show && Platform.OS == 'ios'  ?  (
                    <>
                    <View style={{width: '100%', alignItems:'flex-end', paddingRight: fontSizes.bodySize * 1.3,paddingVertical: fontSizes.smallFOnt* 1.2, backgroundColor: 'lightgray',}}>
                        <View style={{ flexDirection:'row'}}>
                            <View style={{paddingRight: fontSizes.bodySize * 1.3}}>
                                <TouchableOpacity onPress={()=> this.setState({show: false})}>
                                    <CustomFoodText
                                        heading  = {false}
                                        headingPress = {false}
                                        textStyle ={styles.grandTotalApplyV11}
                                        textData = {`Cancel`} />
                                </TouchableOpacity>
                            </View>
                            <View>
                                <TouchableOpacity onPress={() => {
                                    let selectedEndDate = `${moment(this.state.selectedTimeP).format('HH:mm')}`
                                    this.props.setSelectedTimeCustom(selectedEndDate)
                                    this.setState({show: false})
                                }} >
                                    <CustomFoodText
                                        heading  = {false}
                                        headingPress = {false}
                                        textStyle ={styles.grandTotalApplyV11}
                                        textData = {`Done`} />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                    <DateTimePicker
                    testID="dateTimePicker"
                    value={this.state.selectedTimeP == '' ? new Date() : this.state.selectedTimeP}
                    mode={this.state.mode}
                    minuteInterval={30}
                    is24Hour={true}
                    display={Platform.OS == 'android' ? "default" : 'spinner'}
                    onChange={(e, selectedDate)=>{
                        this.setState({selectedTimeP : selectedDate})
                    }}
                    /></>
                ) : null}
                {this.state.show && Platform.OS == 'android' && (
                    <DateTimePicker
                    testID="dateTimePicker"
                    value={this.state.value}
                    mode={this.state.mode}
                    minuteInterval={30}
                    is24Hour={true}
                    display={Platform.OS == 'android' ? "default" : 'spinner'}
                    onChange={(e, selectedDate)=>{
                        this.setState({show: false})
                        if(e.type == 'dismissed'){
                            ToastAndroid.showWithGravityAndOffset('Cancel time picker',ToastAndroid.LONG,ToastAndroid.BOTTOM,25,50 )
                            
                        }else{
                            let selectedEndDate = `${moment(selectedDate).format('HH:mm')}`
                            this.props.setSelectedTimeCustom(selectedEndDate)
                            
                        }

                    }}
                    />
                )}
                {
                    <Modal
                        style={[styles.modal, styles.modal_time]}
                        position={'bottom'}
                        ref={'modal6'}
                        swipeArea={20}>
                        <TimeModalBox
                            setCustomTime={selectedTime => {
                                this.props.setSelectedTimeCustom(selectedTime)
                                this.refs.modal6.close();
                            }} />
                    </Modal>
                }
                {
                    this.props.checkout.customToast ?
                    <View style={{flex:1, position : 'absolute', bottom: 45,alignItems:'center', width:width}}>
                        <View style={{borderRadius:30,paddingHorizontal:25, paddingVertical:10,backgroundColor: '#ff3333',}}>
                            <Text style={{color:'#FFF', fontSize:16}}>{this.props.checkout.Toastmessage}</Text>
                        </View>
                    </View>
                    :
                    null
                }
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
        favourite : state.favourite,
        offer     : state.offer,
        food      : state.food,
        theme     : state.theme,
        modalItem : state.modalItem,
        checkout  : state.checkout,
        cart      : state.cart,
        login : state.login,
        toastModal : state.toastModal
    }
}

const mapDispatchToProps = dispatch => {
    return {
        changeshowCoupnCodeStatus   : ()              => dispatch(changeshowCoupnCodeStatus()),
        hideDateTimePickerReqBho    : bool            => dispatch(hideDateTimePickerReqBho(bool)),
        resetAllData                : ()              => dispatch(resetAllData()),
        toggleShipAnother           : ()              => dispatch(toggleShipAnother()),
        ApplyCoupnFunc              : code            => dispatch(ApplyCoupnFunc(code)),
        setSelectedTimeCustom       : time            => dispatch(setSelectedTimeCustom(time)),
        setProfileDataOnCheckout    : profile         => dispatch(setProfileDataOnCheckout(profile)),
        coupnChange                 : code            => dispatch(coupnChange(code)),
        onchangeTableNum            : t_num           => dispatch(onchangeTableNum(t_num)),
        onchangeNote                : note            => dispatch(onchangeNote(note)),
        _handleTimePicked           : time            => dispatch(_handleTimePicked(time)),
        _hideDateTimePicker         : val             => dispatch(_hideDateTimePicker(val)),
        toggle_datePicker           : val             => dispatch(toggle_datePicker(val)),
        checkTableValid             : val             => dispatch(checkTableValid(val)),
        setDatePickerVal            : (event, date)   => dispatch(setDatePickerVal(event, date)),
        onChangeChkTxt              : (text, prefix)  => dispatch(onChangeChkTxt(text, prefix)),
        startToastActivity          : (value,color)   => dispatch(startToastActivity(value,color)),
    }
}

export default connect(mapStateToProps,mapDispatchToProps)(CheckOut)
