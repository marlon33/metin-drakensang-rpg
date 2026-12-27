# Executar o Metin Drakensang RPG com Docker

## Requisitos
- Docker Desktop em modo Linux containers (Windows 11) ou Docker Engine com Compose v2.
- Código-fonte do repositório, incluindo o package-lock.json.

## Instalação
Extraia o ZIP na raiz do repositório, ao lado de package.json e vite.config.js.

Estrutura:
```
metin-drakensang-rpg/
  Dockerfile
  docker-compose.yml
  .dockerignore
  README-Docker.md
  package.json
  package-lock.json
  index.html
  vite.config.js
  public/
  src/
```

No PowerShell ou CMD, dentro da pasta do projeto:

```powershell
docker compose up --build -d
docker compose ps
docker compose logs -f game
```

Acesse http://localhost:5173.

O projeto utiliza o servidor de desenvolvimento Vite para fornecer /api/accounts e /ws.
Por isso, não foi usado um build estático com nginx.

## Parar, reiniciar e reconstruir
```powershell
docker compose down
docker compose restart game
docker compose up --build -d
```

Não use down -v se quiser manter os personagens.
O volume game-data guarda /app/.local_data (incluindo accounts.json).
Para apagar todos os dados de teste explicitamente:
```powershell
docker compose down -v
```

## Verificações
```powershell
docker compose config
docker compose ps
docker compose logs game
```

Abra o jogo em duas janelas ou perfis de navegador diferentes e crie contas de teste, se quiser verificar o multiplayer local. Use senhas descartáveis.

## Segurança
- A porta é publicada apenas em 127.0.0.1 no computador que executa Docker.
- O processo roda sem root, com capabilities removidas e sem permissões de elevação.
- Não se monta o diretório do projeto, Docker socket ou arquivos pessoais no container.
- A instalação usa npm ci --ignore-scripts para não executar scripts de ciclo de vida de dependências. Isso pode exigir revisão caso uma dependência mude ou dependa de scripts de instalação.
- A rede Docker padrão ainda permite saída para a internet. Docker não garante proteção contra todo malware.
- A API deste protótipo não implementa autenticação segura. Não exponha o serviço a outras máquinas nem use senhas reais.
- Os arquivos Docker não corrigem as vulnerabilidades do código-fonte.

A configuração foi preparada para a estrutura do repositório inspecionada (commit 5b013c933ce753a5d4348dc31afdb661e107e55a). Não foi possível executar um build Docker ou testar o jogo neste ambiente.
