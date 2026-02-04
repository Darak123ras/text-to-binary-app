import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { styles } from "./styles";

export default function HomeScreen() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const textToBinary = () => {
    const binary = input
      .split("")
      .map((char) => char.charCodeAt(0).toString(2).padStart(8, "0"))
      .join(" ");

    setOutput(binary);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>✨ Text → Binary ✨</Text>

      <View style={styles.card}>
        <TextInput
          style={styles.input}
          placeholder="Type something cute..."
          onChangeText={setInput}
          value={input}
          multiline
        />

        <TouchableOpacity style={styles.button} onPress={textToBinary}>
          <Text style={styles.buttonText}>Convert 💫</Text>
        </TouchableOpacity>

        {output && (
          <View style={styles.outputBox}>
            <Text style={styles.outputText}>{output}</Text>
          </View>
        )}
      </View>
    </View>
  );
}
