import React, { Component } from 'react'
import { Text, View, TouchableOpacity } from 'react-native'
import styles from '../../StyleSheet'

export default class CustomButton extends Component {
    render() {
        return (
            <View style={[styles.addToCardWidthEighty,{borderRadius:4}]}>
                <TouchableOpacity onPress={()=> this.props.onpressBtn(this.props.itemData)}>
                    <Text style={[styles.typoemibold,styles.addToCart]}>
                        {this.props.btnText}
                    </Text>
                </TouchableOpacity>
            </View>
        )
    }
}
