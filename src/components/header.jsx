import { View, Image } from 'react-native'
import React from 'react'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const Header = () => {
  return (
    <View className="flex items-center justify-between bg-[#ac0000] pt-5" >
        <Image source={{ uri:"https://linformation.ma/assets/img/logo-linformation.png" }} style={{ width:wp(60),height:hp(14),objectFit:"contain" }} />
    </View>
  )
}

export default Header