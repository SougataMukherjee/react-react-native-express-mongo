// screens/Blogs.tsx
import React, { useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import {
  setBlogPosts,
  setLoading,
  setSearchTerm,
  setActiveCategory,
} from "../redux/blogSlice";
import { RootState } from "../redux/store";
import { colors } from "../styles/colors";

const Blogs = () => {
  const dispatch = useDispatch();
  const {
    posts: blogPosts,
    loading,
    searchTerm,
    activeCategory,
  } = useSelector((state: RootState) => state.blog);

  useEffect(() => {
    const fetchBlogPosts = async () => {
      dispatch(setLoading(true));
      try {
        // Simulate API call
        setTimeout(() => {
          const mockPosts = [
            {
              id: 1,
              title: "The Future of React in 2024",
              excerpt:
                "Exploring the latest trends and features coming to React",
              date: "May 15, 2024",
              category: "Frontend",
              image:
                "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/img-1.jpg",
            },
            // ... other posts
          ];
          dispatch(setBlogPosts(mockPosts));
          dispatch(setLoading(false));
        }, 1500);
      } catch (error) {
        dispatch(setLoading(false));
        console.error("Error fetching blog posts:", error);
      }
    };

    fetchBlogPosts();
  }, [dispatch]);

  const categories = Array.from(
    new Set(blogPosts.map((post) => post.category))
  );

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      searchTerm.trim() === "" ||
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = !activeCategory || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          <Text style={styles.gradientText}>Latest</Text> Insights
        </Text>
        <Text style={styles.subtitle}>
          Stay updated with the latest trends, tutorials, and insights in
          technology and education.
        </Text>

        <TextInput
          style={styles.searchInput}
          placeholder="Search blog posts..."
          value={searchTerm}
          onChangeText={(text) => dispatch(setSearchTerm(text))}
        />
      </View>

      <ScrollView horizontal style={styles.categoryContainer}>
        <TouchableOpacity
          style={[
            styles.categoryButton,
            !activeCategory && styles.activeCategory,
          ]}
          onPress={() => dispatch(setActiveCategory(null))}
        >
          <Text
            style={[
              styles.categoryText,
              !activeCategory && styles.activeCategoryText,
            ]}
          >
            All
          </Text>
        </TouchableOpacity>

        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryButton,
              activeCategory === category && styles.activeCategory,
            ]}
            onPress={() => dispatch(setActiveCategory(category))}
          >
            <Text
              style={[
                styles.categoryText,
                activeCategory === category && styles.activeCategoryText,
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : filteredPosts.length > 0 ? (
        <FlatList
          data={filteredPosts}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.postContainer}>
              <Image source={{ uri: item.image }} style={styles.postImage} />
              <View style={styles.postContent}>
                <Text style={styles.postTitle}>{item.title}</Text>
                <Text style={styles.postExcerpt}>{item.excerpt}</Text>
                <View style={styles.postMeta}>
                  <Text style={styles.postDate}>{item.date}</Text>
                  <Text style={styles.postCategory}>{item.category}</Text>
                </View>
              </View>
            </View>
          )}
        />
      ) : (
        <View style={styles.noResults}>
          <Text style={styles.noResultsText}>
            No blog posts found matching your search.
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: colors.textPrimary,
    marginBottom: 8,
  },
  gradientText: {
    color: colors.primary,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 16,
  },
  searchInput: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  categoryContainer: {
    marginBottom: 16,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: colors.lightGray,
  },
  activeCategory: {
    backgroundColor: colors.primary,
  },
  categoryText: {
    color: colors.textPrimary,
  },
  activeCategoryText: {
    color: colors.white,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  postContainer: {
    backgroundColor: colors.white,
    borderRadius: 8,
    marginBottom: 16,
    overflow: "hidden",
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  postImage: {
    width: "100%",
    height: 200,
  },
  postContent: {
    padding: 16,
  },
  postTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
    color: colors.textPrimary,
  },
  postExcerpt: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 12,
  },
  postMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  postDate: {
    fontSize: 12,
    color: colors.gray,
  },
  postCategory: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: "bold",
  },
  noResults: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  noResultsText: {
    fontSize: 16,
    color: colors.textSecondary,
  },
});

export default Blogs;
