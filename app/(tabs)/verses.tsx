import { useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import * as Speech from 'expo-speech'
import { Search } from 'lucide-react-native'
import { categories, verses } from '@/constants/data'
import { Field, Header, Screen, VerseCard } from '@/components/shared'
import { useAppTheme } from '@/context/ThemeContext'
import { shareText } from '@/utils/share'
export default function Verses(){const {colors}=useAppTheme(); const [q,setQ]=useState(''); const [cat,setCat]=useState('All'); const [saved,setSaved]=useState<number[]>([]); const filtered=verses.filter(v=>(cat==='All'||v.category===cat)&&(v.text.toLowerCase().includes(q.toLowerCase())||v.reference.toLowerCase().includes(q.toLowerCase()))); return <Screen><Header title="Bible Verses"/><View style={styles.body}><Field placeholder="Search verses..." value={q} onChangeText={setQ}/><View style={styles.chips}>{categories.map(c=><Pressable key={c} onPress={()=>setCat(c)} style={[styles.chip,{backgroundColor:cat===c?colors.primary:colors.muted}]}><Text style={{color:cat===c?colors.primaryForeground:colors.mutedForeground,fontWeight:'700'}}>{c}</Text></Pressable>)}</View>{filtered.length?filtered.map(v=><VerseCard key={v.id} reference={v.reference} text={v.text} saved={saved.includes(v.id)} onSave={()=>setSaved(s=>s.includes(v.id)?s.filter(x=>x!==v.id):[...s,v.id])} onShare={()=>shareText(v.reference, '"'+v.text+'" - '+v.reference)} onPlay={()=>Speech.speak(v.text+'. '+v.reference)}/>):<View style={styles.empty}><Search color={colors.mutedForeground} size={40}/><Text style={{color:colors.mutedForeground}}>No verses found</Text></View>}</View></Screen>}
const styles=StyleSheet.create({body:{padding:18,gap:14},chips:{flexDirection:'row',flexWrap:'wrap',gap:8},chip:{paddingHorizontal:14,paddingVertical:9,borderRadius:20},empty:{alignItems:'center',gap:12,padding:40}})


