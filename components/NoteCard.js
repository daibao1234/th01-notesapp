import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const colors = [
  '#F2E2D5',
  '#E7E8D8',
  '#E5E9EF',
  '#F1E6C9',
];

export default function NoteCard({
  note,
  index,
  onPress,
  onFavorite,
}) {
  const date = new Date(note.updatedAt);

  const formattedDate = date.toLocaleDateString('vi-VN');

  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
    >
      <View
        style={[
          styles.accent,
          { backgroundColor: colors[index % colors.length] },
        ]}
      />

      <View style={styles.content}>
        <View style={styles.top}>
          <Text style={styles.date}>
            {formattedDate}
          </Text>

          <Pressable
            onPress={onFavorite}
            hitSlop={10}
          >
            <Ionicons
              name={note.favorite ? 'star' : 'star-outline'}
              size={20}
              color={note.favorite ? '#D18A40' : '#A8A197'}
            />
          </Pressable>
        </View>

        <Text style={styles.title} numberOfLines={1}>
          {note.title}
        </Text>

        <Text style={styles.description} numberOfLines={2}>
          {note.content}
        </Text>

        <View style={styles.bottom}>
          <Text style={styles.label}>GHI CHÚ</Text>
          <Ionicons
            name="arrow-up-right"
            size={18}
            color="#C66B48"
          />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    marginBottom: 14,
    padding: 15,
    flexDirection: 'row',
    gap: 13,
    borderWidth: 1,
    borderColor: '#EEE9E1',
  },
  accent: {
    width: 5,
    borderRadius: 5,
  },
  content: {
    flex: 1,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  date: {
    fontSize: 11,
    color: '#9B958C',
  },
  title: {
    fontSize: 17,
    fontWeight: '800',
    color: '#292722',
    marginTop: 10,
  },
  description: {
    fontSize: 13,
    color: '#777169',
    lineHeight: 20,
    marginTop: 6,
  },
  bottom: {
    marginTop: 13,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.3,
    color: '#B3A99C',
  },
});