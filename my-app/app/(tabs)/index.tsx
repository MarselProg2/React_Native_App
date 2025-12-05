import { Text, View, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function Index() {
  return (
    <View
      style={styles.view}
    >
      <Text style={styles.text}>Edit app/index.tsx to edit this screen.</Text>
      <Link 
      href="/login"
      style={styles.link}
      >Login</Link>
    </View>
  );
}

const styles = StyleSheet.create({
    view: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
    },
    text: {
        fontSize: 20,
    },
    link: {
        color: "blue", 
        fontSize: 20,
    },
})