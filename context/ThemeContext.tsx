import { createContext, useContext, useMemo, useState } from 'react'
import { darkColors, lightColors } from '@/constants/colors'

type ThemeMode = 'light' | 'dark'
const ThemeContext = createContext({ colors: lightColors, theme: 'light' as ThemeMode, toggleTheme: () => {}, setTheme: (_: ThemeMode) => {} })
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>('light')
  const value = useMemo(() => ({ colors: theme === 'dark' ? darkColors : lightColors, theme, setTheme, toggleTheme: () => setTheme(t => t === 'dark' ? 'light' : 'dark') }), [theme])
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
export const useAppTheme = () => useContext(ThemeContext)
