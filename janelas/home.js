import{View, Text,Image, Button} from 'react-native';
import mascara from '../css/style';

export default function home({navigation}){
  return(
    <View style={mascara.fundo}>
      <Button title= "Galeria de fotos" onPress={()=>navigation.navigate('galeriaFotos')} color='#044343'/>
      <Button title= "Cadastro de Cliente" onPress={()=>navigation.navigate('cadCliente')} color='#077575'/>
      <Button title= "Vendas" onPress={()=>navigation.navigate('vendas')}color='#099A9A'/>
      <Button title= "Sobre" onPress={()=>navigation.navigate('sobre')}color='#0CC6C6'/>
      <Button title= "História" onPress={()=>navigation.navigate('historia')}color='#0EF1F1'/>
      <Button title= "Contatos" onPress={()=>navigation.navigate('contatos')}color='#BCFBFB'/>
    </View>
  )
}
