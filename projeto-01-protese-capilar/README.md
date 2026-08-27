# Projeto 01 — Prótese Capilar

Landing page demonstrativa criada para o portfólio de Pedro Assunção. O projeto explora apresentação de serviço, navegação objetiva, conteúdo responsivo e contato configurável.

[Demonstração](https://projeto-protese-capilar-alpha.vercel.app/)

## Escopo

- apresentação do serviço e das etapas de atendimento;
- FAQ expansível com atributos de acessibilidade;
- imagens otimizadas pelo Next.js;
- CTA de WhatsApp configurado por variável de ambiente;
- metadados sociais e headers HTTP básicos de segurança;
- layouts adaptados para desktop e dispositivos móveis.

## Sobre o conteúdo

Este é um projeto fictício. Nome, textos e contatos não representam uma empresa em operação. As imagens são ilustrativas e foram geradas para a demonstração; a comparação visual não apresenta resultado de cliente real.

## Executar localmente

Requer Node.js 20.9 ou mais recente.

~~~bash
npm install
npm run dev
~~~

Acesse http://localhost:3000.

## Configurar o contato

Copie .env.example para .env.local:

~~~env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_WHATSAPP_NUMBER=5571999999999
~~~

Use somente dígitos no número, com código do país e DDD. Quando a variável não é definida, a interface informa que o contato está desativado e não abre um número inexistente.

## Verificação

~~~bash
npm run check
npm run build
~~~

## Estrutura

~~~text
app/
  globals.css   # layout, componentes e responsividade
  layout.tsx    # metadados
  page.tsx      # conteúdo e interações
public/
  images/       # imagens ilustrativas
  og.png        # imagem de compartilhamento
next.config.ts  # configuração e headers HTTP
~~~
