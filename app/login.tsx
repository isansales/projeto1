import {
  AntDesign,
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons
} from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";

export default function LoginScreen() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Função de Login
  const handleLogin = () => {
    if (email.length > 0 && password.length > 0) {
      router.replace("/home"); // Navega para home.tsx
    } else {
      Alert.alert("Atenção", "Por favor, preencha o e-mail e a senha.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <Pressable onPress={() => router.back()} style={styles.backButton}>
              <Ionicons name="arrow-back" size={24} color="#000" />
            </Pressable>
            <Text style={styles.headerTitle}>Login</Text>
            <View style={{ width: 40 }} />
          </View>

          {/* Ícone do Sino */}
          <View style={styles.iconContainer}>
            <View style={styles.bellWrapper}>
              <MaterialCommunityIcons name="bell" size={32} color="#1D5CFF" />
            </View>
          </View>

          {/* Boas-vindas */}
          <View style={styles.welcomeSection}>
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>
              Stay on top of your tasks and notifications.
            </Text>
          </View>

          {/* Formulário */}
          <View style={styles.form}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#B0B0B0"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.inputPassword}
                placeholder="Enter your password"
                placeholderTextColor="#B0B0B0"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />
              <Pressable onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                  name={showPassword ? "eye-outline" : "eye-off-outline"}
                  size={20}
                  color="#B0B0B0"
                />
              </Pressable>
            </View>

            <Pressable style={styles.forgotPassword}>
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </Pressable>

            {/* BOTÃO LOGIN */}
            <Pressable
              style={({ pressed }) => [
                styles.loginButton,
                pressed && { opacity: 0.8 }
              ]}
              onPress={handleLogin}
            >
              <Text style={styles.loginButtonText}>Login</Text>
            </Pressable>
          </View>

          {/* Divisor */}
          <View style={styles.dividerContainer}>
            <View style={styles.line} />
            <Text style={styles.dividerText}>OR CONTINUE WITH</Text>
            <View style={styles.line} />
          </View>

          {/* Botões Sociais */}
          <View style={styles.socialContainer}>
            <Pressable
              style={styles.socialButton}
              onPress={() => router.replace("/home")}
            >
              <AntDesign name="google" size={20} color="#EA4335" />
              <Text style={styles.socialText}>Google</Text>
            </Pressable>

            <Pressable
              style={styles.socialButton}
              onPress={() => router.replace("/home")}
            >
              <FontAwesome5 name="apple" size={20} color="#000" />
              <Text style={styles.socialText}>Apple</Text>
            </Pressable>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Don't have an account? </Text>
            <Pressable onPress={() => router.push("/signup")}>
              <Text style={styles.signUpText}>Sign Up</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 40,
    maxWidth: 450,
    alignSelf: "center",
    width: "100%",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 10,
    marginBottom: 20,
  },
  backButton: { padding: 8 },
  headerTitle: { fontSize: 18, fontWeight: "bold", color: "#000" },
  iconContainer: { alignItems: "center", marginVertical: 30 },
  bellWrapper: {
    backgroundColor: "#EFF4FF",
    padding: 22,
    borderRadius: 18,
  },
  welcomeSection: { alignItems: "center", marginBottom: 40 },
  title: { fontSize: 26, fontWeight: "bold", color: "#0D1B34", marginBottom: 8 },
  subtitle: { fontSize: 14, color: "#6B7280", textAlign: "center" },
  form: { width: "100%" },
  label: { fontSize: 14, fontWeight: "600", color: "#374151", marginBottom: 8, marginTop: 16 },
  input: {
    height: 55,
    borderWidth: 1,
    borderColor: "#F3F4F6",
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 14,
    backgroundColor: "#F9FAFB",
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    height: 55,
    borderWidth: 1,
    borderColor: "#F3F4F6",
    borderRadius: 12,
    backgroundColor: "#F9FAFB",
    paddingHorizontal: 16,
  },
  inputPassword: { flex: 1, height: "100%" },
  forgotPassword: { alignSelf: "flex-end", marginTop: 12 },
  forgotPasswordText: { color: "#1D5CFF", fontWeight: "600", fontSize: 13 },
  loginButton: {
    backgroundColor: "#1D5CFF",
    height: 55,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 35,
  },
  loginButtonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  dividerContainer: { flexDirection: "row", alignItems: "center", marginVertical: 35 },
  line: { flex: 1, height: 1, backgroundColor: "#F3F4F6" },
  dividerText: { marginHorizontal: 12, color: "#9CA3AF", fontSize: 11, fontWeight: "bold" },
  socialContainer: { flexDirection: "row", justifyContent: "space-between", gap: 12 },
  socialButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#F3F4F6",
    borderRadius: 12,
    height: 50,
    gap: 8,
  },
  socialText: { fontWeight: "600", fontSize: 14, color: "#1F2937" },
  footer: { flexDirection: "row", justifyContent: "center", marginTop: 40 },
  footerText: { color: "#6B7280", fontSize: 14 },
  signUpText: { color: "#1D5CFF", fontWeight: "bold", fontSize: 14 },
});