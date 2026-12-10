// Checkout placeholder: wire shipping, payment provider and order creation after backend credentials are available.
import React from 'react'; import {View,Text,StyleSheet} from 'react-native'; import AppHeader from '../../commonComponents/AppHeader'; import {COLORS} from '../../theme/colors';
export default function CheckoutScreen(){return <View style={s.page}><AppHeader title="Checkout"/><Text style={s.title}>Checkout</Text><Text style={s.copy}>Shipping address, delivery method and secure payment steps will be connected here.</Text></View>}
const s=StyleSheet.create({page:{flex:1,backgroundColor:'#fff'},title:{fontSize:25,fontWeight:'800',color:COLORS.ink,margin:22},copy:{fontSize:16,color:COLORS.muted,marginHorizontal:22,lineHeight:24}});
