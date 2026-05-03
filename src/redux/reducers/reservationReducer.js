const initialState = {
    isLoader : false,
    showCoupnCode : false,
    isActivityLoading : false,
    isActivityLoading2: false,
    isActivityLoading3: false,
    couponCode : '',
    grand_total : 0,
    sub_total   : 0,
    vat         : 0,
    service     : 0,
    discount    : 0,
    couponAmount : 0,
    couponCO   : '',
    tableNumb  : '',
    notes      : '',
    isDateTimePickerVisible : false,
    isDateTimePickerVisible3 : false,
    time       : '',
    time3      : '',
    show       : false,
    mode       : 'date',
    date       : new Date(),
    newDate    : new Date(),
    CurrMonthDate : 2019,
    CurrMonthDate1 : 5,
    CurrMonthDate2 : 28,
    validateTable : false,
    customToast : false,
    Toastmessage : '',

    reservePerson : 2,
    tableinfo : [],
    selectedTableid : null,
    reserve_name : '',
    reserve_email : '',
    reserve_contact : '',
    reserve_message : '',
    reservationList : [],
    listLoader  : true,
    isTableVisibility : false
}

const reservationReducer = (state=initialState,action) =>{
    switch (action.type) {
        case 'RESET_ALL_RESERVATION_DATA':
            return{
                ...state,
                reserve_message   : '',
                selectedTableid   : null,
                reservePerson     : 2,
                time              : '',
                time3             : '',
                isActivityLoading : false,
                isActivityLoading2: false,
                isActivityLoading3: false,
                date              : new Date(),
                newDate           : new Date(),
                isTableVisibility : false
            }
        case 'ON_CHANGE_CONFIRM_RESERVE_TEXT':
            return{
                ...state,
                reserve_name : action.payload1 == 'reserve_name' ? action.payload : state.reserve_name,
                reserve_email : action.payload1 == 'reserve_email' ? action.payload : state.reserve_email,
                reserve_contact : action.payload1 == 'reserve_contact' ? action.payload : state.reserve_contact,
                reserve_message : action.payload1 == 'reserve_message' ? action.payload : state.reserve_message,
            }
        case 'HIDE_TIME_PICKER2':
            return{
                ...state,
                isDateTimePickerVisible : action.payload
            }
        case 'SET_CONFIRM_LOADER_TOGGLE':
            return{
                ...state,
                isActivityLoading3 : action.payload
            }
        case 'SET_USER_DETAILS_TO_RESERVATION':
            return{
                ...state,
                reserve_name : action.payload.customer_name,
                reserve_email : action.payload.customer_email,
                reserve_contact : action.payload.customer_phone,
            }
        case 'SET_RESERVATION_LIST_DATA':
            return{
                ...state,
                reservationList : action.payload,
                listLoader : false
            }
        case 'HIDE_TIME_PICKER3':
            return{
                ...state,
                isDateTimePickerVisible3 : action.payload
            }
        case 'TOGGLE_SELECT_TABLE_SECTION_SHOW_HIDE':
            return{
                ...state,
                isTableVisibility : action.payload
            }
        case 'SET_TABLE_DATA':
            return{
                ...state,
                selectedTableid : action.payload.TableID
            }
        case 'SET_TABLE_INFO_DATA':
            return{
                ...state,
                tableinfo : action.payload,
                isTableVisibility : true
            }
        case 'SET_PICKUP_TIME2':
            return{
                ...state,
                time : action.payload
            }
        case 'SET_PICKUP_TIME3':
            return{
                ...state,
                time3 : action.payload
            }
        case 'SET_DATE_PICKER_VALUE1':
            return{
                ...state,
                show : false,
                newDate: action.payload1 == '' ? state.newDate : action.payload1,
                date: action.payload1 == '' ? state.newDate : action.payload1
            }
        case 'TOGGLE_DATE_PICKER2':
            return{
                ...state,
                show : action.payload,
                newDate: new Date()
            }
        case 'INCREASE_RESERVATION_PERSON':
            return{
                ...state,
                reservePerson : state.reservePerson + 1
            }
        case 'START_SEARCH_LOADER_ACTIVITY':
            return{
                ...state,
                isActivityLoading : action.payload ? true : false
            }
        case 'DECREASE_RESERVATION_PERSON':
            return{
                ...state,
                reservePerson : state.reservePerson > 1 ? state.reservePerson - 1 : state.reservePerson
            }

        default: return state
    }
}

export default reservationReducer