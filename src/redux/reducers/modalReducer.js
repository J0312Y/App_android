const initialState = {
    isLoader : true,
    modalData : null
}

const modalReducer = (state = initialState, action) =>{
    switch (action.type) {
        case 'SET_MODAL_DATA':
            return {
                ...state,
                modalData : action.payload,
                isLoader      : false
            }

        case 'RESET_MODAL_DATA':
            return {
                ...state,
                modalData : null,
                isLoader  : true
            }

        case 'MODAL_DATA_INCREMENT':
            let q = state.modalData.addonsinfo[action.payload]
            let n = state.modalData
            let p = {
                ...q,
                count : parseInt(state.modalData.addonsinfo[action.payload].count) + 1,
                total : parseFloat(parseFloat(state.modalData.addonsinfo[action.payload].addonsprice) * (parseInt(state.modalData.addonsinfo[action.payload].count) + 1) )
            }
            q = p
            n.addonsinfo[action.payload] = q
            return {
                ...state,
                modalData: n
            }

        case 'MODAL_DATA_DECREMENT':
            let qn = state.modalData.addonsinfo[action.payload]
            let nn = state.modalData
            let pn = {
                ...qn,
                count : state.modalData.addonsinfo[action.payload].count > 0 ? parseInt(state.modalData.addonsinfo[action.payload].count) - 1 : parseInt(state.modalData.addonsinfo[action.payload].count),
                total : state.modalData.addonsinfo[action.payload].count > 0 ? parseFloat(parseFloat(state.modalData.addonsinfo[action.payload].addonsprice) * (parseInt(state.modalData.addonsinfo[action.payload].count) - 1)) : parseFloat(parseFloat(state.modalData.addonsinfo[action.payload].addonsprice) * (parseInt(state.modalData.addonsinfo[action.payload].count)))
            }
            qn = pn
            nn.addonsinfo[action.payload] = qn

            return {
                ...state,
                modalData: nn
            }
    
        default: return state;
    }
}

export default modalReducer