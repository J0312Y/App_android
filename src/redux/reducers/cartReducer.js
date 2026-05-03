const initialState = {
    cartdata      : [],
    isLoader      : true,
    totalBill     : 0,
    check_box     : null,
    cartProceedLoader : false,
    showPopupNote    : false,
    noteIndex: '',
    noteDetails : '',
    shippingCost : []
}

const cartReducer = (state = initialState, action) =>{
    switch (action.type) {
        case 'POPUP_ADD_EDIT_NOTES':
            return {
                ...state,
                showPopupNote : true,
                noteIndex: action.payload1,
                noteDetails : action.payload
            }

        case 'POPUP_ADD_EDIT_NOTES_2':
            return {
                ...state,
                showPopupNote : false,
                cartdata  : state.cartdata.map((singleDta,index) =>{
                    if(index == action.payload1){
                        return {
                            ...singleDta,
                            itemnote : action.payload
                        }
                    }else{
                        return singleDta
                    }
                }),
                noteIndex: '',
                noteDetails : ''
            }

        case 'TOGGLE_ADD_NOTES':
            return {
                ...state,
                showPopupNote : action.payload,
            }

        case 'CHANGE_NOTE_TEXT_ITEM':
            return {
                ...state,
                noteDetails : action.payload,
            }

        case 'TOGGLE_CART_PROCEED_BTN':
            return {
                ...state,
                cartProceedLoader : action.payload,
            }

        case 'CHANGE_CHECKBOX_STATUS':
            return {
                ...state,
                check_box : action.payload,
            }

        case 'ADD_NEW_CART_ITEM':
            return {
                ...state,
                cartdata : state.cartdata.length > 0 ? [action.payload, ...state.cartdata] : [action.payload],
            }

        case 'REMOVE_CART_ITEM':
            return {
                ...state,
                cartdata : action.payload,
            }

        case 'INCREAMENT_CART_ITEM':
            const oldItem = state.cartdata[action.payload]
            const newItem = {
                ...oldItem,
                count : parseInt(state.cartdata[action.payload].count) + 1,
                total : parseFloat( (parseFloat(state.cartdata[action.payload].price) - (parseFloat(state.cartdata[action.payload].price) * (parseFloat(state.cartdata[action.payload].OffersRate))/100 ) ) * (parseInt(state.cartdata[action.payload].count) + 1) )
            }
            return {
                ...state,
                cartdata : state.cartdata.map((SData,index) => {
                    if(index == action.payload){
                        return newItem
                    }else{
                        return SData
                    }
                }),
            }

        case 'INCREAMENT_ADDON_CART_ITEM':
            return {
                ...state,
                cartdata : action.payload
            }

        case 'DECREAMENT_ADDON_CART_ITEM':
            return {
                ...state,
                cartdata : action.payload
            }

        case 'DECREAMENT_CART_ITEM':
            const oldDecItem = state.cartdata[action.payload]
            const newDecItem = {
                ...oldDecItem,
                count : state.cartdata[action.payload].count > 1 ? parseInt(state.cartdata[action.payload].count) - 1 : parseInt(state.cartdata[action.payload].count),
                total : state.cartdata[action.payload].count > 1 ? parseFloat((parseFloat(state.cartdata[action.payload].price) - (parseFloat(state.cartdata[action.payload].price) * (parseFloat(state.cartdata[action.payload].OffersRate))/100 ) ) * (parseInt(state.cartdata[action.payload].count) - 1)) : parseFloat(state.cartdata[action.payload].total)
            }
            return {
                ...state,
                cartdata : state.cartdata.map((SData,index) => {
                    if(index == action.payload){
                        return newDecItem
                    }else{
                        return SData
                    }
                }),
            }

        case 'SET_ALL_CART_ITEM':
            return {
                ...state,
                cartdata : action.payload,
                isLoader : false
            }
    
        default: return state;
    }
}

export default cartReducer