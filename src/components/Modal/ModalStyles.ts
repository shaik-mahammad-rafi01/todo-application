import { StyleSheet } from "react-native";

export const ModalStyles = StyleSheet.create({
    container: {
        display: 'flex',
        margin:'auto',
        fontSize: 20,
        padding: 40,
        borderRadius: 10,
        gap: 10,
        width: '80%',
        borderWidth: 1,
        backgroundColor:'#F7F9FC'
    },
    modalHeader: {
        fontSize: 20,
        fontStyle: 'italic',
        fontWeight: '500',
        color: '#fff'
    },
    inputs: {
        borderWidth: 1,
        padding: 8,
        borderRadius: 8
    },
    modalBtnContainer: {
        display: 'flex',
        flexDirection: 'row',
        gap: 60
    },
    modalAddBtn: {
        borderWidth: 1,
        width: 60,
        padding: 5,
        textAlign: 'center',
        borderRadius: 8,
    },
    modalRevoveBtn: {
        borderWidth: 1,
        width: 60,
        padding: 5,
        textAlign: 'center',
        borderRadius: 8,
    },
    modalHeading: {
        fontWeight: '700',
        fontSize: 18
    },
    ModalLabels: {
        fontWeight: '600',
        fontSize:14
    }
})