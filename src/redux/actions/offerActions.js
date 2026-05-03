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
import {startToastActivity} from '../index';

export const foodPageIncOffer = index => {
  return {
    type: 'FOODMAIN_PAGE_INC_OFFER',
    payload: index,
  };
};

export const foodPageDecOffer = index => {
  return {
    type: 'FOODMAIN_PAGE_DEC_OFFER',
    payload: index,
  };
};

export const setOfferFoodItems = offerFoodItem => {
  return {
    type: 'SET_OFFER_FOOD_ITEMS',
    payload: offerFoodItem,
  };
};

export const setRefreshOffer = status => {
  return {
    type: 'SET_OFFER_REFRESH',
    payload: status,
  };
};

export const setNetworkFalse = status => {
  return {
    type: 'SET_OFFERNETWOR_STATUS',
    payload: status,
  };
};

export const callOfferFood = (key, user_id) => {
  return dispatch => {
    NetInfo.fetch().then(state => {
      if (state.isConnected == true) {
        let formData = new FormData();
        formData.append('android', key);
        formData.append(
          'customer_id',
          user_id != null ? user_id.customer_id : '',
        );
        fetch(`${config_app.base_url}/offeritem`, {
          method: 'POST',
          body: formData,
        })
          .then(response => response.json())
          .catch(error => console.error('Error:', error))
          .then(res => {
            if (res.status == 'success') {
              let offerFoodItem = res.data.iteminfo.map(singleItem => {
                if (singleItem.price != '') {
                  let customizeItem = {
                    ...singleItem,
                    total:
                      parseFloat(singleItem.total) -
                      parseFloat(singleItem.total) *
                        (parseFloat(singleItem.OffersRate) / 100),
                  };
                  // console.warn(customizeItem,'Rjj')
                  return customizeItem;
                }
              });
              dispatch(setOfferFoodItems(offerFoodItem));
            } else {
              const offerFoodItem = [];
              dispatch(setOfferFoodItems(offerFoodItem));
            }
          });
      } else {
        const isNetwork = false;
        dispatch(setNetworkFalse(isNetwork));
        dispatch(
          startToastActivity(`Please Check Your Network Connection`, '2'),
        );
      }
    });
  };
};
