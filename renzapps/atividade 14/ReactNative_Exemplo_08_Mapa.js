import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import { ActivityIndicator } from 'react-native';

export default function Mapa() {
  const [posicao, setPosicao] = useState(null);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;
      const { coords } = await Location.getCurrentPositionAsync();
      setPosicao({ latitude: coords.latitude, longitude: coords.longitude });
    })();
  }, []);

  if (!posicao) return <ActivityIndicator />;

  return (
    <MapView style={{ flex: 1 }} showsUserLocation
      initialRegion={{ ...posicao,
        latitudeDelta: 0.01, longitudeDelta: 0.01 }}>
      <Marker coordinate={posicao} title="Você está aqui" />
    </MapView>
  );
}
