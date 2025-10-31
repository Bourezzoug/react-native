import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React from 'react'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const Categories = ({categories,navigateToCategory,setMenu}) => {
  return (
    <ScrollView  showsVerticalScrollIndicator={false} className="gap-4"  contentContainerStyle={{ paddingHorizontal:hp(1.4) }}>
            <View className=' pt-12'>
                {
                    categories.map((cat,index) => {
                        return (
                            <View key={index} className='flex-col flex-1' style={{ marginVertical:hp(3) }}>
                                <TouchableOpacity onPress={() => {navigateToCategory(cat,cat.slug);setMenu(false)}}  key={index} >
                                    <View className={"px-3 py-1.5"}  >
                                        <Text style={{ fontSize:hp(1.8),fontWeight:700 }}>{cat.name}</Text>
                                    </View>
                                </TouchableOpacity>
                            </View>
                        )
                    })
                }
            </View>
        </ScrollView>   
  )
}

export default Categories