import { useCameraPermissions } from 'expo-camera';
import { Button, Linking, Text, View } from 'react-native';

export function ComPermissao({ children }) {
  const [permission, requestPermission] = useCameraPermissions();
  if (!permission) return null;
  if (permission.granted) return children;
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 12 }}>
      <Text>Precisamos da câmera para ler o QR Code.</Text>
      {permission.canAskAgain
        ? <Button title="Permitir" onPress={requestPermission} />
        : <Button title="Abrir ajustes"
            onPress={() => Linking.openSettings()} />}
    </View>
  );
}

export default ComPermissao;
