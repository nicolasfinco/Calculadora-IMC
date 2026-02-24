import {useState} from "react";
import Input from "./components/Input.jsx";
import css from "./App.module.css"

export default function App() {
    const [numero, setNumero] = useState(0);
    const [idade, setIdade] = useState(0);
    const [peso, setPeso] = useState(0);
    const [altura, setAltura] = useState(0);
    const [imc, setImc] = useState(0);

    function adicionar() {
        setNumero(numero + 1);
    }

    function alterarIdade(e) {
        setIdade(e.target.value);

    }

    function  alterarPeso (e) {
        setPeso(e.target.value);
        if (e.target.value >= 0) {}
    }

    function alterarAltura (e) {
        setAltura(e.target.value);
    }

    function calcularImc() {
        setImc( peso/ (altura * altura))
    }

    return (
        <div className={css.imagem}>

            <Input titulo={"Seu peso é:"}
            placeholder="Digite seu peso"
            acao={alterarPeso}
            valor={peso}
            />

            <Input titulo={"Sua altura é:"}
                   placeholder="Digite seu altura"
                   acao={alterarAltura}
                   valor={altura}/>

            <button onClick={calcularImc}>Calcularimc</button>
            <p> sua imc é: {imc}</p>



            {imc > 0 && imc < 18.5 ? <p>Abaixo do peso</p> : <p></p>}

            {imc >= 18.5 && imc <= 24.9 ? <p>Peso normal Eutrófico</p> : <p></p>}

            {imc >= 25 && imc <= 29.9 ? <p>Sobrepeso</p> : <p></p>}

            {imc >= 30 && imc <= 34.9 ? <p>Obesidade grau I</p> : <p></p>}

            {imc >= 35 && imc <= 39.9 ? <p>Obesidade grau II</p> : <p></p>}

            {imc >= 40 ? <p>Obesidade grau III</p> : <p></p>}












            <p>Total: {numero}</p>
            <button onClick={adicionar}>Adicionar</button>

            <p> sua idade é:{idade}</p>
            <input type="number" placeholder="Digite sua idade" value={idade} onChange={alterarIdade} />




        </div>


    );
}
