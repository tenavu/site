# O tempo que eles somam

Depois que a aplicação já atendeu muitas chamadas, os três conectores juntos somam poucos milissegundos. As primeiras chamadas depois que ela sobe demoram mais.

## O que medimos

Três APIs que chamam umas às outras, no CloudHub 2.0, com 0,1 vCore cada uma e Mule 4.9.17. Os tempos são a mediana da chamada inteira, pelas três APIs:

| Chamada | Sem os conectores | Com os três |
|---|---|---|
| sucesso, depois de muitas chamadas | 17 ms | 21 ms |
| falha, depois de muitas chamadas | 20 ms | 24 ms |
| primeira chamada depois de subir | 4,8 s | 6,4 s |
| terceira chamada depois de subir | 127 ms | 168 ms |
| primeira falha depois de subir | 155 ms | 544 ms |
| segunda falha depois de subir | 50 ms | 136 ms |

- Na média, e não na mediana, eles somaram cerca de 10 ms.
- A primeira chamada é o maior custo: 1,6 s a mais cada vez que a aplicação sobe. Os conectores já carregam o que podem enquanto ela sobe; antes disso, eram 2,7 s a mais.
- As APIs sem os conectores usam o Logger do Mule com mensagens fixas e o tratamento de erro padrão do Mule, não têm auditoria e têm menos flows. A primeira e a terceira chamada vêm de uma medição posterior, com os mesmos flows dos dois lados.
- O sistema chamado é simulado, então um real soma o tempo dele dos dois lados. Compare as diferenças, não as porcentagens.

## O que não foi medido

- Outro tamanho de vCore, ou um private space.
- Muitas chamadas ao mesmo tempo.
- Um conector sozinho, no CloudHub.

[Como foi medido, e os outros números](https://github.com/tenavu/tenavu-logger/blob/main/docs/performance.md#across-three-applications), no repositório do tenavu-logger, em inglês.
