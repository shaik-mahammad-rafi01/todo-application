import { StyleSheet } from "react-native";

export const TaskCardStyles = StyleSheet.create({
    cardContainer: {
        display:'flex',
        flexDirection:'row',
        justifyContent:'space-between',
        padding: 10,
        margin: 10,
        borderWidth: 1,
        borderRadius: 9,
    },
    labels:{
        fontWeight:'500', 
    },
    buttonsContainer:{
        display:'flex',
        flexDirection:'column',
        justifyContent:'space-around',
    },
    Removebutton:{
        backgroundColor:'red',
        padding :8,
        borderRadius:10,
        height:30
    },
})