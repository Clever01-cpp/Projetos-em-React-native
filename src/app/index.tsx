import { FirstComponent } from "@/shared/components/FirstComponent"
import { SafeAreaView } from 'react-native-safe-area-context'
import { Text, StyleSheet,  View } from "react-native"
import { Link, Stack } from "expo-router"





export default function Index(){

    
    return(
            /* Exemplo de botão funcional
        <View style={styles.container}>
            <SafeAreaView>
            
                    <FirstComponent onPress={() => router.push("/paginaDois")}>
                            <Text style={styles.title}> Bem vindo! Clique para continuar </Text>
                    </FirstComponent>
            
            </SafeAreaView> 
       
        </View> 
        */
       <View style={styles.message}>
            <Stack.Screen options={{title: "Home"}}/>
            <Link href={"/paginaDois"} style={styles.title}> Clique para ir para a pagina 2</Link>
            
                
       
        </View>
    )
}

const styles = StyleSheet.create (
    {
    container: 
    {
        flex: 1,
        backgroundColor: "#fdfbfb",
        alignItems: 'center',
        justifyContent:'flex-end'
    },
    title: 
    { 
        fontSize: 24, 
        fontWeight: 800, 
        color: "#04000e",
          
    },
    message:
    {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
        


    }
})