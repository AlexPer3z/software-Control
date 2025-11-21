import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList, SafeAreaView } from "react-native";
import { Picker } from '@react-native-picker/picker';
import { ENCARGADOS, SECTORES } from './options';

interface Reporte {
  id: string;
  producto: string;
  encargado: string;
  sector: string;      // agregado
  descripcion: string;
  fecha: string;
}

interface Props {
  onLogout: () => void;
}
export default function DashboardScreen({ onLogout }: Props) {
  const [producto, setProducto] = useState("");
  const [encargado, setEncargado] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [reportes, setReportes] = useState<Reporte[]>([]);
const [sector, setSector] = useState("");

  function agregarReporte() {
    if (!producto.trim() || !encargado.trim() || !descripcion.trim()) return;

    const nuevo: Reporte = {
  id: Date.now().toString(),
  producto,
  encargado,
  sector,          // nuevo campo
  descripcion,
  fecha: new Date().toLocaleString(),
};


    setReportes([nuevo, ...reportes]);
    setProducto("");
    setEncargado("");
    setDescripcion("");
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Dashboard de Reportes</Text>
        <TouchableOpacity
  style={[styles.button, { paddingHorizontal: 16 }]}
  onPress={() => {
    // Borra toda la sesión
    localStorage.clear();
    // Recarga la app
    window.location.reload();
  }}
>
  <Text style={styles.buttonText}>Cerrar sesión</Text>
</TouchableOpacity>

      {/* CONTENEDOR DOS COLUMNAS */}
<View style={styles.row}>
  {/* COLUMNA FORMULARIO */}
   {/* FORMULARIO */}
      <View style={styles.form}>
        <TextInput
          placeholder="Producto defectuoso"
          placeholderTextColor="#94A3B8"
          style={styles.input}
          value={producto}
          onChangeText={setProducto}
        />

        {/* Picker Encargado */}
<Picker
  selectedValue={encargado}
  onValueChange={(value) => setEncargado(value)}
  style={styles.picker}
>
  <Picker.Item label="Seleccionar encargado" value="" />
  {ENCARGADOS.map((e) => (
    <Picker.Item key={e} label={e} value={e} />
  ))}
</Picker>

{/* Picker Sector */}
<Picker
  selectedValue={sector}
  onValueChange={(value) => setSector(value)}
  style={styles.picker}
>
  <Picker.Item label="Seleccionar sector" value="" />
  {SECTORES.map((s) => (
    <Picker.Item key={s} label={s} value={s} />
  ))}
</Picker>


        <TextInput
          placeholder="Descripción"
          placeholderTextColor="#94A3B8"
          style={[styles.input, styles.textArea]}
          multiline
          value={descripcion}
          onChangeText={setDescripcion}
        />

        <TouchableOpacity style={styles.button} onPress={agregarReporte}>
          <Text style={styles.buttonText}>Guardar reporte</Text>
        </TouchableOpacity>
      </View>

  {/* COLUMNA LISTA DE REPORTES */}
  <View style={styles.column}>
    <Text style={styles.subTitle}>Reportes registrados</Text>
    <FlatList
      data={reportes}
      keyExtractor={(item) => item.id}
      style={{ marginTop: 10 }}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{item.producto}</Text>
          <Text style={styles.cardMeta}>Encargado: {item.encargado} | Sector: {item.sector}</Text>

          <Text style={styles.cardDescripcion}>{item.descripcion}</Text>
          <Text style={styles.cardFecha}>{item.fecha}</Text>
        </View>
      )}
    />
  </View>
</View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    container: {
  flex: 1,
  backgroundColor: "#0F172A",
  padding: 20,
  width: "100vw",
  alignSelf: "center",
  minHeight: "100vh",   // ⭐ hace que cubra el alto completo en web
  padding:30,

},


  title: {
    color: "#F1F5F9",
    fontSize: 28,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 20,
    paddingTop:30,
  },

  // FORM
  form: {
    backgroundColor: "#1E293B",
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#334155",
    marginBottom: 20,
    width: "48%",
    margin: "4%",
  },

  input: {
    backgroundColor: "#1E293B",
    color: "#F8FAFC",
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#475569",
    marginBottom: 12,
    fontSize: 16,
  },

  textArea: {
    height: 90,
    textAlignVertical: "top",
  },

  button: {
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 4,
    width: 160,
    marginLeft: 10,
  },

  buttonText: {
    color: "#F8FAFC",
    fontWeight: "700",
    fontSize: 16,
  },

  // LISTA
  subTitle: {
    color: "#CBD5E1",
    fontSize: 20,
    fontWeight: "700",
    marginTop: 10,
  },

  card: {
    backgroundColor: "#1E293B",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#334155",
    marginVertical: 8,
  },

  cardTitle: {
    color: "#E2E8F0",
    fontSize: 18,
    fontWeight: "700",
  },

  cardMeta: {
    color: "#94A3B8",
    marginTop: 4,
  },

  cardDescripcion: {
    color: "#CBD5E1",
    marginTop: 6,
  },

  cardFecha: {
    color: "#64748B",
    marginTop: 8,
    fontSize: 12,
  },
  row: {
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "space-between",
},

column: {
  flex: 1,
  minWidth: 300,        // Para no encoger demasiado en PC
  marginHorizontal: 8,
},
picker: {
  backgroundColor: "#1E293B",
  color: "#F8FAFC",
  marginBottom: 12,
  borderRadius: 8,
  borderWidth: 1,
  borderColor: "#475569",
  fontSize: 16,
},


});
