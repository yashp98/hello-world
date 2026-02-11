import { useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  BLEPrinter,
  NetPrinter,
  USBPrinter,
} from "react-native-thermal-receipt-printer";

type PrinterType = "bluetooth" | "usb" | "network";

export function POSPrinter() {
  const [printers, setPrinters] = useState<any[]>([]);
  const [selectedPrinter, setSelectedPrinter] = useState<any>(null);
  const [printerType, setPrinterType] = useState<PrinterType>("bluetooth");

  // Scan for printers
  const scanForPrinters = async () => {
    try {
      if (printerType === "bluetooth") {
        await BLEPrinter.init();
        const devices = await BLEPrinter.getDeviceList();
        setPrinters(devices || []);

        if (!devices || devices.length === 0) {
          Alert.alert(
            "No Printers Found",
            "No Bluetooth printers were discovered. Please check your printer is on and discoverable.",
          );
        }
      } else if (printerType === "usb") {
        await USBPrinter.init();
        const devices = await USBPrinter.getDeviceList();
        setPrinters(devices || []);

        if (!devices || devices.length === 0) {
          Alert.alert(
            "No Printers Found",
            "No USB printers were discovered. Please check your printer is connected.",
          );
        }
      }
    } catch (error) {
      Alert.alert("Error", `Failed to scan for printers: ${error}`);
      console.error("Scan error:", error);
    }
  };

  // Connect to printer
  const connectToPrinter = async (printer: any) => {
    try {
      if (printerType === "bluetooth") {
        await BLEPrinter.connectPrinter(
          printer.inner_mac_address || printer.device_id,
        );
      } else if (printerType === "usb") {
        await USBPrinter.connectPrinter(printer.vendor_id, printer.product_id);
      }

      setSelectedPrinter(printer);
      Alert.alert(
        "Success",
        `Connected to ${printer.device_name || printer.name}`,
      );
    } catch (error) {
      Alert.alert("Error", `Failed to connect: ${error}`);
      console.error("Connection error:", error);
    }
  };

  // Print "Hello World"
  const printHelloWorld = async () => {
    if (!selectedPrinter) {
      Alert.alert("No Printer Selected", "Please connect to a printer first.");
      return;
    }

    try {
      const printData = `
[C]<font size='big'>HELLO WORLD</font>
[L]
[L]Printed from React Native
[L]Date: ${new Date().toLocaleDateString()}
[L]Time: ${new Date().toLocaleTimeString()}
[L]
[L]--------------------------------
[L]
`;

      if (printerType === "bluetooth") {
        await BLEPrinter.printText(printData);
      } else if (printerType === "usb") {
        await USBPrinter.printText(printData);
      } else if (printerType === "network") {
        // For network printer, you need to know the IP address
        await NetPrinter.printText(printData);
      }

      Alert.alert("Success", "Hello World printed successfully!");
    } catch (error) {
      Alert.alert("Error", `Failed to print: ${error}`);
      console.error("Print error:", error);
    }
  };

  // Print via Network (if you know the printer IP)
  const printViaNetwork = async (ip: string, port: number = 9100) => {
    try {
      const printData = `
[C]<font size='big'>HELLO WORLD</font>
[L]
[L]Printed from React Native
[L]Date: ${new Date().toLocaleDateString()}
[L]Time: ${new Date().toLocaleTimeString()}
[L]
[L]--------------------------------
[L]
`;

      await NetPrinter.init();
      await NetPrinter.connectPrinter(ip, port);
      await NetPrinter.printText(printData);

      Alert.alert("Success", "Hello World printed via network!");
    } catch (error) {
      Alert.alert("Error", `Failed to print: ${error}`);
      console.error("Network print error:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>POS Printer - Hello World</Text>

      {/* Printer Type Selection */}
      <View style={styles.typeSelector}>
        <TouchableOpacity
          style={[
            styles.typeButton,
            printerType === "bluetooth" && styles.typeButtonActive,
          ]}
          onPress={() => setPrinterType("bluetooth")}
        >
          <Text style={styles.typeButtonText}>Bluetooth</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.typeButton,
            printerType === "usb" && styles.typeButtonActive,
          ]}
          onPress={() => setPrinterType("usb")}
        >
          <Text style={styles.typeButtonText}>USB</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.typeButton,
            printerType === "network" && styles.typeButtonActive,
          ]}
          onPress={() => setPrinterType("network")}
        >
          <Text style={styles.typeButtonText}>Network</Text>
        </TouchableOpacity>
      </View>

      {/* Scan Button */}
      {printerType !== "network" && (
        <TouchableOpacity style={styles.button} onPress={scanForPrinters}>
          <Text style={styles.buttonText}>Scan for Printers</Text>
        </TouchableOpacity>
      )}

      {/* Printers List */}
      {printers.length > 0 && (
        <View style={styles.printersList}>
          <Text style={styles.subtitle}>Available Printers:</Text>
          <FlatList
            data={printers}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.printerItem,
                  selectedPrinter?.device_id === item.device_id &&
                    styles.printerItemSelected,
                ]}
                onPress={() => connectToPrinter(item)}
              >
                <Text style={styles.printerName}>
                  {item.device_name || item.name}
                </Text>
                <Text style={styles.printerDetail}>
                  {item.inner_mac_address || item.device_id}
                </Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}

      {/* Network Printer Direct Print */}
      {printerType === "network" && (
        <View style={styles.networkSection}>
          <Text style={styles.subtitle}>Network Printer</Text>
          <Text style={styles.hint}>
            Enter your printer's IP address in the code or use the quick print
            button
          </Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => printViaNetwork("192.168.1.100", 9100)}
          >
            <Text style={styles.buttonText}>Print (192.168.1.100:9100)</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Print Button */}
      <TouchableOpacity
        style={[
          styles.printButton,
          !selectedPrinter &&
            printerType !== "network" &&
            styles.buttonDisabled,
        ]}
        onPress={printHelloWorld}
        disabled={!selectedPrinter && printerType !== "network"}
      >
        <Text style={styles.printButtonText}>🖨️ PRINT HELLO WORLD</Text>
      </TouchableOpacity>

      {/* Status */}
      {selectedPrinter && (
        <View style={styles.status}>
          <Text style={styles.statusText}>
            ✅ Connected to:{" "}
            {selectedPrinter.device_name || selectedPrinter.name}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },
  typeSelector: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
  },
  typeButton: {
    flex: 1,
    padding: 12,
    backgroundColor: "#e0e0e0",
    marginHorizontal: 5,
    borderRadius: 8,
    alignItems: "center",
  },
  typeButtonActive: {
    backgroundColor: "#007AFF",
  },
  typeButtonText: {
    color: "#000",
    fontWeight: "600",
  },
  button: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  printButton: {
    backgroundColor: "#34C759",
    padding: 20,
    borderRadius: 8,
    marginTop: 20,
    alignItems: "center",
  },
  printButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  buttonDisabled: {
    backgroundColor: "#ccc",
  },
  printersList: {
    maxHeight: 200,
    marginBottom: 15,
  },
  printerItem: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: "#e0e0e0",
  },
  printerItemSelected: {
    borderColor: "#34C759",
    backgroundColor: "#e8f5e9",
  },
  printerName: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 5,
  },
  printerDetail: {
    fontSize: 12,
    color: "#666",
  },
  status: {
    backgroundColor: "#e8f5e9",
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  statusText: {
    color: "#2e7d32",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
  networkSection: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  hint: {
    fontSize: 12,
    color: "#666",
    marginBottom: 10,
  },
});
