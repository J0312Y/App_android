import {ToastAndroid, Platform, Alert} from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import store from '../store';
import {
  config_app,
  width,
  height,
  fontFamilies,
  themeColor,
  fontSizes,
} from '../../components/__config';
import {startToastActivity} from '../index';

export const resetOredrFoodCustomer = () => {
  return {
    type: 'RESET_PAYMETHODE_ORDER_DETAILS_ONLINE',
  };
};

export const setOrderDetailsFOrOnline = (pay_type, order_id) => {
  return {
    type: 'PAYMETHODE_ORDER_DETAILS_ONLINE',
    payload: pay_type,
    payload1: order_id,
  };
};

export const setSelectedPayInfo = item => {
  return {
    type: 'SELECTED_PAY_INFO_ITEM',
    payload: item,
  };
};

export const startPlaceOrderActLoad = status => {
  return {
    type: 'PLACE_ORDER_ACTIVITY_LOADING',
    payload: status,
  };
};

export const resetSelectedPay = () => {
  return {
    type: 'RESET_SELECTED_PAY_METHOD',
  };
};

export const setOrderDetails = item => {
  return {
    type: 'SET_ORDER_DETAILS',
    payload: item,
  };
};

export const setPayMethode = data => {
  return {
    type: 'SET_PAYMENT_METHODE',
    payload: data,
  };
};

export const callPaymentMethod = () => {
  const currentState = store.getState();
  console.log(
    currentState.cart.check_box.ship_id,
    'checking current check_box 123123',
  );
  return dispatch => {
    let formData = new FormData();
    formData.append('shipping_method', currentState.cart.check_box.ship_id);
    fetch(`${config_app.base_url}/paymentmethod`, {
      method: 'POST',
      body: formData,
    })
      .then(response => response.json())
      .catch(error => console.error('Error:', error))
      .then(data => {
        if (data.data.length == 0) {
          dispatch(startToastActivity(`Payment Method Not Found`, '2'));
          const result = [];
          dispatch(setPayMethode(result));
        } else {
          dispatch(setPayMethode(data.data));
        }
      });
  };
};
