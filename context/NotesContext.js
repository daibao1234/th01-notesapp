
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

const NotesContext = createContext(null);
const STORAGE_KEY = '@notes_app_data';
const SEED_KEY = '@notes_app_samples_added';

const createSampleNotes = () => {
  const samples = [
    {
      title: 'Kế hoạch học tập',
      content:
        'Hoàn thành bài thực hành React Native TH01.\n\n' +
        'Ôn tập React Hooks, Context API và quản lý trạng thái.\n\n' +
        'Kiểm tra lại giao diện trên máy tính và điện thoại.',
      favorite: true,
    },
    {
      title: 'Công việc hôm nay',
      content:
        'Kiểm tra tiến độ các công việc đang thực hiện.\n\n' +
        'Hoàn thiện giao diện ứng dụng ghi chú.\n\n' +
        'Cập nhật README và chuẩn bị hình ảnh minh họa.',
      favorite: false,
    },
    {
      title: 'Ý tưởng ứng dụng',
      content:
        'Một số ý tưởng phát triển ứng dụng:\n\n' +
        '- Phân loại ghi chú theo chủ đề.\n' +
        '- Thêm màu sắc cho từng loại ghi chú.\n' +
        '- Cải thiện chức năng tìm kiếm.\n' +
        '- Bổ sung giao diện tối.',
      favorite: true,
    },
    {
      title: 'Danh sách cần mua',
      content:
        'Các món đồ cần chuẩn bị:\n\n' +
        '- Sổ ghi chép mới.\n' +
        '- Bút viết và bút đánh dấu.\n' +
        '- USB lưu trữ dữ liệu.\n' +
        '- Tai nghe phục vụ học tập.',
      favorite: false,
    },
    {
      title: 'Mục tiêu tuần này',
      content:
        'Các mục tiêu cần hoàn thành:\n\n' +
        '- Hoàn thiện bài tập trên Expo Snack.\n' +
        '- Ôn lại JavaScript cơ bản.\n' +
        '- Tìm hiểu React Navigation.\n' +
        '- Sắp xếp lại tài liệu học tập.',
      favorite: false,
    },
    {
      title: 'Tài liệu lập trình',
      content:
        'Những nội dung cần tìm hiểu:\n\n' +
        '- React Native Components.\n' +
        '- State và Props.\n' +
        '- useState và useEffect.\n' +
        '- AsyncStorage.\n' +
        '- Điều hướng giữa các màn hình.',
      favorite: true,
    },
    {
      title: 'Lịch trình cuối tuần',
      content:
        'Buổi sáng: Dọn dẹp không gian học tập.\n\n' +
        'Buổi chiều: Hoàn thành các bài thực hành còn lại.\n\n' +
        'Buổi tối: Kiểm tra mã nguồn và nghỉ ngơi.',
      favorite: false,
    },
    {
      title: 'Ghi chú cá nhân',
      content:
        'Lưu lại những ý tưởng mới trong quá trình học tập.\n\n' +
        'Chia nhỏ công việc thành từng nhiệm vụ để dễ theo dõi và hoàn thành đúng tiến độ.',
      favorite: false,
    },
  ];

  return samples.map((item, index) => {
    const date = new Date();
    date.setDate(date.getDate() - index);

    return {
      id: `sample_${Date.now()}_${index}`,
      title: item.title,
      content: item.content,
      createdAt: date.toISOString(),
      updatedAt: date.toISOString(),
      favorite: item.favorite,
    };
  });
};

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await AsyncStorage.getItem(STORAGE_KEY);
        const seeded = await AsyncStorage.getItem(SEED_KEY);

        let savedNotes = [];

        if (data) {
          const parsed = JSON.parse(data);
          if (Array.isArray(parsed)) {
            savedNotes = parsed;
          }
        }

        // Bổ sung ghi chú mẫu một lần, không ghi đè ghi chú cũ
        if (seeded !== 'true') {
          const sampleNotes = createSampleNotes();
          const combinedNotes = [...savedNotes, ...sampleNotes];

          await AsyncStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(combinedNotes)
          );

          await AsyncStorage.setItem(SEED_KEY, 'true');

          setNotes(combinedNotes);
        } else {
          setNotes(savedNotes);
        }
      } catch (error) {
        console.log('Load notes error:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Tự động lưu dữ liệu
  useEffect(() => {
    if (!loading) {
      AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(notes)
      ).catch(error => console.log('Save notes error:', error));
    }
  }, [notes, loading]);

  // Thêm ghi chú
  const addNote = (title, content) => {
    const now = new Date().toISOString();

    const newNote = {
      id: Date.now().toString(),
      title: title.trim(),
      content: content.trim(),
      createdAt: now,
      updatedAt: now,
      favorite: false,
    };

    setNotes(prev => [newNote, ...prev]);
    return newNote;
  };

  // Chỉnh sửa ghi chú
  const updateNote = (id, title, content) => {
    setNotes(prev =>
      prev.map(note =>
        note.id === id
          ? {
              ...note,
              title: title.trim(),
              content: content.trim(),
              updatedAt: new Date().toISOString(),
            }
          : note
      )
    );
  };

  // Xóa ghi chú
  const deleteNote = id => {
    setNotes(prev => prev.filter(note => note.id !== id));
  };

  // Bật hoặc tắt yêu thích
  const toggleFavorite = id => {
    setNotes(prev =>
      prev.map(note =>
        note.id === id
          ? { ...note, favorite: !note.favorite }
          : note
      )
    );
  };

  return (
    <NotesContext.Provider
      value={{
        notes,
        loading,
        addNote,
        updateNote,
        deleteNote,
        toggleFavorite,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
}

export function useNotes() {
  const context = useContext(NotesContext);

  if (!context) {
    throw new Error('useNotes must be used inside NotesProvider');
  }

  return context;
}
