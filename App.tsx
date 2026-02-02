import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';
import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Pressable } from 'react-native';

import TaskInput from './components/taskInput'
import TaskList from './components/taskList'
import { Task } from './components/taskItem'

const STORAGE_KEY = 'TASK_LIST'

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([])

  useEffect(() => {
    (async () => {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY)
        if (json) setTasks(JSON.parse(json))
      } catch (e) {
    //handle error
    }
    })()
  }, [])

  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const addTaskOn = (name: string) => {
    setTasks(prev => [
      ...prev,
      {id: Date.now().toString(), name, done:false}
    ])
  }

  const toggleTaskOn = (id: string): void => {
    setTasks(prev => 
      prev.map(task => 
        task.id === id ? {...task, done: !task.done} : task
      )
    )
  }

  return (
    <View style={styles.container}>
      <Text style = {styles.title}>Todo List</Text>
  
      <TaskInput onAdd={addTaskOn} />
      <TaskList tasks={tasks} toggleTask={toggleTaskOn} />

      <StatusBar style="auto" />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 16,
    backgroundColor: '#fff'
  },
  title: {
    fontSize: 24,
    marginBottom: 16,
    textAlign: 'center',
    fontWeight: 'bold'
  }
})