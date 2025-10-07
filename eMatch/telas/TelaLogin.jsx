import { View, Text, Button } from 'react-native';

function TelaLogin({Navigation}) {
    return (
        <View> 
            <Text>Tela de Login</Text>

            <Button
                title="Ir para Cadastro"
                onPress={()=> Navigation.navigate('Cadastro')}
            />

            <Button
                title="Ir para Descobrir"
                onPress={()=> Navigation.navigate('Descobrir')}
                />
        </View>
    );
}

export default TelaLogin;