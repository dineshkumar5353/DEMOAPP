
import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  ListRenderItem,
  RefreshControl,
} from 'react-native';
import * as Animatable from 'react-native-animatable';
import { RFValue } from 'react-native-responsive-fontsize';

import { Colors } from '../theme/colors';
import { FONTS } from '../constants/Fonts';
import { screenWidth, heightPercentage } from '../utils/Scaling';
import { fetchTodos, PAGE_SIZE, Todo } from '../services/tasksService';

const TasksScreen: React.FC = () => {
  const [tasks, setTasks] = useState<Todo[]>([]);
  const [page, setPage] = useState(1);
  const [initialLoading, setInitialLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const loadingRef = useRef(false);

  const loadTasks = useCallback(
    async (pageNumber: number, options?: { isRefresh?: boolean }) => {
      const isFirstPage = pageNumber === 1;
      const isRefresh = options?.isRefresh;

      try {
        if (isFirstPage && !isRefresh) {
          setInitialLoading(true);
        } else if (!isFirstPage) {
          setLoadingMore(true);
        }

        const data = await fetchTodos(pageNumber);

        if (data.length < PAGE_SIZE) {
          setHasMore(false);
        }

        setTasks(prev => {
          const existingIds = new Set(prev.map(item => item.id));
          const filtered = data.filter(item => !existingIds.has(item.id));
          return isFirstPage ? filtered : [...prev, ...filtered];
        });
      } catch (error) {
        console.log('Error fetching tasks:', error);
      } finally {
        setInitialLoading(false);
        setLoadingMore(false);
        loadingRef.current = false;
      }
    },
    [],
  );

  useEffect(() => {
    loadTasks(1);
  }, [loadTasks]);

  const handleLoadMore = () => {
    if (loadingRef.current || loadingMore || initialLoading || refreshing) return;
    if (!hasMore) return;

    loadingRef.current = true;
    const nextPage = page + 1;
    setPage(nextPage);
    loadTasks(nextPage);
  };

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    setHasMore(true);
    setPage(1);
    await loadTasks(1, { isRefresh: true });
    setRefreshing(false);
  }, [loadTasks]);

  const renderItem: ListRenderItem<Todo> = ({ item, index }) => {
    const isCompleted = item.completed;
    const statusText = isCompleted ? 'Completed' : 'Pending';

    return (
      <Animatable.View
        animation="fadeInUp"
        duration={300}
        delay={index * 20}
        useNativeDriver
        style={styles.cardWrapper}
      >
        <View style={styles.card}>
          <View
            style={[
              styles.statusDot,
              { backgroundColor: isCompleted ? '#2ecc71' : '#e74c3c' },
            ]}
          />
          <View style={styles.cardContent}>
            <Text style={styles.taskTitle} numberOfLines={2}>
              {item.title}
            </Text>
            <Text
              style={[
                styles.statusText,
                { color: isCompleted ? '#2ecc71' : '#e67e22' },
              ]}
            >
              {statusText}
            </Text>
          </View>
        </View>
      </Animatable.View>
    );
  };

  const renderFooter = () => {
    if (!loadingMore) return null;
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color={Colors.B_Color} />
        <Text style={styles.footerText}>Loading more tasks...</Text>
      </View>
    );
  };

  if (initialLoading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar backgroundColor={Colors.B_Color} barStyle="light-content" />
        <View style={styles.centerLoader}>
          <ActivityIndicator size="large" color={Colors.white} />
          <Text style={styles.loadingText}>Fetching your tasks...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={Colors.B_Color} barStyle="light-content" />

      <View style={styles.headerContainer}>
        <Animatable.View
          animation="slideInDown"
          duration={700}
          useNativeDriver
          style={[
            styles.headerInner,
            { borderBottomRightRadius: screenWidth / 2.3 },
          ]}
        >
          <View style={styles.headerContent}>
            <Text style={styles.pageTitle}>Tasks</Text>
            <Text style={styles.subtitleText}>
              Here’s a quick look at your tasks list.
            </Text>
          </View>
        </Animatable.View>
      </View>

      <View
        style={[
          styles.bodyWrapper,
          { borderTopLeftRadius: screenWidth / 6 },
        ]}
      >
        <View style={styles.bodyInner}>
          <FlatList
            data={tasks}
            keyExtractor={item => item.id.toString()}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={
              tasks.length === 0 ? styles.emptyListWrapper : undefined
            }
            ListFooterComponent={renderFooter}
            onEndReachedThreshold={0.3}
            onEndReached={handleLoadMore}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={handleRefresh}
                tintColor={Colors.B_Color}
              />
            }
          />

          {tasks.length === 0 && !initialLoading && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No tasks found.</Text>
            </View>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default TasksScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.B_Color,
  },
  headerContainer: {
    width: screenWidth,
    backgroundColor: Colors.white,
  },
  headerInner: {
    width: screenWidth,
    backgroundColor: Colors.B_Color,
    paddingVertical: heightPercentage(3.5),
    paddingHorizontal: '7%',
  },
  headerContent: {
    marginTop: heightPercentage(2),
  },
  pageTitle: {
    fontFamily: FONTS.Inter_28_Medium,
    fontSize: RFValue(20),
    color: Colors.white,
    letterSpacing: 1.5,
  },
  subtitleText: {
    marginTop: RFValue(6),
    fontFamily: FONTS.Inter_28_Medium,
    fontSize: RFValue(12),
    color: 'rgba(255,255,255,0.85)',
  },
  bodyWrapper: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  bodyInner: {
    flex: 1,
    width: '90%',
    alignSelf: 'center',
    paddingTop: heightPercentage(3),
    paddingBottom: heightPercentage(2),
  },
  centerLoader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: '10%',
  },
  loadingText: {
    marginTop: RFValue(10),
    fontFamily: FONTS.Inter_28_Medium,
    fontSize: RFValue(13),
    color: Colors.white,
  },
  cardWrapper: {
    marginBottom: heightPercentage(2),
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    paddingVertical: heightPercentage(2),
    paddingHorizontal: '5%',
    backgroundColor: Colors.white,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 999,
    marginRight: 12,
  },
  cardContent: {
    flex: 1,
  },
  taskTitle: {
    fontFamily: FONTS.Inter_28_Medium,
    fontSize: RFValue(14),
    color: Colors.black,
    marginBottom: RFValue(4),
  },
  statusText: {
    fontFamily: FONTS.Inter_28_Medium,
    fontSize: RFValue(11),
  },
  footerLoader: {
    paddingVertical: heightPercentage(2),
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerText: {
    marginTop: RFValue(6),
    fontFamily: FONTS.Inter_28_Medium,
    fontSize: RFValue(11),
    color: '#777',
  },
  emptyListWrapper: {
    flexGrow: 1,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontFamily: FONTS.Inter_28_Medium,
    fontSize: RFValue(13),
    color: '#999',
  },
});
