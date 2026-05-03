const initialState = {
    menuItem      : [
        'MENU', 
        'OFFERS', 
        'MY CART',
        'Reservation', 
        'FAVOURITE'
    ],
    menuRoutePage : [
        'FoodCatagory', 
        'MyOffer', 
        'MyCart',
        'Reservation', 
        'Favourite'
    ],
    menuItemIcon  : [
        'restaurant-menu', 
        'local-offer', 
        'shopping-cart',
        'chair-school',
        'favorite'
    ],
    activeRoute   : 'MENU',
    userLoggedIn  : false,
    isLoaderActivity : false
}

const sideBarReducer = (state = initialState, action) =>{
    switch (action.type) {
        case 'SET_ACTIVE_ROUTE':
            return {
                ...state,
                activeRoute : action.payload
            }
        case 'TOGGLE_USER_INFO_DETAILS':
            return {
                ...state,
                userLoggedIn : action.payload
            }
        case 'LOGOUT_LOADER_ACTIVITY':
            return {
                ...state,
                isLoaderActivity : action.payload
            }
        case 'SET_MENU_ITEMS_IN_LIST':
            return {
                ...state,
                menuItem      : action.payload,
                menuRoutePage : action.payload1,
                menuItemIcon  : action.payload2,
            }
    
        default: return state;
    }
}

export default sideBarReducer