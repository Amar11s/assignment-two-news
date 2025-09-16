import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { Article } from "../types/news";

interface Props {
  article: Article;
}

export default function ArticleCard({ article }: Props) {
  return (
    <View style={styles.card}>
      {article.urlToImage && (
        <Image source={{ uri: article.urlToImage }} style={styles.image} />
      )}
      <Text style={styles.title}>{article.title}</Text>
      {article.description && (
        <Text style={styles.description}>{article.description}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 15,
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 8,
    elevation: 2,
  },
  image: { height: 150, borderRadius: 8, marginBottom: 10 },
  title: { fontWeight: "bold", fontSize: 16, marginBottom: 5 },
  description: { fontSize: 14, color: "#444" },
});
