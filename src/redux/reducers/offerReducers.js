const initialState = {
    isLoader : true,
    isRefresh : false,
    offerFoodItem : [],
    isNetwork : null
}

const offerReducers = (state = initialState, action) =>{
    switch (action.type) {
        case 'FOODMAIN_PAGE_INC_OFFER':
            return {
                ...state,
                offerFoodItem : state.offerFoodItem.map((item, index) =>{
                    if(index == action.payload){
                        const foodDta = {
                            ...item,
                            count : parseInt(item.count) + 1,
                            total : parseFloat((parseInt(item.count) + 1) * (parseFloat(item.price) - (parseFloat(item.price) * (parseFloat(item.OffersRate)/100))))
                        }
                        return foodDta
                    }else{
                        return item
                    }
                }),
            }
        case 'FOODMAIN_PAGE_DEC_OFFER':
            return {
                ...state,
                offerFoodItem : state.offerFoodItem.map((item, index) =>{
                    if(index == action.payload){
                        const foodDta = {
                            ...item,
                            count : parseInt(item.count) > 1 ? parseInt(item.count) - 1 : parseInt(item.count),
                            total : 
                            parseInt(item.count) > 1 ? 
                            ((parseInt(item.count) - 1) * (parseFloat(item.price) - (parseFloat(item.price) * (parseFloat(item.OffersRate) /100))))
                            : 
                            (parseFloat(item.price) - (parseFloat(item.price) * (parseFloat(item.OffersRate)/100)))
                        }
                        return foodDta
                    }else{
                        return item
                    }
                }),
            }

        case 'SET_OFFER_FOOD_ITEMS':
            return {
                ...state,
                offerFoodItem : action.payload,
                isLoader      : false,
                isRefresh     : false,
                isNetwork     : true
            }
            
        case 'SET_OFFER_REFRESH':
            return {
                ...state,
                isRefresh     : true,
            }
            
        case 'SET_OFFERNETWOR_STATUS':
            return {
                ...state,
                isLoader      : false,
                isRefresh     : false,
                isNetwork    : false
            }
    
        default: return state;
    }
}

export default offerReducers