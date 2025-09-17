import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import "./App.css";

function App() {
  const { register, handleSubmit, reset, setFocus } = useForm();
  const [sorteado, setSorteado] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [imagem, setImagem] = useState("");
  const times = [
    {nome: "inter", respData: 1909, respTorcida: "Guarda Popular", respLibert: "Sim", respMascote: "Saci", respTitulos: 45,},
    {nome: "gremio", respData: 1903, respTorcida: "Torcida Geral", respLibert: "Sim", respMascote: "Mosqueteiro", respTitulos: 42, },
    {nome: "brasil", respData: 1911, respTorcida: "Torcida Xavante", respLibert: "Não", respMascote: "Xavante", respTitulos: 1,  },
    {nome: "pelotas", respData: 1908, respTorcida: "Força Jovem", respLibert: "Não", respMascote: "Lobo", respTitulos: 1,},
    {nome: "juventude", respData: 1913, respTorcida: "Mancha Verde", respLibert: "Sim", respMascote: "Papada", respTitulos: 1,   },
  ];
  let resp = "";
  function verificarRespostas(data) {
    const ano = Number(data.ano);
    const torcida = data.torcida;
    const libertadores = data.libertadores;
    const mascote = data.mascote;
    const titulos = Number(data.titulos);
    let resultado = 0;

    times.filter((value) => {
      if (value.nome == sorteado) {
        if (value.respData == ano) {
          resultado += 1;
          resp += `Ano ${value.respData}, `;
        }
        if (value.respTorcida == torcida) {
          resultado += 1;
          resp += `Torcida ${value.respTorcida}, \n`;
        }
        if (value.respLibert == libertadores) {
          resultado += 1;
          resp += `Libertadores ${value.respLibert}, `;
        }
        if (
          value.respMascote.toLocaleLowerCase() == mascote.toLocaleLowerCase()
        ) {
          resultado += 1;
          resp += `Mascote ${value.respMascote}, `;
        }
        if (value.respTitulos == titulos) {
          resultado += 1;
          resp += `Titulos ${value.respTitulos}! `;
        }
      }
    });
    if (resultado >= 4) {
      setMensagem(
        <div className="conhecedor">
          <h2>Você é um exímio conhecedor dos clubes Gaúchos</h2>
          <h2>Acertou {resultado * 20}% das respostas</h2>
          <h2>Segue respostas corretas : {resp}</h2>
        </div>
      );
      setImagem("vibracao.png");
    } else {
      setMensagem(
        <div className="conhecedor">
          <h2>Você tem algum conhecimento dos clubes Gaúchos</h2>
          <h2>Acertou {resultado * 20}% das respostas</h2>
          <h2>Segue respostas corretas : {resp}</h2>
        </div>
      );
      setImagem("pavor.png");
    }
  }

  function limparDados() {
    setSorteado("");
    setMensagem("");
    setImagem("");
    reset({
      ano: "",
      torcida: "",
      libertadores: false,
      mascote: "",
      titulos: "",
    });
  }
  useEffect(() => {
    setFocus("ano");
  }, []);

  function sorteador() {
    const giroSorte = Math.ceil(Math.random() * 5);
    if (giroSorte == 1) {
      setSorteado("inter");
    } else if (giroSorte == 2) {
      setSorteado("gremio");
    } else if (giroSorte == 3) {
      setSorteado("brasil");
    } else if (giroSorte == 4) {
      setSorteado("pelotas");
    } else {
      setSorteado("juventude");
    }
  }
  return (
    <>
      <div className="container">
        <div className="main">
          <div className="cabecalho">
            <img src="./quiz.png" className="logo" alt="" />
            <div>
              <h1>Quiz Time Futebol</h1>
              <h2>App: Responda e Ganhe</h2>
            </div>
          </div>
          <hr />
          <div className="giro">
            <img
              src={`${sorteado}.png`}
              className="escudo"
              alt=""
              style={{ display: sorteado == "" ? "none" : "block" }}
            />
            <button className="btn1" onClick={sorteador}>Sorteia o Clube</button>
          </div>
          <form onSubmit={handleSubmit(verificarRespostas)} onReset={limparDados}>
            <p>
              <label htmlFor="" className="block">
                Qual o ano de fundação do clube?
              </label>
              <input type="number" name="" id="" required {...register("ano")} />
            </p>
            <p>
              <label htmlFor="tempo" className="block">
                Selecione a maior torcida organizada do clube?
              </label>
              <select name="tempo" id="tempo" required {...register("torcida")}>
                <option value="">Selecione</option>
                <option value="Guarda Popular" id="tempo">Guarda Popular</option>
                <option value="Torcida Geral" id="tempo">Torcida Geral</option>
                <option value="Torcida Xavante" id="tempo">Torcida Xavante</option>
                <option value="Força Jovem" id="tempo">Força Jovem</option>
                <option value="Mancha Verde" id="tempo">Mancha Verde</option>
              </select>
            </p>
            <p>
              <label htmlFor="" className="block">
                Já participou de uma libertadores ?
              </label>
              <input type="radio" name="" id="" value="Sim" required {...register("libertadores")} />
              Sim
              <input type="radio" name="" id="" value="Não" {...register("libertadores")} />
              Não
            </p>
            <p>
              <label htmlFor="" className="block">
                Qual o mascote simbolo do clube ??
              </label>
              <input type="text" name="" id="" required {...register("mascote")} />
            </p>
            <p>
              <label htmlFor="" className="block">
                Quantos titulos gauchos tem ?
              </label>
              <input type="number" name="" id="" required {...register("titulos")} />
            </p>
            <p className="botoes">
              <input type="submit" value="Verificar Respostas" className="btn" />
              <input type="reset" value="Novo Time" className="btn" />
            </p>
          </form>
          {imagem && (
            <div className="containerResp">
              <img src={imagem} alt="" className="imgResp" />
              {mensagem}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
