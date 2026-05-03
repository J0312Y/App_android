const initialState = {
    isLoader    : true,
    foodDetails : '',
    ratingsList : [],
    stars       : 0.0,
    review      : '',
    isReviewBtn : false,
    isNetworkStatus : null
}

const foodDeailsReducer = (state = initialState, action) =>{
    switch (action.type) {
        case 'CHANGE_ITEM_VALUE_INCREMENT':
            return {
                ...state,
                foodDetails : {
                    ...state.foodDetails,
                    count : parseInt(state.foodDetails.count) + 1,
                    total : (parseFloat(state.foodDetails.price) - (parseFloat(state.foodDetails.price) * (parseFloat(state.foodDetails.OffersRate))/100)) * (parseInt(state.foodDetails.count) + 1)
                },
            }

        case 'PRESSED_ON_STAR':
            return {
                ...state,
                stars : action.payload,
            }

        case 'ON_CHANGE_REVIEW_TEXT':
            return {
                ...state,
                review : action.payload,
            }

        case 'SET_NETWORK_FAIL_FETAILS':
            return {
                ...state,
                isNetworkStatus : false,
                isLoader        : false,
            }

        case 'CHANGE_ITEM_VALUE_DECREMENT':
            return {
                ...state,
                foodDetails : {
                    ...state.foodDetails,
                    count : state.foodDetails.count > 1 ? parseInt(state.foodDetails.count) - 1 : parseInt(state.foodDetails.count),
                    total : state.foodDetails.count > 1 ? (parseFloat(state.foodDetails.price) - (parseFloat(state.foodDetails.price) * (parseFloat(state.foodDetails.OffersRate))/100)) * (parseInt(state.foodDetails.count) - 1) : (parseFloat(state.foodDetails.price) - (parseFloat(state.foodDetails.price) * (parseFloat(state.foodDetails.OffersRate))/100)) * (parseInt(state.foodDetails.count))
                },
            }

        case 'SET_SINGLE_FOOD_DETAILS':
            return {
                ...state,
                foodDetails : action.payload,
                isNetworkStatus : true,
                isLoader    : false
            }

        case 'RESET_SINGLE_FOOD_ITEM':
            return {
                ...state,
                isLoader    : true,
                foodDetails : '',
                ratingsList : [],
                isNetworkStatus : null,
            }

        case 'SET_RATINGS_DATA':
            return {
                ...state,
                ratingsList  : action.payload
            }
    
        default: return state;
    }
}

export default foodDeailsReducer