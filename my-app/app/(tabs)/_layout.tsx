import { Tabs } from "expo-router";
import AntDesign from '@expo/vector-icons/AntDesign';

export default function RootLayout() {
  return (
    <Tabs screenOptions= {{ tabBarActiveTintColor: "red"}}>
      <Tabs.Screen name="index" options={{
        title: "Home",
        tabBarIcon: ({color, focused}) => {
        return focused ? (
        <AntDesign name="aim" size={24} color="red" />
        ) : (
        <AntDesign name="aim" size={24} color="green" />
        )
        }
        }} />
      <Tabs.Screen name="(tabs)/login" options={{title: "Login"}} />
    </Tabs>
  );
}
