import {ToastAndroid, Platform} from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import {config_app} from '../../components/__config';
import {startToastActivity} from '../index';

export const resetPointSystem = point => {
  return {
    type: 'RESET_POINT_SYSTEM',
    payload: point,
  };
};

export const setpointSystem = point => {
  return {
    type: 'SET_CUSTOMER_POINT',
    payload: point,
  };
};
export const changeForgetPass = text => {
  return {
    type: 'SET_FORGET_PASS_EMAIL',
    payload: text,
  };
};
export const changeCReg = (text, ref) => {
  return {
    type: 'SET_CHANGES_DATA_MODEL',
    payload: text,
    payload1: ref,
  };
};
export const setUserRegImg = res => {
  return {
    type: 'SET_USER_REG_PROFILE_PIC',
    payload: res,
  };
};
export const changeMCode = text => {
  return {
    type: 'SET_MEMBERSHIP_CODE',
    payload: text,
  };
};
export const changeMCode2 = text => {
  return {
    type: 'SET_CUSTOMER_PASSWORD',
    payload: text,
  };
};

export const setPreviousRoute = pre_ROute => {
  return {
    type: 'SET_PREVIOUS_ROUTE',
    payload: pre_ROute,
  };
};

export const reSetUserTONull = () => {
  return {
    type: 'RESET_USER_SET_AS_NULL',
  };
};

export const changeVCode = text => {
  return {
    type: 'SET_VERIFICATION_CODE',
    payload: text,
  };
};

export const setUserInfo = data => {
  return {
    type: 'USER_INFORMATION',
    payload: data,
  };
};

export const loaderEnable = val => {
  return {
    type: 'TOGGLE_LOGIN_LOADER',
    payload: val,
  };
};

export const loaderEnableVerify = val => {
  return {
    type: 'TOGGLE_LOGIN_LOADER_VERIFY',
    payload: val,
  };
};

export const setOneSignalToken = val => {
  return {
    type: 'SET_ONESIGNAL_USER_TOKEN',
    payload: val,
  };
};

export const setSuccessUserLogin = val => {
  return {
    type: 'SUCCESS_LOGIN_INFO',
    payload: val,
  };
};

export const callPointData = key => {
  // console.warn(key.customer_id)
  return dispatch => {
    NetInfo.fetch().then(state => {
      if (state.isConnected == true) {
        let formData = new FormData();
        formData.append('customer_id', key != null ? key.customer_id : '');
        fetch(`${config_app.base_url}/pointing`, {
          method: 'POST',
          body: formData,
        })
          .then(response => response.json())
          .catch(error => console.error('Error:', error))
          .then(res => {
            if (res.status == 'success') {
              if (res.data.pointssystem != 'Disable') {
                const pontSystem = res.data;
                dispatch(setpointSystem(pontSystem));
              }
            } else {
              dispatch(startToastActivity(res.message, '2'));
            }
          });
      } else {
        dispatch(
          startToastActivity(`Please Check Your Network Connection`, '2'),
        );
      }
    });
  };
};
