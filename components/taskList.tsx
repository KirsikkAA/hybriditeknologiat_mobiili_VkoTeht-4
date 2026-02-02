import { View, StyleSheet, Pressable, Text} from "react-native"
import { SwipeListView } from "react-native-swipe-list-view"
import { Task } from "./taskItem"

interface TaskListProps {
  tasks: Task[]
  toggleTask: (id: string) => void
}

export default function TaskList({ tasks, toggleTask }: TaskListProps) {
  return (
    <SwipeListView
      data={tasks}
      keyExtractor={(task) => task.id}
      renderItem={({ item }) => (
        <Pressable
          onPress={() => toggleTask(item.id)}
          style={[styles.rowFront, item.done && styles.doneRow]}
        >
          <Text style={item.done && styles.doneText}>{item.name}</Text>
        </Pressable>
      )}
      renderHiddenItem={() => <View style={styles.rowBack} />}
      rightOpenValue={-75}
      disableRightSwipe
    />
  )
}

const styles = StyleSheet.create({
  rowFront:{
    backgroundColor: '#f9f9f9',
    borderBottomWidth: 1,
    padding: 16
  },
  rowBack: {
    backgroundColor: '#ddd',
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingRight: 20,
  },
  doneRow: {
  backgroundColor: '#bbdfc3'
  },
  doneText: {
  textDecorationLine: 'line-through',
  }
});
