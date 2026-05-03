const initialState = {
    isLoader        : false,
    isLoader2       : false,
    isVerification  : false,
    membership_code : '',
    verify_code     : '',
    verifyLoader    : false,
    userInfo        : null,
    userProfile     : null,
    onesignalInfo   : null,
    pointData       : null,
    prev_route      : 'FoodCatagory',
    email           : '',
    password        : '',
    forget_pass     : '',

    // Create Account
    ca_name       : '',
    ca_email      : '',
    ca_mobile     : '',
    ca_pass       : '',
    ca_confirm    : '',
    ca_address    : '',
    ca_address2   : '',
    profile_pic   : '',
    imgRawDta     : null
}

const loginReducer = (state = initialState, action) =>{
    switch (action.type) {
        case 'SET_FORGET_PASS_EMAIL':
            return {
                ...state,
                forget_pass : action.payload
            }
        case 'SET_CHANGES_DATA_MODEL':
            return {
                ...state,
                ca_name       : action.payload1 == 'ca_name'     ? action.payload : state.ca_name,
                ca_email      : action.payload1 == 'ca_email'    ? action.payload : state.ca_email,
                ca_mobile     : action.payload1 == 'ca_mobile'   ? action.payload : state.ca_mobile,
                ca_pass       : action.payload1 == 'ca_pass'     ? action.payload : state.ca_pass,
                ca_confirm    : action.payload1 == 'ca_confirm'  ? action.payload : state.ca_confirm,
                ca_address    : action.payload1 == 'ca_address'  ? action.payload : state.ca_address,
                ca_address2   : action.payload1 == 'ca_address2' ? action.payload : state.ca_address2,
            }
        case 'SET_USER_REG_PROFILE_PIC':
            return {
                ...state,
                profile_pic : action.payload.path,
                fileName    : `${action.payload.modificationDate}.png`,
                imgRawDta   : action.payload.data
            }
        case 'SET_MEMBERSHIP_CODE':
            return {
                ...state,
                email : action.payload
            }
        case 'SET_CUSTOMER_PASSWORD':
            return {
                ...state,
                password : action.payload
            }
        case 'SET_PREVIOUS_ROUTE':
            return {
                ...state,
                prev_route : action.payload
            }
        case 'SUCCESS_LOGIN_INFO':
            return {
                ...state,
                userProfile : action.payload,
                password        : '',
                forget_pass     : '',

                // Create Account
                ca_name       : '',
                ca_email      : '',
                ca_mobile     : '',
                ca_pass       : '',
                ca_confirm    : '',
                ca_address    : '',
                ca_address2   : '',
                profile_pic   : ''
            }
        case 'SET_CUSTOMER_POINT':
            return {
                ...state,
                pointData : action.payload
            }
        case 'RESET_POINT_SYSTEM':
            return {
                ...state,
                pointData : null
            }
        case 'SET_ONESIGNAL_USER_TOKEN':
            return {
                ...state,
                onesignalInfo : action.payload
            }

        case 'TOGGLE_LOGIN_LOADER':
            return {
                ...state,
                isLoader : action.payload
            }

        case 'TOGGLE_LOGIN_LOADER_VERIFY':
            return {
                ...state,
                isLoader2 : action.payload
            }

        case 'SET_VERIFICATION_CODE':
            return {
                ...state,
                verify_code : action.payload
            }

        case 'USER_INFORMATION':
            return {
                ...state,
                userInfo : action.payload,
                // Create Account
                ca_name       : '',
                ca_email      : '',
                ca_mobile     : '',
                ca_pass       : '',
                ca_confirm    : '',
                ca_address    : '',
                ca_address2   : '',
                profile_pic   : '',
                imgRawDta     : null
            }

        case 'RESET_USER_SET_AS_NULL':
            return {
                ...state,
                userInfo        : null,
                userProfile     : null,
            }
    
        default: return state;
    }
}

export default loginReducer