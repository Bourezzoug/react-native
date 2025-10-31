import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screen/HomeScreen';
import PostDetail from '../screen/PostDetail';
import CategoryScreen from '../screen/CategoryScreen';



const HomeStack = createStackNavigator();

const HomeStackScreen = () => {
  return (
    <HomeStack.Navigator>
      <HomeStack.Screen name="HomePage" component={HomeScreen} options={{ headerShown: false }} /> 
      <HomeStack.Screen name="PostDetail" component={PostDetail} options={{ headerShown: false }} /> 
      <HomeStack.Screen name="CategoryScreen" component={CategoryScreen} options={{ headerShown: false }} /> 
    </HomeStack.Navigator>
  );
};
export default HomeStackScreen;