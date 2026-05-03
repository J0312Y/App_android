import React, { Component } from 'react'
import { Text, View, ScrollView, RefreshControl, Dimensions, BackHandler, TouchableOpacity } from 'react-native'
import CustomHeader from '../CustomComp/customHeader'
import Spinner from 'react-native-spinkit'
import styles from '../StyleSheet'
import { connect } from 'react-redux'
import CustomFavouriteList from '../CustomComp/customFavouriteList'
import {reset_single_order} from '../../redux'
import {config_app,width, height,fontFamilies,themeColor,fontSizes} from '../__config'
import MatComIcon from 'react-native-vector-icons/MaterialCommunityIcons'
import CustomFoodText from '../CustomComp/customSingleItem/CustomFoodText'

class SIngleOrderView extends Component {
    getProductName = (list) =>{
        return list.foodlist.map((item, i) =>{
            return <Text style={styles.canNewSingleItem} key={`productN-${i}`}>{`${item.ProductName} (${this.props.food.CurrencyIcon != '' ? this.props.food.CurrencyIcon : '$' } ${item.variantPrice} * ${item.qty} )`}</Text>
            
        })
    }

    getProductPrice = (list) =>{
        return list.foodlist.map((item, i) =>{
            return <Text key={`productP-${i}`} style={styles.canNewSingleItem}>{` ${this.props.food.CurrencyIcon != '' ? this.props.food.CurrencyIcon : '$' } `}{(parseFloat(item.variantPrice) * parseFloat(item.qty))}</Text> 
            
        })
    }

    getProductAddonsName = (list) =>{
        return list.foodlist.map((item, i) =>{
            if(item.addons == '1'){
                return <Text key={`productAddons-${i}`} style={styles.canNewSingleItem}>{item.add_on_name}</Text> 
            }else{
                return <Text key={`productAddonsT-${i}`} style={styles.canNewSingleItem}>---</Text>
            }
            
        })
    }

    getProductAddonsPrice = (list) =>{
        return list.foodlist.map((item, i) =>{
            if(item.addons == '1'){
                let AddonsP = item.addonsprice
                let AddonArr = AddonsP.split(',')
                let AddonsQ = item.add_on_qty
                let AddonQArr = AddonsQ.split(',')
                let loopArr = AddonArr.length

                if(loopArr < 2){
                    return <Text key={`productAddonstS-${i}`} style={styles.canNewSingleItem}>{` ${this.props.food.CurrencyIcon != '' ? this.props.food.CurrencyIcon : '$' } `}{(parseFloat(item.addonsprice) * parseFloat(item.add_on_qty)).toFixed(2)}</Text>
                }else{
                    let result = 0
                    AddonArr.map( (p,i) => {
                            let result1 = parseFloat(AddonArr[i]) * parseFloat(AddonQArr[i])
                            return result = result + result1
                    })
                    return <Text key={`productAddonsR-${i}`} style={styles.canNewSingleItem}>{` ${this.props.food.CurrencyIcon != '' ? this.props.food.CurrencyIcon : '$' } `} {parseFloat(result).toFixed(2)}</Text> 
                }
     
            }else{
                return <Text key={`productAddonsTDR-${i}`} style={styles.canNewSingleItem}>---</Text>
            }
            
        })
    }

    render() {
        return (
            <>
            <View style={styles.statusBarStyle} />
            <View style={[styles.container,styles.marginTopForiOS,{backgroundColor: themeColor.white}]}>
                <CustomHeader
                    leftShow      = {true}
                    leftIcon      = 'arrowleft'
                    leftPress     = {() => {
                        this.props.navigation.goBack()
                        // this.props.reset_single_order()
                    }}
                    middleShow    = {true}
                    middleText    = {'Order Details'}
                    rightOneShow  = {false}
                    rightOneIcon  = 'search'
                    rightOnePress = {()=> this.props.toggleSearch(true)}
                    rightTwoShow  = {false}
                    rightTwoIcon  = 'cart'
                    rightTwoPress = {()=> {
                        this.props.navigation.navigate('MyCart')
                    }} />
                
                    <View style={{backgroundColor: themeColor.white,paddingHorizontal:fontSizes.containerSpace}}>
                        <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
                            <View style={{paddingHorizontal:fontSizes.containerSpace, backgroundColor: '#DDD',marginTop:fontSizes.containerSpace, borderTopLeftRadius:fontSizes.containerSpace, borderTopRightRadius: fontSizes.containerSpace, paddingBottom:fontSizes.containerSpace * 1.5}}>
                                <View style={{flexDirection:'row', justifyContent:'space-between',paddingHorizontal:fontSizes.containerSpace/2, marginVertical:fontSizes.containerSpace/2}}>
                                    <CustomFoodText
                                        heading  = {true}
                                        headingPress = {false}
                                        textStyle ={[{fontSize:(fontSizes.bodySize * .85), color:themeColor.black ,fontFamily: fontFamilies.headingFont}]}
                                        textData = {`Order Id : ${this.props.orderlist.s_order.saleinvoice}`} />
                                    <CustomFoodText
                                        heading  = {true}
                                        headingPress = {false}
                                        textStyle ={[{fontSize:(fontSizes.bodySize * .85), color:themeColor.black ,fontFamily: fontFamilies.subHeadingFont}]}
                                        textData = {`${this.props.orderlist.s_order.orderdate}`} />
                                </View>
                            </View>
                            {
                                this.props.orderlist.s_order.foodlist.map((list,index)=>{
                                    const addontList = list.addons == 0 ? null : list.add_on_name.split(',')
                                    const addontPrice = list.addons == 0 ? null : list.addonsprice.split(',')
                                    const addontQty =  list.addons == 0 ? null : list.add_on_qty.split(',')
                                    return (
                                        <View style={{paddingHorizontal:fontSizes.containerSpace, backgroundColor: themeColor.white,marginTop:fontSizes.containerSpace, borderRadius:fontSizes.containerSpace, marginTop: index == 0 ? - (fontSizes.containerSpace * 1.5) : (fontSizes.containerSpace),borderWidth:0.8, borderColor:'#DDD',paddingVertical:fontSizes.containerSpace}}>
                                            <View style={{flexDirection:'row'}}>
                                                <View style={{flex:3}}>
                                                    <CustomFoodText
                                                        heading  = {true}
                                                        headingPress = {false}
                                                        textStyle ={[{fontSize:(fontSizes.bodySize * .85), color:themeColor.black ,fontFamily: fontFamilies.headingFont}]}
                                                        textData = {`${list.ProductName} (${this.props.food.CurrencyIcon != '' ? this.props.food.CurrencyIcon : '$' }${parseFloat(parseFloat(list.variantPrice) - (parseFloat(list.variantPrice) * (parseFloat(list.OffersRate))/100)).toFixed(2)}*${list.qty})`} />
                                                    {
                                                        parseFloat(list.OffersRate) > 0 ?
                                                        <CustomFoodText
                                                            heading  = {true}
                                                            headingPress = {false}
                                                            textStyle ={[{fontSize:(fontSizes.bodySize * .85), color:themeColor.primary ,fontFamily: fontFamilies.headingFont, textDecorationLine: 'line-through', textDecorationStyle: 'solid'}]}
                                                            textData = {`(${this.props.food.CurrencyIcon != '' ? this.props.food.CurrencyIcon : '$' } ${parseFloat(list.variantPrice).toFixed(2)} * ${list.qty})`} />
                                                        :
                                                        null
                                                    }
                                                </View>
                                                <View style={{flex:1, alignItems:'flex-end'}}>
                                                    <CustomFoodText
                                                        heading  = {true}
                                                        headingPress = {false}
                                                        textStyle ={[{fontSize:(fontSizes.bodySize * .85), color:themeColor.black ,fontFamily: fontFamilies.headingFont}]}
                                                        textData = {`${this.props.food.CurrencyIcon != '' ? this.props.food.CurrencyIcon : '$' } ${parseFloat(( parseFloat(list.variantPrice) - (parseFloat(list.variantPrice) * (parseFloat(list.OffersRate))/100 ) ) * (list.qty)).toFixed(2)}`} />
                                                </View>
                                            </View>
                                            <View>
                                                <CustomFoodText
                                                    heading  = {true}
                                                    headingPress = {false}
                                                    textStyle ={[{fontSize:(fontSizes.bodySize * .65), color:themeColor.black ,fontFamily: fontFamilies.menuFont}]}
                                                    textData = {`${list.variantName}`} />
                                            </View>
                                            
                                            {
                                                list.addons == 0 ? 
                                                null 
                                                :
                                                <View style={{width:'100%', alignItems:'center', paddingVertical:fontSizes.containerSpace/1.5}}>
                                                    <View style={{width:'95%', height:0.6,backgroundColor: '#DDD',}} />
                                                </View>
                                            }

                                            {list.addons == 0 ? null 
                                            :
                                            addontList.map((addonItem,i) =>{
                                                if(addontQty[i] != 0){
                                                    return (
                                                        <View style={{flexDirection:'row'}}>
                                                            <View style={{flex:3}}>
                                                                <CustomFoodText
                                                                    heading  = {true}
                                                                    headingPress = {false}
                                                                    textStyle ={[{fontSize:(fontSizes.bodySize * .75), color:themeColor.black ,fontFamily: fontFamilies.subHeadingFont}]}
                                                                    textData = {`${addonItem} (${this.props.food.CurrencyIcon != '' ? this.props.food.CurrencyIcon : '$' }${parseFloat(addontPrice[i]).toFixed(2)}*${addontQty[i]})`} />
                                                            </View>
                                                            <View style={{flex:1, alignItems:'flex-end'}}>
                                                                <CustomFoodText
                                                                    heading  = {true}
                                                                    headingPress = {false}
                                                                    textStyle ={[{fontSize:(fontSizes.bodySize * .75), color:themeColor.black ,fontFamily: fontFamilies.subHeadingFont}]}
                                                                    textData = {`${this.props.food.CurrencyIcon != '' ? this.props.food.CurrencyIcon : '$' } ${parseFloat((addontPrice[i]) * (addontQty[i])).toFixed(2)}`} />
                                                            </View>
                                                        </View>
                                                    )
                                                }
                                            })
                                            }
                                        </View>
                                    )
                                })
                            }
                            <View style={{paddingBottom:(height - (width * 0.185)) * .55}} />
                        </ScrollView>
                    </View>
                    <View style={{ backgroundColor: '#DDD',paddingHorizontal:fontSizes.containerSpace, justifyContent:'center', position:'absolute', bottom:0, left:0, width, paddingVertical:fontSizes.containerSpace * 1.5}}>
                        <View style={{flexDirection:'row', justifyContent:'space-between',paddingHorizontal:fontSizes.containerSpace, marginVertical:fontSizes.containerSpace/2}}>
                            <CustomFoodText
                                heading  = {true}
                                headingPress = {false}
                                textStyle ={[{fontSize:(fontSizes.bodySize * .85), color:themeColor.black ,fontFamily: fontFamilies.subHeadingFont}]}
                                textData = {'Tax'} />
                            <CustomFoodText
                                heading  = {true}
                                headingPress = {false}
                                textStyle ={[{fontSize:(fontSizes.bodySize * .85), color:themeColor.black ,fontFamily: fontFamilies.subHeadingFont}]}
                                textData = {` ${this.props.food.CurrencyIcon != '' ? this.props.food.CurrencyIcon : '$' } ${parseFloat(this.props.orderlist.s_order.VAT).toFixed(2)} `} />
                        </View>
                        <View style={{flexDirection:'row', justifyContent:'space-between',paddingHorizontal:fontSizes.containerSpace, marginVertical:fontSizes.containerSpace/2}}>
                            <CustomFoodText
                                heading  = {true}
                                headingPress = {false}
                                textStyle ={[{fontSize:(fontSizes.bodySize * .85), color:themeColor.black ,fontFamily: fontFamilies.subHeadingFont}]}
                                textData = {'Service Charge'} />
                            <CustomFoodText
                                heading  = {true}
                                headingPress = {false}
                                textStyle ={[{fontSize:(fontSizes.bodySize * .85), color:themeColor.black ,fontFamily: fontFamilies.subHeadingFont}]}
                                textData = {` ${this.props.food.CurrencyIcon != '' ? this.props.food.CurrencyIcon : '$' } ${parseFloat(this.props.orderlist.s_order.servicecharge).toFixed(2)} `} />
                        </View>
                        <View style={{flexDirection:'row', justifyContent:'space-between',paddingHorizontal:fontSizes.containerSpace, marginVertical:fontSizes.containerSpace/2}}>
                            <CustomFoodText
                                heading  = {true}
                                headingPress = {false}
                                textStyle ={[{fontSize:(fontSizes.bodySize * .85), color:themeColor.black ,fontFamily: fontFamilies.subHeadingFont}]}
                                textData = {'Discount'} />
                            <CustomFoodText
                                heading  = {true}
                                headingPress = {false}
                                textStyle ={[{fontSize:(fontSizes.bodySize * .85), color:themeColor.black ,fontFamily: fontFamilies.subHeadingFont}]}
                                textData = {` ${this.props.food.CurrencyIcon != '' ? this.props.food.CurrencyIcon : '$' } ${this.props.orderlist.s_order.discount == '' ? '0.00' : parseFloat(this.props.orderlist.s_order.discount).toFixed(2)} `} />
                        </View>
                        <View style={{flexDirection:'row', justifyContent:'space-between',paddingHorizontal:fontSizes.containerSpace, marginVertical:fontSizes.containerSpace/2}}>
                            <CustomFoodText
                                heading  = {true}
                                headingPress = {false}
                                textStyle ={[{fontSize:(fontSizes.bodySize * .85), color:themeColor.black ,fontFamily: fontFamilies.headingFont}]}
                                textData = {'Ordered Amount'} />
                            <CustomFoodText
                                heading  = {true}
                                headingPress = {false}
                                textStyle ={[{fontSize:(fontSizes.bodySize * .85), color:themeColor.black ,fontFamily: fontFamilies.headingFont}]}
                                textData = {` ${this.props.food.CurrencyIcon != '' ? this.props.food.CurrencyIcon : '$' } ${parseFloat(this.props.orderlist.s_order.Orderamount).toFixed(2)} `} />
                        </View>
                        <View style={{flexDirection:'row', justifyContent:'space-between',paddingHorizontal:fontSizes.containerSpace, marginVertical:fontSizes.containerSpace/2}}>
                            <CustomFoodText
                                heading  = {true}
                                headingPress = {false}
                                textStyle ={[{fontSize:(fontSizes.bodySize * .85), color:themeColor.black ,fontFamily: fontFamilies.subHeadingFont}]}
                                textData = {'Status'} />
                            <CustomFoodText
                                heading  = {true}
                                headingPress = {false}
                                textStyle ={[{fontSize:(fontSizes.bodySize * .85), color:themeColor.black ,fontFamily: fontFamilies.subHeadingFont}]}
                                textData = {`${this.props.orderlist.s_order.status}`} />
                        </View>
                        {
                            this.props.orderlist.s_order.tableno && (this.props.orderlist.s_order.tableno != '' || this.props.orderlist.s_order.tableno != 'Undefined') ?
                            <View style={{flexDirection:'row', justifyContent:'space-between',paddingHorizontal:fontSizes.containerSpace, marginVertical:fontSizes.containerSpace/2}}>
                                <CustomFoodText
                                    heading  = {true}
                                    headingPress = {false}
                                    textStyle ={[{fontSize:(fontSizes.bodySize * .85), color:themeColor.black ,fontFamily: fontFamilies.subHeadingFont}]}
                                    textData = {'Table No'} />
                                <CustomFoodText
                                    heading  = {true}
                                    headingPress = {false}
                                    textStyle ={[{fontSize:(fontSizes.bodySize * .85), color:themeColor.black ,fontFamily: fontFamilies.subHeadingFont}]}
                                    textData = {`${this.props.orderlist.s_order.tableno}`} />
                            </View>
                            :
                            null
                        }
                    </View>
            </View>
            </>
        )
    }
}

const mapStateToProps = state => {
    return {
        theme     : state.theme,
        food      : state.food,
        login     : state.login,
        orderlist : state.orderList
    }
}

const mapDispatchToProps = dispatch => {
    return {
        reset_single_order   : ()      => dispatch(reset_single_order()),
    }
}

export default connect(mapStateToProps,mapDispatchToProps)(SIngleOrderView)
