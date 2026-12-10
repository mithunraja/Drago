import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import HomeScreen from '../screen/home';
import ShopScreen from '../screen/shop';
import CategoriesScreen from '../screen/categories';
import WishlistScreen from '../screen/wishlist';
import ProfileScreen from '../screen/profile';
import ProductDetailsScreen from '../screen/productDetails';
import CartScreen from '../screen/cart';
import CheckoutScreen from '../screen/checkout';
import LoginScreen from '../screen/auth/login';
import RegisterScreen from '../screen/auth/register';
import OnboardingScreen from '../screen/onboarding';
import {COLORS} from '../theme/colors';

const Stack=createNativeStackNavigator();
const Tab=createBottomTabNavigator();

function MainTabs(){
 return <Tab.Navigator screenOptions={({route})=>({
   headerShown:false, tabBarActiveTintColor:COLORS.blue, tabBarInactiveTintColor:COLORS.ink,
   tabBarStyle:{height:66,paddingTop:7,paddingBottom:7,borderTopColor:'#E8EDF1',backgroundColor:'#fff'},
   tabBarLabelStyle:{fontSize:11,fontWeight:'600'},
   tabBarIcon:({color,size,focused})=>{
     const icons={Home:focused?'home':'home-outline',Shop:focused?'bag':'bag-outline',Categories:focused?'grid':'grid-outline',Wishlist:focused?'heart':'heart-outline',Account:focused?'person':'person-outline'};
     return <Icon name={icons[route.name]} size={size+2} color={color}/>;
   }
 })}>
  <Tab.Screen name="Home" component={HomeScreen}/>
  <Tab.Screen name="Shop" component={ShopScreen}/>
  <Tab.Screen name="Categories" component={CategoriesScreen}/>
  <Tab.Screen name="Wishlist" component={WishlistScreen}/>
  <Tab.Screen name="Account" component={ProfileScreen}/>
 </Tab.Navigator>;
}
export default function RootNavigator(){
 return <Stack.Navigator initialRouteName="Onboarding" screenOptions={{headerShown:false}}>
   <Stack.Screen name="Onboarding" component={OnboardingScreen}/>
   <Stack.Screen name="Login" component={LoginScreen}/>
   <Stack.Screen name="Register" component={RegisterScreen}/>
   <Stack.Screen name="Main" component={MainTabs}/>
   <Stack.Screen name="ProductDetails" component={ProductDetailsScreen}/>
   <Stack.Screen name="Cart" component={CartScreen}/>
   <Stack.Screen name="Checkout" component={CheckoutScreen}/>
 </Stack.Navigator>;
}
