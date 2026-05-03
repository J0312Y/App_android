const initialState = {
    isLoader : false,
    showCoupnCode : false,
    isActivityLoading : false,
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
    time       : '',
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
    checkboxVal : false,

    f_name: '',
    people_numb: '',
    f_name2: '',
    contact: '',
    contact2: '',
    email : '',
    email2 : '',
    address: '',
    address2: '',
    a_address: '',
    a_address2: '',
    city : '',
    city2 : '',
    district : '',
    district2 : '',
    postCode: '',
    postCode2: ''
}

const checkoutReducer = (state=initialState,action) =>{
    switch (action.type) {
        case 'ON_CHANGE_CHECKOUT_TEXTS':
            return{
                ...state,
                f_name: action.payload1 == 'f_name' ? action.payload : state.f_name,
                f_name2: action.payload1 == 'f_name2' ? action.payload : state.f_name2,
                contact: action.payload1 == 'contact' ? action.payload : state.contact,
                contact2: action.payload1 == 'contact2' ? action.payload : state.contact2,
                email : action.payload1 == 'email' ? action.payload : state.email,
                email2 : action.payload1 == 'email2' ? action.payload : state.email2,
                address: action.payload1 == 'address' ? action.payload : state.address,
                address2: action.payload1 == 'address2' ? action.payload : state.address2,
                a_address: action.payload1 == 'a_address' ? action.payload : state.a_address,
                city : action.payload1 == 'city' ? action.payload : state.city,
                city2 : action.payload1 == 'city2' ? action.payload : state.city2,
                district : action.payload1 == 'district' ? action.payload : state.district,
                district2 : action.payload1 == 'district2' ? action.payload : state.district2,
                postCode: action.payload1 == 'postCode' ? action.payload : state.postCode,
                postCode2: action.payload1 == 'postCode2' ? action.payload : state.postCode2,
                people_numb: action.payload1 == 'people_numb' ? action.payload : state.people_numb
            }
        case 'SET_DEFAULT_VALUES':
            return{
                ...state,
                f_name: action.payload.customer_name,
                contact: action.payload.customer_phone,
                email : action.payload.customer_email,
                address: action.payload.customer_address,
                address2: action.payload.favorite_delivery_address,
            }
        case 'VALIDATE_TABLE_NUMB':
            return{
                ...state,
                validateTable : action.payload == 'Found' ? true : false,
                isActivityLoading : false
            }
        case 'TOGGLE_SHIP_ANOTHER':
            return{
                ...state,
                checkboxVal : !state.checkboxVal,
            }
        case 'SET_CUSTOM_TAB_TIME_SELECTED':
            return{
                ...state,
                time : action.payload,
            }
        case 'HIDE_CHECKOUT_TIME_BHOJON':
            return{
                ...state,
                show : action.payload,
            }
        case 'SHOW_CUSTOM_TOASTE':
            return{
                ...state,
                Toastmessage : action.payload1,
                customToast : action.payload == 'true' ? true : false
            }
        case 'RESETDATA':
            return{
                ...state,
                validateTable : false,
                show       : false,
                isDateTimePickerVisible : false,
                isLoader : false,
                showCoupnCode : false,
                isActivityLoading : false,
            }
        case 'START_VALIDITY_LOADER':
            return{
                ...state,
                isActivityLoading : true
            }
        case 'TOGGLE_DATE_PICKER':
            return{
                ...state,
                show : action.payload,
                newDate: new Date()
            }
        case 'SET_COUPN_CODE_AMOUNT':
            return{
                ...state,
                couponAmount : action.payload,
                couponCO     : state.couponCode,
            }
        case 'RESET_COUPN_CODE_AMOUNT':
            return{
                ...state,
                couponAmount : 0,
                couponCode: ''
            }
        case 'SET_DATE_PICKER_VALUE':
            return{
                ...state,
                show : false,
                newDate: action.payload1 == '' ? state.newDate : action.payload1,
                date: action.payload1 == '' ? state.newDate : action.payload1
            }
        case 'CHANGE_SHOW_COUPN_STATUS':
            return{
                ...state,
                showCoupnCode : !state.showCoupnCode
            }
        case 'CHANGE_CODE_COUPN':
            return{
                ...state,
                couponCode : action.payload
            }
        case 'SET_TOTAL_AMOUNT':
            return{
                ...state,
                grand_total : action.payload.total,
                sub_total   : action.payload.sub_total,
                vat         : action.payload.vat,
                service     : action.payload.service,
                discount    : action.payload.discount,
                membership_card  : action.payload.membership_card,
            }
        case 'CHANGE_TABLE_NUMBER':
            return{
                ...state,
                tableNumb : action.payload
            }
        case 'CHANGE_NOTE_DETAILS':
            return{
                ...state,
                notes : action.payload
            }
        case 'HIDE_TIME_PICKER':
            return{
                ...state,
                isDateTimePickerVisible : action.payload
            }
        case 'SET_PICKUP_TIME':
            return{
                ...state,
                time : action.payload
            }
        default: return state
    }
}

export default checkoutReducer