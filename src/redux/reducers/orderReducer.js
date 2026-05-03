const initialState = {
    isLoader  : true,
    isRefresh : false,
    orderList : [],
    s_order   : null,
    isNetworkStatus : null
}

const orderReducer = (state=initialState,action) =>{
    switch (action.type) {
        case 'SET_ORDER_LIST_ITEM':
            return{
                ...state,
                orderList : action.payload,
                isLoader   : false,
                isRefresh  : false,
                isNetworkStatus : true
            }
        case 'SET_ORDER_LIST_NETWORK':
            return{
                ...state,
                isLoader   : false,
                isRefresh  : false,
                isNetworkStatus : false
            }
        case 'SET_SINGLE_ORDER_LIST':
            return{
                ...state,
                s_order  : action.payload
            }
        case 'RESET_SINGLE_ORDER':
            return{
                ...state,
                s_order  : null
            }
        case 'SET_ORDER_REFRESH_START':
            return{
                ...state,
                isRefresh  : action.payload
            }
        default: return state
    }
}

export default orderReducer