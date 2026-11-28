# Sorteio Pix IBPM

Aplicação web desenvolvida voluntariamente para uma rifa beneficente da Igreja Batista Pentecostal Mundial. Reúne seleção de números, reservas, instruções Pix e um painel de administração.

[Aplicação publicada](https://sorteio-kit-natura-ibpm.netlify.app/)

## Funcionalidades

- Grade de números disponíveis, reservados e pagos.
- Identificação do participante por telefone.
- QR Code Pix e código copia e cola.
- Atualizações pelo Firebase Realtime Database.
- Integração de cobrança e confirmação via Make.com.
- Expiração de reservas, comprovante em imagem e exportações CSV/JSON.

## Tecnologias

HTML, CSS e JavaScript; Firebase Realtime Database; Make.com; QRCode.js e html2canvas.

## Arquitetura e limites

A interface e as integrações estão em `assets/js/app.js`. O telefone informado identifica o participante, mas **não verifica a posse do número**. A seleção do administrador também ocorre no navegador e não substitui autenticação e autorização no servidor.

As regras do Firebase e os cenários do Make.com são externos ao repositório. Portanto, o código público, por si só, não comprova que as permissões e confirmações de pagamento estejam protegidas. A configuração pública do Firebase não é uma credencial administrativa.

A URL de webhook presente no JavaScript fica visível a qualquer visitante. Para evoluir o projeto, a integração deve passar por um backend com validação, controle de acesso e proteção contra abuso. A rotação do webhook depende do responsável pela automação.

## Executar localmente

Antes de abrir a aplicação, substitua as configurações do Firebase, webhook e Pix por um ambiente próprio de testes. A cópia atual aponta para serviços da aplicação publicada e executa rotinas de sincronização e expiração de reservas.

Com Python instalado, sirva a pasta:

```bash
python -m http.server 8080
```

Abra `http://localhost:8080/`. Não use dados pessoais, pagamentos ou reservas reais nos testes.

## Validação

Com Node.js 22 ou superior:

```bash
node scripts/check-static.mjs index.html
```

O comando confere referências locais do HTML e sintaxe dos scripts, sem executar a aplicação nem chamar serviços. O GitHub Actions repete a verificação. Reservas, concorrência, permissões e confirmação de pagamento precisam de testes separados em ambiente isolado.

## Estrutura

```text
index.html           Interface
assets/css/style.css Estilos
assets/js/app.js     Estado, reservas e integrações
assets/img/          Recursos visuais
```

## Licença

[MIT](LICENSE).
