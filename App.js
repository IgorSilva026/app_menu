//Navegabilidade = "<a>" do HTML.
import {NavigationContainer} from '@react-navigation/native';

//Caminho ou ação para fazer o ligamento 
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import home from './janelas/home';
import contatos from './janelas/contatos';
import galeriaFotos from './janelas/galeriaFotos';
import CadCliente from './janelas/cadcliente';
import vendas from './janelas/vendas';
import historia from './janelas/historia';
import sobre from './janelas/sobre';

const Telas = createNativeStackNavigator();

export default function App(){
  return(
    <NavigationContainer>
      <Telas.Navigator initialRouteName="home">
        <Telas.Screen name="home" component={home}/>
        <Telas.Screen name="contatos" component={contatos}/>
        <Telas.Screen name="galeriaFotos" component={galeriaFotos}/>
        <Telas.Screen name="cadCliente" component={CadCliente}/>
        <Telas.Screen name="vendas" component={vendas}/>
        <Telas.Screen name="historia" component={historia}/>
        <Telas.Screen name="sobre" component={sobre}/>
      </Telas.Navigator>
    </NavigationContainer>
  )
}