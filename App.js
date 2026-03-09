import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { Ionicons } from "@expo/vector-icons";
import { Provider } from "react-redux";
import store from "./redux/Store";
import IntroScreen from "./components/IntroScreen";
import HomeScreen from "./components/Home";
import SearchScreen from "./components/SearchPage";
import UserScreen from "./components/UserPage";
import ReservationPage from "./components/ReservationPage";

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const tabIcon = (routeName, focused, color, size) => {
  const icons = {
    Home: focused ? "restaurant" : "restaurant-outline",
    Search: focused ? "search" : "search-outline",
    Account: focused ? "person" : "person-outline",
  };

  return <Ionicons name={icons[routeName]} size={size} color={color} />;
};

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) =>
          tabIcon(route.name, focused, color, size),
        tabBarActiveTintColor: "#d9480f",
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Account" component={UserScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  const [completedIntro, setCompletedIntro] = useState(false);

  return (
    <Provider store={store}>
      <NavigationContainer>
        {completedIntro ? (
          <Stack.Navigator>
            <Stack.Screen
              name="FoodReserve"
              component={MainTabs}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Reservation"
              component={ReservationPage}
              options={{ title: "Book a table" }}
            />
          </Stack.Navigator>
        ) : (
          <IntroScreen onDone={() => setCompletedIntro(true)} />
        )}
      </NavigationContainer>
    </Provider>
  );
}
