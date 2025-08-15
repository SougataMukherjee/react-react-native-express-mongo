// components/TabBarIcon.tsx
import React from "react";
import { View, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/Feather";

interface TabBarIconProps {
  name: string;
  color: string;
  size?: number;
}

const TabBarIcon: React.FC<TabBarIconProps> = ({ name, color, size = 24 }) => {
  return (
    <View style={styles.container}>
      <Icon name={name} size={size} color={color} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: -4, // Adjust icon position
  },
});

export default TabBarIcon;
