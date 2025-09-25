import React from "react";
import { Text, View } from "react-native";

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-white p-4">
      <Text className="text-3xl font-bold text-blue-600 mb-2">
        Welcome to MyApp 👋
      </Text>
      <Text className="text-base text-gray-600 text-center">
        This is your NativeWind + Expo + TypeScript starter app.
      </Text>
    </View>
  );
}
