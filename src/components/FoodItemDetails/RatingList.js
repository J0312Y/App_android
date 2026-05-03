import React, { Component } from 'react'
import { Text, StyleSheet, View, ScrollView, TextInput, TouchableOpacity, ActivityIndicator, Dimensions, FlatList } from 'react-native'
import styles from '../StyleSheet'
import {Avatar} from 'react-native-elements'
import CustomFoodRatings from '../CustomComp/customSingleItem/CustomFoodRatings'
import {config_app,width, height,fontFamilies,themeColor,fontSizes} from '../__config'
import CustomFoodText from '../CustomComp/customSingleItem/CustomFoodText'

export default class RatingList extends Component {
    renderItem = item =>{
        const data = item.item
        return   <View style={{flexDirection:'row',backgroundColor:'#FFF', marginBottom:fontSizes.containerSpace, paddingVertical:fontSizes.containerSpace, shadowColor: "#fff",shadowOffset: { width: 0, height: 0 },borderRadius:8,shadowOpacity: 0.88,shadowRadius: 4.88,elevation:width < 500 ? 0 : 1, borderWidth:width < 500 ? 1 : 0, borderColor:'#e3e3e3'}}>
                        <View style={{justifyContent:'center', alignItems:'center', width:'25%'}}>
                            {
                                // data.picture == '' ?
                                <Avatar
                                    rounded
                                    size='medium'
                                    containerStyle={{padding:1, backgroundColor:'#000'}}
                                    source={require(`../../assets/images/user-avatar.png`)} />
                                // :
                                // <Avatar
                                //     rounded
                                //     size='medium'
                                //     containerStyle={{padding:2, backgroundColor:'#000'}}
                                //     source={{
                                //         uri: data.fullpicturepath,
                                //     }} />
                            }
                            
                        </View>
                        <View style={{width:'70%', alignItems:'flex-start'}}>
                            <CustomFoodText
                                heading  = {false}
                                headingPress = {false}
                                textStyle ={[{fontSize:(fontSizes.bodySize), color:themeColor.black,fontFamily: fontFamilies.headingFont,textTransform:'capitalize'}]}
                                textData = {data.name} />

                            <CustomFoodRatings
                                ratingsCount ={data.rating}
                                reviewText   ={``} />
                            <CustomFoodText 
                                heading  = {false}
                                headingPress = {false}
                                textStyle ={[{fontSize:(fontSizes.bodySize * .75), color:themeColor.black,fontFamily: fontFamilies.paraFont}]}
                                textData = {data.time} />
                            <CustomFoodText 
                                heading  = {false}
                                headingPress = {false}
                                textStyle ={[{fontSize:(fontSizes.bodySize), color:themeColor.black,fontFamily: fontFamilies.paraFont, textTransform:'capitalize'}]}
                                textData = {data.reviewtext} />
                        </View>
                    </View>
    }
    render() {
        return (
            <View>
                <CustomFoodText
                    heading  = {false}
                    headingPress = {false}
                    textStyle ={[{fontSize:(fontSizes.bodySize), color:themeColor.black,fontFamily: fontFamilies.headingFont, marginTop:fontSizes.containerSpace,marginBottom:fontSizes.containerSpace/2}]}
                    textData = {`Recent Review :`} />
                {
                    this.props.ratingList.length > 0 ?
                    <FlatList
                    showsVerticalScrollIndicator={false}
                    data={this.props.ratingList}
                    renderItem={(item) => this.renderItem(item)}
                    keyExtractor={(item, index) => index.toString()} />
                    :
                    <View>
                        <CustomFoodText
                            heading  = {false}
                            headingPress = {false}
                            textStyle ={[{fontSize:(fontSizes.bodySize * 0.80), color:themeColor.black,fontFamily: fontFamilies.paraFont, marginTop:fontSizes.containerSpace * 2.5,marginBottom:fontSizes.containerSpace * 3, textAlign:'center', textTransform:'capitalize'}]}
                            textData = {`Be the First Preson to review this Food`} />
                    </View>
                }
            </View>
        )
    }
}
