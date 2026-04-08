import { FirstComponent } from "@/shared/components/FirstComponent"
import { SafeAreaView } from 'react-native-safe-area-context'
import { Text, StyleSheet, View } from "react-native"
import { router } from "expo-router"




export default function Index(){

    
    return(
        <View style={styles.container}>
        
            <FirstComponent onPress={() => router.back()}> 
                    <Text style={styles.title}> Voltar </Text>
            </FirstComponent>
            
        </View>
    )
}

const styles = StyleSheet.create (
    {
    container: 
    {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fdf7f7"
    },
    title: 
    { 
        fontSize: 24, 
        fontWeight: 800, 
        color: "#f5f4f8",
        justifyContent: 'center'
    }
})