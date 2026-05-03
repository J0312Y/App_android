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
import {changeCheckStatus, startToastActivity} from '../index';

export const foodPageInc = index => {
  return {
    type: 'FOODMAIN_PAGE_INC',
    payload: index,
  };
};

export const foodPageDec = index => {
  return {
    type: 'FOODMAIN_PAGE_DEC',
    payload: index,
  };
};

export const toggleSearch = val => {
  return {
    type: 'TOGGLE_SEARCH',
    payload: val,
  };
};

export const startRefreshItems = val => {
  return {
    type: 'START_REFRESH_LOADER',
    payload: val,
  };
};

export const onTextChange = val => {
  return {
    type: 'CHANGE_SEARCH_TEXT',
    payload: val,
  };
};

export const setAllFoodList = (
  sliderinfo,
  Category,
  activeRoute,
  powerText,
) => {
  return {
    type: 'SET_SLIDER_CATAGORY',
    payload: sliderinfo,
    payload1: Category,
    payload2: activeRoute,
    payload3: powerText,
  };
};

export const setFoodItemWithFilter = data => {
  return {
    type: 'SEARCH_FILTERED_DATA',
    payload: data,
  };
};

export const setNetworkConnectionFail = () => {
  return {
    type: 'SET_NETWORK_CONNECTION_FAIL',
  };
};

export const setFoodItems = (
  Restaurantvat,
  iteminfo,
  CurrencyIcon,
  activeRoute,
  service,
  shippinginfo,
) => {
  return {
    type: 'SET_FOOD_LIST_ITEM',
    payload: Restaurantvat,
    payload1: iteminfo,
    payload2: CurrencyIcon,
    payload3: activeRoute,
    payload4: service,
    payload5: shippinginfo,
  };
};

export const callAllFoodItems = (key, user_id) => {
  return dispatch => {
    NetInfo.fetch().then(state => {
      if (state.isConnected == true) {
        let formData = new FormData();
        formData.append('android', key);
        fetch(`${config_app.base_url}/categorylist`, {
          method: 'POST',
          body: formData,
        })
          .then(response => response.json())
          .catch(error => console.error('Error:', error))
          .then(res => {
            console.log(res.data, 'here is category');
            if (res.status == 'success') {
              let category = {
                CategoryID: '',
                Name: 'ALL',
                categoryimage:
                  'http://206.189.39.44/application/modules/itemmanage/assets/images/2022-10-19/d2.png',
              };
              let array = res.data.Category;
              array.unshift(category);
              const sliderinfo = res.data.sliderinfo;
              const activeRoute = res.data.Category[0].CategoryID;
              const powerText = res.data.powertxt;
              dispatch(
                setAllFoodList(sliderinfo, array, activeRoute, powerText),
              );
              dispatch(callFoodListItems(activeRoute, user_id));
            } else {
              const sliderinfo = [];
              const Category = [];
              const activeRoute = null;
              const powerText = '';
              dispatch(
                setAllFoodList(sliderinfo, Category, activeRoute, powerText),
              );
              dispatch(startToastActivity(res.message, '2'));
            }
          });
      } else {
        dispatch(setNetworkConnectionFail());
        dispatch(
          startToastActivity(`Please Check Your Network Connection`, '2'),
        );
        // if (Platform.OS == 'ios') {
        //   Toast.show('Please Check Your Network Connection', Toast.LONG);
        // } else {
        //   ToastAndroid.showWithGravityAndOffset(
        //     'Please Check Your Network Connection',
        //     ToastAndroid.LONG,
        //     ToastAndroid.BOTTOM,
        //     25,
        //     50,
        //   );
        // }
      }
    });
  };
};

export const foodLoaderStart = () => {
  return {
    type: 'START_FOOD_LOADER',
  };
};

export const setActiveRouteCatagory = route => {
  return {
    type: 'SET_ACTIVE_CATAGORYROUTE_DATA',
    payload: route,
  };
};

export const setEstimateDelivaryTime = data => {
  return {
    type: 'SET_ESTIMATE_DELIVARY_TIME',
    payload: data,
  };
};

export const callEstimateServeTime = () => {
  return dispatch => {
    NetInfo.fetch().then(state => {
      if (state.isConnected) {
        let formData = new FormData();
        formData.append('android', 123);
        fetch(`${config_app.base_url}/reservationtime`, {
          method: 'POST',
          body: formData,
        })
          .then(response => response.json())
          .catch(error => console.error('Error:', error))
          .then(data => {
            let OpenCloseData = data;
            dispatch(setEstimateDelivaryTime(OpenCloseData.data));
          });
      } else {
        dispatch(setNetworkConnectionFail());
        dispatch(
          startToastActivity(`Please Check Your Network Connection`, '2'),
        );
        // if (Platform.OS == 'ios') {
        //   Toast.show('Please Check Your Network Connection', Toast.LONG);
        // } else {
        //   ToastAndroid.showWithGravityAndOffset(
        //     'Please Check Your Network Connection',
        //     ToastAndroid.LONG,
        //     ToastAndroid.BOTTOM,
        //     25,
        //     50,
        //   );
        // }
      }
    });
  };
};

export const callFoodListItems = (route, user_id) => {
  return dispatch => {
    // console.warn(user_id);
    dispatch(foodLoaderStart());
    dispatch(setActiveRouteCatagory(route));
    NetInfo.fetch().then(state => {
      if (state.isConnected == true) {
        let formData = new FormData();
        formData.append('android', 123);
        formData.append(
          'CategoryID',
          route == '' || route == null ? '' : parseInt(route),
        );
        formData.append(
          'customer_id',
          user_id != null ? user_id.customer_id : '',
        );
        fetch(`${config_app.base_url}/foodlist`, {
          method: 'POST',
          body: formData,
        })
          .then(response => response.json())
          .catch(error => console.error('Error:', error))
          .then(res => {
            if (res.status == 'success') {
              const iteminfo = res.data.iteminfo.map(singleItem => {
                if (singleItem.price != '') {
                  return {
                    ...singleItem,
                    total: (
                      parseFloat(singleItem.total) -
                      parseFloat(singleItem.total) *
                        (parseFloat(singleItem.OffersRate) / 100)
                    ).toFixed(2),
                  };
                }
              });
              console.log(
                iteminfo,
                'iteminfoiteminfoiteminfoiteminfo 090909090',
              );
              const Restaurantvat = res.data.Restaurantvat;
              // const iteminfo = res.data.iteminfo;
              const CurrencyIcon = res.data.CurrencyIcon;
              const activeRoute = route;
              const service = res.data.servicecharge;
              const shippinginfo = res.data.shippinginfo;
              dispatch(
                setFoodItems(
                  Restaurantvat,
                  iteminfo,
                  CurrencyIcon,
                  activeRoute,
                  service,
                  shippinginfo,
                ),
              );
              dispatch(changeCheckStatus(shippinginfo[0]));
            } else {
              const Restaurantvat = [];
              const iteminfo = [];
              const CurrencyIcon = '$';
              const activeRoute = route;
              const service = '';
              const shippinginfo = [];
              const FirstShipInfo = null;
              dispatch(
                setFoodItems(
                  Restaurantvat,
                  iteminfo,
                  CurrencyIcon,
                  activeRoute,
                  service,
                  shippinginfo,
                ),
              );
              dispatch(changeCheckStatus(FirstShipInfo));
              // dispatch(startToastActivity(res.message, '2'))
            }
          });
      } else {
        dispatch(setNetworkConnectionFail());
        dispatch(
          startToastActivity(`Please Check Your Network Connection`, '2'),
        );
        // if (Platform.OS == 'ios') {
        //   Toast.show('Please Check Your Network Connection', Toast.LONG);
        // } else {
        //   ToastAndroid.showWithGravityAndOffset(
        //     'Please Check Your Network Connection',
        //     ToastAndroid.LONG,
        //     ToastAndroid.BOTTOM,
        //     25,
        //     50,
        //   );
        // }
      }
    });
  };
};
