import React, { type JSX } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";
// import { useNavigation } from "@react-navigation/native";
import { colors } from "../styles/colors";

interface ResourceCard {
  id: number;
  name: string;
  icon: string | JSX.Element;
  route: string;
}

const FreeResources = () => {
  //   const navigation = useNavigation();

  const resources: ResourceCard[] = [
    // Your resources data array here
  ];

  //   const handleCardClick = (route: string) => {
  //     navigation.navigate("ResourceDetails", { slug: route.split("/").pop() });
  //   };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>
        <Text style={styles.gradientText}>Resources</Text>
      </Text>

      <View style={styles.resourcesGrid}>
        {resources.map((resource) => (
          <TouchableOpacity
            key={resource.id}
            style={styles.resourceCard}
            // onPress={() => handleCardClick(resource.route)}
          >
            {typeof resource.icon === "string" ? (
              <Image
                source={{ uri: resource.icon }}
                style={styles.resourceIcon}
              />
            ) : (
              <View style={styles.iconContainer}>{resource.icon}</View>
            )}
            <Text style={styles.resourceName}>{resource.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 24,
    textAlign: "center",
  },
  gradientText: {
    color: colors.primary,
  },
  iconContainer: {},
  resourcesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  resourceCard: {
    width: "30%",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.cardBackground,
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  resourceIcon: {
    width: 50,
    height: 50,
    marginBottom: 8,
  },
  resourceName: {
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
  },
  // Add other styles...
});

export default FreeResources;
