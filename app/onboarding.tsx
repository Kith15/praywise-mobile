import { useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { router } from 'expo-router'
import { LinearGradient } from 'expo-linear-gradient'
import { BookOpen, ChevronRight, Heart, MessageCircle, Sparkles } from 'lucide-react-native'
import { Button, Screen } from '@/components/shared'
import { onboardingSlides } from '@/constants/data'
import { useAppTheme } from '@/context/ThemeContext'
const icons:any={heart:Heart,book:BookOpen,message:MessageCircle,sparkles:Sparkles}
export default function Onboarding(){ const [i,setI]=useState(0); const {colors}=useAppTheme(); const slide=onboardingSlides[i]; const Icon=icons[slide.icon]; const next=()=>i<onboardingSlides.length-1?setI(i+1):router.replace('/auth/login'); return <Screen scroll={false}><View style={styles.skip}><Pressable onPress={()=>router.replace('/auth/login')}><Text style={{color:colors.mutedForeground,fontWeight:'700'}}>Skip</Text></Pressable></View><View style={styles.body}><LinearGradient colors={slide.colors as any} style={styles.icon}><Icon color={colors.foreground} size={64} strokeWidth={1.5}/></LinearGradient><Text style={[styles.title,{color:colors.foreground}]}>{slide.title}</Text><Text style={[styles.desc,{color:colors.mutedForeground}]}>{slide.description}</Text><View style={styles.dots}>{onboardingSlides.map((_,idx)=><Pressable key={idx} onPress={()=>setI(idx)} style={[styles.dot,{backgroundColor:idx===i?colors.primary:colors.border,width:idx===i?28:8}]} />)}</View></View><View style={styles.bottom}><Button title={i<3?'Continue':'Get Started'} onPress={next} icon={i<3?<ChevronRight color={colors.primaryForeground} size={18}/>:undefined}/></View></Screen>}
const styles=StyleSheet.create({skip:{alignItems:'flex-end',padding:18},body:{flex:1,alignItems:'center',justifyContent:'center',paddingHorizontal:28},icon:{width:132,height:132,borderRadius:30,alignItems:'center',justifyContent:'center',marginBottom:30},title:{fontSize:28,fontWeight:'900',textAlign:'center'},desc:{fontSize:16,lineHeight:24,textAlign:'center',marginTop:14},dots:{flexDirection:'row',gap:8,marginTop:44},dot:{height:8,borderRadius:4},bottom:{padding:22}})


