# Origem das imagens da página

Fotos do Pexels (licença livre do Pexels: uso comercial gratuito, sem atribuição obrigatória), baixadas em 04/12/2026 na largura de 1600px.

Tratamento igual nas quatro, pelo script `ferramentas/tratar-fotos.sh` (ffmpeg e cwebp): recorte vertical 800x1120, foto em tons de cinza passada por um mapa de cor com os azuis da paleta (#08131F nas sombras, #2E4F6B e #5F7F98 nos meios, #E8EFF3 nas luzes), as luzes mais fortes da foto original voltando com cor quente (o ponto de luz pequeno), gama ajustado para as quatro ficarem na mesma faixa de brilho, grão leve e webp qualidade 80.

| Arquivo | Endereço | Autor | Ajuste |
|---|---|---|---|
| `uso-vida-pessoal-chave-do-carro.webp` | https://www.pexels.com/photo/aston-martin-remote-control-in-hand-6952774/ | Ishan Kulshrestha | recorte de baixo, gama 1,0, luz quente a partir de 0,80 |
| `uso-trabalho-notebook-a-noite.webp` | https://www.pexels.com/photo/moody-workspace-with-laptop-and-lamp-30231780/ | Olaseni Omoare | gama 1,3, luz quente a partir de 0,62 |
| `uso-estudo-livro-e-luminaria.webp` | https://www.pexels.com/photo/lamp-book-and-tablet-on-desk-19884324/ | Şeyma Gül | gama 0,9, luz quente a partir de 0,80 |
| `uso-empresa-sala-de-reuniao.webp` | https://www.pexels.com/photo/an-interior-of-a-meeting-room-5511293/ | Mike van Schoonderwalt | recorte a 36% da largura, gama 0,7, luz quente a partir de 0,88 |
| `horizonte-nasa-iss073e0028091.webp` | Cópia de `mockups/imagens/a/` (foto ISS073E0028091, NASA, domínio público) | NASA | já tratada; entra no fechamento com máscara e mistura `luminosity` |

O céu, o horizonte, o eclipse, o grão, os grafos e as janelas de editor são desenhados em CSS e SVG na própria página. Os grafos saem do script `ferramentas/gerar-grafo.py`, com semente fixa.
