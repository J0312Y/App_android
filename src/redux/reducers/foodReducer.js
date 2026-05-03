const initialState = {
    search  : false,
    isRefresh : false,
    searchText : '',
    isLoader : true,
    foodLoader : true,
    sliderinfo : [],
    Category   : [],
    shippinginfo : [],
    activeRoute: null,
    foodListItem : [],
    foodListItemcopy : [],
    Restaurantvat: [],
    servicecharge: 0.00,
    CurrencyIcon : '$',
    isNetworkStatus : null,
    restaurantInfo : null,
    powerText      : ''
}

const foodReducer = (state = initialState, action) =>{
    switch (action.type) {
        case 'FOODMAIN_PAGE_INC':
            return {
                ...state,
                foodListItem : state.foodListItem.map((item, index) =>{
                    if(index == action.payload){
                        const foodDta = {
                            ...item,
                            count : parseInt(item.count) + 1,
                            total : parseFloat((parseInt(item.count) + 1) * (parseFloat(item.price) - (parseFloat(item.price) * (parseFloat(item.OffersRate))/100 ) ) )
                        }
                        return foodDta
                    }else{
                        return item
                    }
                }),
                foodListItemcopy : state.foodListItem.map((item, index) =>{
                    if(index == action.payload){
                        const foodDta = {
                            ...item,
                            count : parseInt(item.count) + 1,
                            total : parseFloat((parseInt(item.count) + 1) * ( parseFloat(item.price) - ( parseFloat(item.price) * (parseFloat(item.OffersRate))/100 ) ) )
                        }
                        return foodDta
                    }else{
                        return item
                    }
                }),
            }
        case 'FOODMAIN_PAGE_DEC':
            return {
                ...state,
                foodListItem : state.foodListItem.map((item, index) =>{
                    if(index == action.payload){
                        const foodDta = {
                            ...item,
                            count : parseInt(item.count) > 1 ? parseInt(item.count) - 1 : parseInt(item.count),
                            total : parseInt(item.count) > 1 ? 
                            parseFloat((parseInt(item.count) - 1) * (parseFloat(item.price) - (parseFloat(item.price) * (parseFloat(item.OffersRate))/100 ) ) )
                            : 
                            parseFloat((parseInt(item.count)) * (parseFloat(item.price) - (parseFloat(item.price) * (parseFloat(item.OffersRate))/100 ) ) )
                        }
                        return foodDta
                    }else{
                        return item
                    }
                }),
                foodListItemcopy : state.foodListItem.map((item, index) =>{
                    if(index == action.payload){
                        const foodDta = {
                            ...item,
                            count : parseInt(item.count) > 1 ? parseInt(item.count) - 1 : parseInt(item.count),
                            total : parseInt(item.count) > 1 ? 
                            parseFloat((parseInt(item.count) - 1) * (parseFloat(item.price) - (parseFloat(item.price) * (parseFloat(item.OffersRate))/100) ) )
                            : 
                            parseFloat((parseInt(item.count)) * (parseFloat(item.price) - (parseFloat(item.price) * (parseFloat(item.OffersRate))/100 ) ) )
                        }
                        return foodDta
                    }else{
                        return item
                    }
                }),
            }

        case 'TOGGLE_SEARCH':
            return {
                ...state,
                search: action.payload,
                searchText : action.payload === false ? '' : state.searchText
            }

        case 'SET_ESTIMATE_DELIVARY_TIME':
            return {
                ...state,
                restaurantInfo: action.payload,
            }

        case 'SET_ACTIVE_CATAGORYROUTE_DATA':
            return {
                ...state,
                activeRoute : action.payload,
            }

        case 'SET_NETWORK_CONNECTION_FAIL':
            return {
                ...state,
                isNetworkStatus: false,
                isLoader    : false,
                isRefresh   : false,
            }

        case 'START_REFRESH_LOADER':
            return {
                ...state,
                isRefresh : action.payload
            }

        case 'CHANGE_SEARCH_TEXT':
            return {
                ...state,
                search: action.payload
            }

        case 'START_FOOD_LOADER':
            return {
                ...state,
                foodLoader: true
            }

        case 'SEARCH_FILTERED_DATA':
            return {
                ...state,
                foodListItem : action.payload
            }

        case 'SET_SLIDER_CATAGORY':
            return {
                ...state,
                sliderinfo  : action.payload,
                Category    : action.payload1,
                activeRoute : action.payload2,
                powerText   : action.payload3,
                isLoader    : false,
                isRefresh   : false,
                isNetworkStatus : true
            }

        case 'SET_FOOD_LIST_ITEM':
            return {
                ...state,
                Restaurantvat : action.payload.length > 0 ? action.payload : state.Restaurantvat,
                shippinginfo : action.payload5,
                foodListItem  : action.payload1,
                foodListItemcopy  : action.payload1,
                CurrencyIcon  : action.payload2 == '' ? state.CurrencyIcon : action.payload2,
                foodLoader    : false,
                servicecharge : action.payload4,
                activeRoute   : action.payload3 === '' ? state.activeRoute : action.payload3,
                isNetworkStatus : true
            }
    
        default: return state;
    }
}

export default foodReducer