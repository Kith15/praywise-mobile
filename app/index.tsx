import { useEffect } from 'react'
import { router } from 'expo-router'
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { AppLogo } from '@/components/shared'
import { useAppTheme } from '@/context/ThemeContext'
export default function Splash(){ const {colors}=useAppTheme(); useEffect(()=>{const t=setTimeout(()=>router.replace('/onboarding'),2800); return()=>clearTimeout(t)},[]); return <LinearGradient colors={[colors.blueSoft,colors.background,colors.accentSoft]} style={styles.root}><AppLogo size={112}/><Text style={[styles.title,{color:colors.foreground}]}>PrayWise</Text><Text style={[styles.tag,{color:colors.mutedForeground}]}>Hope, Healing, and Guidance Through Scripture</Text><ActivityIndicator style={{marginTop:40}} color={colors.primary}/></LinearGradient>}
const styles=StyleSheet.create({root:{flex:1,alignItems:'center',justifyContent:'center',padding:24},title:{fontSize:42,fontWeight:'900',marginTop:22},tag:{fontSize:17,textAlign:'center',lineHeight:24,marginTop:8,maxWidth:310}})


