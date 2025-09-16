import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Article, NewsAPIResponse } from "../types/news";

const API_KEY = "<KEY_NOT_PUSHED_ON_GIT"; 
const PAGE_SIZE = 10;

export default function useNewsAPI() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [page, setPage] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchNews = async (pageNum: number = 1, isRefreshing = false) => {
    try {
      setLoading(true);
      const cacheKey = `news_page_${pageNum}`;

      const cached = await AsyncStorage.getItem(cacheKey);
      if (cached && !isRefreshing) {
        const cachedArticles: Article[] = JSON.parse(cached);
        setArticles((prev) => [...prev, ...cachedArticles]);
        setLoading(false);
        return;
      }

      // Fetch from API
      const url = `https://newsapi.org/v2/top-headlines?country=us&pageSize=${PAGE_SIZE}&page=${pageNum}&apiKey=${API_KEY}`;
      const res = await fetch(url);
      const data: NewsAPIResponse = await res.json();

      if (data.articles) {
        if (isRefreshing) {
          setArticles(data.articles);
        } else {
          setArticles((prev) => [...prev, ...data.articles]);
        }
        await AsyncStorage.setItem(cacheKey, JSON.stringify(data.articles));
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
      if (isRefreshing) setRefreshing(false);
    }
  };

  const loadMore = () => {
    if (!loading) {
      setPage((prev) => prev + 1);
    }
  };

  const refresh = () => {
    setRefreshing(true);
    setPage(1);
    fetchNews(1, true);
  };

  useEffect(() => {
    fetchNews(page);
  }, [page]);

  return { articles, loading, error, loadMore, refresh, refreshing };
}
