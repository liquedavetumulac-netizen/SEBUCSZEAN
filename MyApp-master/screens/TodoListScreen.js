import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Keyboard,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function TodoListScreen() {
  const [taskText, setTaskText] = useState('');
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('All');

  const remaining = tasks.filter((task) => !task.completed).length;

  const visibleTasks = useMemo(() => {
    if (filter === 'Active') return tasks.filter((task) => !task.completed);
    if (filter === 'Completed') return tasks.filter((task) => task.completed);
    return tasks;
  }, [tasks, filter]);

  const addTask = () => {
    const title = taskText.trim();
    if (!title) return;

    setTasks((current) => [
      { id: `${Date.now()}-${Math.random()}`, title, completed: false },
      ...current,
    ]);
    setTaskText('');
    Keyboard.dismiss();
  };

  const toggleTask = (id) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((current) => current.filter((task) => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks((current) => current.filter((task) => !task.completed));
  };

  const renderTask = ({ item }) => (
    <View style={styles.taskRow}>
      <TouchableOpacity
        style={[styles.checkbox, item.completed && styles.checkboxDone]}
        onPress={() => toggleTask(item.id)}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: item.completed }}
      >
        {item.completed ? (
          <Ionicons name="checkmark" size={16} color="#FFFFFF" />
        ) : null}
      </TouchableOpacity>

      <Text style={[styles.taskTitle, item.completed && styles.taskCompleted]}>
        {item.title}
      </Text>

      <TouchableOpacity
        onPress={() => deleteTask(item.id)}
        style={styles.deleteButton}
        accessibilityLabel={`Delete ${item.title}`}
      >
        <Ionicons name="trash-outline" size={19} color="#8992A3" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <View style={styles.logo}>
          <Ionicons name="checkmark" size={25} color="#FFFFFF" />
        </View>
        <View>
          <Text style={styles.title}>My Todo List</Text>
          <Text style={styles.subtitle}>Keep track of your daily tasks.</Text>
        </View>
      </View>

      <View style={styles.addRow}>
        <TextInput
          style={styles.input}
          value={taskText}
          onChangeText={setTaskText}
          placeholder="Enter a task..."
          placeholderTextColor="#9AA3B2"
          returnKeyType="done"
          onSubmitEditing={addTask}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Ionicons name="add" size={21} color="#FFFFFF" />
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filterRow}>
        {['All', 'Active', 'Completed'].map((item) => (
          <TouchableOpacity
            key={item}
            style={[styles.filterButton, filter === item && styles.filterActive]}
            onPress={() => setFilter(item)}
          >
            <Text style={[styles.filterText, filter === item && styles.filterTextActive]}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.listHeader}>
        <Text style={styles.sectionTitle}>TASKS</Text>
        <Text style={styles.taskCount}>{tasks.length} total</Text>
      </View>

      <FlatList
        data={visibleTasks}
        keyExtractor={(item) => item.id}
        renderItem={renderTask}
        contentContainerStyle={visibleTasks.length === 0 ? styles.emptyList : styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="clipboard-outline" size={36} color="#B0B8C5" />
            <Text style={styles.emptyTitle}>No tasks yet</Text>
            <Text style={styles.emptySubtitle}>Add your first task above.</Text>
          </View>
        }
      />

      <View style={styles.footer}>
        <Text style={styles.remaining}>{remaining} task{remaining === 1 ? '' : 's'} left</Text>
        <TouchableOpacity onPress={clearCompleted}>
          <Text style={styles.clearText}>Clear completed</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6FB',
    padding: 18,
    paddingTop: 22,
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 11,
    backgroundColor: '#3159C9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  title: {
    fontSize: 23,
    fontWeight: '700',
    color: '#252B3A',
  },
  subtitle: {
    fontSize: 13,
    color: '#7A8498',
    marginTop: 3,
  },
  addRow: {
    flexDirection: 'row',
    marginBottom: 17,
  },
  input: {
    flex: 1,
    minWidth: 0,
    height: 48,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE2ED',
    borderRadius: 9,
    paddingHorizontal: 13,
    color: '#252B3A',
    fontSize: 14,
  },
  addButton: {
    height: 48,
    backgroundColor: '#3159C9',
    borderRadius: 9,
    paddingHorizontal: 15,
    marginLeft: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
    marginLeft: 4,
  },
  filterRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  filterButton: {
    borderWidth: 1,
    borderColor: '#DCE2ED',
    borderRadius: 7,
    backgroundColor: '#FFFFFF',
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginRight: 8,
  },
  filterActive: {
    backgroundColor: '#EAF0FF',
    borderColor: '#CBD8FF',
  },
  filterText: {
    fontSize: 12,
    color: '#657087',
  },
  filterTextActive: {
    color: '#2449AD',
    fontWeight: '700',
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 7,
  },
  sectionTitle: {
    color: '#667085',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  taskCount: {
    color: '#8992A3',
    fontSize: 12,
  },
  listContent: {
    paddingBottom: 8,
  },
  emptyList: {
    flexGrow: 1,
  },
  emptyState: {
    flex: 1,
    minHeight: 190,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    color: '#4A5568',
    fontWeight: '700',
    fontSize: 15,
    marginTop: 10,
  },
  emptySubtitle: {
    color: '#9AA3B2',
    fontSize: 12,
    marginTop: 5,
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E7EBF2',
    borderRadius: 9,
    paddingVertical: 13,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  checkbox: {
    width: 21,
    height: 21,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#AAB3C2',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },
  checkboxDone: {
    backgroundColor: '#3159C9',
    borderColor: '#3159C9',
  },
  taskTitle: {
    flex: 1,
    color: '#30394B',
    fontSize: 14,
  },
  taskCompleted: {
    color: '#9AA3B2',
    textDecorationLine: 'line-through',
  },
  deleteButton: {
    padding: 5,
    marginLeft: 8,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#E7EBF2',
    paddingTop: 14,
    marginTop: 7,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  remaining: {
    color: '#8992A3',
    fontSize: 12,
  },
  clearText: {
    color: '#3159C9',
    fontSize: 12,
    fontWeight: '600',
  },
});
