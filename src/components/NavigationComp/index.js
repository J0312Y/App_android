import React, {Component} from 'react';
import {PermissionsAndroid, BackHandler, Dimensions} from 'react-native';

import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {createDrawerNavigator} from '@react-navigation/drawer';
import FoodCatagory from '../FoodCatagory';
import Favourite from '../Favourite';
import MyCart from '../MyCart';
import MyOffer from '../MyOffer';
import SignInSignUp from '../SignInSignUp';
import Verification from '../SignInSignUp/Verification';
import FoodItemDetails from '../FoodItemDetails';
import OrderList from '../OrderList';
import CheckOut from '../CheckOut';
import PayMethode from '../PayMethode';
import OnlinePayment from '../OnlinePayment';
import SIngleOrderView from '../OrderList/SIngleOrderView';
import OrederSuccess from '../OrederStatus/OrederSuccess';
import OrederFail from '../OrederStatus/OrederFail';
import SideDrawer from './SideDrawer';
import Membership from '../Membership';
import Forget from '../SignInSignUp/Forget';
import Registration from '../SignInSignUp/Registration';
import Reservation from '../Reservation';
import ReservationList from '../Reservation/ReservationList';
import ConfirmReservation from '../Reservation/ConfirmReservation';
import SuccessReservation from '../Reservation/SuccessReservation';

const width = Dimensions.get('screen').width;

const Drawer = createDrawerNavigator();
const DrawerScreen = () => (
  <Drawer.Navigator
    options={{
      headerShown: false,
      gestureEnabled: true,
      gesttureDirection: 'horizontal',
      // ...TransitionPresets.SlideFromRightIOS,
    }}
    drawerContent={props => {
      return <SideDrawer {...props} />;
    }}
    overlayColor="transparent"
    // ontentContainerStyle={{flex: 1}}
    // screenOptions={{
    //   activeBackgroundColor: 'transparent',
    //   activeTintColor: 'white',
    //   inactiveTintColor: 'white',
    // }}

    screenOptions={{
      drawerStyle: {
        backgroundColor: '#c6cbef',
        width: width * 0.8,
      },
    }}
    // sceneContainerStyle={{backgroundColor: 'transparent'}}
    initialRouteName="Dashboard">
    <Drawer.Screen
      options={{headerShown: false}}
      name="Dashboard"
      component={DashScreen}
    />
  </Drawer.Navigator>
);

const DashStack = createStackNavigator();
const DashScreen = () => (
  <DashStack.Navigator
    options={{
      headerShown: false,
      gestureEnabled: true,
      gesttureDirection: 'horizontal',
      // ...TransitionPresets.SlideFromRightIOS,
    }}>
    <DashStack.Screen
      options={{headerShown: false}}
      name="FoodCatagory"
      component={FoodCatagory}
    />
    <DashStack.Screen
      options={{headerShown: false}}
      name="SIngleOrderView"
      component={SIngleOrderView}
    />
    <DashStack.Screen
      options={{headerShown: false}}
      name="OrederSuccess"
      component={OrederSuccess}
    />
    <DashStack.Screen
      options={{headerShown: false}}
      name="OrederFail"
      component={OrederFail}
    />
    <DashStack.Screen
      options={{headerShown: false}}
      name="Reservation"
      component={Reservation}
    />
    <DashStack.Screen
      name="ConfirmReservation"
      component={ConfirmReservation}
    />
    <DashStack.Screen
      options={{headerShown: false}}
      name="Favourite"
      component={Favourite}
    />
    <DashStack.Screen
      options={{headerShown: false}}
      name="SuccessReservation"
      component={SuccessReservation}
    />
    <DashStack.Screen
      options={{headerShown: false}}
      name="Forget"
      component={Forget}
    />
    <DashStack.Screen
      options={{headerShown: false}}
      name="Registration"
      component={Registration}
    />
    <DashStack.Screen
      options={{headerShown: false}}
      name="MyCart"
      component={MyCart}
    />
    <DashStack.Screen
      options={{headerShown: false}}
      name="MyOffer"
      component={MyOffer}
    />
    <DashStack.Screen
      options={{headerShown: false}}
      name="SignInSignUp"
      component={SignInSignUp}
    />
    <DashStack.Screen
      options={{headerShown: false}}
      name="Verification"
      component={Verification}
    />
    <DashStack.Screen
      options={{headerShown: false}}
      name="OrderList"
      component={OrderList}
    />
    <DashStack.Screen
      options={{headerShown: false}}
      name="CheckOut"
      component={CheckOut}
    />
    <DashStack.Screen
      options={{headerShown: false}}
      name="FoodItemDetails"
      component={FoodItemDetails}
    />
    <DashStack.Screen
      options={{headerShown: false}}
      name="ReservationList"
      component={ReservationList}
    />
    <DashStack.Screen
      options={{headerShown: false}}
      name="PayMethode"
      component={PayMethode}
    />
    <DashStack.Screen
      options={{headerShown: false}}
      name="OnlinePayment"
      component={OnlinePayment}
    />
    <DashStack.Screen
      options={{headerShown: false}}
      name="Membership"
      component={Membership}
    />
  </DashStack.Navigator>
);

const AuthStack = createStackNavigator();
const AuthScreen = () => (
  <AuthStack.Navigator
    screenOptions={{
      headerShown: false,
      gestureEnabled: true,
      gesttureDirection: 'horizontal',
      // ...TransitionPresets.SlideFromRightIOS,
    }}>
    <AuthStack.Screen
      options={{headerShown: false}}
      name="AppDrawer"
      component={DrawerScreen}
    />
  </AuthStack.Navigator>
);

class NavigationComp extends Component {
  render() {
    return (
      <NavigationContainer>
        <AuthScreen />
      </NavigationContainer>
    );
  }
}

export default NavigationComp;

// const AppStackNavigator = createStackNavigator(
//   {
//     FoodCatagory: {
//       screen: FoodCatagory,
//     },
//     SIngleOrderView: {
//       screen: SIngleOrderView,
//     },
//     OrederSuccess: {
//       screen: OrederSuccess,
//     },
//     OrederFail: {
//       screen: OrederFail,
//     },
//     Reservation: {
//       screen: Reservation,
//     },
//     ConfirmReservation: {
//       screen: ConfirmReservation,
//     },
//     Favourite: {
//       screen: Favourite,
//     },
//     SuccessReservation: {
//       screen: SuccessReservation,
//     },
//     Forget: {
//       screen: Forget,
//     },
//     Registration: {
//       screen: Registration,
//     },
//     MyCart: {
//       screen: MyCart,
//     },
//     MyOffer: {
//       screen: MyOffer,
//     },
//     SignInSignUp: {
//       screen: SignInSignUp,
//     },
//     Verification: {
//       screen: Verification,
//     },
//     OrderList: {
//       screen: OrderList,
//     },
//     CheckOut: {
//       screen: CheckOut,
//     },
//     FoodItemDetails: {
//       screen: FoodItemDetails,
//     },
//     ReservationList: {
//       screen: ReservationList,
//     },
//     PayMethode: {
//       screen: PayMethode,
//     },
//     OnlinePayment: {
//       screen: OnlinePayment,
//     },
//     Membership: {
//       screen: Membership,
//     },
//   },

// );

// const AppdrowerNavigator = createDrawerNavigator(
//   {
//     Dashboard: {
//       screen: AppStackNavigator,
//     },
//   },
//   {
//     initialRouteName: 'Dashboard',
//     drawerPosition: 'left',
//     drawerType: 'slide',
//     contentComponent: props => <SideDrawer {...props} />,
//     drawerOpenRoute: 'DrawerOpen',
//     drawerCloseRoute: 'DrawerClose',
//     drawerToggleRoute: 'DrawerToggle',
//     drawerWidth: WIDTH * 0.75,
//     drawerBackgroundColor: 'rgba(255,255,255,0)',
//     navigationOptions: {
//       drawerLockMode: 'locked-close',
//       disableGestures: false,
//     },
//   },
// );
