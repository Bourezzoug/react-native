import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, Image, ScrollView, Animated, Share, Alert, ActivityIndicator } from 'react-native';
import { ArrowLeftIcon, ShareIcon } from 'react-native-heroicons/outline';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';
import HTMLRender from "react-native-render-html";
import YoutubePlayer from 'react-native-youtube-iframe';

const PostDetail = ({ route }) => {
  const navigation = useNavigation();
  const scrollY = useRef(new Animated.Value(0)).current;
  const articleData = route.params.articleData;
  const cat = route.params.category;
  const [isLoading, setIsLoading] = useState(false);
  const handleShare = async (link) => {
    setIsLoading(true);

    try {
      const result = await Share.share({
        message: 'Check out this awesome content! ' + link, // Replace with your desired message and URL
      });

      if (result.action === Share.sharedAction) {
        // Content shared successfully
        console.log('Content shared successfully!');
      } else if (result.action === Share.dismissedAction) {
        // User dismissed the sharing dialog
        console.log('User dismissed the sharing dialog!');
      }
    } catch (error) {
      console.error('Error sharing content:', error);
      Alert.alert('Share Error', 'Something went wrong while sharing.');
    } finally {
      setIsLoading(false);
    }
  };

  const translateY = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [0, -100],
    extrapolate: 'clamp',
  });

  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        <Animated.View >
          <TouchableOpacity
            style={{
              position: 'absolute',
              top: 54,
              left: 24,
              width: 40,
              height: 40,
              backgroundColor: '#FFFFFF',
              borderRadius: 20,
              alignItems: 'center',
              justifyContent: 'center',
              shadowColor: '#000',
              shadowOffset: { width: 6, height: 6 },
              shadowOpacity: 0.12,
              shadowRadius: 25,
              zIndex: 10,
            }}
            onPress={() => navigation.goBack()}
          >
            <ArrowLeftIcon color={'#ac0000'} />
          </TouchableOpacity>
          <Image source={{ uri: `https://linformation.ma//storage/${articleData.image}` }} style={{ width: wp(100), height: hp(40) }} />
          <View className="absolute -bottom-5 bg-white w-full h-10  left-0 z-[1000]" style={{ borderTopLeftRadius: 23, borderTopRightRadius: 23, }}></View>

        </Animated.View>
        <ScrollView
          style={{ flex: 1, marginTop: 4, position: 'relative', zIndex: 1 }}
          contentContainerStyle={{ flexGrow: 1 }}
          scrollEventThrottle={16}
          onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], {
            useNativeDriver: false,
          })}
          className=" bg-white  relative"
        >

          <View style={{ padding: 16 }}>
            <View className="flex-row items-center justify-between">
              <View className="items-start">
              <View style={{ borderRadius: 8, backgroundColor: cat.color }} >
                <Text style={{ color: '#FFFFFF', padding: 8, fontSize: 12 }}>{cat.category}</Text>
              </View>
              <Text style={{ marginTop: 8, fontSize: 14, color: '#777777' }}>
                      {new Date(articleData.created_at).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                </Text>
              </View>
              <TouchableOpacity onPress={() => handleShare(`https://linformation.ma/news/${cat.slug}/${articleData.slug}/${articleData.id}`)} disabled={isLoading}>
                <ShareIcon color={'#F00'} />
              </TouchableOpacity>
              
            </View>
            <Text style={{ marginTop: hp(2), fontSize: hp(2.2), fontWeight: 'bold' }}>
              {articleData.title}
            </Text>
            {articleData.video_lien && 
            <View style={{ marginTop: hp(2) }}>  
            <YoutubePlayer
              height={240} 
              width={wp(90)}
              play={true}
              videoId={'Risz5y8luYc'}
            
            />
          </View>}
            <HTMLRender contentWidth={wp(90)} source={{ html: articleData.body }} />
            {
            articleData.source_text 
            && articleData.source_text != 'Linformation.ma' &&

            <View className='flex-row items-center' style={{ marginTop:hp(3), }}>
              <Text style={{fontWeight:'bold' }}>Selon la source: </Text>
              <View className='p-2 bg-[#e9eff1]'>
                <Text style={{ fontWeight:'normal',color:'#3c3c3c',textTransform:'uppercase' }}>{articleData.source_text}</Text>
              </View>
            </View>
            }

{
  articleData.meta_keywords && (
    <View className="flex-row " style={{ marginTop: hp(3) }}>
      <Text style={{ fontWeight: "bold" }}>Selon la source: </Text>
      <View className="flex-row flex-wrap gap-5" style={{ width:wp(80) }}>
        {articleData.meta_keywords
          .split(",") 
          .map((e, index) => (
            <View key={index} className="p-2 bg-[#e9eff1] ml-2">
              <Text
                style={{
                  fontWeight: "normal",
                  color: "#3c3c3c",
                  textTransform: "uppercase",
                }}
              >
                {e.trim()} 
              </Text>
            </View>
          ))}
      </View>
    </View>
  )
}
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default PostDetail;




