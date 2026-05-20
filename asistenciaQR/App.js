import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Editar from "./screens/EditarAlumno";
import Escaner from "./screens/Escaner";
import Historial from "./screens/Historial";
import Inicio from "./screens/Inicio";
import Lista from "./screens/ListaAlumnos";
import Registro from "./screens/RegistroAlumno";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Incio" component={Inicio} />

        <Stack.Screen name="Registro" component={Registro} />

        <Stack.Screen name="Escaner" component={Escaner} />

        <Stack.Screen name="Lista" component={Lista} />

        <Stack.Screen name="Editar" component={Editar} />

        <Stack.Screen name="Historial" component={Historial} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
