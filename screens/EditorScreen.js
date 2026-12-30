import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useNotes } from '../context/NotesContext';
import PrimaryButton from '../components/PrimaryButton';

export default function EditorScreen({ route, navigation }) {
  const { id } = route.params || {};

  const {
    notes,
    addNote,
    updateNote,
  } = useNotes();

  const existingNote = notes.find(note => note.id === id);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (existingNote) {
      setTitle(existingNote.title);
      setContent(existingNote.content);
    } else {
      setTitle('');
      setContent('');
    }
  }, [id, existingNote?.updatedAt]);

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert(
        'Thiếu tiêu đề',
        'Vui lòng nhập tiêu đề ghi chú.'
      );
      return;
    }

    if (!content.trim()) {
      Alert.alert(
        'Thiếu nội dung',
        'Vui lòng nhập nội dung ghi chú.'
      );
      return;
    }

    if (id) {
      updateNote(id, title, content);
    } else {
      addNote(title, content);
    }

    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons
            name="close"
            size={23}
            color="#292722"
          />
        </Pressable>

        <Text style={styles.headerTitle}>
          {id ? 'CHỈNH SỬA' : 'GHI CHÚ MỚI'}
        </Text>

        <View style={{ width: 42 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <Text style={styles.eyebrow}>
            YOUR THOUGHTS, YOUR SPACE
          </Text>

          <Text style={styles.heading}>
            {id ? 'Cập nhật ý tưởng.' : 'Viết điều mới.'}
          </Text>

          <Text style={styles.subtitle}>
            Mọi ý tưởng đều xứng đáng được lưu giữ.
          </Text>

          <View style={styles.field}>
            <Text style={styles.label}>
              TIÊU ĐỀ GHI CHÚ
            </Text>

            <TextInput
              style={styles.titleInput}
              value={title}
              onChangeText={setTitle}
              placeholder="Nhập tiêu đề..."
              placeholderTextColor="#AAA196"
              maxLength={100}
            />

            <Text style={styles.counter}>
              {title.length}/100
            </Text>
          </View>

          <View style={styles.field}>
            <View style={styles.contentLabel}>
              <Text style={styles.label}>
                NỘI DUNG
              </Text>

              <Ionicons
                name="document-text-outline"
                size={18}
                color="#C66B48"
              />
            </View>

            <TextInput
              style={styles.contentInput}
              value={content}
              onChangeText={setContent}
              placeholder="Bắt đầu viết những suy nghĩ của bạn..."
              placeholderTextColor="#AAA196"
              multiline
              textAlignVertical="top"
              maxLength={5000}
            />

            <Text style={styles.counter}>
              {content.length}/5000 ký tự
            </Text>
          </View>

          <View style={styles.tip}>
            <Ionicons
              name="bulb-outline"
              size={20}
              color="#C66B48"
            />

            <Text style={styles.tipText}>
              Ghi chú của bạn sẽ được lưu trên thiết bị sau khi nhấn lưu.
            </Text>
          </View>

          <PrimaryButton
            title={id ? 'Cập nhật ghi chú' : 'Lưu ghi chú'}
            icon="checkmark-circle-outline"
            onPress={handleSave}
          />

          <Pressable
            style={styles.cancel}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.cancelText}>
              Hủy thao tác
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F4EF',
    width: '100%',
  },

  header: {
    height: 65,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    width: '100%',
    maxWidth: 800,
    alignSelf: 'center',
  },

  backButton: {
    width: 42,
    height: 42,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerTitle: {
    color: '#82796E',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2,
  },

  scrollContent: {
    width: '100%',
    alignItems: 'center',
    paddingBottom: 35,
  },

  content: {
    padding: 22,
    paddingBottom: 45,
    width: '100%',
    maxWidth: 800,
  },

  eyebrow: {
    color: '#C66B48',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.8,
    marginTop: 25,
  },

  heading: {
    fontSize: 30,
    fontWeight: '900',
    color: '#292722',
    marginTop: 10,
  },

  subtitle: {
    fontSize: 13,
    color: '#928A80',
    marginTop: 8,
    marginBottom: 30,
  },

  field: {
    marginBottom: 25,
    width: '100%',
  },

  label: {
    fontSize: 10,
    color: '#82796E',
    fontWeight: '900',
    letterSpacing: 1.4,
    marginBottom: 12,
  },

  titleInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#EAE3D9',
    padding: 17,
    fontSize: 16,
    fontWeight: '700',
    color: '#292722',
    width: '100%',
  },

  counter: {
    fontSize: 10,
    color: '#AAA196',
    textAlign: 'right',
    marginTop: 7,
  },

  contentLabel: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  contentInput: {
    minHeight: 220,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#EAE3D9',
    padding: 17,
    fontSize: 15,
    color: '#292722',
    lineHeight: 25,
    width: '100%',
  },

  tip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0E8DD',
    padding: 15,
    borderRadius: 14,
    gap: 10,
    marginBottom: 25,
  },

  tipText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 19,
    color: '#81786D',
  },

  cancel: {
    alignItems: 'center',
    padding: 16,
  },

  cancelText: {
    color: '#8D857A',
    fontSize: 13,
    fontWeight: '700',
  },
});