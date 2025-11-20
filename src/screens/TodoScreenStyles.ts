import { StyleSheet } from "react-native";

export const TodoScreenStyles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
        paddingBottom: 50
    },
    itemsContainer: {
        width: "98%",
        padding: 10,
    },
    buttonContainer: {
        alignSelf: 'flex-end',
        marginRight: 50,
    },
    image: {
        height: 300,
        width: 300,
        resizeMode: 'cover'
    },
    descriptionText: {
        fontFamily: 'Chalkboard SE'
    },
    appName: {
        fontSize: 20
    }
})