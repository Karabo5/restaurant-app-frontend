import React from "react";
import { AuthProvider } from "../../context/AuthContext";
import RootNavigator from "../../navigation/RootNavigator";

export default function index() {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}
