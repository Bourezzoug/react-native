import { View, ScrollView, TouchableOpacity, RefreshControl, Linking, Animated, Pressable } from 'react-native'
import React, { useEffect, useState } from 'react'
import { StatusBar } from 'expo-status-bar';
import Categories from '../components/categories';
import Post from '../components/post';
import Header from '../components/header';
import { useNavigation } from "@react-navigation/native";
import Banner from '../components/banner';
import Article from '../components/article';
import axios from 'axios';
import InView from 'react-native-component-inview'
import { Platform } from 'react-native';
import { DeviceType, getDeviceTypeAsync } from 'expo-device'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Octicons from '@expo/vector-icons/Octicons';

const HomeScreen = () => {
    const navigation = useNavigation();
    const [appData, setAppData] = useState(null);
    const [menu, setMenu] = useState(false);
    const [bannerData, setBannerData] = useState(null); 
    const [refreshing, setRefreshing] = useState(false);
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const bannerDate = yesterday.toISOString().slice(0, 10);
    const [isInView, setIsInView] = useState(false)
    const [device,setDevice] = useState('');
    const apiKey = process.env.EXPO_PUBLIC_API_URL;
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


    // Initialize state for tracking banner visibility
  const [loggedBanners, setLoggedBanners] = useState({});

  // Function to check visibility and log message only once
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
  const instance = axios.create({
    baseURL: 'https://linformation.ma/api', // Your API base URL
    headers: {
      'x-api-key': apiKey
    }
  });

  const fetchAppData = async () => {
    try {
      setRefreshing(true);
      const response = await instance.get('/app-data');
      setAppData(response.data);
    } catch (error) {
      console.error('Error fetching app data:', error);
    } finally {
      setRefreshing(false);
    }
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

    const onRefresh = () => {
      setRefreshing(true);
      fetchAppData();
      fetchBanner();
      setTimeout(() => {
        setRefreshing(false);
      }, 500);
    };

    useEffect(() => {
      fetchAppData();
      fetchBanner();

    }, []);



    const handleCategoriPress = (category, slug) => {
      navigation.navigate("CategoryScreen", { categories: appData.categories, actifCategory: category, slug });
    };
    const handlePress = (articleData,category) => {
      navigation.navigate("PostDetail",{ articleData: articleData,category : category })
    }

    

    const getBannerForZone = (zoneId) => {
      if (bannerData && bannerData.dispo_dates_query && bannerData.dispo_dates_query.length > 0) {
        return bannerData.dispo_dates_query.filter(banner => banner.id_zone === zoneId);
      } 
      return [];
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

    
        const response = await instance.post(
          `/stats/${bannerId}/${zoneId}/click/${platform}/${device}`
        );
    
        console.log('Click count incremented:', response.data);
      } catch (error) {
        console.error('Error incrementing click count:', error);
      }
    };



  return (
    
    <View className="flex-1 relative">
        <StatusBar style='light' />
        <Header />
        {appData && (
            <>
            <Pressable className={`bg-black opacity-50  absolute top-0 left-0 w-${menu == true ? 'full' : '0'} h-${menu == true ? 'full' : '0'} z-40`} onPress={() => setMenu(false)} ></Pressable>
        <View className='bg-white absolute top-0 left-0 z-50' style={{ height:hp(100),width:wp(menu == true ? 50 : 0) }} >
          { appData.categories.length > 0 &&  <Categories categories={appData.categories} navigateToCategory={handleCategoriPress} setMenu={setMenu} />}
        </View>
            </>
        )}
        
      <ScrollView 
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      {appData && ( 
        <>
          {/* Categories */}
          <TouchableOpacity style={{ marginVertical:hp(1),marginHorizontal:hp(1.2) }} onPress={() => setMenu(true)}>
            {/* { appData.categories.length > 0 &&  <Categories categories={appData.categories} navigateToCategory={handleCategoriPress} />} */}
            <Octicons name="three-bars" size={24} color="#ac0000" />
          </TouchableOpacity>



          {/* Posts */}
          <View>
            <Post
              finance={appData.carousels.finance}
              sport={appData.carousels.sport}
              monde={appData.carousels.monde}
              actualite={appData.carousels.actualite}
              politique={appData.carousels.politique}
              navigateToPost={handlePress}
            />
          </View>


          <View>
      {getBannerForZone(4).map((banner, index) => (
        <InView key={index} onChange={(isVisible) => checkVisible(isVisible, banner['id'], banner['id_zone'])}>
          <View>
            <TouchableOpacity onPress={() => handleBannerPress(banner['url'], banner['id'], banner['id_zone'])}>
              <Banner imgSource={`https://admanager.linformation.ma/storage/${banner['image']}`} idZone={banner.id_zone} />
            </TouchableOpacity>
          </View>
        </InView>
      ))}
    </View>

          


          {/* Actualité */}
          {appData["articlesHome"].actualite && appData["articlesHome"].actualite.length > 0 && (
              <View>
                <Article
                  title="Actualite"
                  data={appData["articlesHome"].actualite}
                  color="#e27704"
                  navigateToPost={handlePress}
                />
              </View>
            )}

          {/* Politique */}

          <View>
            {getBannerForZone(5).map((banner, index) => (
              <InView key={index} onChange={(isVisible) => checkVisible(isVisible, banner['id'], banner['id_zone'])}>
                <View>
                  <TouchableOpacity onPress={() => handleBannerPress(banner['url'], banner['id'], banner['id_zone'])}>
                    <Banner imgSource={`https://admanager.linformation.ma/storage/${banner['image']}`} idZone={banner.id_zone} />
                  </TouchableOpacity>
                </View>
              </InView>
            ))}
          </View>

          {appData["articlesHome"].politique && appData["articlesHome"].politique.length > 0 && (
              <View>
                <Article
                  title="Politique"
                  data={appData["articlesHome"].politique}
                  color="#607d8b"
                  navigateToPost={handlePress}
                />
              </View>
            )}

          <View>
            {getBannerForZone(6).map((banner, index) => (
              <InView key={index} onChange={(isVisible) => checkVisible(isVisible, banner['id'], banner['id_zone'])}>
                <View>
                  <TouchableOpacity onPress={() => handleBannerPress(banner['url'], banner['id'], banner['id_zone'])}>
                    <Banner imgSource={`https://admanager.linformation.ma/storage/${banner['image']}`} idZone={banner.id_zone} />
                  </TouchableOpacity>
                </View>
              </InView>
            ))}
          </View>
          {/* Finance & Economie */}

          {appData["articlesHome"]["finance-economie"] && appData["articlesHome"]["finance-economie"].length > 0 && (
            <View>
              <Article
                title="Finance & Economie"
                data={appData["articlesHome"]["finance-economie"]}
                color="#f44336"
                navigateToPost={handlePress}
              />
            </View>
          )}

          <View>
            {getBannerForZone(7).map((banner, index) => (
              <InView key={index} onChange={(isVisible) => checkVisible(isVisible, banner['id'], banner['id_zone'])}>
                <View>
                  <TouchableOpacity onPress={() => handleBannerPress(banner['url'], banner['id'], banner['id_zone'])}>
                    <Banner imgSource={`https://admanager.linformation.ma/storage/${banner['image']}`} idZone={banner.id_zone} />
                  </TouchableOpacity>
                </View>
              </InView>
            ))}
          </View>
          {/* Sport */}
          {appData["articlesHome"].sport && appData["articlesHome"].sport.length > 0 && (
              <View>
                <Article
                  title="Sport"
                  data={appData["articlesHome"].sport}
                  color="#4caf50"
                  navigateToPost={handlePress}
                />
              </View>
          )}


          <View>
            {getBannerForZone(8).map((banner, index) => (
              <InView key={index} onChange={(isVisible) => checkVisible(isVisible, banner['id'], banner['id_zone'])}>
                <View>
                  <TouchableOpacity onPress={() => handleBannerPress(banner['url'], banner['id'], banner['id_zone'])}>
                    <Banner imgSource={`https://admanager.linformation.ma/storage/${banner['image']}`} idZone={banner.id_zone} />
                  </TouchableOpacity>
                </View>
              </InView>
            ))}
          </View>
          {/* Culture */}
          {appData["articlesHome"].culture && appData["articlesHome"].culture.length > 0 && (
              <View>
                <Article
                  title="Culture"
                  data={appData["articlesHome"].culture}
                  color="#8f2b03"
                  navigateToPost={handlePress}
                />
              </View>
          )}

          <View>
            {getBannerForZone(9).map((banner, index) => (
              <InView key={index} onChange={(isVisible) => checkVisible(isVisible, banner['id'], banner['id_zone'])}>
                <View>
                  <TouchableOpacity onPress={() => handleBannerPress(banner['url'], banner['id'], banner['id_zone'])}>
                    <Banner imgSource={`https://admanager.linformation.ma/storage/${banner['image']}`} idZone={banner.id_zone} />
                  </TouchableOpacity>
                </View>
              </InView>
            ))}
          </View>
          {/* Monde */}
          {appData["articlesHome"].monde && appData["articlesHome"].monde.length > 0 && (
              <View>
                <Article
                  title="Monde"
                  data={appData["articlesHome"].monde}
                  color="#1e73be"
                  navigateToPost={handlePress}
                />
              </View>
          )}






          <View>
            {getBannerForZone(10).map((banner, index) => (
              <InView key={index} onChange={(isVisible) => checkVisible(isVisible, banner['id'], banner['id_zone'])}>
                <View>
                  <TouchableOpacity onPress={() => handleBannerPress(banner['url'], banner['id'], banner['id_zone'])}>
                    <Banner imgSource={`https://admanager.linformation.ma/storage/${banner['image']}`} idZone={banner.id_zone} />
                  </TouchableOpacity>
                </View>
              </InView>
            ))}
          </View>
          {/* High Tech */}

          {appData["articlesHome"]['high-tech'] && appData["articlesHome"]['high-tech'] .length > 0 && (
              <View>
                <Article
                  title="High Tech"
                  data={appData["articlesHome"]['high-tech'] }
                  color="#cb23db"
                  navigateToPost={handlePress}
                />
              </View>
          )}


          <View>
            {getBannerForZone(11).map((banner, index) => (
              <InView key={index} onChange={(isVisible) => checkVisible(isVisible, banner['id'], banner['id_zone'])}>
                <View>
                  <TouchableOpacity onPress={() => handleBannerPress(banner['url'], banner['id'], banner['id_zone'])}>
                    <Banner imgSource={`https://admanager.linformation.ma/storage/${banner['image']}`} idZone={banner.id_zone} />
                  </TouchableOpacity>
                </View>
              </InView>
            ))}
          </View>
          {/* Lifestyle */}
          {appData["articlesHome"].lifestyle && appData["articlesHome"].lifestyle.length > 0 && (
              <View>
                <Article
                  title="Lifestyle"
                  data={appData["articlesHome"].lifestyle}
                  color="#f2265d"
                  navigateToPost={handlePress}
                />
              </View>
          )}

          <View>
            {getBannerForZone(13).map((banner, index) => (
              <InView key={index} onChange={(isVisible) => checkVisible(isVisible, banner['id'], banner['id_zone'])}>
                <View>
                  <TouchableOpacity onPress={() => handleBannerPress(banner['url'], banner['id'], banner['id_zone'])}>
                    <Banner imgSource={`https://admanager.linformation.ma/storage/${banner['image']}`} idZone={banner.id_zone} />
                  </TouchableOpacity>
                </View>
              </InView>
            ))}
          </View>
          {/* People */}
          {appData["articlesHome"].people && appData["articlesHome"].people.length > 0 && (
              <View>
                <Article
                  title="People"
                  data={appData["articlesHome"].people}
                  color="#4db2ec"
                  navigateToPost={handlePress}
                />
              </View>
          )}
        </>
      )}
        </ScrollView>

    </View>
  )
}

export default HomeScreen