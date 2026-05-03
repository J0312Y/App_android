import {themeColor} from '../../components/__config'

const initialState = {
    toastLoader : false,
    toastText   : '',
    bgColor     : ''
}

const toastModal = (state=initialState,action) =>{
    switch (action.type) {
        
        case 'SET_TOAST_TEXT_ON_MODAL':
            // console.warn(action.payload1)
            return{
                toastText   : action.payload,
                bgColor     : action.payload1,
                toastLoader : true,
            }
        case 'REMOVE_TOAST_TEXT_ON_MODAL':
            return{
                toastText   : '',
                bgColor     : '',
                toastLoader : false,
            }
        default: return state
    }
}

export default toastModal