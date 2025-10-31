import { View, Text, ScrollView, ImageBackground } from 'react-native';
import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import axios from 'axios';

const Post = ({ navigateToPost, finance, sport, monde, actualite, politique }) => {
  const apiKey = process.env.EXPO_PUBLIC_API_URL;

  const instance = axios.create({
    baseURL: 'https://linformation.ma/api', // Your API base URL
    headers: {
      'x-api-key': apiKey
    }
  });
  const categories = [
    {
      data: finance,
      color: '#f44336',
      category: 'Finance & Economie',
      slug: 'finance-economie'
    },
    {
      data: sport,
      color: '#4caf50',
      category: 'Sport',
      slug: 'sport'
    },
    {
      data: monde,
      color: '#1e73be',
      category: 'Monde',
      slug: 'monde'
    },
    {
      data: actualite,
      color: '#e27704',
      category: 'Actualité',
      slug: 'actualite',
    },
    {
      data: politique,
      color: '#607d8b',
      category: 'Politique',
      slug: 'politique',
    },
  ];

  const handlePostPress = async (postID) => {
    try {
      await incrementPostClickCount(postID);
    } catch (error) {
      console.error("Error opening URL:", error);
    }
  };

  const incrementPostClickCount = async (postID) => {
    try {
      const response = await instance.post(`/post_count/${postID}`); 
      console.log('Click count incremented:', response.data);
    } catch (error) {
      console.error('Error incrementing click count:', error);  
    }
  };

  return (
    <View style={{ height: hp(30) }}>
      <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
        {categories.map((category, index) => (
          <ImageBackground
            key={index} // Ensure unique keys for list items
            source={{ uri: `https://linformation.ma//storage/${category.data.image}` }}
            style={{
              width: hp(40),
              borderRadius: hp(2),
              overflow: 'hidden',
              marginVertical:hp(1),
              marginHorizontal:hp(1.2)
            }}
            className=" relative z-10"
          >
            <LinearGradient
              colors={['rgba(0,0,0,0.8)', 'transparent']}
              start={{ x: 0, y: 1 }}
              end={{ x: 0, y: 0 }}
              className="absolute bottom-0 left-0 h-full w-full"
            />
            <View
              className="absolute bottom-5 left-3 flex items-start"
            >
              <View className={`rounded-lg w-fit`} style={{ backgroundColor:category.color }}>
                <Text className="text-white  text-xs" style={{ padding:hp(.8) }}>
                  {category.category}
                </Text>
              </View>
              <View>
                <Text
                  onPress={() => {handlePostPress(category.data.id);navigateToPost(category.data,category)}}
                  className="text-white  text-lg font-semibold"
                  style={{ paddingTop:hp(.5),paddingHorizontal:hp(.5),width:wp(80) }}
                >
                  {category.data.title}
                </Text>
              </View>
            </View>
          </ImageBackground>
        ))}
      </ScrollView>
    </View>
  );
};

export default Post;