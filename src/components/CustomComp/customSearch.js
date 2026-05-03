import React, { Component } from 'react'
import {View,TextInput, TouchableOpacity,  Dimensions } from 'react-native'
import EvilIcons from 'react-native-vector-icons/EvilIcons'
import AntDesign from 'react-native-vector-icons/AntDesign'
import styles from '../StyleSheet'
import {fontFamilies, width} from '../__config'

export default class CustomSearch extends Component {
    render() {
        return (
            <View style={[styles.customHedingContainer,{backgroundColor: this.props.bgColor ? this.props.bgColor : '#fff',paddingHorizontal:20}]}>
                <View style={{ flexDirection:'row'}}>
                    <View style={{ justifyContent:'flex-start',justifyContent:'center',width:40}}>
                        <AntDesign style={{ paddingHorizontal: width < 390 ? 0 : 0, color:'#000'}} onPress={() =>{
                                this.props.leftPress()
                            }} name={this.props.leftIcon} size={width < 390 ? 22 : 28} />
                    </View>
                    <View style={{ flex:1,alignItems:'flex-end',}}>
                        <View style={[styles.textsearch,styles.paddBotomSearch,{width:width-(50+40), justifyContent:'center'}]}>
                            <TextInput 
                                autoFocus={true}
                                value={this.props.searchText}
                                style={[styles.textsearchinp,styles.monReg,{fontFamily: fontFamilies.paraFont,flex:6,height:48,color:'#000'}]}
                                placeholder={this.props.searchPlaceholder}
                                onChangeText={text => {
                                    this.props.onTextChange(text)
                                }}
                                placeholderTextColor="#000"
                                autoCorrect={false}
                            />
                            <View style={{justifyContent:'center'}}>
                                <TouchableOpacity>
                                    <EvilIcons name={this.props.rightIcon} size={width < 390 ? 22 : 30}   style={[styles.searchBarSeachImg,{marginTop:0}]} />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </View>
            </View>
        )
    }
}
