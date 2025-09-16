import React from "react";
import {
  View,
  FlatList,
  ActivityIndicator,
  Text,
  RefreshControl,
  StyleSheet,
} from "react-native";
import useNewsAPI from "../hooks/useNewsAPI";
import ArticleCard from "../components/ArticleCard";
import { Article } from "../types/news";

export default function HomeController() {
  const { articles, loading, error, loadMore, refresh, refreshing } =
    useNewsAPI();

  return (
    <View style={styles.container}>
      {error && <Text style={styles.error}>{error}</Text>}

      <FlatList
        data={articles}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }: { item: Article }) => (
          <ArticleCard article={item} />
        )}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={refresh} />
        }
        ListFooterComponent={
          loading && <ActivityIndicator size="large" color="#0000ff" />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#f5f5f5" },
  error: { color: "red", marginBottom: 10 },
});
