import { Share } from 'react-native'
export async function shareText(title:string, message:string){ await Share.share({title,message}) }
