import { useEffect, useState } from "react";

import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import api from "../services/api";

export default function ListaAlumnos({ navigation }) {
  const [alumnos, setAlumnos] = useState([]);

  const [filtro, setFiltro] = useState("");

  const [seleccionado, setSeleccionado] = useState(null);

  const obtenerAlumnos = async () => {
    const res = await api.get("/alumnos");

    setAlumnos(res.data);
  };

  useEffect(() => {
    obtenerAlumnos();
  }, []);

  const eliminarAlumno = async (id) => {
    Alert.alert("Eliminar", "Deseas eliminar este alumno?", [
      {
        text: "Cancelar",
      },

      {
        text: "Eliminar",

        onPress: async () => {
          await api.delete(`/alumnos/${id}`);

          obtenerAlumnos();

          setSeleccionado(null);
        },
      },
    ]);
  };

  const filtrados = alumnos.filter((alumno) => alumno.nrc.includes(filtro));

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Filtrar por NRC"
        value={filtro}
        onChangeText={setFiltro}
        style={styles.input}
      />

      <FlatList
        data={filtrados}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              setSeleccionado(seleccionado === item._id ? null : item._id)
            }
          >
            <View style={styles.card}>
              <Text style={styles.texto}>
                {item.nombre} {item.matricula}
              </Text>

              <Text style={styles.texto}>
                {item.materia} {item.nrc}
              </Text>

              {seleccionado === item._id && (
                <View style={styles.botonesContainer}>
                  <TouchableOpacity
                    style={styles.boton}
                    onPress={() =>
                      navigation.navigate("Editar", {
                        alumno: item,
                      })
                    }
                  >
                    <Text style={styles.textoBoton}>Editar</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.boton}
                    onPress={() =>
                      navigation.navigate("Historial", {
                        matricula: item.matricula,
                      })
                    }
                  >
                    <Text style={styles.textoBoton}>Historial</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.boton}
                    onPress={() => eliminarAlumno(item._id)}
                  >
                    <Text style={styles.textoBoton}>Eliminar</Text>
                  </TouchableOpacity>
                </View>
              )}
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
    padding: 20,
    backgroundColor: "#fff",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    marginBottom: 20,
    fontSize: 18,
  },

  card: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    backgroundColor: "#f8f8f8",
  },

  texto: {
    fontSize: 18,
    marginBottom: 5,
  },

  botonesContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },

  boton: {
    backgroundColor: "rgb(168,38,255)",

    paddingVertical: 10,

    paddingHorizontal: 15,

    borderRadius: 10,

    elevation: 5,

    minWidth: 90,

    alignItems: "center",
  },

  textoBoton: {
    color: "white",
    fontWeight: "bold",
  },
});
