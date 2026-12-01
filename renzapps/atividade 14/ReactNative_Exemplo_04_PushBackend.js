async function enviarPush(token) {
  const resposta = await fetch('https://exp.host/--/api/v2/push/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      to: token,
      title: 'Pedido enviado', body: 'Chega amanhã',
      data: { url: '/pedidos/42' },
    }),
  });
  console.log(await resposta.json());
}

module.exports = { enviarPush };

if (require.main === module) {
  const token = process.argv[2];
  if (!token) {
    console.error('Uso: node ReactNative_Exemplo_04_PushBackend.js "ExponentPushToken[...]"');
    process.exit(1);
  }
  enviarPush(token).catch((e) => { console.error(e); process.exit(1); });
}
