import { useState } from "react";

import {
  Alert,
  Button,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { CameraView, useCameraPermissions } from "expo-camera";

import api from "../services/api";

export default function Escaner() {
  const [permiso, requestPermission] = useCameraPermissions();

  const [escaneado, setEscaneado] = useState(false);

  if (!permiso) {
    return <View />;
  }

  if (!permiso.granted) {
    return (
      <View style={styles.container}>
        <Text>Necesitamos permiso para la cámara</Text>

        <Button title="Dar permiso" onPress={requestPermission} />
      </View>
    );
  }

  const escanear = async ({ data }) => {
    setEscaneado(true);

    try {
      const alumno = JSON.parse(data);

      await api.post("/asistencias", {
        alumnoId: alumno._id,
        nombreAlumno: alumno.nombre,
        matricula: alumno.matricula,
        materia: alumno.materia,
        nrc: alumno.nrc,
      });

      Alert.alert("Asistencia registrada");
    } catch (error) {
      Alert.alert("QR invalido");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.camaraContainer}>
        <CameraView
          style={styles.camara}
          facing="back"
          onBarcodeScanned={escaneado ? undefined : escanear}
        />
      </View>

      {escaneado && (
        <TouchableOpacity
          style={styles.boton}
          onPress={() => setEscaneado(false)}
        >
          <Text style={styles.textoBoton}> Escanear nuevamente </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
  },

  camaraContainer: {
    width: "95%",
    height: "50%",
    overflow: "hidden",
    borderRadius: 20,
    borderWidth: 3,
    borderColor: "rgb(168,38,255)",
    marginBottom: 200,
  },

  camara: {
    flex: 1,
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

    fontSize: 28,
  },
});
