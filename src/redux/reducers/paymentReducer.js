const initialState = {
    payData : [],
    isLoader : true,
    selectedPay : null,
    isActivityLoading : false,
    orderInfo : null,
    onlineOrderID : '',
    onlinePayType : '',
}

const paymentReducer = (state=initialState,action) =>{
    switch (action.type) {
        case 'PAYMETHODE_ORDER_DETAILS_ONLINE':
            return{
                ...state,
                onlineOrderID : action.payload1,
                onlinePayType : action.payload
            }
        case 'RESET_PAYMETHODE_ORDER_DETAILS_ONLINE':
            return{
                ...state,
                onlineOrderID : '',
                onlinePayType : ''
            }
        case 'SET_PAYMENT_METHODE':
            return{
                ...state,
                payData : action.payload,
                isLoader : false
            }
        case 'PLACE_ORDER_ACTIVITY_LOADING':
            return{
                ...state,
                isActivityLoading : action.payload
            }
        case 'RESET_SELECTED_PAY_METHOD':
            return{
                ...state,
                selectedPay : null
            }
        case 'SELECTED_PAY_INFO_ITEM':
            return{
                ...state,
                selectedPay : action.payload
            }
        case 'SET_ORDER_DETAILS':
            // console.warn(action.payload)
            return{
                ...state,
                orderInfo : action.payload
            }
        default: return state
    }
}

export default paymentReducer