import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f2f2f2',
        justifyContent: 'flex-end',
        paddingBottom: 30,
    },

    title: {
        textAlign: 'center',
        fontSize: 22,
        fontWeight: '600',
        marginBottom: 10,
    },

    input: {
        fontSize: 48,
        textAlign: 'center',
        marginBottom: 30,
        color: '#000',
    },

    row: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 15,
        gap: 10,
        width: '100%',
    },

    button: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    },

    buttonText: {
        fontSize: 24,
        color: '#000',
        fontWeight: '500',
    },

    operatorButton: {
        backgroundColor: '#eeeee4',
        width: 70,
        height: 70,
        borderRadius: 35,
        justifyContent: 'center',
        alignItems: 'center',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',

    },

    equalButton: {
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        backgroundColor: '#ff9500',
    },

    equalText: {
        color: '#fff',
        fontSize: 26,
        fontWeight: '600',
    },

    zeroButton: {
        width: '38%',
        borderRadius: 35,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    },

    result: {
        textAlign: 'center',
        fontSize: 18,
        marginTop: 10,
        color: '#666',
    },

    clearButton: {
        marginTop: 10,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#eeeee4',
        justifyContent: 'center',
        alignItems: 'center',
        width: '78%',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    },

    clearText: {
        fontSize: 18,
        color: '#000',
    },
    history: {
        color: '#9aa4c7',
        fontSize: 18,
        marginBottom: 5,
    },
});
