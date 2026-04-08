import {Stack} from "expo-router"
import { Text, View, Pressable, StyleSheet} from "react-native"


export default function Layout(){
    return (
    <Stack
      screenOptions={{
        header: () => (
          
          <View style=
          {{ 
              height: 150, 
              backgroundColor: "#0000007f", 
              justifyContent: "flex-end",
              paddingBottom: 20,
              paddingHorizontal: 16
            }}>
          <View style={{ alignItems: "center"}}>
          <Pressable 
          style={({pressed}) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
          >
            {({pressed}) => (
              <Text
                style={[
                  styles.text,
                  pressed && styles.textPressed,
                ]}>Rastreador de Hábitos</Text>
              )}  
          </Pressable>
          </View>
          </View>
    ),
  }} 
  />    
);
}

const styles = StyleSheet.create({
        buttonPressed: 
        {
        backgroundColor: "#fff"
        },
        button: 
        {
        borderWidth: 2,
        borderColor: "#fff",
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 10,
        backgroundColor: "#050000"
        },
        text:
        {
          color: "#ff0808b0",
          fontSize: 24,
          fontWeight: "600"
        },
        textPressed:
        {
          color: "#ff0707"
        }
        
        


})

