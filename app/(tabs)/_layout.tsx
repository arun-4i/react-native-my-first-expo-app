import { Tabs } from "expo-router";

export default function Tabslayout() {
    return (
      <Tabs screenOptions={{headerStyle:{backgroundColor:"red"}}}>
        <Tabs.Screen name="(home)" options={{ headerShown: false}} />
        <Tabs.Screen name="products" options={{headerTitle:"Products"}}/>
        <Tabs.Screen name="profile" options={{headerTitle:"Profile"}}/>
      </Tabs>
  )
}