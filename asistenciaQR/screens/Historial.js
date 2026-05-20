import { useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";

import api from "../services/api";

export default function Historial({ route }) {
  const { matricula } = route.params;

  const [asistencias, setAsistencias] = useState([]);

  const obtenerHistorial = async () => {
    const res = await api.get(`/asistencias/${matricula}`);

    setAsistencias(res.data);
  };

  useEffect(() => {
    obtenerHistorial();
  }, []);

  return (
    <View style={{ padding: 20 }}>
      <FlatList
        data={asistencias}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View
            style={{
              borderWidth: 1,
              padding: 10,
              marginBottom: 10,
            }}
          >
            <Text>
              {item.nombreAlumno} Materia: {item.materia} NRC: {item.nrc}
            </Text>

            <Text>
              Fecha: {item.fecha} Hora: {item.hora}
            </Text>
          </View>
        )}
      />
    </View>
  );
}
