import { ToastAndroid, Platform } from "react-native";
import NetInfo from "@react-native-community/netinfo";
import {config_app,width, height,fontFamilies,themeColor,fontSizes} from '../../components/__config'
import {startToastActivity} from '../index'

export const modaldetailsdecrementVal = details =>{
    return{
        type : 'CHANGE_ITEM_VALUE_DECREMENT',
        payload : details
    }
}

export const changeReview = val =>{
    return{
        type : 'ON_CHANGE_REVIEW_TEXT',
        payload : val
    }
}

export const onpressStar = val =>{
    return{
        type : 'PRESSED_ON_STAR',
        payload : val
    }
}

export const modaldetailsincrementVal = details =>{
    return{
        type : 'CHANGE_ITEM_VALUE_INCREMENT',
        payload : details
    }
}

export const setFoodDetailsData = details =>{
    return{
        type : 'SET_SINGLE_FOOD_DETAILS',
        payload : details
    }
}

export const setDetailsNetworkItemFail = () =>{
    return{
        type : 'SET_NETWORK_FAIL_FETAILS',
    }
}

export const setFoodDetails = (details, customer) =>{
    return (dispatch) =>{
        dispatch(setFoodDetailsData(''))
        dispatch(setRatingsData([]))
        NetInfo.fetch().then(state => {
            if(state.isConnected){
                let formData = new FormData();
                formData.append('ProductsID',details.ProductsID);
                formData.append('variantid',details.variantid);
                formData.append('customer_id',customer == null ? '' : customer.customer_id);
        
                fetch(`${config_app.base_url}/fooddetails`, {
                    method: 'POST',
                    body: formData
                })
                .then(response => response.json())
                .catch(error => console.log('Error:', error))
                .then(resData => {
                    
                    const detailsItem = {
                        ...resData.data,
                        total : (parseFloat(resData.data.price) - (parseFloat(resData.data.price) * (parseFloat(resData.data.OffersRate)/100))).toFixed(2)
                    }
                    dispatch(setFoodDetailsData(detailsItem))
                    dispatch(callRatingsData(3,details.ProductsID))
                })   
            }else{
                dispatch(setDetailsNetworkItemFail())
                dispatch(startToastActivity(`Please Check Your Network Connection`, '2'))
                // if(Platform.OS == 'ios'){
                //     Toast.show(`Please Check Your Network Connection`, Toast.LONG)
                //  }else{
                //     ToastAndroid.showWithGravityAndOffset(`Please Check Your Network Connection`,ToastAndroid.LONG,ToastAndroid.BOTTOM,25,50 )
                // }
            }
        });
    }
}

export const resetSingleItem = () =>{
    return{
        type : 'RESET_SINGLE_FOOD_ITEM',
        payload : 'reset'
    }
}

export const setRatingsData = reviewListItem =>{
    return{
        type : 'SET_RATINGS_DATA',
        payload : reviewListItem
    }
}

export const callRatingsData = (limit,id) =>{
    return (dispatch) =>{
        NetInfo.fetch().then(state => {
            if(state.isConnected == true){
                let formData = new FormData();
                formData.append('ProductsID', id);
                formData.append('Limit', limit);
                fetch(`${config_app.base_url}/customer_reviewlist`, {
                    method: 'POST',
                    body: formData
                })
                .then(response => response.json())
                .catch(error => console.error('Error:', error))
                .then(data => {
                    if(data.status_code == 0){
                        const reviewListItem = []
                        dispatch(setRatingsData(reviewListItem))
                    }else{
                        const reviewListItem = data.data.Reviewlist
                        dispatch(setRatingsData(reviewListItem))
                    }
                })
            }else{
                dispatch(startToastActivity(`Please Check Your Network Connection`, '2'))
                // if(Platform.OS == 'ios'){
                //     Toast.show(`Please Check Your Network Connection`, Toast.LONG)
                //  }else{
                //     ToastAndroid.showWithGravityAndOffset(`Please Check Your Network Connection`,ToastAndroid.LONG,ToastAndroid.BOTTOM,25,50 )
                // }
            }
        })
    }
}

export const _submitReview = (details,user) =>{
    return (dispatch) =>{
        NetInfo.fetch().then(state => {
            if(state.isConnected == true){
                let formData = new FormData();
                formData.append('title', '');
                formData.append('name', user.customer_name);
                formData.append('reviewtxt', details.review);
                formData.append('ProductID', details.foodDetails.ProductsID);
                formData.append('Rating', details.stars);
                formData.append('email', user.customer_email);
                fetch(`${config_app.base_url}/customer_review`, {
                    method: 'POST',
                    body: formData
                })
                .then(response => response.json())
                .catch(error => console.error('Error:', error))
                .then(data => {
                    if(data.status_code == 0){
                        dispatch(startToastActivity(data.message, '2'))
                        // if(Platform.OS == 'ios'){
                        //     Toast.show(data.message, Toast.LONG)
                        //  }else{
                        //     ToastAndroid.showWithGravityAndOffset(data.message,ToastAndroid.LONG,ToastAndroid.BOTTOM,25,50 )
                        // }
                    }else{
                        const foodIds = {
                            ProductsID : details.foodDetails.ProductsID,
                            variantid  : details.foodDetails.variantid
                        }
                        dispatch(changeReview(''))
                        dispatch(onpressStar(0.0))
                        dispatch(setFoodDetails(foodIds, user))
                    }
                })
            }else{
                dispatch(startToastActivity(`Please Check Your Network Connection`, '2'))
                // if(Platform.OS == 'ios'){
                //     Toast.show(`Please Check Your Network Connection`, Toast.LONG)
                //  }else{
                //     ToastAndroid.showWithGravityAndOffset(`Please Check Your Network Connection`,ToastAndroid.LONG,ToastAndroid.BOTTOM,25,50 )
                // }
            }
        })
    }
}