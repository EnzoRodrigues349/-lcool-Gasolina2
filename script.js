
        function calcularMelhorPreco(){
           
        let precoAlcool = document.getElementById('alcool').value.replace(',', '.');
        let precoGasolina = document.getElementById('gasolina').value.replace(',', '.');


            if(precoAlcool=="" || precoGasolina==""){
                alert("Espaço vazio adicione mais um número");
                return;

            }else if(isNaN(precoAlcool) || isNaN(precoGasolina)){
                alert("Apenas números devem ser colocados");
                return;
            }

            //calcular
            let resultado= precoAlcool/precoGasolina;

            if(resultado>=0.7){
                document.getElementById('resultado').innerHTML="Melhor usar gasolina"
            }else{
                document.getElementById('resultado').innerHTML="Melhor usar álcool"
            }

            document.querySelector('.resultado').style.display = 'block';
            

        }