import { View, Text, Image } from 'react-native'
import React from 'react'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const Banner = ({imgSource}) => {
  return (
    <View className="rounded-lg" style={{ width: hp(42),marginHorizontal:hp(2.5),padding:hp(1) }}>
        <Image source={{ uri:imgSource }} style={{ width:wp(88),height:hp(15),objectFit:"contain" }} />
    </View>
  )
}

export default Banner