import { useState } from "react";

import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import api from "../services/api";

export default function RegistroAlumno({ navigation }) {
  const [nombre, setNombre] = useState("");
  const [matricula, setMatricula] = useState("");
  const [materia, setMateria] = useState("");
  const [nrc, setNrc] = useState("");

  const guardar = async () => {
    if (
      nombre.trim() === "" ||
      matricula.trim() === "" ||
      materia.trim() === "" ||
      nrc.trim() === ""
    ) {
      Alert.alert("Campos incompletos", "Completa todos los campos");

      return;
    }

    Alert.alert("Confirmacion", "Deseas guardar el alumno?", [
      {
        text: "Cancelar",
      },

      {
        text: "Guardar",

        onPress: async () => {
          try {
            await api.post("/alumnos", {
              nombre,
              matricula,
              materia,
              nrc,
            });

            Alert.alert("Guardado", "Alumno registrado", [
              {
                text: "OK",

                onPress: () => navigation.goBack(),
              },
            ]);
          } catch (error) {
            Alert.alert("Alumno existente", "El alumno ya ha sido registrado", [
              {
                text: "OK",

                onPress: () => navigation.goBack(),
              },
            ]);
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        style={styles.input}
        placeholder="Matricula"
        value={matricula}
        onChangeText={setMatricula}
      />

      <TextInput
        style={styles.input}
        placeholder="Materia"
        value={materia}
        onChangeText={setMateria}
      />

      <TextInput
        style={styles.input}
        placeholder="NRC"
        value={nrc}
        onChangeText={setNrc}
      />

      <TouchableOpacity style={styles.boton} onPress={guardar}>
        <Text style={styles.textoBoton}>Guardar Cambios</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    gap: "4%",
    padding: 10,
    backgroundColor: "#fff",
  },

  input: {
    borderWidth: 0.5,
    borderRadius: 12,
    fontSize: 22,
    padding: 10,
  },
  boton: {
    backgroundColor: "rgb(168, 38, 255)",

    paddingVertical: 14,

    borderRadius: 10,

    elevation: 5,

    alignItems: "center",
  },
  textoBoton: {
    color: "white",

    fontWeight: "bold",

    fontSize: 18,
  },
});
