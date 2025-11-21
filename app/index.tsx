import { Alert, Button, Text, View } from "react-native";
import {Cat} from "../components/Cat";

export default function Index() {
  return (
    <View
      style={{
      flex: 1,
      width: "100%",
      justifyContent: "center",
      alignItems: "center",
      }}
    >
      <Text style={{ 
        fontSize: 48, 
        textAlign:'center'
      }}>
        WAVY
        <Cat />
      </Text>
      <View style={{ marginTop: 50 }}>
        <Button
          title="Kup dostęp przedpremierowo wrfwerwt"
          onPress={() => {
            Alert.alert("not","nonotnotno");
          }}
        />
      </View>
    </View>
  );
}
