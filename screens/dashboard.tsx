import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList, SafeAreaView, Modal, ScrollView } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { ENCARGADOS as ENCARGADOS_INIT, SECTORES as SECTORES_INIT } from "./options";

interface Reporte {
  id: string;
  producto: string;
  encargado: string;
  sector: string;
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
  const [sector, setSector] = useState("");
  const [reportes, setReportes] = useState<Reporte[]>([]);
  
  const [encargados, setEncargados] = useState([...ENCARGADOS_INIT]);
  const [sectores, setSectores] = useState([...SECTORES_INIT]);

  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState<"encargado" | "sector">("encargado");

  function agregarReporte() {
    if (!producto.trim() || !encargado.trim() || !descripcion.trim()) return;

    const nuevo: Reporte = {
      id: Date.now().toString(),
      producto,
      encargado,
      sector,
      descripcion,
      fecha: new Date().toLocaleString(),
    };

    setReportes([nuevo, ...reportes]);
    setProducto("");
    setEncargado("");
    setDescripcion("");
  }

  function agregarItem(tipo: "encargado" | "sector") {
    const nuevo = prompt(`Agregar nuevo ${tipo}:`);
    if (!nuevo) return;
    if (tipo === "encargado") setEncargados([...encargados, nuevo]);
    else setSectores([...sectores, nuevo]);
  }

  function abrirModal(tipo: "encargado" | "sector") {
    setModalType(tipo);
    setModalVisible(true);
  }

  function eliminarItem(index: number) {
    if (modalType === "encargado") {
      const copy = [...encargados];
      copy.splice(index, 1);
      setEncargados(copy);
    } else {
      const copy = [...sectores];
      copy.splice(index, 1);
      setSectores(copy);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Dashboard de Reportes</Text>
      <TouchableOpacity
        style={[styles.button, { alignSelf: "center", marginBottom: 20 }]}
        onPress={() => {
          localStorage.clear();
          window.location.reload();
        }}
      >
        <Text style={styles.buttonText}>Cerrar sesión</Text>
      </TouchableOpacity>

      <View style={styles.row}>
        {/* Formulario */}
        <View style={styles.form}>
          <TextInput
            placeholder="Producto defectuoso"
            placeholderTextColor="#94A3B8"
            style={styles.input}
            value={producto}
            onChangeText={setProducto}
          />

          {/* Picker Encargado */}
          <Picker selectedValue={encargado} onValueChange={setEncargado} style={styles.picker}>
            <Picker.Item label="Seleccionar encargado" value="" />
            {encargados.map((e, i) => <Picker.Item key={i} label={e} value={e} />)}
          </Picker>

          {/* Botones Encargado */}
          <View style={styles.btnRow}>
            <TouchableOpacity style={styles.smallButton} onPress={() => agregarItem("encargado")}>
              <Text style={styles.buttonText}>Agregar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.smallButton} onPress={() => abrirModal("encargado")}>
              <Text style={styles.buttonText}>Editar</Text>
            </TouchableOpacity>
          </View>

          {/* Picker Sector */}
          <Picker selectedValue={sector} onValueChange={setSector} style={styles.picker}>
            <Picker.Item label="Seleccionar sector" value="" />
            {sectores.map((s, i) => <Picker.Item key={i} label={s} value={s} />)}
          </Picker>

          {/* Botones Sector */}
          <View style={styles.btnRow}>
            <TouchableOpacity style={styles.smallButton} onPress={() => agregarItem("sector")}>
              <Text style={styles.buttonText}>Agregar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.smallButton} onPress={() => abrirModal("sector")}>
              <Text style={styles.buttonText}>Editar</Text>
            </TouchableOpacity>
          </View>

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

        {/* Lista de reportes */}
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

      {/* Modal para eliminar items */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalBackground}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>
              {modalType === "encargado" ? "Editar Encargados" : "Editar Sectores"}
            </Text>
            <ScrollView style={{ maxHeight: 200 }}>
              {(modalType === "encargado" ? encargados : sectores).map((item, i) => (
                <View key={i} style={styles.modalItem}>
                  <Text style={{ color: "#F1F5F9" }}>{item}</Text>
                  <TouchableOpacity onPress={() => eliminarItem(i)}>
                    <Text style={{ color: "red", fontWeight: "700" }}>Eliminar</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>
            <TouchableOpacity style={[styles.button, { marginTop: 10 }]} onPress={() => setModalVisible(false)}>
              <Text style={styles.buttonText}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0F172A", padding: 20, minHeight: "100vh" },
  title: { color: "#F1F5F9", fontSize: 28, fontWeight: "800", textAlign: "center", marginBottom: 20 },
  form: { backgroundColor: "#1E293B", padding: 20, borderRadius: 12, borderWidth: 1, borderColor: "#334155", marginBottom: 20, width: "48%", margin: "4%" },
  input: { backgroundColor: "#1E293B", color: "#F8FAFC", padding: 14, borderRadius: 8, borderWidth: 1, borderColor: "#475569", marginBottom: 12, fontSize: 16 },
  textArea: { height: 90, textAlignVertical: "top" },
  button: { backgroundColor: "#2563EB", padding: 14, borderRadius: 8, alignItems: "center", marginTop: 10 },
  smallButton: { backgroundColor: "#1E40AF", padding: 10, borderRadius: 8, flex: 1, marginHorizontal: 2, alignItems: "center" },
  buttonText: { color: "#F8FAFC", fontWeight: "700", fontSize: 14, textAlign: "center" },
  row: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  column: { flex: 1, minWidth: 300, marginHorizontal: 8 },
  picker: { backgroundColor: "#1E293B", color: "#F8FAFC", marginBottom: 8, borderRadius: 8, borderWidth: 1, borderColor: "#475569", fontSize: 16 },
  subTitle: { color: "#CBD5E1", fontSize: 20, fontWeight: "700", marginTop: 10 },
  card: { backgroundColor: "#1E293B", padding: 16, borderRadius: 12, borderWidth: 1, borderColor: "#334155", marginVertical: 8 },
  cardTitle: { color: "#E2E8F0", fontSize: 18, fontWeight: "700" },
  cardMeta: { color: "#94A3B8", marginTop: 4 },
  cardDescripcion: { color: "#CBD5E1", marginTop: 6 },
  cardFecha: { color: "#64748B", marginTop: 8, fontSize: 12 },
  btnRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 12 },
  modalBackground: { flex: 1, backgroundColor: "rgba(0,0,0,0.6)", justifyContent: "center", alignItems: "center" },
  modalBox: { backgroundColor: "#1E293B", padding: 20, borderRadius: 12, width: 320, borderWidth: 1, borderColor: "#334155" },
  modalTitle: { color: "#F1F5F9", fontSize: 18, fontWeight: "700", marginBottom: 10, textAlign: "center" },
  modalItem: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: "#475569" },
});
