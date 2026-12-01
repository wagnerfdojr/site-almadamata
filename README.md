# Alma da Mata — Site Institucional

Site estático para o grupo Alma da Mata, hospedável 100% de graça no GitHub Pages ou Netlify Drop.

## 📁 Estrutura

```
.
├── index.html          → página inicial
├── preparacao.html     → preparação e cuidados
├── css/style.css       → estilos
├── js/main.js          → interações leves
├── assets/images/      → fotos da natureza (opcional)
└── README.md
```

## 🚀 Publicação no GitHub Pages

1. Crie um repositório novo no GitHub (ex.: `almadamata-site`).
2. Envie os arquivos da pasta `site-almadamata/` para o repositório.
3. No repositório, vá em **Settings > Pages**.
4. Em "Source", escolha a branch `main` (ou `master`) e a pasta `/root` (ou `/(root)`).
5. Aguarde alguns minutos. O site ficará disponível em `https://[seu-usuario].github.io/[repositorio]/`.

## 📦 Publicação no Netlify Drop

1. Acesse [netlify.com/drop](https://netlify.com/drop) (não precisa de conta para arrastar e soltar).
2. Arraste a pasta `site-almadamata/` ou seu conteúdo para a área indicada.
3. O site ficará disponível em um subdomínio instantâneo (`*.netlify.app`).

## 🛠️ Personalização

- **Palavras-chave de texto:** procure por `X` no HTML/CSS para alterar textos (ex.: "Alma da Mata", "Wagner Oliveira").
- **Imagens:** adicione fotos na pasta `assets/images/` e referencie no CSS/HTML.
- **Links:** atualize os links do WhatsApp, Instagram e ficha de anamnese nos arquivos HTML.
- **Cores:** modifique as variáveis hex nos seletores CSS (`#C4704F`, `#D98E4A`, `#E8DCC8`, etc.).
- **Fontes:** as fontes já são importadas via Google Fonts (Cormorant Garamond + Nunito Sans).

## 📄 Licença

Use e modifique livremente para fins não comerciais.