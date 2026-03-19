# 🚀 Protótipo Social - Perfil Rápido

Este é um aplicativo mobile projetado para capturar e exibir perfis de usuários de maneira visualmente atraente e intuitiva. O foco principal está em oferecer uma experiência de usuário (UX) moderna, com componentes modulares e layouts responsivos.

## 🌟 Recursos Principais

- **Personalização de Perfil:** Campo de entrada dinâmico para nomes, com atualização de estado em tempo real.
- **Exibição de Avatar:** Foto de perfil circular com suporte para redimensionamento inteligente (`resizeMode`).
- **Alternância de Imagem:** Troca entre diferentes fotos de perfil para testes visuais.
- **Estética Contemporânea:** Interface baseada em cartões, com sombras suaves e uma paleta de cores que prioriza a legibilidade.
- **Notificações Instantâneas:** Sistema de alertas para confirmar o salvamento de informações.

## 🛠️ Tecnologias Empregadas

- **React Native / Expo**: Framework principal.
- **TypeScript**: Linguagem com tipagem estática.
- **EAS Build & Update**: Ferramenta para infraestrutura e deploy.
- **Lucide React Native / Core Components**: Biblioteca para construção da interface.

---

## 📋 Passos para Executar o Projeto

Caso esteja configurando em uma nova máquina, instale as dependências com o comando:

```powershell
npm install --force
```

Para iniciar o projeto no Windows, siga estas etapas:

1. **Acesse o Terminal** na pasta do projeto:
   ```powershell
   cd %USERPROFILE%\Desktop\elevador-news
   ```

2. **Inicie o Expo:**
   ```powershell
   npx expo start
   ```

3. **Realize Atualizações OTA:**
   ```powershell
   eas update --channel production --message "Descreva aqui sua alteração"
   ```
