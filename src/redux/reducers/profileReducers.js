const initialState = {
    name : '',
    email : '',
    contact : '',
    address : '',
    address2 : '',
    pass : '',
    newPass : '',
    profile_pic : null,
    profileDetails : null,
    isActivityLoading : false,
    fileName : '',
    updateImgDta: ''
}

const profileReducers = (state = initialState, action) =>{
    switch (action.type) {
        case 'SET_USER_PROFILE_FOR_EDIT':
            return {
                ...state,
                profileDetails : action.payload.userProfile,
                name : action.payload.userProfile.customer_name,
                email : action.payload.userProfile.customer_email,
                contact : action.payload.userProfile.customer_phone,
                address : action.payload.userProfile.customer_address,
                address2 : action.payload.userProfile.favorite_delivery_address,
                profile_pic : action.payload.userProfile.customer_picture == '' || action.payload.userProfile.customer_picture == null ?  null : action.payload.userProfile.UserPictureURL,
            }

        case 'UPDATE_PROFILE_TEXT_ONCHANGE':
            return {
                ...state,
                name : action.payload1 == 'name' ? action.payload : state.name,
                email : action.payload1 == 'email' ? action.payload : state.email,
                contact : action.payload1 == 'contact' ? action.payload : state.contact,
                address : action.payload1 == 'address' ? action.payload : state.address,
                address2 : action.payload1 == 'address2' ? action.payload : state.address2,
                pass : action.payload1 == 'pass' ? action.payload : state.pass,
                newPass : action.payload1 == 'confirm' ? action.payload : state.newPass,
            }
        case 'UPDATE_BTN_LOADER':
            return {
                ...state,
                isActivityLoading : action.payload
            }
        case 'SET_PROFILE_UPDATE_IMG_DATA':
            return {
                ...state,
                profile_pic  : action.payload.path,
                updateImgDta : action.payload.data,
            }
    
        default: return state;
    }
}

export default profileReducers