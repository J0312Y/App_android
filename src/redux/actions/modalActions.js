export const resetModalsData = () =>{
    return {
        type : 'RESET_MODAL_DATA',
    }
}

export const setModalsData = item =>{
    return {
        type : 'SET_MODAL_DATA',
        payload : item
    }
}

export const modalincrementVal = index =>{
    return  {
        type : 'MODAL_DATA_INCREMENT',
        payload : index
    }
}

export const modaldecrementVal = index =>{
    return {
        type : 'MODAL_DATA_DECREMENT',
        payload : index
    }
}
