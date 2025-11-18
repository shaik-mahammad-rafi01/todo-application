import { StyleSheet } from "react-native";

export const TodoScreenStyles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: "space-between",
        alignItems: 'center',
        width: "90%"
    },
    itemsContainer: {
        display: 'flex',
        width: "90%",
        height: 680,
        padding: 10
    },
    buttonContainer: {
        display: 'flex',
        marginLeft: 260
    },
    cardContainer:{
        padding:5,
        margin:10,
        borderWidth:1,
        borderRadius:10
    }
})