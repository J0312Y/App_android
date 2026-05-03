import React, { Component } from 'react'
import { FlatList, Text, View, Dimensions, Image, TouchableOpacity } from 'react-native'
import styles from '../StyleSheet'

const width = Dimensions.get('window').width

export default class TableListItem extends Component {
    renderItem = (item) =>{
        const table = item.item
        const backColor = this.props.selectedtable == table.TableID ? '#79D440' : '#e3e3e3'
        const bgColor = this.props.selectedtable == table.TableID ? '#FFF' : null
        return <TouchableOpacity onPress={()=>this.props._TableSelected(table)} style={{padding:10, marginHorizontal:10,borderColor: backColor, borderWidth:2, backgroundColor: bgColor,}} key={`table-${table.TableID}`}>
            
            <Image
            style={styles.ReserverenImage}
            source={{uri: table.TableImage}}
            />
            <Text style={{justifyContent:'center',alignItems:'center'}}>{`Table No. ${table.TableName}`}</Text>

      </TouchableOpacity>
    }
    render() {
        return (
            <View>
                <FlatList
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    snapToInterval={width < 390 ? (110 + 16) : (120 + 16)}
                    data={this.props.tableList}
                    renderItem={(item) => this.renderItem(item)}
                    keyExtractor={(item, index) => index.toString()} />
            </View>
        )
    }
}
