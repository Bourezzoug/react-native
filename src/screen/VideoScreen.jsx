import { View, Text, ScrollView, FlatList, Image, Pressable, StyleSheet, ActivityIndicator, RefreshControl } from 'react-native'
import React, { useEffect, useState, useRef } from 'react'
import axios from 'axios';
import { StatusBar } from 'expo-status-bar';
import Header from '../components/header';
import { PlayIcon } from 'react-native-heroicons/outline';
import { useNavigation } from "@react-navigation/native";

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';


const VideoScreen = () => {
  const navigation = useNavigation();
  const [news, setNews] = useState(null);
  const [nextPageUrl, setNextPageUrl] = useState(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [errMsg, setErrMsg] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const apiKey = process.env.EXPO_PUBLIC_API_URL;



  const instance = axios.create({
    baseURL: 'https://linformation.ma/api', // Your API base URL
    headers: {
      'x-api-key': apiKey
    }
  });

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    await axios.get(`https://linformation.ma/api/app-data`,{
      headers : {
        'x-api-key' : apiKey
      }
    })
      .then((res) => {
        setNews(res.data.videos.data);
        setNextPageUrl(res.data.videos.next_page_url);
        if (refreshing) setRefreshing(false);
        if (isLoading) setIsLoading(false);

      })
      .catch((err) => {
        setErrMsg(err.message);
        if (refreshing) setRefreshing(false);
        if (isLoading) setIsLoading(false);
      });
  };

  const getNextPageData = () => {
    if (nextPageUrl != null) {

      setLoadingMore(true);
      axios.get(nextPageUrl,{
        headers : {
          'x-api-key' : apiKey
        }
      })
        .then((res) => {
          setNews([...news, ...res.data.videos.data]);
          setNextPageUrl(res.data.videos.next_page_url);
          if(loadingMore) setLoadingMore(false);
        })
        .catch((err) => {
          setLoadingMore(false);
          setErrMsg(err);
        });
    } else {
      setErrMsg("No more data");
    }
  };

  const [isLoadingMore, setIsLoadingMore] = useState(false); // New state for loading more data

  const onRefresh = () => {
    setRefreshing(true); 
    getData()
      .then(() => {

        setRefreshing(false); 
      })
      .catch((err) => {
        setErrMsg(err.message);
        setRefreshing(false); 
      });
  };

  const categories = [
    {
      color: '#f00',
      category: 'Vidéo',
    },
  ];

  const handlePostPress = async (postID,articleData,category) => {
    try {
      navigation.navigate("PostDetail",{ articleData: articleData,category : category })
      await incrementPostClickCount(postID);
    } catch (error) {
      console.error("Error opening URL:", error);
    }
  };

      // Function to increment click count 
      const incrementPostClickCount = async (postID) => {
        try {
          const response = await instance.post(`/post_count/${postID}`); 
          console.log('Click count incremented:', response.data);
        } catch (error) {
          console.error('Error incrementing click count:', error);  
        }
      };

  return (
    <View className="flex-1 ">

      <Header 
      />


      <View className="flex-1 items-center">
        <View
          className="bg-white mx-5 p-2 mt-6 rounded-lg pb-6 mb-6 "
          style={{ width: wp(90),height: hp(75) }}
        >
          <View
            className="bg-white mb-6 mx-1 pb-1 border-b-2"
            style={{ borderColor: "#F00" }}
          >
            <Text className="text-xl font-semibold" style={{ color: "#F00" }}>
              Video
            </Text>
          </View>
          { isLoading && 
            <View className="mt-2">
              <ActivityIndicator size={'large'} />
            </View>
          }
          <FlatList
            onEndReached={getNextPageData}
            
            onEndReachedThreshold={0.5}
            data={news}
            refreshControl={
              <RefreshControl 
                refreshing={refreshing} 
                onRefresh={onRefresh} 
              />
            }
            keyExtractor={(item) => `${item.id}`}
            renderItem={({ item }) => {
              return (
                <View
              key={item.id} // Pass article and category
              className="flex flex-row overflow-hidden"
              style={{ marginBottom:hp(2),gap:hp(1) }}
            >
              <Pressable className="overflow-hidden rounded-lg relative" style={{ width:wp(35.5) }}>
                <Image
                  source={{ uri: `https://linformation.ma//storage/${item.image}` }}
                  style={{ width: wp(35.5), height: hp(16.5), objectFit: 'cover' }}
                />
                                <View className='absolute' style={{ width:hp(4),height:hp(4),backgroundColor:'#f00',borderRadius:hp(100),alignItems:'center',justifyContent:'center',top:hp(6.5),left:hp(6.6) }}>
                  <PlayIcon color={'#FFF'} />
                </View>
              </Pressable>
              <View className="flex justify-between" style={{ width:wp(50) }}>
                <View className="flex-row flex-wrap">
                  <Text className="font-semibold leading-6" style={{ marginRight:hp(1) }} onPress={() => {handlePostPress(item.id,item, categories[0])}}>
                    {item.title}
                  </Text>
                </View>
                <View>
                  <Text className="font-semibold leading-6 text-xs text-[#828080]">
                  {new Date(item.created_at).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                  </Text>
                </View>
              </View>
            </View>
              );
            }}
            ListFooterComponent={
              loadingMore && (
                <View style={styles.loadingMore}>
                  <ActivityIndicator size="large" />
                </View>
              )
            }
          />
        </View>

      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  loadingMore: {
    marginVertical: 10,
    alignItems: 'center',
  },
});

export default VideoScreen;