import moment from 'moment'
import { ToastAndroid, Platform } from "react-native";
import NetInfo from "@react-native-community/netinfo";
import {config_app,width, height,fontFamilies,themeColor,fontSizes} from '../../components/__config'
import {startToastActivity} from '../index'

export const _handleTimePicked2 = date =>{
    return (dispatch) =>{
        if(date != ''){
            let tt = moment(date).format('HH:mm:ss')
            dispatch(setHandleTime2(tt))
            dispatch(_hideDateTimePicker2(false))
        }else{
            dispatch(setHandleTime2(''))
            dispatch(_hideDateTimePicker2(false))
        }
    }
}

export const _handleTimePicked3 = date =>{
    return (dispatch) =>{
        if(date != ''){
            let tt = moment(date).format('HH:mm:ss')
            dispatch(setHandleTime3(tt))
            dispatch(_hideDateTimePicker3(false))
        }else{
            dispatch(setHandleTime3(''))
            dispatch(_hideDateTimePicker3(false))
        }
    }
}

export const setDatePickerVal1 = (event, date) =>{
    return {
        type : 'SET_DATE_PICKER_VALUE1',
        payload : event,
        payload1 : date
    }
}

export const toggle_datePicker2 = val =>{
    return {
        type : 'TOGGLE_DATE_PICKER2',
        payload : val
    }
}

export const _hideDateTimePicker2 = val =>{
    return {
        type : 'HIDE_TIME_PICKER2',
        payload : val
    }
}

export const _hideDateTimePicker3 = val =>{
    return {
        type : 'HIDE_TIME_PICKER3',
        payload : val
    }
}

export const setHandleTime2 = time =>{
    return {
        type : 'SET_PICKUP_TIME2',
        payload : time
    }
}

export const setHandleTime3 = time =>{
    return {
        type : 'SET_PICKUP_TIME3',
        payload : time
    }
}

export const incReserverPerson = () =>{
    return {
        type : 'INCREASE_RESERVATION_PERSON'
    }
}

export const decReserverPerson = () =>{
    return {
        type : 'DECREASE_RESERVATION_PERSON'
    }
}

export const startActivityLoader = val =>{
    return {
        type : 'START_SEARCH_LOADER_ACTIVITY',
        payload : val
    }
}

export const setReservationList = val =>{
    return {
        type : 'SET_RESERVATION_LIST_DATA',
        payload : val
    }
}

export const onChangeReserveText = (val,pre) =>{
    return {
        type : 'ON_CHANGE_CONFIRM_RESERVE_TEXT',
        payload : val,
        payload1: pre
    }
}

export const _TableSelected = val =>{
    return {
        type : 'SET_TABLE_DATA',
        payload : val
    }
}

export const setConfirmLoaderToggle = val =>{
    return {
        type : 'SET_CONFIRM_LOADER_TOGGLE',
        payload : val
    }
}

export const reSetAllReserationData = () =>{
    return {
        type : 'RESET_ALL_RESERVATION_DATA'
    }
}

export const setUserDetailsToReservation = data =>{
    return {
        type : 'SET_USER_DETAILS_TO_RESERVATION',
        payload : data
    }
}

export const isVisibleTableSection = val =>{
    return {
        type : 'TOGGLE_SELECT_TABLE_SECTION_SHOW_HIDE',
        payload : val
    }
}

export const setTableInfo = val =>{
    return {
        type : 'SET_TABLE_INFO_DATA',
        payload : val
    }
}

export const getTableInfo = data =>{
    return dispatch => {
        if(data.reservePerson == '' || data.time == '' || data.date == ''){
            if(data.reservePerson == ''){
                dispatch(startToastActivity(`Please Select Person`, '2'))
            }else if(data.time == ''){
                dispatch(startToastActivity(`Please Select Time`, '2'))
            }else{
                dispatch(startToastActivity(`Please Select Date`, '2'))
            }
        }else{
            dispatch(startActivityLoader(true));
            NetInfo.fetch().then((state) => {
            if (state.isConnected == true) {
                let formData = new FormData();
                formData.append('person', data.reservePerson);
                formData.append('reservedate', moment.utc(data.date).format('YYYY-MM-DD'));
                formData.append('reservetime', data.time);
                fetch(`${config_app.base_url}/reservation`, {
                method: 'POST',
                body: formData,
                })
                .then((response) => response.json())
                .catch((error) => console.error('Error:', error))
                .then((res) => {
                    if (res.data.length == 0) {
                        dispatch(startToastActivity(`No Table Found`, '2'))
                        // alert('No Table Found',
                        // [{},{},{text: 'OK'},],{ cancelable: false })
                        dispatch(setTableInfo([]))
                        dispatch(startActivityLoader(false));
                    } else {
                        dispatch(setTableInfo(res.data.tableinfo))
                        dispatch(startActivityLoader(false));
                    }
                });
            } else {
                dispatch(startToastActivity(`Please Check Your Network Connection`, '2'))
                // alert('Network Faild',
                // [{},{},{text: 'OK'},],{ cancelable: false })
                dispatch(startActivityLoader(false));
            }
            });
        }
    }
}

export const callReservationList = data =>{
    return dispatch => {
        NetInfo.fetch().then((state) => {
        if (state.isConnected == true) {
            let formData = new FormData();
            formData.append('customer_id', data);
            fetch(`${config_app.base_url}/myreservation`, {
            method: 'POST',
            body: formData,
            })
            .then((response) => response.json())
            .catch((error) => console.error('Error:', error))
            .then((res) => {
                if(res.data.length == 0){
                    dispatch(setReservationList([]))
                }else{
                    dispatch(setReservationList(res.data.reserveinfo))
                }
            });
        } else {
            alert('Network Faild',
            [{},{},{text: 'OK'},],{ cancelable: false })
            dispatch(startActivityLoader(false));
        }
        });
    }
}