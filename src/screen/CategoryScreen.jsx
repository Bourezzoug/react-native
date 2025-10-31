import { View, Text, ScrollView, FlatList, Image, Pressable, StyleSheet, ActivityIndicator, RefreshControl, Linking, TouchableOpacity, Platform } from 'react-native'
import React, { useEffect, useState, useRef } from 'react'
import axios from 'axios';
import { StatusBar } from 'expo-status-bar';
import Header from '../components/header';
import { useNavigation } from "@react-navigation/native";
import { DeviceType, getDeviceTypeAsync } from 'expo-device'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Banner from '../components/banner';
import InView from 'react-native-component-inview'

const CategoryScreen = ({route}) => {
  const navigation = useNavigation();
  const [news, setNews] = useState(null);
  const [nextPageUrl, setNextPageUrl] = useState(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [bannerData, setBannerData] = useState(null); 
  const [errMsg, setErrMsg] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const { slug } = route.params; 
  const { actifCategory } = route.params; 
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const bannerDate = yesterday.toISOString().slice(0, 10);
  const [isInView, setIsInView] = useState(false)
  const [device,setDevice] = useState('');
  const apiKey = process.env.EXPO_PUBLIC_API_URL;

  const instance = axios.create({
    baseURL: 'https://linformation.ma/api', // Your API base URL
    headers: {
      'x-api-key': apiKey
    }
  });

  const deviceTypeMap = {
  [DeviceType.UNKNOWN]: "unknown",
  [DeviceType.PHONE]: "phone",
  [DeviceType.TABLET]: "tablet",
  [DeviceType.DESKTOP]: "desktop",
  [DeviceType.TV]: "tv",
};

  getDeviceTypeAsync().then((deviceType) => {
    setDevice(deviceTypeMap[deviceType])
  });


      const [loggedBanners, setLoggedBanners] = useState({});

      const checkVisible = (isVisible, bannerID, zoneID) => {
        if (isVisible && !loggedBanners[bannerID]) {
          console.log("The Banner " + bannerID + " is visible");
          handleBannerView(bannerID, zoneID);
          setLoggedBanners((prevState) => ({
            ...prevState,
            [bannerID]: true,
          }));
        }
      };

      

  
  let number = 0;
  switch(actifCategory.name) {
    case "Actualité" :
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
      id_zone:6
    },
    {
      color: '#4caf50',
      category: 'Sport',
      id_zone:7
    },
    {
      color: '#1e73be',
      category: 'Monde',
      id_zone:9
    },
    {
      color: '#e27704',
      category: 'Actualité',
      id_zone:4
    },
    {
      color: '#607d8b',
      category: 'Politique',
      id_zone:5
    },
    {
      color: '#8f2b03',
      category: 'Culture',
      id_zone:8
    },
    {
      color: '#cb23db',
      category: 'High Tech',
      id_zone:10
    },
    {
      color: '#f2265d',
      category: 'Lifestyle',
      id_zone:11
    },
    {
      color: '#4db2ec',
      category: 'People',
      id_zone:13
    },
  ];

  useEffect(() => {
    getData();
    fetchBanner();
  }, []);

  const getData = async () => {
    await instance.get(`/app-data/${slug}`)
      .then((res) => {
        setNews(res.data.articles.data);
        setNextPageUrl(res.data.articles.next_page_url);
        if (refreshing) setRefreshing(false);
        if (isLoading) setIsLoading(false);
      })
      .catch((err) => {
        setErrMsg(err.message);
        if (refreshing) setRefreshing(false);
        if (isLoading) setIsLoading(false);
        console.log(err.message);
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
          setNews([...news, ...res.data.articles.data]);
          setNextPageUrl(res.data.articles.next_page_url);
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

  const getBannerForZone = (zoneId) => {
    if (bannerData && bannerData.dispo_dates_query && bannerData.dispo_dates_query.length > 0) {
      return bannerData.dispo_dates_query.filter(banner => banner.id_zone === zoneId);
    } 
    return [];
  };


  const fetchBanner = async (date = bannerDate) => {
    try {
      setRefreshing(true);
      const response = await instance.get(`/app-data?date=${date}`);
      setBannerData(response.data);
    } catch (error) {
      console.error('Error fetching app data:', error);
    } finally {
      setRefreshing(false);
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
    const handleBannerPress = async (bannerUrl, bannerId, zoneId) => {
      try {
        await Linking.openURL(bannerUrl); 
        await incrementClickCount(bannerId, zoneId);
      } catch (error) {
        console.error("Error opening URL:", error);
      }
    };

        // Function to handle banner view
        const handleBannerView = async (bannerId, zoneId) => {
          try {
            const platform = Platform.OS;
            const device = 'your_device_type'; // Replace with actual device type
        
            console.log(`Sending request for Banner ID: ${bannerId}, Zone ID: ${zoneId}`);
        
            const response = await instance.post(
              `/stats/${bannerId}/${zoneId}/view/${platform}/${device}`
            );
        
            console.log('View count incremented:', response.data);
          } catch (error) {
            console.error(
              'Error incrementing view count for Banner ID:',
              bannerId,
              'Zone ID:',
              zoneId,
              error.message
            );
            console.error(
              'Error details:',
              error.response ? error.response.data : 'No response data'
            );
          }
        };
    
    
        const incrementClickCount = async (bannerId, zoneId) => {
          try {
            const platform = Platform.OS;
            const device = 'your_device_type'; // Replace with actual device type
        
            const response = await instance.post(
              `/stats/${bannerId}/${zoneId}/click/${platform}/${device}`
            );
        
            console.log('Click count incremented:', response.data);
          } catch (error) {
            console.error('Error incrementing click count:', error);
          }
        };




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
    <View >

      <Header 
      />


          <View>
      {getBannerForZone(categories[number].id_zone).map((banner, index) => (
        <InView key={index} onChange={(isVisible) => checkVisible(isVisible, banner['id'], banner['id_zone'])}>
          <View>
            <TouchableOpacity onPress={() => handleBannerPress(banner['url'], banner['id'], banner['id_zone'])}>
              <Banner imgSource={`https://admanager.linformation.ma/storage/${banner['image']}`} idZone={banner.id_zone} />
            </TouchableOpacity>
          </View>
        </InView>
      ))}
    </View>

      <View className="flex-1 items-center"> 
      <View
          className="bg-white mx-5 p-2  rounded-lg pb-6 mb-6 "
          style={{ 
            width: wp(90),
            height: getBannerForZone(categories[number].id_zone).length > 0 ? hp(60) : hp(75),
            marginTop: hp(2) 
          }}
        >
          <View
            className="bg-white mb-6 mx-1 pb-1 border-b-2"
            style={{ borderColor: categories[number].color }}
          >
            <Text className="text-xl font-semibold capitalize" style={{ color: categories[number].color }}>
              {slug}
            </Text>
          </View>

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
              <Pressable className="overflow-hidden rounded-lg" style={{ width:wp(35.5) }}>
                <Image
                  source={{ uri: `https://linformation.ma//storage/${item.image}` }}
                  style={{ width: wp(35.5), height: hp(16.5), objectFit: 'cover' }}
                />
              </Pressable>
              <View className="flex justify-between" style={{ width:wp(50) }}>
                <View className="flex-row flex-wrap">
                  <Text className="font-semibold leading-6" style={{ marginRight:hp(1) }} onPress={() => {handlePostPress(item.id,item, categories[number])}}>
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

export default CategoryScreen;