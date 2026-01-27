import {
    View,
    Text,
    FlatList,
    StyleSheet,
    TouchableOpacity,
  } from "react-native";
  import { useSafeAreaInsets } from "react-native-safe-area-context";
  import { Ionicons } from "@expo/vector-icons";
  
  const CALLS = [
    {
      id: "1",
      name: "Rahul",
      time: "Today, 12:20 PM",
      type: "outgoing",
      video: false,
    },
    {
      id: "2",
      name: "Mom",
      time: "Yesterday, 9:05 AM",
      type: "incoming",
      video: false,
    },
    {
      id: "3",
      name: "Office Group",
      time: "Yesterday, 6:30 PM",
      type: "missed",
      video: true,
    },
  ];
  
  export default function CallsScreen() {
    const insets = useSafeAreaInsets();
  
    const startCall = () => {
      console.log("Start new call");
    };
  
    const callUser = (name: string) => {
      console.log("Calling:", name);
    };
  
    const renderIcon = (type: string) => {
      if (type === "incoming")
        return <Ionicons name="call-outline" size={14} color="#25D366" />;
      if (type === "outgoing")
        return <Ionicons name="call-outline" size={14} color="#555" />;
      return <Ionicons name="call-outline" size={14} color="red" />;
    };
  
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.title}>Calls</Text>
  
          <TouchableOpacity onPress={startCall}>
            <Ionicons name="call-outline" size={22} color="#007AFF" />
          </TouchableOpacity>
        </View>
  
        {/* CALL LIST */}
        <FlatList
          data={CALLS}
          keyExtractor={(item) => item.id}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => callUser(item.name)}>
              <View style={styles.row}>
                <View style={styles.avatar} />
  
                <View style={styles.middle}>
                  <Text style={styles.name}>{item.name}</Text>
                  <View style={styles.callInfo}>
                    {renderIcon(item.type)}
                    <Text style={styles.time}>{item.time}</Text>
                  </View>
                </View>
  
                <Ionicons
                  name={item.video ? "videocam-outline" : "call-outline"}
                  size={20}
                  color="#007AFF"
                />
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
    );
  }
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#fff",
    },
  
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingBottom: 12,
    },
  
    title: {
      fontSize: 22,
      fontWeight: "700",
    },
  
    row: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingVertical: 12,
    },
  
    avatar: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: "#ddd",
      marginRight: 12,
    },
  
    middle: {
      flex: 1,
    },
  
    name: {
      fontSize: 16,
      fontWeight: "600",
    },
  
    callInfo: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      marginTop: 4,
    },
  
    time: {
      fontSize: 13,
      color: "#777",
    },
  
    separator: {
      height: 1,
      backgroundColor: "#f0f0f0",
      marginLeft: 76,
    },
  });