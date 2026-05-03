/* eslint-disable no-dupe-keys */
import {StyleSheet, Dimensions, Platform} from 'react-native';
import {fontFamilies, themeColor, fontSizes} from './__config';

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

const CONTAINER_VERTICAL_SPACES = height * 0.025;
const CONTAINER_HORIZONTAL_SPACES = fontSizes.containerSpace;

const PrimaryColor = themeColor.primary;
const PrimaryActiveColor = themeColor.primary;
const primaryBackColors = '#fff';

const IMG_SIZE = width * 0.55;

const styles = StyleSheet.create({
  customImageStyle: {
    width: '100%',
    // height:10
  },
  flexRowDirec: {
    flexDirection: 'row',
  },
  alignCenterItems: {
    alignItems: 'center',
  },
  monReg: {
    fontSize: width < 390 ? 13 : 16,
    fontFamily: fontFamilies.paraFont,
    // backgroundColor:'#000'
  },
  OnlyPrice: {
    fontSize: width < 390 ? 12 : 16,
    // backgroundColor:'#000'
  },
  monBold: {
    fontSize: width < 390 ? 14 : 18,
    // fontFamily:fontFamilies.headingFont,
    // textTransform: 'capitalize',
  },
  monsemibold: {
    fontSize: width < 390 ? 13 : 21,
    fontFamily: fontFamilies.paraFont,
    color: '#000',
    textTransform: 'capitalize',
  },
  monsemibolds: {
    fontSize: width < 390 ? 11 : 14,
    fontFamily: fontFamilies.headingFont,
  },
  marTopFive: {
    marginTop: 5,
  },
  marTopTwo: {
    marginTop: 2,
  },
  marRightFive: {
    marginTop: 5,
  },
  flexOne: {
    flex: 1,
  },
  flexThree: {
    flex: 3,
  },
  //Custom Menu Header Text Design
  container: {
    flex: 1,
    // backgroundColor: themeColor.app_bg,
  },
  statusBarStyle: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: width,
    // height: Platform.OS == 'ios' && height > 740 ? 35  : Platform.OS == 'ios' && height < 740 ? 20 : 0,
    backgroundColor: themeColor.primary,
    zIndex: 99999,
  },
  marginTopForiOS: {
    // marginTop: Platform.OS == 'ios' && height > 740 ? 35  : Platform.OS == 'ios' && height < 740 ? 20 : 0,
    // backgroundColor: themeColor.app_bg,
  },
  horiZontalCenter: {
    justifyContent: 'center',
  },
  primaryBackColor: {
    backgroundColor: PrimaryColor,
  },
  primaryBackColors: {
    backgroundColor: primaryBackColors,
  },
  headingBarHeight: {
    height: 70,
  },
  sideDrawerMenuList: {
    flexDirection: 'row',
    paddingVertical: width < 390 ? 14 : 17,
  },
  activeRouteBack: {
    backgroundColor: themeColor.primary,
    color: '#fff',
  },
  normalRouteBack: {},
  sideDrawerMenuText: {
    color: '#fff',
    fontFamily: fontFamilies.headingFont,
    fontSize: width < 390 ? 17 : 23,
    textTransform: 'capitalize',
  },
  sideDrawerMenuTexts: {
    color: '#000',
  },
  sideDrawerText: {
    fontSize: fontSizes.bodySize,
    fontWeight: '700',
    color: '#fff',
    fontFamily: fontFamilies.menuFont,
    // paddingVertical: 15,
    // paddingHorizontal: 30,
    textAlign: 'center',
  },
  developedBySize: {
    fontSize: fontSizes.bodySize * 0.65,
    lineHeight: fontSizes.bodySize * 0.65 * 2,
  },
  sideDrawerText2: {
    fontFamily: fontFamilies.headingFont,
  },
  sideDrawerTop: {
    alignItems: 'center',
    // paddingTop: 35,
    paddingBottom: 5,
    // borderBottomWidth: 1,
    // borderBottomColor: '#CBCBCB',
  },
  sideDrawerBottom: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 70,
  },
  text: {
    color: 'green',
  },
  centerComponent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: '800',
    color: 'red',
    fontFamily: fontFamilies.headingFont,
  },
  menuStyleTopHeader: {
    fontSize: width < 390 ? 16 : 23,
    fontWeight: '800',
    color: '#000',
    fontFamily: fontFamilies.headingFont,
  },

  bottomMenuView: {
    height: 100,
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  bottomMenuIconStyle: {
    alignSelf: 'center',
    fontSize: 18,
    marginBottom: 3,
    color: '#fff',
  },
  bottomMenu: {
    textAlign: 'center',
    fontSize: width < 390 ? 10 : 13,
    color: '#fff',
    fontFamily: fontFamilies.headingFont,
  },
  textsearch: {
    // borderWidth:1,
    // borderColor: '#ececec',
    // marginHorizontal:25,
    // backgroundColor:'rgba(255,255,255,.8)',
    marginLeft: 50,
    // marginTop: 20,
    borderRadius: 10,
    paddingHorizontal: 10,
    flexDirection: 'row',
  },

  //Latest Food Item View

  latestFoodItemView: {
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    borderRadius: fontSizes.containerSpace / 3,
    width: '92%',
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    height: width * 0.28,
    // height: height < 550 ? 110 : 140,
  },
  paddHorizTwenty: {
    paddingHorizontal: 15,
    paddingTop: 5,
  },
  typoBold: {
    fontSize: 15,
    fontFamily: fontFamilies.headingFont,
  },
  typoemibold: {
    fontSize: width < 390 ? 14 : 17,
    fontFamily: fontFamilies.headingFont,
  },
  addToCardWidthEighty: {
    width: width < 390 ? 90 : 105,
    backgroundColor: PrimaryColor,
    alignItems: 'center',
    marginTop: 5,
    borderRadius: 0,
  },
  favIcon: {
    justifyContent: 'flex-end',
    marginTop: 2,
  },
  addToCart: {
    paddingHorizontal: 4,
    paddingVertical: 5,
    color: '#fff',
  },
  foodName: {
    color: '#333',
  },
  renderItemText: {
    flex: 3.5,
    paddingHorizontal: '3%',
  },
  renImage: {
    width: '100%',
    height: height < 550 ? 80 : 100,
    borderRadius: 6,
  },
  renImageFav: {
    width: '100%',
    height: '100%',
    // height: height < 550 ? 80 : 100,
    borderRadius: 6,
    resizeMode: 'contain',
  },
  renderImg: {
    flex: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  singleFood: {
    width: '98%',
    borderColor: '#ececec',
    paddingVertical: 10,
    marginBottom: 15,
    borderRadius: 6,
    backgroundColor: 'white',
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  spinner: {
    marginBottom: 80,
  },
  searchBarSeachImg: {
    marginTop: width < 390 ? 16 : 16,
    color: '#000',
  },
  spinnerIconStyle: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '50%',
  },

  orderCart: {
    marginHorizontal: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: PrimaryColor,
  },
  inemSingleFood: {
    borderColor: '#ececec',
    backgroundColor: '#ececec',
    flex: 1,
    borderWidth: 1,
    marginBottom: 10,
  },
  inemSingleFood2: {
    borderColor: '#ececec',
    backgroundColor: '#ececec',
    borderWidth: 1,
    marginBottom: 10,
  },
  orderbtn: {
    color: '#000',
    paddingHorizontal: 20,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: PrimaryColor,
    borderRadius: 0,
    alignItems: 'center',
  },
  modal4: {
    height: 390,
  },
  modal44: {
    height: height * 0.22,
  },
  modal_time: {
    height: 250,
  },
  addonsCon: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#e3e3e3',
    paddingVertical: 5,
  },
  offerRate: {
    marginTop: 4,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    paddingHorizontal: 8,
    paddingVertical: 3,
    color: '#fff',
    borderRadius: 5,
  },
  ItemrenImage: {
    width: '100%',
    height: 170,
    marginBottom: 15,
  },
  renCont: {
    marginBottom: 15,
  },

  // Favourite Design
  DeletIcon: {
    position: 'absolute',
    bottom: width < 390 ? 2 : 7,
    right: 15,
    width: 25,
    height: 18,
  },
  stayElevated: {
    width: '88%',
    height: 100,
    backgroundColor: 'white',
    borderRadius: 6,
    marginHorizontal: '6%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  favSingleFood: {
    borderWidth: 1,
    borderColor: '#ececec',
    paddingVertical: 10,
    marginBottom: 15,
    borderRadius: 6,
    backgroundColor: 'white',
  },
  foodlist: {
    marginHorizontal: 15,
    marginTop: 5,
  },
  offerfoodlist: {
    marginHorizontal: 0,
    marginTop: 5,
  },

  // Offer Style
  OfferrenImage: {
    width: '100%',
    height: width < 390 ? 100 : 140,
    borderRadius: 6,
    resizeMode: 'contain',
  },
  TwoRowView: {
    // borderRadius:0,
    width: '100%',
    height: width < 390 ? 100 : 140,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    resizeMode: 'contain',
  },
  offerstayElevated: {
    width: '100%',
    height: width < 390 ? 100 : 140,
    backgroundColor: 'white',
    borderRadius: fontSizes.containerSpace / 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  offerfoodName: {
    color: '#333',
    marginTop: 10,
  },
  offeraddToCart: {
    paddingHorizontal: width < 390 ? 2 : 7,
    paddingVertical: 2,
    marginTop: 8,
    borderRadius: 5,
    color: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  singleOfferItem: {
    width: '44%',
    marginHorizontal: '3%',
    marginVertical: 15,
    shadowColor: '#e3e3e3',
    shadowRadius: 10,
    shadowOpacity: 1,
    backgroundColor: '#fff',
    borderRadius: 10,
  },
  fontpageFoodItem: {
    // shadowColor: '#e3e3e3',
    // shadowRadius: 10,
    // shadowOpacity: 1,
    backgroundColor: '#fff',
    borderRadius: fontSizes.containerSpace / 3,
  },
  singleOfferItemss: {
    width: '44%',
    marginHorizontal: '3%',
    marginVertical: 15,
    shadowColor: '#e3e3e3',
    shadowRadius: 10,
    shadowOpacity: 1,
    borderRadius: 10,
  },

  ReserverenImage: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
  },
  tableView: {
    paddingHorizontal: 10,
    paddingVertical: 20,
    flexDirection: 'row',
    width: '100%',
    backgroundColor: '#fff',
  },

  // Add to cart Design
  cartsingle: {
    marginBottom: fontSizes.containerSpace,
    paddingHorizontal: fontSizes.containerSpace,
    paddingVertical: fontSizes.containerSpace * 2,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#e3e3e3',
    borderLeftColor: '#e3e3e3',
    borderRightColor: '#e3e3e3',
    backgroundColor: '#fff',
    borderRadius: fontSizes.containerSpace / 2,
  },
  MyCartrenImage: {
    width: '100%',
    height: 80,
    resizeMode: 'contain',
    borderRadius: 5,
  },
  MyCartDeletIcon: {
    position: 'absolute',
    top: -14,
    right: 0,
    width: 25,
    height: 18,
  },
  confirmtableView: {
    paddingHorizontal: 10,
    paddingVertical: 20,
    flexDirection: 'row',
    // height:100,
    width: '100%',
    borderWidth: 1,
    borderColor: '#ececec',
  },

  orderLList: {
    fontSize: width < 390 ? 14 : 20,
    fontFamily: fontFamilies.headingFont,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRightWidth: 0,
    borderRightColor: '#FFF',
    textAlign: 'center',
    textTransform: 'capitalize',
  },
  foodListItem: {
    fontSize: 12,
    borderRightColor: '#000',
    textAlign: 'center',
    width: 150,
  },
  foodListItemOrder: {
    fontSize: width < 390 ? 15 : 18,
    fontFamily: fontFamilies.headingFont,
    // borderRightColor:'#000',
    textAlign: 'center',
  },
  orderPList: {
    fontSize: 12,
    borderRightColor: '#000',
    textAlign: 'center',
    width: 150,
  },
  orderListHeading: {
    fontSize: width < 390 ? 15 : 18,
    justifyContent: 'center',
    fontFamily: fontFamilies.headingFont,
    color: '#fff',
    width: 150,
    textAlign: 'center',
    borderRightWidth: 1,
    borderRightColor: '#FFF',
    paddingHorizontal: 15,
  },
  orderListHeadingOreder: {
    fontSize: width < 390 ? 15 : 18,
    fontFamily: fontFamilies.headingFont,
    color: '#fff',
    textAlign: 'center',
    borderRightWidth: 1,
    borderRightColor: '#FFF',
    paddingVertical: 13,
  },
  paddBotomSearch: {
    // marginTop: 10,
  },
  payMethodBorder: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#e3e3e3',
  },
  Regcontainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: PrimaryColor,
    margin: 15,
  },
  singleOrderItemListP: {
    flexDirection: 'row',
    borderBottomColor: '#f1f1f1',
    borderBottomWidth: 2,
    alignItems: 'center',
    backgroundColor: PrimaryColor,
    justifyContent: 'center',
  },
  SingleTestedItemText: {
    textAlign: 'center',
    color: '#fff',
    fontSize: width < 390 ? 14 : 17,
    fontFamily: fontFamilies.headingFont,
  },
  newsingleView: {
    flex: 2,
    borderLeftWidth: 2,
    borderLeftColor: '#FFF',
    paddingVertical: 12,
    backgroundColor: '#fff',
  },
  newStyleTextItem: {
    color: '#000',
    fontSize: width < 390 ? 15 : 20,
    textAlign: 'center',
  },
  canNewSingleItem: {
    backgroundColor: '#fff',
    color: '#000',
    textAlign: 'center',
    paddingVertical: 4,
    fontSize: width < 390 ? 15 : 20,
  },
  boardGrading: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
  },
  starsGrading: {
    flex: 1,
    marginTop: 20,
    justifyContent: 'space-around',
    alignItems: 'flex-start',
  },
  arcsGrading: {
    marginTop: 20,
    justifyContent: 'space-around',
  },
  simlesGrading: {
    marginTop: 20,
    alignItems: 'center',
  },

  slideContainer: {},
  slide1: {
    backgroundColor: 'rgba(20,20,200,0.3)',
  },
  slide2: {
    backgroundColor: 'rgba(20,200,20,0.3)',
  },
  slide3: {
    backgroundColor: 'rgba(200,20,20,0.3)',
  },

  item: {
    width: screenWidth - 60,
    height: screenWidth - 60,
  },
  imageContainer: {
    flex: 1,
    marginBottom: Platform.select({ios: 0, android: 1}), // Prevent a random Android rendering issue
    backgroundColor: 'white',
    borderRadius: 8,
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    resizeMode: 'cover',
  },
  headerPageCart: {
    position: 'absolute',
    right: 8,
    top: 12,
    borderRadius: 100,
    backgroundColor: PrimaryColor,
    borderRadius: 100,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nonHeaderPage: {
    borderRadius: 100,
    backgroundColor: PrimaryColor,
    borderRadius: 100,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: 'red',
  },
  ReserverenImage: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
  },

  // Designed in 16 Nov by simon

  // Customer Heading Page Design
  customHedingContainer: {
    backgroundColor: '#fff',
    justifyContent: 'center',
    elevation: 3,
    height: width * 0.185,
  },

  // Customer Catagory Page Design
  catagoryTextStyle: {
    fontSize: fontSizes.bodySize * 0.7,
    color: themeColor.white,
    fontFamily: fontFamilies.headingFont,
    textAlign: 'center',
  },
  catagoryTextContainer: {
    borderBottomLeftRadius: fontSizes.containerSpace / 3,
    borderBottomRightRadius: fontSizes.containerSpace / 3,
    width: '100%',
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    bottom: 0,
    height: width * 0.22 * 0.5,
    justifyContent: 'center',
  },
  containerVerticalSpaces: {
    paddingVertical: CONTAINER_VERTICAL_SPACES,
  },
  foddListContainer: {
    paddingHorizontal: fontSizes.containerSpace,
    paddingBottom: CONTAINER_VERTICAL_SPACES,
  },
  singleFoodContainerItem: {
    width: (width - fontSizes.containerSpace * 3) / 2,
    marginBottom: fontSizes.containerSpace,
  },

  // New Design Implement for vCode_11

  //App JS
  splashWrapperV11: {
    flex: 1,
    backgroundColor: themeColor.statusbarColorv11,
  },
  splashbgV11: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  splashLogoWrapV11: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  splashLogoV11: {
    width: IMG_SIZE,
    height: IMG_SIZE,
    resizeMode: 'contain',
  },

  // Aplly CoupnCode Page
  applyCoupnWrapV11: {
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: fontSizes.containerSpace,
    paddingVertical: 10,
    backgroundColor: themeColor.danger,
    margin: fontSizes.containerSpace,
  },
  applyCoupnTopV11: {
    width: '100%',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 15,
  },
  applyCoupnTextV11: {
    fontSize: fontSizes.headingSize * 0.9,
    color: themeColor.white,
    fontFamily: fontFamilies.headingFont,
  },
  applyDeviderV11: {
    position: 'absolute',
    top: -3,
    right: 0,
    paddingHorizontal: 10,
    paddingVertical: 2,
  },
  applyCoupnBottomV11: {
    marginVertical: 15,
    width: '100%',
  },
  applyBtmLeftWrapV11: {
    borderBottomColor: '#FFF',
    borderBottomWidth: 0,
    width: '100%',
    alignItems: 'center',
  },
  applyCodeLeftTopV11: {
    flexDirection: 'row',
    marginBottom: 25,
  },
  applyCodeTextWrapV11: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#FFF',
    height: width * 0.123,
    borderTopLeftRadius: fontSizes.containerSpace / 2,
    borderBottomLeftRadius: fontSizes.containerSpace / 2,
    width: 130,
    borderRightWidth: 0,
    elevation: 4,
    justifyContent: 'center',
  },
  applyCodeInputTxtV11: {
    fontSize: fontSizes.bodySize * 0.8,
    fontFamily: fontFamilies.paraFont,
    color: '#2C2C2C',
  },
  applyTextWrapLV11: {
    height: width * 0.123,
    justifyContent: 'center',
    backgroundColor: '#6c69f0',
    width: 65,
    alignItems: 'center',
    borderTopRightRadius: fontSizes.containerSpace / 2,
    borderBottomRightRadius: fontSizes.containerSpace / 2,
    borderLeftWidth: 0,
    borderLeftColor: '#70a6e7',
    borderLeftWidth: 0,
  },
  applyCodeTextStyleV11: {
    fontSize: fontSizes.headingSize * 0.65,
    color: themeColor.white,
    fontFamily: fontFamilies.headingFont,
  },
  applyDashV11: {
    width: '100%',
    height: 2,
  },
  bottomDashWrapV11: {
    position: 'absolute',
    height: 50,
    width: 50,
    top: 50,
    left: -48,
    backgroundColor: '#F1F2F6',
    borderRadius: 50,
  },
  bottomDashWrapAnoV11: {
    position: 'absolute',
    height: 50,
    width: 50,
    top: 50,
    right: -48,
    backgroundColor: '#F1F2F6',
    borderRadius: 50,
  },
  priceCalculateWrapV11: {
    width: '100%',
    marginTop: 15,
  },
  priceWrapV11: {
    marginHorizontal: 25,
    marginVertical: 15,
  },
  applyRowDirV11: {
    flexDirection: 'row',
  },
  applyFlexTwoV11: {
    flex: 2,
  },
  grandTotalApplyV11: {
    fontSize: fontSizes.headingSize * 0.85,
    color: themeColor.white,
    fontFamily: fontFamilies.headingFont,
  },
  grantTotalValV11: {
    fontSize: fontSizes.headingSize * 0.85,
    color: themeColor.white,
    fontFamily: fontFamilies.headingFont,
  },
  grandApplyTotalCalBotV11: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#fff',
    marginTop: 8,
    paddingTop: 8,
  },
});
const {width: screenWidth} = Dimensions.get('window');
export default styles;
