import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1, 
    justifyContent: "center",
    alignItems: "center",
    padding: 20,   
    backgroundColor: "#fff"
  },
  title: {
    fontSize: 20,
    marginBottom: 10,
  },
  input:{
    width: 250,
    height: 50,
    borderColor: "gray",
    borderWidth: 1,
    marginBottom: 10,
    padding: 10
  },
  result:{
    marginTop: 10,
    fontSize: 16
  },
});
