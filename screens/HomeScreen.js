import React, { useMemo, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  StatusBar,
  useWindowDimensions,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useNotes } from '../context/NotesContext';
import NoteCard from '../components/NoteCard';
import SearchBar from '../components/SearchBar';
import EmptyState from '../components/EmptyState';

export default function HomeScreen({ navigation }) {
  const { notes, loading, toggleFavorite } = useNotes();

  const { width } = useWindowDimensions();

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const maxWidth = 800;
  const sideOffset = Math.max(20, (width - maxWidth) / 2 + 20);

  const filteredNotes = useMemo(() => {
    return notes.filter(note => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        note.title.toLowerCase().includes(keyword) ||
        note.content.toLowerCase().includes(keyword);

      const matchesFilter =
        filter === 'all' ||
        (filter === 'favorite' && note.favorite);

      return matchesSearch && matchesFilter;
    });
  }, [notes, search, filter]);

  const today = new Date().toLocaleDateString('vi-VN');

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F7F4EF"
      />

      <FlatList
        data={filteredNotes}
        keyExtractor={item => item.id}
        renderItem={({ item, index }) => (
          <NoteCard
            note={item}
            index={index}
            onPress={() =>
              navigation.navigate('Detail', { id: item.id })
            }
            onFavorite={() => toggleFavorite(item.id)}
          />
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}

        ListHeaderComponent={
          <View>
            <View style={styles.header}>
              <View style={styles.headerText}>
                <Text style={styles.eyebrow}>
                  MY PERSONAL SPACE
                </Text>

                <Text style={styles.heading}>
                  My Notes.
                </Text>

                <Text style={styles.subtitle}>
                  Một nơi lưu giữ những ý tưởng.
                </Text>
              </View>

              <View style={styles.avatar}>
                <Ionicons
                  name="book-outline"
                  size={25}
                  color="#C66B48"
                />
              </View>
            </View>

            <View style={styles.summary}>
              <View>
                <Text style={styles.summaryLabel}>
                  TỔNG GHI CHÚ
                </Text>

                <Text style={styles.count}>
                  {notes.length}
                </Text>

                <Text style={styles.summaryDate}>
                  {today}
                </Text>
              </View>

              <View style={styles.summaryIcon}>
                <Ionicons
                  name="documents-outline"
                  size={34}
                  color="#FFFFFF"
                />
              </View>
            </View>

            <Text style={styles.sectionTitle}>
              Khám phá ghi chú
            </Text>

            <SearchBar
              value={search}
              onChange={setSearch}
            />

            <View style={styles.filters}>
              <Pressable
                style={[
                  styles.filterButton,
                  filter === 'all' && styles.activeFilter,
                ]}
                onPress={() => setFilter('all')}
              >
                <Text
                  style={[
                    styles.filterText,
                    filter === 'all' && styles.activeFilterText,
                  ]}
                >
                  Tất cả ({notes.length})
                </Text>
              </Pressable>

              <Pressable
                style={[
                  styles.filterButton,
                  filter === 'favorite' && styles.activeFilter,
                ]}
                onPress={() => setFilter('favorite')}
              >
                <Ionicons
                  name="star"
                  size={13}
                  color={
                    filter === 'favorite'
                      ? '#FFFFFF'
                      : '#A58B65'
                  }
                />

                <Text
                  style={[
                    styles.filterText,
                    filter === 'favorite' && styles.activeFilterText,
                  ]}
                >
                  Yêu thích
                </Text>
              </Pressable>
            </View>

            <View style={styles.listHeader}>
              <Text style={styles.sectionTitle}>
                Gần đây
              </Text>

              <Text style={styles.total}>
                {filteredNotes.length} ghi chú
              </Text>
            </View>
          </View>
        }

        ListEmptyComponent={
          loading ? null : (
            <EmptyState search={search.length > 0} />
          )
        }

        ListFooterComponent={
          <View style={{ height: 100 }} />
        }
      />

      <Pressable
        style={[
          styles.fab,
          { right: sideOffset },
        ]}
        onPress={() => navigation.navigate('Editor')}
      >
        <Ionicons
          name="add"
          size={28}
          color="#FFFFFF"
        />

        <Text style={styles.fabText}>
          Ghi chú mới
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F4EF',
    width: '100%',
  },

  list: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 30,
    width: '100%',
    maxWidth: 800,
    alignSelf: 'center',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },

  headerText: {
    flex: 1,
  },

  eyebrow: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
    color: '#C66B48',
  },

  heading: {
    fontSize: 34,
    fontWeight: '900',
    color: '#292722',
    marginTop: 5,
  },

  subtitle: {
    fontSize: 13,
    color: '#898279',
    marginTop: 5,
  },

  avatar: {
    width: 53,
    height: 53,
    backgroundColor: '#F0E2D6',
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },

  summary: {
    backgroundColor: '#292722',
    borderRadius: 21,
    padding: 21,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 27,
  },

  summaryLabel: {
    color: '#D5B8A4',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
  },

  count: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: '900',
    marginTop: 5,
  },

  summaryDate: {
    color: '#BEB8AD',
    fontSize: 11,
    marginTop: 3,
  },

  summaryIcon: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: '#C66B48',
    justifyContent: 'center',
    alignItems: 'center',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#292722',
    marginBottom: 13,
  },

  filters: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 15,
    marginBottom: 24,
  },

  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#EDE8E0',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
  },

  activeFilter: {
    backgroundColor: '#C66B48',
  },

  filterText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#777168',
  },

  activeFilterText: {
    color: '#FFFFFF',
  },

  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  total: {
    fontSize: 11,
    color: '#9B948A',
  },

  fab: {
    position: 'absolute',
    bottom: 22,
    backgroundColor: '#C66B48',
    borderRadius: 18,
    paddingHorizontal: 20,
    height: 55,
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },

  fabText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 13,
  },
});