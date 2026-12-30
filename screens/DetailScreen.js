
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
  Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useNotes } from '../context/NotesContext';

export default function DetailScreen({ route, navigation }) {
  const { id } = route.params;

  const {
    notes,
    deleteNote,
    toggleFavorite,
  } = useNotes();

  const note = notes.find(item => item.id === id);

  const formatDate = value =>
    new Date(value).toLocaleString('vi-VN');

  // Xác nhận và thực hiện xóa ghi chú
  const performDelete = () => {
    deleteNote(id);
    navigation.goBack();
  };

  const confirmDelete = () => {
    if (Platform.OS === 'web') {
      const confirmed = window.confirm(
        `Bạn có chắc chắn muốn xóa ghi chú "${note.title}" không?`
      );

      if (confirmed) {
        performDelete();
      }
      return;
    }

    Alert.alert(
      'Xóa ghi chú',
      'Bạn có chắc chắn muốn xóa ghi chú này?',
      [
        {
          text: 'Hủy',
          style: 'cancel',
        },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: performDelete,
        },
      ]
    );
  };

  if (!note) {
    return (
      <View style={styles.empty}>
        <Ionicons
          name="document-text-outline"
          size={45}
          color="#C66B48"
        />

        <Text style={styles.emptyTitle}>
          Không tìm thấy ghi chú
        </Text>

        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>
            Quay lại
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Thanh điều hướng */}
      <View style={styles.toolbar}>
        <Pressable
          style={styles.toolButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons
            name="arrow-back"
            size={22}
            color="#292722"
          />
        </Pressable>

        <Text style={styles.toolbarTitle}>
          CHI TIẾT GHI CHÚ
        </Text>

        <Pressable
          style={styles.toolButton}
          onPress={() => toggleFavorite(id)}
        >
          <Ionicons
            name={note.favorite ? 'star' : 'star-outline'}
            size={22}
            color="#C66B48"
          />
        </Pressable>
      </View>

      {/* Nội dung ghi chú */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <View style={styles.tag}>
            <View style={styles.dot} />

            <Text style={styles.tagText}>
              PERSONAL NOTE
            </Text>
          </View>

          <Text style={styles.title}>
            {note.title}
          </Text>

          <View style={styles.metadata}>
            <Ionicons
              name="calendar-outline"
              size={15}
              color="#9A9185"
            />

            <Text style={styles.metadataText}>
              {formatDate(note.createdAt)}
            </Text>
          </View>

          <View style={styles.divider} />

          <Text style={styles.body}>
            {note.content}
          </Text>

          <View style={styles.updateBox}>
            <Ionicons
              name="time-outline"
              size={17}
              color="#C66B48"
            />

            <Text style={styles.updateText}>
              Cập nhật lần cuối: {formatDate(note.updatedAt)}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Các thao tác */}
      <View style={styles.actions}>
        <Pressable
          style={styles.deleteButton}
          onPress={confirmDelete}
        >
          <Ionicons
            name="trash-outline"
            size={19}
            color="#C35B48"
          />
        </Pressable>

        <Pressable
          style={styles.editButton}
          onPress={() =>
            navigation.navigate('Editor', {
              id: note.id,
            })
          }
        >
          <Ionicons
            name="create-outline"
            size={19}
            color="#FFFFFF"
          />

          <Text style={styles.editText}>
            Chỉnh sửa ghi chú
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F4EF',
    width: '100%',
  },

  toolbar: {
    height: 65,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    maxWidth: 800,
    alignSelf: 'center',
  },

  toolButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  toolbarTitle: {
    fontSize: 10,
    letterSpacing: 1.7,
    fontWeight: '800',
    color: '#81796E',
  },

  scrollContent: {
    width: '100%',
    alignItems: 'center',
    paddingBottom: 35,
  },

  content: {
    padding: 25,
    width: '100%',
    maxWidth: 800,
  },

  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 25,
  },

  dot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: '#C66B48',
  },

  tagText: {
    color: '#C66B48',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2,
  },

  title: {
    color: '#292722',
    fontSize: 31,
    lineHeight: 40,
    fontWeight: '900',
    marginTop: 20,
  },

  metadata: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 15,
  },

  metadataText: {
    color: '#968E83',
    fontSize: 12,
  },

  divider: {
    height: 1,
    backgroundColor: '#E6DFD5',
    marginVertical: 27,
  },

  body: {
    fontSize: 16,
    color: '#504A42',
    lineHeight: 29,
    minHeight: 160,
  },

  updateBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    padding: 15,
    backgroundColor: '#F0E9DF',
    borderRadius: 14,
    marginTop: 30,
  },

  updateText: {
    fontSize: 11,
    color: '#81796E',
    flex: 1,
  },

  actions: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
    backgroundColor: '#F7F4EF',
    width: '100%',
    maxWidth: 800,
    alignSelf: 'center',
  },

  deleteButton: {
    width: 55,
    height: 53,
    borderRadius: 15,
    backgroundColor: '#F5E4DF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  editButton: {
    flex: 1,
    backgroundColor: '#C66B48',
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },

  editText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 14,
  },

  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 15,
    backgroundColor: '#F7F4EF',
  },

  emptyTitle: {
    color: '#292722',
    fontSize: 17,
    fontWeight: '700',
  },

  backButton: {
    paddingHorizontal: 22,
    paddingVertical: 12,
    backgroundColor: '#C66B48',
    borderRadius: 12,
  },

  backText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
