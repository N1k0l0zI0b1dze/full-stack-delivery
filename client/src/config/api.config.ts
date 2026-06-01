import { Platform } from "react-native";

const fallbackServerUrl =
  Platform.OS === "android" ? "http://10.0.2.2:4000" : "http://localhost:4000";

export const SERVER_URL =
  process.env.EXPO_PUBLIC_SERVER_URL || fallbackServerUrl;
export const API_URL = SERVER_URL;

export const getAuthUrl = (string: string) => `/auth${string}`;
