import React, { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { Button, Input, Text } from "react-native-elements";
import { useAuth } from "../context/AuthContext";

export default function RegisterScreen() {
  const { login } = useAuth();

  const [form, setForm] = useState({
    name: "",
    surname: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  });

  const handleRegister = () => {
    login({
      uid: "temp-uid",
      email: form.email,
      name: form.name,
      surname: form.surname,
    });

  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text h3 style={{ marginBottom: 20 }}>Register</Text>

      <Input placeholder="Name" onChangeText={(v) => setForm({ ...form, name: v })} />
      <Input placeholder="Surname" onChangeText={(v) => setForm({ ...form, surname: v })} />
      <Input placeholder="Email" keyboardType="email-address" onChangeText={(v) => setForm({ ...form, email: v })} />
      <Input placeholder="Password" secureTextEntry onChangeText={(v) => setForm({ ...form, password: v })} />
      <Input placeholder="Contact Number" keyboardType="phone-pad" onChangeText={(v) => setForm({ ...form, phone: v })} />
      <Input placeholder="Address" onChangeText={(v) => setForm({ ...form, address: v })} />

      
      <Text h4 style={{ marginTop: 20, marginBottom: 10 }}>Card Details</Text>
      <Input
        placeholder="Card Number"
        keyboardType="numeric"
        maxLength={19}
        onChangeText={(v) => setForm({ ...form, cardNumber: v.replace(/[^0-9 ]/g, "") })}
      />
      <Input
        placeholder="Cardholder Name"
        onChangeText={(v) => setForm({ ...form, cardName: v })}
      />
      <Input
        placeholder="Expiry (MM/YY)"
        maxLength={5}
        onChangeText={(v) => setForm({ ...form, expiry: v })}
      />
      <Input
        placeholder="CVV"
        keyboardType="numeric"
        maxLength={4}
        onChangeText={(v) => setForm({ ...form, cvv: v })}
      />

      <Button title="Register" containerStyle={{ marginTop: 20 }} onPress={handleRegister} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
});
