import { StatusBar } from "expo-status-bar";
import { Home } from "./app/screens/Home";
import {
  Inter_400Regular,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { Colors } from "./app/global/colors";
import { SafeAreaView } from "react-native-safe-area-context";

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [loaded, error] = useFonts({
    Inter_400Regular,
    Inter_700Bold,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <>
      <SafeAreaView style={styles.container}>
        <Home />
      </SafeAreaView>
      <StatusBar style="light" backgroundColor={Colors.GRAY_700} />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.GRAY_700,
  },
  background: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    height: 173,
  },
});
