import React, {Component} from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  FlatList,
  ActivityIndicator,
  Image,
} from 'react-native';
import {Avatar} from 'react-native-elements';
import {connect} from 'react-redux';
import styles from '../StyleSheet';
import CustomCartItemLength from '../CustomComp/customCartItemLength';
import {
  config_app,
  width,
  height,
  fontFamilies,
  themeColor,
  fontSizes,
} from '../__config';
import {
  setActiveRoute,
  setMenuItems,
  loaderActivity,
  reSetUserTONull,
  resetPointSystem,
  startToastActivity,
} from '../../redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CustomFoodText from '../CustomComp/customSingleItem/CustomFoodText';
import CustomIcon from '../CustomComp/customSingleItem/CustomIcon';

const DRAWER_IMG_CONTENT = width * 0.2;

class SideDrawer extends Component {
  componentDidMount = () => {
    this.props.setMenuItems();
  };

  activeMenuItem = (itemName, index) => {
    return (
      <TouchableOpacity onPress={() => this.props.navigation.closeDrawer()}>
        {/* <View style={[styles.sideDrawerMenuList, styles.activeRouteBack]}>
          <View style={[styles.flexOne, styles.centerComponent]}>
            {this.props.sidebar.menuItem[index] == 'LOGIN' ||
            this.props.sidebar.menuItem[index] == 'Reservation' ||
            this.props.sidebar.menuItem[index] == 'LOGOUT' ? (
              <CustomIcon
                iconsName={this.props.sidebar.menuItemIcon[index]}
                colorIcon={themeColor.white}
                iconSize={fontSizes.iconSize}
                iconType="mat_com"
              />
            ) : (
              <CustomIcon
                iconsName={this.props.sidebar.menuItemIcon[index]}
                colorIcon={themeColor.white}
                iconSize={fontSizes.iconSize}
                iconType="mat_icons"
              />
            )}
          </View>
          <View style={[styles.flexThree, styles.horiZontalCenter]}>
            {itemName == 'MY CART' ? (
              <View style={styles.flexRowDirec}>
                <View style={{flex: 2}}>
                  <CustomFoodText
                    heading={true}
                    headingPress={false}
                    itemData={null}
                    textStyle={[
                      styles.sideDrawerMenuTexts,
                      {
                        fontSize: fontSizes.headingSize * 0.85,
                        color: themeColor.white,
                        fontFamily: fontFamilies.menuFont,
                      },
                    ]}
                    textData={itemName}
                  />
                </View>
                <View
                  style={[
                    styles.flexOne,
                    {justifyContent: 'center', alignItems: 'center'},
                  ]}>
                  <CustomCartItemLength header_page={false} />
                </View>
              </View>
            ) : itemName == 'LOGOUT' ? (
              <View style={styles.flexRowDirec}>
                <View style={{flex: 2}}>
                  <CustomFoodText
                    heading={true}
                    headingPress={false}
                    itemData={null}
                    textStyle={[
                      styles.sideDrawerMenuTexts,
                      {
                        fontSize: fontSizes.headingSize * 0.85,
                        color: themeColor.white,
                        fontFamily: fontFamilies.menuFont,
                      },
                    ]}
                    textData={itemName}
                  />
                </View>
                <View
                  style={[
                    styles.flexOne,
                    {justifyContent: 'center', alignItems: 'center'},
                  ]}>
                  {this.props.sidebar.isLoaderActivity ? (
                    <ActivityIndicator
                      size="large"
                      color={themeColor.primary}
                    />
                  ) : null}
                </View>
              </View>
            ) : (
              <CustomFoodText
                heading={true}
                headingPress={false}
                itemData={null}
                textStyle={[
                  styles.sideDrawerMenuTexts,
                  {
                    fontSize: fontSizes.headingSize * 0.85,
                    color: themeColor.white,
                    fontFamily: fontFamilies.menuFont,
                  },
                ]}
                textData={itemName}
              />
            )}
          </View>
        </View> */}
      </TouchableOpacity>
    );
  };

  logoutUser = () => {
    this.props.loaderActivity(true);
    this.props.reSetUserTONull();
    this.props.resetPointSystem();
    AsyncStorage.removeItem(`${config_app.app_name}-login-key`);
    this.props.loaderActivity(false);
    this.props.setMenuItems();
    this.props.navigation.closeDrawer();
    this.props.navigation.navigate('FoodCatagory');
    this.props.setActiveRoute('MENU');
    this.props.startToastActivity('SuccessFully Logged Out', '2');
  };

  menuItem = (itemName, index) => {
    return (
      <TouchableOpacity
        onPress={() => {
          if (this.props.sidebar.menuRoutePage[index] == '') {
            this.logoutUser();
          } else {
            // console.warn(this.props.sidebar.menuRoutePage[index]);
            this.props.navigation.navigate(
              this.props.sidebar.menuRoutePage[index],
            );
            this.props.setActiveRoute(itemName);
          }
        }}>
        <View
          style={[
            styles.sideDrawerMenuList,
            styles.normalRouteBack,
            {justifyContent: 'center'},
          ]}>
          <View style={[styles.flexOne, styles.centerComponent]}>
            {this.props.sidebar.menuItem[index] == 'LOGIN' ||
            this.props.sidebar.menuItem[index] == 'RESERVATION' ||
            this.props.sidebar.menuItem[index] == 'LOGOUT' ? (
              <CustomIcon
                iconsName={this.props.sidebar.menuItemIcon[index]}
                colorIcon={
                  this.props.sidebar.menuItem[index] == 'LOGOUT'
                    ? themeColor.danger
                    : themeColor.black
                }
                iconSize={fontSizes.iconSize}
                iconType="mat_com"
              />
            ) : (
              <CustomIcon
                iconsName={this.props.sidebar.menuItemIcon[index]}
                colorIcon={themeColor.black}
                iconSize={fontSizes.iconSize}
                iconType="mat_icons"
              />
            )}
          </View>

          <View
            style={[
              styles.flexThree,
              styles.horiZontalCenter,
              {justifyContent: 'center'},
            ]}>
            {itemName == 'MY CART' ? (
              <View style={[styles.flexRowDirec, {justifyContent: 'center'}]}>
                <View style={{flex: 2}}>
                  <CustomFoodText
                    heading={true}
                    headingPress={false}
                    itemData={null}
                    textStyle={[
                      styles.sideDrawerMenuTexts,
                      {
                        fontSize: fontSizes.headingSize * 0.85,
                        color: themeColor.black,
                        fontFamily: fontFamilies.menuFont,
                      },
                    ]}
                    textData={itemName}
                  />
                </View>
                <View
                  style={[
                    styles.flexOne,
                    {justifyContent: 'center', alignItems: 'center'},
                  ]}>
                  <CustomCartItemLength header_page={false} />
                </View>
              </View>
            ) : (
              <CustomFoodText
                heading={true}
                headingPress={false}
                itemData={null}
                textStyle={[
                  styles.sideDrawerMenuTexts,
                  {
                    fontSize: fontSizes.headingSize * 0.85,
                    color: themeColor.black,
                    fontFamily: fontFamilies.menuFont,
                  },
                ]}
                textData={itemName}
              />
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  renderItem = (item, index) => {
    const itemName = item.item;
    if (this.props.sidebar.activeRoute == itemName) {
      return this.activeMenuItem(itemName, item.index);
    } else {
      return this.menuItem(itemName, item.index);
    }
  };

  getPowerText = () => {
    if (this.props.food.powerbytxt == '') {
      return (
        <Text style={[styles.sideDrawerText, styles.developedBySize]}>
          Developed By {'\n'} LMK-Tech, www.lamuka-tech.com
        </Text>
      );
    } else {
      return (
        <Text style={[styles.sideDrawerText, styles.developedBySize]}>
          Developed By {'\n'} {this.props.food.powerbytxt} LMK-Tech, www.lamuka-tech.com
        </Text>
      );
    }
  };

  render() {
    return (
      <View style={[styles.container]}>
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            height: height + 50,
            width: width * 0.8,
            zIndex: -100,
          }}>
          <View
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              height: height + 50,
              width: width * 0.8,
              zIndex: -90,
              backgroundColor: themeColor.primaryToast2,
            }}
          />
          <Image
            source={require('../../assets/images/BHOJON-SPLASH.png')}
            style={{
              width: width * 0.8,
              height: height + 50,
              resizeMode: 'cover',
              zIndex: -100,
            }}
          />
        </View>

        <View
          style={[
            styles.sideDrawerTop,
            {zIndex: 100, height: width * 0.6, justifyContent: 'center'},
          ]}>
          {this.props.login.userProfile == '' ||
          this.props.login.userProfile == null ||
          this.props.login.userProfile.customer_picture == '' ? (
            <View
              style={{
                resizeMode: 'contain',
                width: DRAWER_IMG_CONTENT,
                height: DRAWER_IMG_CONTENT,
                borderRadius: DRAWER_IMG_CONTENT / 2,
                overflow: 'hidden',
                borderWidth: 2,
                borderColor: themeColor.app_bg,
              }}>
              <Image
                source={require('../../assets/images/user-avatar.png')}
                style={{
                  resizeMode: 'contain',
                  width: DRAWER_IMG_CONTENT,
                  height: DRAWER_IMG_CONTENT,
                  borderRadius: DRAWER_IMG_CONTENT / 2,
                  overflow: 'hidden',
                }}
              />
            </View>
          ) : (
            <View
              style={{
                resizeMode: 'contain',
                width: DRAWER_IMG_CONTENT,
                height: DRAWER_IMG_CONTENT,
                borderRadius: DRAWER_IMG_CONTENT / 2,
                overflow: 'hidden',
                borderWidth: 2,
                borderColor: themeColor.app_bg,
                backgroundColor: themeColor.secondary,
              }}>
              <Image
                source={{uri: this.props.login.userProfile.UserPictureURL}}
                style={{
                  resizeMode: 'contain',
                  width: DRAWER_IMG_CONTENT,
                  height: DRAWER_IMG_CONTENT,
                  borderRadius: DRAWER_IMG_CONTENT / 2,
                  overflow: 'hidden',
                }}
              />
            </View>
          )}

          {this.props.login.userProfile == null ? (
            <CustomFoodText
              heading={true}
              headingPress={false}
              itemData={null}
              textStyle={{
                fontSize: fontSizes.headingSize,
                marginTop: width * 0.025,
                color: themeColor.white,
                fontFamily: fontFamilies.menuFont,
                textTransform: 'uppercase',
              }}
              textData={config_app.app_name}
            />
          ) : (
            <CustomFoodText
              heading={true}
              headingPress={false}
              itemData={null}
              textStyle={{
                fontSize: fontSizes.headingSize,
                marginTop: width * 0.03,
                color: themeColor.white,
                fontFamily: fontFamilies.menuFont,
                textTransform: 'uppercase',
              }}
              textData={this.props.login.userProfile.customer_name}
            />
          )}

          {this.props.login.pointData == null ? null : (
            <View
              style={{
                flexDirection: 'row',
                paddingHorizontal: fontSizes.containerSpace * 4,
                paddingTop: fontSizes.containerSpace,
              }}>
              <View style={{flex: 1, alignItems: 'flex-end'}}>
                <CustomFoodText
                  heading={false}
                  headingPress={false}
                  itemData={null}
                  textStyle={{
                    fontSize: fontSizes.bodySize,
                    color: themeColor.white,
                    lineHeight: fontSizes.bodySize * 1.3,
                    fontFamily: fontFamilies.menuFont,
                  }}
                  textData={`${this.props.login.pointData.membershiplabel}`}
                />
              </View>
            </View>
          )}

          <View
            style={{
              position: 'absolute',
              right: 10,
              top: 30,
              paddingVertical: 12,
              paddingHorizontal: 15,
            }}>
            <TouchableOpacity
              onPress={() => this.props.navigation.closeDrawer()}>
              <CustomIcon
                iconsName="arrowleft"
                colorIcon={themeColor.white}
                iconSize={fontSizes.iconSize}
                iconType="ant_design"
              />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          bounces={false}
          style={[{marginVertical: 3, width: '100%', backgroundColor: '#FFF'}]}
          showsVerticalScrollIndicator={false}>
          <FlatList
            showsVerticalScrollIndicator={false}
            bounces={false}
            data={this.props.sidebar.menuItem}
            renderItem={(item, index) => this.renderItem(item, index)}
            keyExtractor={(item, index) => index.toString()}
          />
        </ScrollView>

        <View style={[styles.sideDrawerBottom]}>{this.getPowerText()}</View>
      </View>
    );
  }
}

const mapStateToProps = state => {
  // console.warn(state.login.userProfile);
  return {
    sidebar: state.sidebar,
    theme: state.theme,
    login: state.login,
    food: state.food,
  };
};

const mapDispatchToProps = dispatch => {
  return {
    setActiveRoute: val => dispatch(setActiveRoute(val)),
    startToastActivity: (val, pre) => dispatch(startToastActivity(val, pre)),
    setMenuItems: () => dispatch(setMenuItems()),
    loaderActivity: () => dispatch(loaderActivity()),
    reSetUserTONull: () => dispatch(reSetUserTONull()),
    resetPointSystem: () => dispatch(resetPointSystem()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(SideDrawer);
