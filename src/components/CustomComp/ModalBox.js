import React, { Component } from 'react'
import { Text, View, ScrollView, TouchableOpacity, Dimensions } from 'react-native'
import Spinner from 'react-native-spinkit'
import FontIcon from 'react-native-vector-icons/FontAwesome'
import styles from '../StyleSheet'
import { themeColor, fontSizes, fontFamilies} from '../__config'

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

export default class ModalBox extends Component {
    renderList() {
        return this.props.modalItem.modalData.addonsinfo.map((addon , index)=>{
            return <View key={`adonsLat${addon.addonsid}-${this.props.modalItem.modalData.ProductsID}`} style={styles.addonsCon}>
                        <View style={{flex:2, paddingLeft: fontSizes.containerSpace, justifyContent:'center'}}>
                            <Text style={[styles.OnlyPrice,{color:themeColor.black,fontSize:fontSizes.bodySize}]}>{`${addon.add_on_name} (${this.props.CurrencyIcon != '' ? this.props.CurrencyIcon : '$' } ${addon.addonsprice} )`}</Text>
                        </View>
                        <View style={{flex:1,justifyContent:'center', alignItems:'center'}}>
                            <View style={{flexDirection:'row', alignItems:'center'}}>
                                <TouchableOpacity onPress={()=> this.props.modaldecrementVal(index)}>
                                    <FontIcon name="minus-circle" size={22} color={themeColor.black} />
                                </TouchableOpacity>
                                <Text style={[styles.monBold,{color:themeColor.black, fontSize:fontSizes.bodySize * 1.1,fontFamily:fontFamilies.paraFont,paddingHorizontal:fontSizes.containerSpace}]}>{ addon.count }</Text>
                                <TouchableOpacity onPress={()=> this.props.modalincrementVal(index)}>
                                    <FontIcon name="plus-circle" size={22} color={themeColor.black} />
                                </TouchableOpacity>
                            </View>
                        </View>
                        <View style={{flex:1, justifyContent:'center', alignItems:'center'}}>
                            <Text style={[styles.OnlyPrice,{color:themeColor.black,fontSize:fontSizes.bodySize,fontFamily:fontFamilies.priceFont}]}>{`${this.props.CurrencyIcon != '' ? this.props.CurrencyIcon : '$' } ${parseFloat(addon.total).toFixed(2)}`}</Text>
                        </View>
                    </View>
        })
    }

    render() {
        if(this.props.modalItem.isLoader){
            return(
                <View style={{flex:1, justifyContent: 'center', alignItems:'center'}}>
                    <Spinner
                        size={this.props.theme.spinSize} 
                        type={this.props.theme.spinType[1]} 
                        color={this.props.theme.spinColor} />
                </View>
            )
        }else{
            return (
                <View style={{height:390}}>
                    <View style={{height:390-70}}>
                    <ScrollView showsVerticalScrollIndicator={false}>
                        <View style={[styles.alignCenterItems,{paddingBottom:15}]}>
                            <View style={[styles.alignCenterItems,{width: '100%'}]}>
                                <View style={[styles.monBold,{justifyContent:'center',alignItems:'center', color:themeColor.black,marginTop:15}]}>
                                    <TouchableOpacity onPress={()=>this.props.closeModal()}>
                                        <FontIcon name="chevron-down" size={26} color="red" />
                                    </TouchableOpacity>
                                </View>
                                <View>
                                    <Text style={[styles.monBold,{justifyContent:'center',alignItems:'center', color:themeColor.black,marginVertical:15,fontWeight:'bold'}]}>{this.props.modalItem.modalData.ProductName}</Text>
                                </View>
                                <View style={{width:'90%', borderWidth:1,borderColor:themeColor.black, marginTop:15}}>
                                    <View style={styles.addonsCon}>
                                        <View style={{flex:2, paddingLeft:5}}>
                                            <Text style={[styles.monBold,{color:themeColor.black,fontSize:fontSizes.customFonts,fontFamily:fontFamilies.headingFont}]}>{`Addons Name`}</Text>
                                        </View>
                                        <View style={{flex:1}}>
                                            <Text style={[styles.monBold,{color: themeColor.black,fontSize:fontSizes.customFonts,fontFamily:fontFamilies.headingFont,textAlign:'center'}]}>{`Qty`}</Text>
                                        </View>
                                        <View style={{flex:1}}>
                                            <Text style={[styles.monBold,{color:themeColor.black,fontSize:fontSizes.customFonts,fontFamily:fontFamilies.headingFont,textAlign:'center'}]}>{`Price`}</Text>
                                        </View>
                                    </View>
                                    {this.renderList()}
                                </View>
                            </View>
                        </View>
                    </ScrollView>
                    </View>
                    <View style={{position:'absolute', bottom:0, width: width,backgroundColor: themeColor.app_bg,height:width * .16}}>
                        <View style={{alignItems:'center', justifyContent:'center',height:width * .16}}>
                            <TouchableOpacity onPress={ ()=>this.props.addtocartItem()}>
                                <View style={{ flexDirection:'row',borderRadius:5,alignItems:'center',justifyContent:'center',paddingHorizontal:width * .08,paddingVertical:width * .025, backgroundColor: themeColor.primary, }}>
                                <View>
                                    <Text style={{color:themeColor.white,fontSize:fontSizes.bodySize,fontWeight:'900',fontFamily:fontFamilies.headingFont}}>Add to Cart</Text>
                                </View>
                                </View>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            )
        }
    }
}
