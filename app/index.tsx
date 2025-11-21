import { Alert, Button, ScrollView, Text, TextInput, View } from "react-native";
import {Cat} from "../components/Cat";
import { useState } from "react";

export default function Index() {
  const [text, setText] = useState("");
  return (
    <ScrollView>
    <View
      style={{
      flex: 1,
      width: "100%",
      justifyContent: "center",
      alignItems: "center",
      }}
    >

      <View style={{ marginBottom: 20 }}>
        <Text>Enter your name:</Text>
        <TextInput
          placeholder="Type here your name!"
          onChangeText={(newText) => setText(newText)}
          style={{
            height: 40,
            borderColor: "gray",
            borderWidth: 1,
            paddingHorizontal: 10,
            width: 300,
          }}
        />
      </View>
      <Text style={{ fontSize: 24, marginBottom: 40 }}>
        {text === "" ? "Hello, stranger!" : "Hello, " + text + "!"}
      </Text>
      <Text style={{ 
        fontSize: 20, 
        textAlign:'center'
      }}>
        <Cat cat_name="Emilka" cat_age={24} cat_hungry={false}/>
        <Cat cat_name="Paulina" cat_age={24} cat_hungry={false}/>
        <Cat cat_name="Kamil" cat_age={23} cat_hungry={false}/>
        <Cat cat_name="Szymon" cat_age={23} cat_hungry={false}/>
      </Text>
      </View>
      </ScrollView>
  );
}
