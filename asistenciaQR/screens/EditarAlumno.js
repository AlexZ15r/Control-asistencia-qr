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

export default function EditarAlumno({ route, navigation }) {
  const { alumno } = route.params;

  const [nombre, setNombre] = useState(alumno.nombre);

  const [matricula, setMatricula] = useState(alumno.matricula);

  const [materia, setMateria] = useState(alumno.materia);

  const [nrc, setNrc] = useState(alumno.nrc);

  const actualizar = async () => {
    Alert.alert("Actualizar", "Deseas guardar cambios?", [
      {
        text: "Cancelar",
      },

      {
        text: "Confirmar",

        onPress: async () => {
          await api.put(`/alumnos/${alumno._id}`, {
            nombre,
            matricula,
            materia,
            nrc,
          });

          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
        style={styles.input}
      />

      <TextInput
        placeholder="Matricula"
        value={matricula}
        onChangeText={setMatricula}
        style={styles.input}
      />

      <TextInput
        placeholder="Materia"
        value={materia}
        onChangeText={setMateria}
        style={styles.input}
      />

      <TextInput
        placeholder="NRC"
        value={nrc}
        onChangeText={setNrc}
        style={styles.input}
      />

      <TouchableOpacity style={styles.boton} onPress={actualizar}>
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
    padding: 12,
  },

  boton: {
    backgroundColor: "rgb(168,38,255)",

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
