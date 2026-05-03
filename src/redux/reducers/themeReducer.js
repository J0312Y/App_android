import {themeColor} from '../../components/__config'

const initialState = {
    spinSize: 50,
    spinColor: themeColor.primary,
    spinType:['CircleFlip', 'Bounce', 'Wave', 'WanderingCubes', 'Pulse', 
    'ChasingDots', 'ThreeBounce', 'Circle', '9CubeGrid', 'WordPress', 
    'FadingCircle', 'FadingCircleAlt', 'Arc', 'ArcAlt'],
    darkmode : 'off',
}

const themeReducer = (state=initialState,action) =>{
    switch (action.type) {
        case 'ONE':
            return{
                ...state
            }
        default: return state
    }
}

export default themeReducer