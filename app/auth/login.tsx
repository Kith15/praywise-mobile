import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { AppLogo, Button, Field, Screen } from "@/components/shared";
import { useAppTheme } from "@/context/ThemeContext";
export default function Login() {
  const { colors } = useAppTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  async function submit() {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    router.replace("/home");
  }
  return (
    <Screen>
      <Pressable onPress={() => router.back()} style={styles.back}>
        <ArrowLeft color={colors.foreground} />
      </Pressable>
      <View style={styles.body}>
        <AppLogo size={64} />
        <Text style={[styles.title, { color: colors.foreground }]}>
          Welcome Back
        </Text>
        <Text style={[styles.sub, { color: colors.mutedForeground }]}>
          Sign in to continue your spiritual journey
        </Text>
        <Field
          label="Email"
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <Field
          label="Password"
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <Pressable onPress={() => router.push("/auth/forgot-password")}>
          <Text
            style={[styles.link, { color: colors.primary, textAlign: "right" }]}
          >
            Forgot Password?
          </Text>
        </Pressable>
        <Button title="Sign In" onPress={submit} loading={loading} />
        <Button
          title="Continue with Google"
          variant="outline"
          onPress={submit}
          loading={loading}
        />
        <View style={styles.footer}>
          <Text style={{ color: colors.mutedForeground }}>
            Don&apos;t have an account?{" "}
          </Text>
          <Pressable onPress={() => router.push("/auth/signup")}>
            <Text style={[styles.link, { color: colors.primary }]}>
              Sign Up
            </Text>
          </Pressable>
        </View>
      </View>
    </Screen>
  );
}
const styles = StyleSheet.create({
  back: { padding: 18 },
  body: { padding: 22, gap: 18 },
  title: { fontSize: 32, fontWeight: "900", marginTop: 10 },
  sub: { fontSize: 15, marginTop: -10, marginBottom: 10 },
  link: { fontWeight: "800" },
  footer: { alignItems: "center", marginTop: 22 },
  row: { flexDirection: "row", justifyContent: "center", gap: 4 },
});
