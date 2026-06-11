import { Tabs } from 'expo-router'
import { BookOpen, Heart, Home, MessageCircle, User } from 'lucide-react-native'
import { useAppTheme } from '@/context/ThemeContext'
export default function TabLayout(){ const {colors}=useAppTheme(); return <Tabs screenOptions={{headerShown:false, tabBarActiveTintColor:colors.primary, tabBarInactiveTintColor:colors.mutedForeground, tabBarStyle:{backgroundColor:colors.card,borderTopColor:colors.border,height:72,paddingTop:8,paddingBottom:10}}}>
<Tabs.Screen name="home" options={{title:'Home',tabBarIcon:({color})=><Home color={color} size={22}/>}}/>
<Tabs.Screen name="chat" options={{title:'Chat',tabBarIcon:({color})=><MessageCircle color={color} size={22}/>}}/>
<Tabs.Screen name="verses" options={{title:'Verses',tabBarIcon:({color})=><BookOpen color={color} size={22}/>}}/>
<Tabs.Screen name="prayer" options={{title:'Prayer',tabBarIcon:({color})=><Heart color={color} size={22}/>}}/>
<Tabs.Screen name="profile" options={{title:'Profile',tabBarIcon:({color})=><User color={color} size={22}/>}}/>
<Tabs.Screen name="mood-checkin" options={{href:null}}/><Tabs.Screen name="saved" options={{href:null}}/><Tabs.Screen name="notifications" options={{href:null}}/>
</Tabs>}


