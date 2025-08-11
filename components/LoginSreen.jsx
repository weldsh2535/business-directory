import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../constants/Colors';

export default function LoginSreen() {
    return (
        <View>
            <View style={{ display: 'flex', alignItems: 'center', marginTop: 100 }}>
                <Image source={require('./../assets/images/splash-icon.png')}
                    style={{ width: 220, height: 450, borderRadius: 20, borderWidth: 8, borderColor: '#000' }} />
            </View>
            <View style={styles.titleContainer}>
                <Text style={styles.subTitle}>Your Ultimate
                    <Text style={styles.subTitle2}> Community Business Directory </Text>
                    App
                </Text>
                <Text style={styles.subTitle3}>Connect with your community and find the best businesses in your area.</Text>
                <TouchableOpacity style={styles.btn}>
                    <Text style={styles.btnText}>Let's Get Started</Text>
                </TouchableOpacity>
            </View>
        </View>

    )
}

const styles = StyleSheet.create({
    subTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        alignItems: 'center',
    },
    subTitle2: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.primary,
        alignItems: 'center'
    },
    subTitle3: {
        fontSize: 15,
        alignItems: 'center',
        marginVertical: 15,
        color: Colors.gray
    },
    titleContainer: { 
         alignItems: 'center',
          backgroundColor: '#fff', 
          padding: 20,
        marginTop: -20 },
    btn: {
        width: '100%',
        backgroundColor: Colors.primary,
        padding: 10,
        borderRadius: 99,
        marginTop: 20
    },
    btnText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center'
    }
});