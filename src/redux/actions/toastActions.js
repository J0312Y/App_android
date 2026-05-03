export const setToastText = (text,color) =>{
    return{
        type    : 'SET_TOAST_TEXT_ON_MODAL',
        payload : text,
        payload1: color
    }
}

export const removeToastText = () =>{
    return{
        type    : 'REMOVE_TOAST_TEXT_ON_MODAL',
    }
}

export const startToastActivity = (text,color) =>{
    return (dispatch) => {
        dispatch(setToastText(text,color))
        setTimeout(() => {
            dispatch(removeToastText())
        }, 1300);
    }
}

