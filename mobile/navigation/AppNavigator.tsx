import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";

import Home from "../screens/Home";
import Courses from "../screens/Courses";
import FreeResources from "../screens/FreeResources";
import ResourceDetails from "../screens/ResourceDetails";
import About from "../screens/About";
import Contact from "../screens/Contact";
import Blogs from "../screens/Blogs";

export type RootStackParamList = {
  Home: undefined;
  Courses: undefined;
  FreeResources: undefined;
  ResourceDetails: { slug: string };
  About: undefined;
  Contact: undefined;
  Blogs: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={Home}
          options={{ title: "Nano Acodemics" }}
        />
        <Stack.Screen
          name="Courses"
          component={Courses}
          options={{
            title: "Our Courses",
            headerStyle: { backgroundColor: "blue" },
          }}
        />
        <Stack.Screen
          name="FreeResources"
          component={FreeResources}
          options={{ title: "Free Resources" }}
        />
        <Stack.Screen
          name="ResourceDetails"
          component={ResourceDetails}
          options={{ title: "Resource Details" }}
        />
        <Stack.Screen
          name="About"
          component={About}
          options={{ title: "About Us" }}
        />
        <Stack.Screen
          name="Contact"
          component={Contact}
          options={{ title: "Contact Us" }}
        />
        <Stack.Screen
          name="Blogs"
          component={Blogs}
          options={{ title: "Latest Blogs" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default AppNavigator;
