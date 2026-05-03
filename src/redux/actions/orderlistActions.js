import {ToastAndroid, Platform} from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import {config_app} from '../../components/__config';
import {startToastActivity} from '../index';

export const setOrderRefreshStart = val => {
  return {
    type: 'SET_ORDER_REFRESH_START',
    payload: val,
  };
};

export const reset_single_order = () => {
  return {
    type: 'RESET_SINGLE_ORDER',
  };
};

export const setSingleFoodList = s_order => {
  return {
    type: 'SET_SINGLE_ORDER_LIST',
    payload: s_order,
  };
};

export const setOrderList = order_list => {
  return {
    type: 'SET_ORDER_LIST_ITEM',
    payload: order_list,
  };
};

export const setorderListNetworkFail = () => {
  return {
    type: 'SET_ORDER_LIST_NETWORK',
  };
};

export const callOredrListItem = key => {
  return dispatch => {
    NetInfo.fetch().then(state => {
      if (state.isConnected == true) {
        let formData = new FormData();
        formData.append('Customerid', key);
        fetch(`${config_app.base_url}/customerorderlist`, {
          method: 'POST',
          body: formData,
        })
          .then(response => response.json())
          .catch(error => console.error('Error:', error))
          .then(res => {
            // console.warn(JSON.stringify(res.data.orderinfo))
            if (res.status == 'success') {
              const orderlist = res.data.orderinfo;
              dispatch(setOrderList(orderlist));
            } else {
              const orderlist = [];
              dispatch(setOrderList(orderlist));
            }
          });
      } else {
        dispatch(setorderListNetworkFail());
        dispatch(
          startToastActivity(`Please Check Your Network Connection`, '2'),
        );
      }
    });
  };
};
