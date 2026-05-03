import React from 'react';
import {View, Text, StyleSheet, Dimensions} from 'react-native';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontIcon from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
let width = Dimensions.get('screen').width;
import {
  config_app,
  fontFamilies,
  themeColor,
  fontSizes,
} from './../__config/index';
import CustomCartItemLength from '../CustomComp/customCartItemLength';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {connect} from 'react-redux';
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

const TabBarComponent = ({navmenu, navOffers, navAccount, navCart, active}) => {
  return (
    <View style={{height: width * 0.166, justifyContent: 'center'}}>
      <View style={{flexDirection: 'row'}}>
        <View style={{flex: 1, alignItems: 'center'}}>
          <TouchableOpacity
            onPress={() => {
              navmenu();
            }}>
            <View>
              <View style={{alignItems: 'center'}}>
                <MaterialIcons
                  name="local-restaurant"
                  style={{color: themeColor.danger}}
                  size={width * 0.052}
                />
              </View>
              <Text style={{color: themeColor.danger, fontSize: width * 0.038}}>
                Home
              </Text>
            </View>
          </TouchableOpacity>
        </View>
        <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
          <TouchableOpacity
            onPress={() => {
              navOffers();
            }}>
            <View>
              <View style={{alignItems: 'center'}}>
                <MaterialIcons
                  name="local-offer"
                  style={{color: 'white'}}
                  size={width * 0.052}
                />
              </View>
              <Text style={{color: 'white', fontSize: width * 0.038}}>
                Offers
              </Text>
            </View>
          </TouchableOpacity>
        </View>
        <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
          <TouchableOpacity
            onPress={() => {
              navCart();
            }}>
            <View>
              <View style={{alignItems: 'center'}}>
                <MaterialIcons
                  name="shopping-cart"
                  style={{color: 'white'}}
                  size={width * 0.052}
                />
              </View>
              <Text style={{color: 'white', fontSize: width * 0.038}}>
                Cart
              </Text>
            </View>
          </TouchableOpacity>
          <View
            style={{
              position: 'absolute',
              top: -width * 0.025,
              left: width * 0.136,
            }}>
            <CustomCartItemLength header_page={false} />
          </View>
        </View>
        <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
          <TouchableOpacity
            onPress={() => {
              navAccount();
            }}>
            <View>
              <View style={{alignItems: 'center'}}>
                <MaterialIcons
                  name="switch-account"
                  style={{color: 'white'}}
                  size={width * 0.052}
                />
              </View>
              <Text style={{color: 'white', fontSize: width * 0.038}}>
                Account
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const mapStateToProps = state => {
  // console.warn(state.login.userProfile);
  return {
    login: state.login,
  };
};

const mapDispatchToProps = dispatch => {
  return {
    setActiveRoute: val => dispatch(setActiveRoute(val)),
    // startToastActivity  : (val, pre) => dispatch(startToastActivity(val,pre)),
    // setMenuItems    : ()    => dispatch(setMenuItems()),
    // loaderActivity  : ()    => dispatch(loaderActivity()),
    // reSetUserTONull : ()    => dispatch(reSetUserTONull()),
    // resetPointSystem: ()    => dispatch(resetPointSystem()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(TabBarComponent);
