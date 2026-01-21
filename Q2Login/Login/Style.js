import { DefaultTheme } from "@react-navigation/native";
import { StyleSheet } from "react-native";

const AppTheme = {
    ...DefaultTheme,
    colors: {
        ...DefaultTheme.colors,
        primary: '#EF506B'
    }
}
export default StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title:{
    fontSize: 48,
    fontWeight: "bold",
    color: AppTheme.colors.primary,
    marginBottom: 30,
    marginTop: 72,
  },
  input: {
    borderColor: AppTheme.colors.border,
    borderWidth: 1,
    borderRadius: 10,
    width: "100%",
    marginTop: 10,
    marginBottom: 10,
    padding: 10
  },
  button: {
    backgroundColor: AppTheme.colors.primary,
    borderRadius: 10,
    width: "100%",
    justifyContent: "center",
    alignContent: "center",
    marginTop: 15,
    padding: 10
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
    textAlign: "center"
  }
});
