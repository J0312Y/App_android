import {ToastAndroid, Platform} from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import {
  config_app,
  width,
  height,
  fontFamilies,
  themeColor,
  fontSizes,
} from '../../components/__config';
import {setSuccessUserLogin} from '../index';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {startToastActivity} from '../index';

export const setProfileValue = details => {
  return {
    type: 'SET_USER_PROFILE_FOR_EDIT',
    payload: details,
  };
};

export const setProfileUpdateImg = details => {
  return {
    type: 'SET_PROFILE_UPDATE_IMG_DATA',
    payload: details,
  };
};

export const updateProfileText = (text, prefix) => {
  return {
    type: 'UPDATE_PROFILE_TEXT_ONCHANGE',
    payload: text,
    payload1: prefix,
  };
};

export const startLoader = val => {
  return {
    type: 'UPDATE_BTN_LOADER',
    payload: val,
  };
};

export const updateBtnPressed = profile => {
  return dispatch => {
    dispatch(startLoader(true));
    NetInfo.fetch().then(state => {
      if (state.isConnected == true) {
        let formData = new FormData();

        formData.append('Customerid', profile.profileDetails.customer_id);
        formData.append('customer_name', profile.name);
        formData.append('email', profile.email);
        formData.append('mobile', profile.contact);
        formData.append('oldpassword', profile.pass);
        formData.append('password', profile.newPass);
        formData.append('Address', profile.address);
        formData.append('favouriteaddress', profile.address2);
        formData.append(
          'UserPicture',
          profile.updateImgDta == '' ? '' : profile.updateImgDta,
        );

        // console.warn(profile.updateImgDta)
        // formData.append('UserPicture', profile.fileName == '' ? '' : {
        //     uri: profile.profile_pic,
        //     type: 'image/*',
        //     name: 'restaurent' + profile.fileName,
        // });

        fetch(`${config_app.base_url}/updateprofile`, {
          method: 'POST',
          body: formData,
        })
          .then(response => response.json())
          .catch(error => console.error('Error:', error))
          .then(res => {
            // console.warn(res);
            if (res.status == 'success') {
              dispatch(setSuccessUserLogin(res.data));
              AsyncStorage.setItem(
                `${config_app.app_name}-login-key`,
                JSON.stringify(res.data),
              );
              dispatch(startToastActivity(res.message, '1'));
              dispatch(startLoader(false));
            } else {
              dispatch(startToastActivity(res.data, '2'));
              dispatch(startLoader(false));
            }
          });
      } else {
        dispatch(startLoader(false));
        dispatch(
          startToastActivity(`Please Check Your Network Connection`, '2'),
        );
        // dispatch(setNetworkConnectionFail());
        // if (Platform.OS == 'ios') {
        //     Toast.show('Please Check Your Network Connection', Toast.LONG);
        // } else {
        //     ToastAndroid.showWithGravityAndOffset(
        //         'Please Check Your Network Connection',
        //         ToastAndroid.LONG,
        //         ToastAndroid.BOTTOM,
        //         25,
        //         50,
        //     );
        // }
      }
    });
  };
};
