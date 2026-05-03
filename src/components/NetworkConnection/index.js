import React, { Component } from 'react'
import { Text, View, ScrollView, RefreshControl, Dimensions, TouchableOpacity } from 'react-native'
import styles from '../StyleSheet'
import {app_bg,width,height} from '../__config'
import MatCom from 'react-native-vector-icons/MaterialIcons'

export default class NetworkConnection extends Component {
    render() {
        return (
            <View style={{height:height -70,width:width,justifyContent:'center', alignItems:'center',backgroundColor: app_bg,}}>
                <TouchableOpacity onPress={()=> this.props.checkActionNetwork()}>
                  <MatCom style={{marginBottom:25}} name="portable-wifi-off" color="#333" size={55} />
                </TouchableOpacity>
                <Text style={styles.typoBold}>Please Check Your Data Connection & Tap For Reload</Text>
            </View>
        )
    }
}
