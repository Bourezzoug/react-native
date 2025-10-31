import { createStackNavigator } from '@react-navigation/stack';
import VideoScreen from '../screen/VideoScreen';



const VideoStack = createStackNavigator();

const VideoStackScreen = () => {
  return (
    <VideoStack.Navigator>
      <VideoStack.Screen name="VideoPage" component={VideoScreen} options={{ headerShown: false }} /> 
    </VideoStack.Navigator>
  );
};
export default VideoStackScreen;