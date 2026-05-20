import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function Inicio({ navigation }) {
  return (
    <View style={styles.container}>
      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]}
        onPress={() => navigation.navigate("Registro")}
      >
        {({ pressed }) => (
          <Text
            style={[styles.buttonText, pressed && styles.buttonTextPressed]}
          >
            Registrar Alumno
          </Text>
        )}
      </Pressable>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]}
        onPress={() => navigation.navigate("Escaner")}
      >
        {({ pressed }) => (
          <Text
            style={[styles.buttonText, pressed && styles.buttonTextPressed]}
          >
            Escaner QR
          </Text>
        )}
      </Pressable>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]}
        onPress={() => navigation.navigate("Lista")}
      >
        {({ pressed }) => (
          <Text
            style={[styles.buttonText, pressed && styles.buttonTextPressed]}
          >
            Lista Alumnos
          </Text>
        )}
      </Pressable>
      <Image
        source={require("../assets/images/BUAP.png")}
        style={{ width: "100%", height: "40%" }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    gap: 20,
    padding: 20,
    backgroundColor: "auto",
  },

  button: {
    margin: 15,
    paddingVertical: 15,
    paddingHorizontal: 30,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "#725AC1",
    borderRadius: 10,
  },

  buttonPressed: {
    transform: [{ scale: 0.9 }],
    backgroundColor: "#725AC1",
  },

  buttonText: {
    fontSize: 18,
    letterSpacing: 1,
    color: "#725AC1",
    fontWeight: "bold",
  },

  buttonTextPressed: {
    color: "#fff",
  },
});
