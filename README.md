<p align="center">
  <a href="https://www.figma.com/design/RDQjro76rHCHRuB0rXhTfd/Grim%C3%B3rio-Dev?node-id=0-1&p=f"><img src="https://shields.io/badge/figma-protótipo-purple?logo=figma&logoColor=white" alt="Figma"></a>
  <a href="https://grimorio-dev.vercel.app/"><img src="https://img.shields.io/badge/vercel-deploy-green?logo=vercel&logoColor=white" alt="Vercel"></a>
</p>

<div align="center">  
  <img src="https://shields.io/badge/HTML-%23E34F26.svg?logo=html5&logoColor=fff" alt="HTML" />
  <img src="https://shields.io/badge/CSS-639?logo=css&logoColor=fff" alt="CSS" />
  <img src="https://img.shields.io/badge/JavaScript-yellow?logo=javascript&logoColor=fff" />
</div>

<p align="center">
  <br>
  <img src="./frontend/assets/images/icons/transforme-se-logo.png" alt="Transforme-se" height="50">
  <br><br>
  <a href="https://proa.org.br"><img src="./frontend/assets/images/icons/proa-logo.png" alt="Instituto PROA" height="24"></a>
  &nbsp;&nbsp;
  <a href="https://serasaexperian.com.br"><img src="./frontend/assets/images/icons/serasa-logo.png" alt="Serasa Experian" height="24"></a>
</p>

<p align="center">
  <img src="./frontend/assets/images/logo-grimorio-dev.svg" alt="Banner do Grimório Dev" width="50%">
</p>


O **Grimório Dev** é uma plataforma educacional criada por estudantes do programa **Transforme-se**, iniciativa do Instituto PROA em parceria com a Serasa Experian.

Inspirado no universo da magia e da programação, o projeto combina estudo, prática e gamificação em uma jornada acessível de aprendizado, conquistas e evolução.

## <img src="./frontend/assets/images/icons/image-icon.png" alt="" height="22"> Prévia do projeto

<table align="center">
  <tr>
    <td align="center">
      <img src="./frontend/assets/images/grimorio-dev-landing-page-preview.gif" alt="Prévia da página inicial" height="300">
    </td>
    <td align="center">
      <img src="./frontend/assets/images/grimorio-dev-quiz-preview.png" alt="Prévia da página de quiz" height="300">
    </td>
  </tr>
</table>

## <img src="./frontend/assets/images/icons/feature-icon.png" alt="" height="22"> Funcionalidades

- Cadastro e autenticação por e-mail ou nome de usuário.
- Quizzes com pontuação e dicas do mascote Deninho.
- Ranking e perfil com avatar.
- Dashboard com acesso aos recursos da plataforma.
- Conteúdo organizado em uma identidade visual temática.

## <img src="./frontend/assets/images/icons/wrench-icon.png" alt="" height="22"> Tecnologias

| Categoria | Tecnologias |
| :--- | :--- |
| Interface | HTML5, CSS3 e JavaScript |
| Backend e autenticação | Supabase, Edge Functions e PostgreSQL |
| Hospedagem | Vercel |
| Design | Figma e Google Fonts |
| Colaboração | Git, GitHub e Visual Studio Code |

## <img src="./frontend/assets/images/icons/folder-icon.png" alt="" height="22"> Estrutura resumida

```text
grimorio-dev/
├── frontend/
│   ├── assets/images/
│   ├── pages/
│   ├── scripts/
│   └── styles/
├── supabase/
│   ├── functions/login/
│   └── migrations/
└── README.md
```

## <img src="./frontend/assets/images/icons/supabase-icon.png" alt="" height="22"> Configuração do Supabase

O formulário aceita **e-mail ou nome de usuário**. A resolução de usuário ocorre na Edge Function `login`, com credenciais de serviço mantidas no servidor.

1. Execute `supabase db push` para aplicar as migrações de perfil, ranking, avatares e dicas dos quizzes.
2. Execute `supabase functions deploy login` para publicar a função de autenticação.
3. Configure as origens permitidas:

   ```sh
   supabase secrets set LOGIN_ALLOWED_ORIGINS="https://grimorio-dev.vercel.app,https://dev-corvus.github.io,http://localhost:5500,http://127.0.0.1:5500"
   ```

4. Confirme que a URL e a chave pública configuradas em `frontend/scripts/shared/supabaseClient.js` correspondem ao projeto utilizado pela Edge Function.

## <img src="./frontend/assets/images/icons/person-icon.png" alt="" height="22"> Equipe — Squad 2

| Nome | Papel | Linkedin | GitHub |
| :--- | :---: | :---: | :---: |
| Alex Furukawa | Product Owner/Dev Frontend |  [![LinkedIn](https://custom-icon-badges.demolab.com/badge/%20-0A66C2?logo=linkedin-white&logoColor=fff)](linkedin.com/in/lexkawa/) | [![GitHub](https://img.shields.io/badge/%20-%23121011.svg?logo=github&logoColor=white)](https://github.com/dev-corvus/) |
| Davi Henrique | Dev Frontend |  [![LinkedIn](https://custom-icon-badges.demolab.com/badge/%20-0A66C2?logo=linkedin-white&logoColor=fff)](https://www.linkedin.com/in/davi-henrique-cordeiro-571029408/) | [![GitHub](https://img.shields.io/badge/%20-%23121011.svg?logo=github&logoColor=white)](https://github.com/Davihsc18) |
| Isabel dos Santos | UX/UI |  [![LinkedIn](https://custom-icon-badges.demolab.com/badge/%20-0A66C2?logo=linkedin-white&logoColor=fff)](https://www.linkedin.com/in/isabelsantosneves/) | [![GitHub](https://img.shields.io/badge/%20-%23121011.svg?logo=github&logoColor=white)](https://github.com/IsabelSantosDev) |
| Kauê Batista | Dev Frontend |  - | [![GitHub](https://img.shields.io/badge/%20-%23121011.svg?logo=github&logoColor=white)](https://github.com/kauebatista72) |
| Leila Cristina | Dev Frontend |  - | [![GitHub](https://img.shields.io/badge/%20-%23121011.svg?logo=github&logoColor=white)](https://github.com/spheressong-wq) |
| Nicolly Menezes | UX/UI |  - | - |

## <img src="./frontend/assets/images/icons/bookmark-icon.png" alt="" height="22"> Agradecimentos

Agradecemos ao Instituto PROA e à Serasa Experian pelo apoio e pela oportunidade de aprendizado.

- **Mago da Silva (Denis):** inspiração para o Grimório e para o mascote Deninho.
- **Grazi Ribeiro:** orientação nas atividades e no acompanhamento das sprints.