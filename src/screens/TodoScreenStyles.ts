import { StyleSheet } from "react-native";

export const TodoScreenStyles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: "space-between",
        alignItems: 'center',
    },
    itemsContainer: {
        display: 'flex',
        width: "90%",
        height: 680,
        padding: 10,
        

    },
    buttonContainer: {
        display: 'flex',
        marginLeft: 260
    },
    image:{
        height:300,
        width:300,
        resizeMode:'cover'
    },
    descriptionText:{
        fontFamily:'Chalkboard SE'
    },
    appName:{
        fontSize:20
    }
})