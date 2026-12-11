import { StatusBar } from "expo-status-bar";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      {/* Header (Flexbox: column, centered) */}
      <View style={styles.header}>
        <Image
          source={require("./assets/profile.png")}
          style={styles.profileImage}
        />
        <Text style={styles.name}>Kyle Dominick Sarmiento</Text>
        <Text style={styles.course}>BS Information Technology</Text>
      </View>

      {/* Body (scrollable) */}
      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        <Text style={styles.heading}>About Me</Text>
        <Text style={styles.text}>
          Hi! I am a third-year IT student who loves building mobile apps and
          learning new tools. I enjoy turning ideas into simple, useful
          screens that people can actually use on their phones.
        </Text>
        <Text style={styles.text}>
          Right now I am learning React Native with Expo. In this lab I used
          View and Text for layout, a local Image loaded with require, an
          online Image loaded from a URL, and a ScrollView so long content
          like this bio can scroll when it is taller than the screen.
        </Text>
        <Text style={styles.text}>
          Most of my styling is done with StyleSheet.create() and Flexbox:
          flex makes the body take the remaining space, alignItems centers
          the header contents, and justifyContent controls how space is
          distributed inside a container.
        </Text>

        <Text style={styles.heading}>Hobbies</Text>
        <Text style={styles.text}>• Reading</Text>
        <Text style={styles.text}>• Watching</Text>
        <Text style={styles.text}>• Baseball</Text>
        <Text style={styles.text}>• Listening to Music</Text>

        <Text style={styles.heading}>Online Photo (uri)</Text>
        <View style={styles.onlineRow}>
          <Image
            source={{ uri: "https://picsum.photos/seed/kylelab6/300" }}
            style={styles.onlineImage}
          />
          <Text style={styles.caption}>Image loaded from a URL</Text>
        </View>
      </ScrollView>

      {/* Footer stays at the bottom */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2026 Kyle Dominick Sarmiento</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  header: {
    backgroundColor: "#222222",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 12,
    backgroundColor: "#cccccc",
  },
  name: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "bold",
  },
  course: {
    color: "#dddddd",
    fontSize: 14,
    marginTop: 4,
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    padding: 20,
  },
  heading: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 8,
  },
  text: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 8,
  },
  onlineRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  onlineImage: {
    width: 150,
    height: 150,
    borderRadius: 12,
    backgroundColor: "#eeeeee",
  },
  caption: {
    flex: 1,
    fontSize: 13,
    color: "#666666",
    marginLeft: 12,
  },
  footer: {
    backgroundColor: "#222222",
    alignItems: "center",
    paddingVertical: 14,
  },
  footerText: {
    color: "#ffffff",
    fontSize: 13,
  },
});


