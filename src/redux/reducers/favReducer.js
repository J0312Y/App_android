const initialState = {
    favourite      : [],
    isLoader       : true,
    isRefresh      : false
}

const favReducer = (state = initialState, action) =>{
    switch (action.type) {
        case 'FOODMAIN_PAGE_INC_FAV':
            return {
                ...state,
                favourite : state.favourite.map((item, index) =>{
                    if(index == action.payload){
                        const foodDta = {
                            ...item,
                            count : parseInt(item.count) + 1,
                            total : parseFloat((parseInt(item.count) + 1) * parseFloat(item.price))
                        }
                        return foodDta
                    }else{
                        return item
                    }
                }),
            }
        case 'FOODMAIN_PAGE_DEC_FAV':
            return {
                ...state,
                favourite : state.favourite.map((item, index) =>{
                    if(index == action.payload){
                        const foodDta = {
                            ...item,
                            count : parseInt(item.count) > 1 ? parseInt(item.count) - 1 : parseInt(item.count),
                            total : parseInt(item.count) > 1 ? parseFloat((parseInt(item.count) - 1) * parseFloat(item.price)) : parseFloat((parseInt(item.count)) * parseFloat(item.price))
                        }
                        return foodDta
                    }else{
                        return item
                    }
                }),
            }

        case 'SET_FAV_LIST_ITEM':
            return {
                ...state,
                favourite : action.payload,
                isLoader  : false,
                isRefresh : false
            }

        case 'SET_FAV_REFRESH':
            return {
                ...state,
                isRefresh      : true
            }

        case 'SET_NEW_FILTERED_FAV_LIST':
            return {
                ...state,
                favourite : action.payload
            }

        case 'SINGLE_FAV_ITEM_ADDED':
            return {
                ...state,
                favourite : state.favourite.length > 0 ? [action.payload,...state.favourite] : [action.payload]
            }
    
        default: return state;
    }
}

export default favReducer