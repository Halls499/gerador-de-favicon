import { useState } from 'react';
import './App.css';

function App() {
  const [forma, setForma] = useState("quadrado");
  const [cor, setCor] = useState("#2ecc71");
  const [icone, setIcone] = useState("⚡");
  const [texto, setTexto] = useState("");
  const [tamanho, setTamanho] = useState(31);
  const [tamanhoFavicon, setTamanhoFavicon] = useState(59);
  const [imagem, setImagem] = useState<string | null>(null);

  const baixarFavicon = () => {
    const canvas = document.createElement("canvas");
    canvas.width = tamanhoFavicon;
    canvas.height = tamanhoFavicon;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const centro = tamanhoFavicon / 2;

    // Fundo
    ctx.fillStyle = cor;
    if (forma === "circulo") {
      ctx.beginPath();
      ctx.arc(centro, centro, centro, 0, Math.PI * 2);
      ctx.fill();
    } else if (forma === "losango") {
      ctx.save();
      ctx.translate(centro, centro);
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-centro / 1.4, -centro / 1.4, tamanhoFavicon / 1.4, tamanhoFavicon / 1.4);
      ctx.restore();
    } else {
      ctx.fillRect(0, 0, tamanhoFavicon, tamanhoFavicon);
    }

    // Desenho do Ícone/Texto/Imagem
    const drawContent = () => {
      ctx.fillStyle = "white";
      ctx.font = `${tamanho}px Arial`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      if (imagem) {
        const img = new Image();
        img.src = imagem;
        img.onload = () => {
          ctx.drawImage(img, centro - tamanho / 2, centro - tamanho / 2, tamanho, tamanho);
          finalizarDownload(canvas);
        };
      } else {
        ctx.fillText(texto || icone, centro, centro);
        finalizarDownload(canvas);
      }
    };

    const finalizarDownload = (cvs: HTMLCanvasElement) => {
      const link = document.createElement("a");
      link.download = "favicon.png";
      link.href = cvs.toDataURL();
      link.click();
    };

    drawContent();
  };

  return (
    <div className="card-container">
      <div className="header">
        <h1>Favicon<span>Gen</span></h1>
        <p className="subtitle">Crie favicons únicos em segundos</p>
      </div>

      <div className="preview-container">
        <div
          style={{
            width: `${tamanhoFavicon}px`,
            height: `${tamanhoFavicon}px`,
            backgroundColor: cor,
            borderRadius: forma === "circulo" ? "50%" : "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: forma === "losango" ? "rotate(45deg)" : "none",
            boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
            overflow: 'hidden'
          }}
        >
          {imagem ? (
            <img 
              src={imagem} 
              style={{ 
                width: `${tamanho}px`, 
                height: `${tamanho}px`, 
                objectFit: 'contain',
                transform: forma === "losango" ? "rotate(-45deg)" : "none" 
              }} 
            />
          ) : (
            <span style={{ 
              fontSize: `${tamanho}px`,
              transform: forma === "losango" ? "rotate(-45deg)" : "none",
              lineHeight: 0,
              color: 'white'
            }}>
              {texto || icone}
            </span>
          )}
        </div>
        <span className="preview-size-label">{tamanhoFavicon}×{tamanhoFavicon}px</span>
      </div>

      <div className="controls-grid">
        <div className="input-group">
          <label>Cor</label>
          <input type="color" value={cor} onChange={(e) => setCor(e.target.value)} />
        </div>

        <div className="input-group">
          <label>Forma</label>
          <select value={forma} onChange={(e) => setForma(e.target.value)}>
            <option value="quadrado">Quadrado</option>
            <option value="circulo">Círculo</option>
            <option value="losango">Losango</option>
          </select>
        </div>

        <div className="input-group">
          <label>Ícone</label>
          <select value={icone} onChange={(e) => { setIcone(e.target.value); setImagem(null); }}>
            <option value="⚡">⚡ Raio</option>
            <option value="🔥">🔥 Fogo</option>
            <option value="⭐">⭐ Estrela</option>
            <option value="🚀">🚀 Foguete</option>
          </select>
        </div>

        <div className="input-group">
          <label>Texto</label>
          <input 
            type="text" 
            placeholder="Ex: AB" 
            value={texto} 
            onChange={(e) => { setTexto(e.target.value.toUpperCase()); setImagem(null); }} 
          />
        </div>
      </div>

      <div className="input-group" style={{ marginTop: '-10px' }}>
        <label>Ou upload de imagem</label>
        <input 
          type="file" 
          accept="image/*" 
          style={{ fontSize: '12px' }}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) setImagem(URL.createObjectURL(file));
          }} 
        />
      </div>

      <div className="slider-container">
        <div className="slider-info">
          <span>TEXTO/ÍCONE</span>
          <span>{tamanho}px</span>
        </div>
        <input type="range" min="10" max="100" value={tamanho} onChange={(e) => setTamanho(Number(e.target.value))} />
      </div>

      <div className="slider-container">
        <div className="slider-info">
          <span>FAVICON</span>
          <span>{tamanhoFavicon}px</span>
        </div>
        <input type="range" min="32" max="128" value={tamanhoFavicon} onChange={(e) => setTamanhoFavicon(Number(e.target.value))} />
      </div>

      <button className="btn-download" onClick={baixarFavicon}>
        ↓ BAIXAR FAVICON
      </button>
    </div>
  );
}

export default App;