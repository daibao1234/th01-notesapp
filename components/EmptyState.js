import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function EmptyState({ search = false }) {
  return (
    <View style={styles.container}>
      <View style={styles.iconBox}>
        <Ionicons
          name={search ? 'search-outline' : 'document-text-outline'}
          size={38}
          color="#C66B48"
        />
      </View>

      <Text style={styles.title}>
        {search ? 'Không tìm thấy ghi chú' : 'Chưa có ghi chú nào'}
      </Text>

      <Text style={styles.description}>
        {search
          ? 'Thử tìm kiếm bằng từ khóa khác.'
          : 'Bắt đầu ghi lại những ý tưởng của bạn ngay hôm nay.'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 55,
    paddingHorizontal: 25,
  },
  iconBox: {
    width: 85,
    height: 85,
    borderRadius: 28,
    backgroundColor: '#F3E5D9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },
  title: {
    fontSize: 17,
    fontWeight: '800',
    color: '#292722',
  },
  description: {
    fontSize: 13,
    color: '#918B83',
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 8,
  },
});