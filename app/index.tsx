import { Redirect } from "expo-router";
import { Colors } from "@/constants/theme";
export default function Index() {
  return <Redirect href="/auth/login" />;
}
