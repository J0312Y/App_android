import {combineReducers} from 'redux'
import foodReducer from './reducers/foodReducer'
import themeReducer from './reducers/themeReducer'
import sideBarReducer from './reducers/sideBarReducer'
import offerReducers from './reducers/offerReducers'
import favReducer from './reducers/favReducer'
import foodDeailsReducer from './reducers/foodDeailsReducer'
import cartReducer from './reducers/cartReducer'
import modalReducer from './reducers/modalReducer'
import loginReducer from './reducers/loginReducer'
import checkoutReducer from './reducers/checkoutReducer'
import paymentReducer from './reducers/paymentReducer'
import orderReducer from './reducers/orderReducer'
import reservationReducer from './reducers/reservationReducer'
import profileReducers from './reducers/profileReducers'
import toastModal from './reducers/toastModal'


const rootReducers = combineReducers({
    food        : foodReducer,
    theme       : themeReducer,
    sidebar     : sideBarReducer,
    offer       : offerReducers,
    favourite   : favReducer,
    details     : foodDeailsReducer,
    cart        : cartReducer,
    modalItem   : modalReducer,
    login       : loginReducer,
    checkout    : checkoutReducer,
    pay         : paymentReducer,
    orderList   : orderReducer,
    reserve     : reservationReducer,
    profile     : profileReducers,
    toastModal  : toastModal
})

export default rootReducers