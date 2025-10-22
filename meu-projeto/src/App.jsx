import { useState } from 'react'

import './App.css'
import { useRef } from 'react'

function App() {
  const [tela, setTela] = useState("0")
  const [op, setOp] = useState(null)
  const [num, setNum] = useState(null);
  
  function concat (digito){
    if(tela === "0"){
      setTela(digito.toString())

    }else if(digito === "<"){
      setTela(tela.slice(0,-1))

    }else if(digito === "c"){
      setTela("0")

    }else if(digito === "="){
      if(op !== null){
        calcula(parseFloat(tela), op);

      }else{
        calcula(parseFloat(tela), "=")
      }

    }
    else if(digito === "CE"){
      
      setTela("0");
      setNum(null);
      setOp(null);

    }
    else if(digito === "+" || digito === "-" || digito === "x" || digito === "/"){
      setOp(digito)

      if(num === null){
        setNum(parseFloat(tela))
        setTela("0")

      }else{
        calcula(parseFloat(tela), digito)
      }
      
    }
    else if(digito === "inv"){
      if(tela !== "0" && tela !== "Error"){
        funcaoEspecial(parseFloat(tela), digito);
      }else{
        setTela("Error");
        concat("CE");
      }
    }
    else{
      setTela(tela + digito.toString())
    }
  }

  function calcula(n2, operacao){
    let resultado;

    switch(operacao){
      case "+":
        resultado = num + n2;
        break;
      case "-":
        resultado = num - n2;
        break;
      case "x":
        resultado = num * n2;
        break;
      case "/":
        resultado = num/n2;
        break;
      case "=":
        resultado = num;
        break;
      default:
        return;
    }

    setNum(resultado);
    setTela(resultado.toString())
  }

  function funcaoEspecial(n2, operacao){
    let resultado;

    switch(operacao){
      case "inv":
        if(n2 === 0){
          setTela("1/div, div != 0");
          return;
        }else{
          resultado = 1/n2;
        }
        break;
      default:
        return;
    }
    setNum(resultado);
    setTela(resultado.toString());
  }

  return (
    <>
      <div className="container">
        <div className="div-centralizada">
          <div className='tela'>{tela}</div>
          <hr></hr>
          <div className='teclado'>
            <div className='linha'>
              <button className='botaoOp'>%</button>

              <button className='botaoOp'
              onClick={() => concat("CE")}>CE</button>

              <button className='botaoOp'
              onClick={() => concat("c")}>C</button>

              <button className='botaoOp'
              onClick={() => concat("<")}>AP</button>
            </div>
            <div className='linha'>
              <button className='botaoOp'
              onClick={() => concat("inv")}>1/x</button>
              
              <button className='botaoOp'
              onClick={() => concat("^2")}>^2</button>
              
              <button className='botaoOp'
              onClick={() => concat("r")}>sqr</button>

              <button className='botaoOp'
              onClick={() => concat("/")}>/</button>
            </div>
            <div className='linha'>
              <button className='botaoNum'
              onClick={() => concat(7)}>7</button>

              <button className='botaoNum'
              onClick={() => concat(8)}>8</button>

              <button className='botaoNum'
              onClick={() => concat(9)}>9</button>

              <button className='botaoOp'
              onClick={() => concat("x")}>x</button>
            </div>
            <div className='linha'>
              <button className='botaoNum'
              onClick={() => concat(4)}>4</button>

              <button className='botaoNum'
              onClick={() => concat(5)}>5</button>

              <button className='botaoNum'
              onClick={() => concat(6)}>6</button>

              <button className='botaoOp'
              onClick={() => concat("+")}>+</button>
            </div>
            <div className='linha'>
              <button className='botaoNum'
              onClick={() => concat(1)}>1</button>

              <button className='botaoNum'
              onClick={() => concat(2)}>2</button>

              <button className='botaoNum'
              onClick={() => concat(3)}>3</button>

              <button className='botaoOp'
              onClick={() => concat("-")}>-</button>
            </div>
            <div className='linha'>
              
              <button className='botaoOp'>,</button>

              <button className='botaoNum'
              onClick={() => concat(0)}>0</button>

              <button className='botaoResul'
              onClick={() => concat("=")}>=</button>
            </div>
          </div>
        </div>
    </div>
      
    </>
  )

}

export default App
