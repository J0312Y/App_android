import moment from 'moment'
import NetInfo from "@react-native-community/netinfo";
import {config_app,width, height,fontFamilies,themeColor,fontSizes} from '../../components/__config'
import {startToastActivity} from '../index'

export const hideDateTimePickerReqBho = bool =>{
    return {
        type    : 'HIDE_CHECKOUT_TIME_BHOJON',
        payload : bool
    }
}
export const setSelectedTimeCustom = timeData =>{
    return {
        type : 'SET_CUSTOM_TAB_TIME_SELECTED',
        payload : timeData
    }
}
export const changeshowCoupnCodeStatus = () =>{
    return {
        type : 'CHANGE_SHOW_COUPN_STATUS'
    }
}
export const setProfileDataOnCheckout = profile_data =>{
    return {
        type : 'SET_DEFAULT_VALUES',
        payload : profile_data
    }
}

export const resetAllData = () =>{
    return {
        type : 'RESETDATA'
    }
}

export const validityTable = status =>{
    return {
        type : 'VALIDATE_TABLE_NUMB',
        payload : status
    }
}

export const onChangeChkTxt = (text, prefix) =>{
    return {
        type : 'ON_CHANGE_CHECKOUT_TEXTS',
        payload : text,
        payload1: prefix,
    }
}

export const toggleShipAnother = () =>{
    return {
        type : 'TOGGLE_SHIP_ANOTHER'
    }
}

export const startLoadingAct = status =>{
    return {
        type : 'START_VALIDITY_LOADER',
    }
}

export const showCustomToast = (status, message) =>{
    return {
        type : 'SHOW_CUSTOM_TOASTE',
        payload : status,
        payload1 : message
    }
}

export const coupnChange = code =>{
    return {
        type : 'CHANGE_CODE_COUPN',
        payload : code
    }
}

export const setDatePickerVal = (event, date) =>{
    return {
        type : 'SET_DATE_PICKER_VALUE',
        payload : event,
        payload1 : date
    }
}

export const toggle_datePicker = val =>{
    return {
        type : 'TOGGLE_DATE_PICKER',
        payload : val
    }
}

export const _hideDateTimePicker = val =>{
    return {
        type : 'HIDE_TIME_PICKER',
        payload : val
    }
}

export const onchangeTableNum = t_num =>{
    return {
        type : 'CHANGE_TABLE_NUMBER',
        payload : t_num
    }
}

export const onchangeNote = note =>{
    return {
        type : 'CHANGE_NOTE_DETAILS',
        payload : note
    }
}

export const setTotalValue = total =>{
    return {
        type : 'SET_TOTAL_AMOUNT',
        payload : total
    }
}

export const setHandleTime = time =>{
    return {
        type : 'SET_PICKUP_TIME',
        payload : time
    }
}

export const _handleTimePicked = date =>{
    return (dispatch) =>{
        if(date != ''){
            let tt = moment(date).format('HH:mm:ss')
            dispatch(setHandleTime(tt))
            dispatch(_hideDateTimePicker(false))
        }else{
            dispatch(setHandleTime(''))
            dispatch(_hideDateTimePicker(false))
        }
    }
}

export const couponCodeApplyAmount = amount =>{
    return {
        type : 'SET_COUPN_CODE_AMOUNT',
        payload : amount
    }
}

export const resetCoupnCode = () =>{
    return {
        type : 'RESET_COUPN_CODE_AMOUNT',
    }
}

export const ApplyCoupnFunc = code =>{
    return (dispatch) =>{
        let formData = new FormData();
        formData.append('CouponCode', code);

        fetch(`${config_app.base_url}/coupon`, {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .catch(error => console.error('Error:', error))
        .then(data => {
            if(data.status_code == 1){
                dispatch(couponCodeApplyAmount(data.data.CouponPrice))
            }else{
                const result = 0
                dispatch(couponCodeApplyAmount(result))
                dispatch(showCustomToast('true',data.message))
                setTimeout(() => {
                    dispatch(showCustomToast('false',''))
                }, 2000);
            }
        } )
    }
}

export const checkTableValid = tableId =>{
    return (dispatch) =>{
        dispatch(startLoadingAct())
        let formData = new FormData();
        formData.append('tableid', tableId);

        fetch(`${config_app.base_url}/checktable`, {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .catch(error => console.error('Error:', error))
        .then(data => {
            if(data.status_code == 1){
                dispatch(validityTable('Found'))
            }else{
                dispatch(validityTable('Not Found'))
                dispatch(showCustomToast('true',data.message))
                setTimeout(() => {
                    dispatch(showCustomToast('false',''))
                }, 2000);
            }
        } )
    }
}