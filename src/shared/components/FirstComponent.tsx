import { Text, View, StyleSheet, TouchableOpacity  } from "react-native"


interface IFirstComponentProps{
    order?: number;
    children?: React.ReactNode;
    onPress?: () => void;
}

export const FirstComponent = ({children, onPress}: IFirstComponentProps) => {

    return(
            <TouchableOpacity style={styles.button} onPress={onPress}>
                {children}
            </TouchableOpacity>
    )
}

const styles = StyleSheet.create (
    {

    button: {
    backgroundColor: "#4f46e5",
    padding: 20,
    borderRadius: 50,
    width: 180
   
    }


})