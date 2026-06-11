import { ReactNode } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { BookOpen, Bookmark, Share2, Volume2 } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { emotions, moods } from "@/constants/data";
import { useAppTheme } from "@/context/ThemeContext";

export function Screen({
  children,
  scroll = true,
}: {
  children: ReactNode;
  scroll?: boolean;
}) {
  const { colors } = useAppTheme();
  const C: any = scroll ? ScrollView : View;
  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <C
        style={styles.fill}
        contentContainerStyle={scroll ? styles.content : undefined}
      >
        {children}
      </C>
    </SafeAreaView>
  );
}
export function Header({
  title,
  subtitle,
  right,
}: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
}) {
  const { colors } = useAppTheme();
  return (
    <View
      style={[
        styles.header,
        { borderColor: colors.border, backgroundColor: colors.background },
      ]}
    >
      <View>
        <Text style={[styles.h1, { color: colors.foreground }]}>{title}</Text>
        {subtitle ? (
          <Text style={[styles.sub, { color: colors.mutedForeground }]}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {right}
    </View>
  );
}
export function Button({
  title,
  onPress,
  variant = "primary",
  loading = false,
  icon,
}: {
  title: string;
  onPress?: () => void;
  variant?: "primary" | "outline" | "ghost" | "danger";
  loading?: boolean;
  icon?: ReactNode;
}) {
  const { colors } = useAppTheme();
  const bg =
    variant === "primary"
      ? colors.primary
      : variant === "danger"
        ? "rgba(220,38,38,.12)"
        : variant === "outline"
          ? colors.card
          : "transparent";
  const border = variant === "outline" ? colors.border : "transparent";
  const color =
    variant === "primary"
      ? colors.primaryForeground
      : variant === "danger"
        ? colors.destructive
        : colors.foreground;
  return (
    <Pressable
      onPress={onPress}
      disabled={loading}
      style={[
        styles.btn,
        {
          backgroundColor: bg,
          borderColor: border,
          opacity: loading ? 0.7 : 1,
        },
      ]}
    >
      {loading ? (
        <ActivityIndicator color={color} />
      ) : (
        <>
          {icon}
          <Text style={[styles.btnText, { color }]}>{title}</Text>
        </>
      )}
    </Pressable>
  );
}
export function Field(props: {
  label?: string;
  value: string;
  onChangeText: (v: string) => void;
  placeholder: string;
  secureTextEntry?: boolean;
  keyboardType?: any;
  multiline?: boolean;
}) {
  const { colors } = useAppTheme();
  return (
    <View style={{ gap: 8 }}>
      {props.label ? (
        <Text style={[styles.label, { color: colors.foreground }]}>
          {props.label}
        </Text>
      ) : null}
      <TextInput
        {...props}
        placeholderTextColor={colors.mutedForeground}
        style={[
          styles.input,
          {
            color: colors.foreground,
            backgroundColor: colors.card,
            borderColor: colors.border,
          },
          props.multiline && styles.textarea,
        ]}
      />
    </View>
  );
}
export function AppLogo({ size = 72 }: { size?: number }) {
  const { colors } = useAppTheme();
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.25,
        overflow: "hidden",
      }}
    >
      <Image
        source={require("../assets/PrayWiseLogo.png")}
        style={{
          width: "100%",
          height: "100%",
        }}
        resizeMode="cover"
      />
    </View>
  );
}
export function VerseCard({
  reference,
  text,
  saved,
  onSave,
  onShare,
  onPlay,
}: any) {
  const { colors } = useAppTheme();
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          shadowColor: colors.shadow,
        },
      ]}
    >
      <View style={[styles.rail, { backgroundColor: colors.accent }]} />
      <Text style={[styles.verse, { color: colors.foreground }]}>"{text}"</Text>
      <View style={styles.rowBetween}>
        <Text style={[styles.accent, { color: colors.accent }]}>
          {reference}
        </Text>
        <View style={styles.row}>
          {onPlay && (
            <IconBtn onPress={onPlay}>
              <Volume2 size={18} color={colors.mutedForeground} />
            </IconBtn>
          )}
          {onShare && (
            <IconBtn onPress={onShare}>
              <Share2 size={18} color={colors.mutedForeground} />
            </IconBtn>
          )}
          {onSave && (
            <IconBtn onPress={onSave}>
              <Bookmark
                size={18}
                color={saved ? colors.accent : colors.mutedForeground}
                fill={saved ? colors.accent : "transparent"}
              />
            </IconBtn>
          )}
        </View>
      </View>
    </View>
  );
}
export function MoodSelector({
  value,
  onChange,
}: {
  value?: string;
  onChange: (v: string) => void;
}) {
  return (
    <View style={styles.moodDots}>
      {moods.map((m) => (
        <Pressable
          key={m.id}
          accessibilityLabel={m.label}
          onPress={() => onChange(m.id)}
          style={[
            styles.dot,
            {
              backgroundColor: m.color,
              transform: [{ scale: value === m.id ? 1.16 : 1 }],
              opacity: value && value !== m.id ? 0.55 : 1,
            },
          ]}
        />
      ))}
    </View>
  );
}
export function MoodGrid({ onSelect }: { onSelect: (id: string) => void }) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.grid}>
      {emotions.map((e) => (
        <Pressable
          key={e.id}
          onPress={() => onSelect(e.id)}
          style={[styles.emotion, { backgroundColor: e.color }]}
        >
          <Text style={styles.emoji}>{e.icon}</Text>
          <Text style={[styles.emotionText, { color: colors.foreground }]}>
            {e.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
export function ChatBubble({ text, user }: { text: string; user?: boolean }) {
  const { colors } = useAppTheme();
  return (
    <View
      style={[
        styles.bubbleWrap,
        { justifyContent: user ? "flex-end" : "flex-start" },
      ]}
    >
      <View
        style={[
          styles.bubble,
          {
            backgroundColor: user ? colors.primary : colors.muted,
            borderBottomRightRadius: user ? 6 : 18,
            borderBottomLeftRadius: user ? 18 : 6,
          },
        ]}
      >
        <Text
          style={{
            color: user ? colors.primaryForeground : colors.foreground,
            lineHeight: 21,
          }}
        >
          {text}
        </Text>
      </View>
    </View>
  );
}
export function Typing() {
  const { colors } = useAppTheme();
  return (
    <View
      style={[
        styles.bubble,
        { backgroundColor: colors.muted, alignSelf: "flex-start" },
      ]}
    >
      <Text style={{ color: colors.mutedForeground }}>Thinking...</Text>
    </View>
  );
}
export function IconBtn({
  children,
  onPress,
}: {
  children: ReactNode;
  onPress?: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.iconBtn}>
      {children}
    </Pressable>
  );
}
export function ProfileImage() {
  return (
    <Image
      source={require("@/assets/placeholder-user.jpg")}
      style={{ width: 64, height: 64, borderRadius: 32 }}
    />
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1 },
  fill: { flex: 1 },
  content: { paddingBottom: 28 },
  header: {
    paddingHorizontal: 18,
    paddingVertical: 16,
    borderBottomWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  h1: { fontSize: 22, fontWeight: "800" },
  sub: { fontSize: 13, marginTop: 2 },
  btn: {
    height: 50,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 16,
  },
  btnText: { fontSize: 16, fontWeight: "700" },
  label: { fontWeight: "700" },
  input: {
    minHeight: 50,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontSize: 16,
  },
  textarea: { minHeight: 120, textAlignVertical: "top", paddingTop: 14 },
  card: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 18,
    marginBottom: 12,
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 2,
    overflow: "hidden",
  },
  rail: { position: "absolute", left: 0, top: 0, bottom: 0, width: 4 },
  verse: {
    fontSize: 17,
    lineHeight: 26,
    marginLeft: 8,
    marginBottom: 12,
    fontFamily: "serif",
  },
  accent: { fontWeight: "800" },
  row: { flexDirection: "row", alignItems: "center", gap: 6 },
  rowBetween: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginLeft: 8,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  moodDots: { flexDirection: "row", justifyContent: "center", gap: 14 },
  dot: { width: 42, height: 42, borderRadius: 21 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  emotion: {
    width: "31%",
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: "center",
    gap: 4,
  },
  emoji: { fontSize: 24 },
  emotionText: { fontSize: 12, fontWeight: "700" },
  bubbleWrap: { flexDirection: "row", marginBottom: 12 },
  bubble: {
    maxWidth: "86%",
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
});
