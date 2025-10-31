import { View, Text, ScrollView, Image, Pressable } from 'react-native';
import React from 'react';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import axios from 'axios';

const Article = ({ title, data, color, navigateToPost }) => { // Add category prop

  const apiKey = process.env.EXPO_PUBLIC_API_URL;

  const instance = axios.create({
    baseURL: 'https://linformation.ma/api', // Your API base URL
    headers: {
      'x-api-key': apiKey
    }
  });

  let number = 0;
  switch(title) {
    case "Actualite" :
      number = 3;
      break;
    case "Politique" :
      number = 4;
      break;
    case "Finance & Economie" :
      number = 0;
      break;
    case "Sport" :
      number = 1;
      break;
    case "Culture" : 
      number = 5;
      break;
    case "Monde" :
      number = 2;
      break;
    case "High Tech" :
      number = 6
      break;
    case "Lifestyle" :
      number = 7;
      break;
    case "People" :
      number = 8;
      break;
  }

  const categories = [
    {
      color: '#f44336',
      category: 'Finance & Economie',
    },
    {
      color: '#4caf50',
      category: 'Sport',
    },
    {
      color: '#1e73be',
      category: 'Monde',
    },
    {
      color: '#e27704',
      category: 'Actualité',
    },
    {
      color: '#607d8b',
      category: 'Politique',
    },
    {
      color: '#8f2b03',
      category: 'Culture',
    },
    {
      color: '#cb23db',
      category: 'High Tech',
    },
    {
      color: '#f2265d',
      category: 'Lifestyle',
    },
    {
      color: '#4db2ec',
      category: 'People',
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
    <View className='items-center'>

        <View
          className="bg-white  rounded-lg "
          style={{ width: wp(90),marginHorizontal:hp(2.5),marginVertical:hp(2.5),paddingBottom:hp(3),padding:hp(1) }}
        >
          <View
            className="bg-white border-b-2"
            style={{ borderColor: color,marginBottom:hp(2.5),marginHorizontal:hp(1),paddingBottom:hp(.5) }}
          >
            <Text className="text-xl font-semibold" style={{ color: color }}>
              {title}
            </Text>
          </View>
          {data.map((article, index) => (
            <View
              key={index} // Pass article and category
              className="flex flex-row overflow-hidden"
              style={{ marginBottom:hp(2),gap:hp(1) }}
            >
              <Pressable className="overflow-hidden rounded-lg" style={{ width:wp(35.5) }} onPress={() => {handlePostPress(article.id);navigateToPost(article, categories[number]);}}>
                <Image
                  source={{ uri: `https://linformation.ma//storage/${article.image}` }}
                  style={{ width: wp(35.5), height: hp(16.5), objectFit: 'cover' }}
                />
              </Pressable>
              <View className="flex justify-between" style={{ width:wp(50) }}>
                <View className="flex-row flex-wrap">
                  <Text className="font-semibold leading-6" style={{ marginRight:hp(1) }} onPress={() => {handlePostPress(article.id);navigateToPost(article, categories[number]);}}>
                    {article.title}
                  </Text>
                </View>
                <View>
                  <Text className="font-semibold leading-6 text-xs text-[#828080]">
                  {new Date(article.created_at).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>

    </View>
  );
};

export default Article;