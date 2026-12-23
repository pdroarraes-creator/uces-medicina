# Regras do Firestore: o que conferir (proposta, não aplicada)

As regras ficam no console do Firebase (projeto uces-medicina), não neste repositório. Daqui não dá para ver as que estão valendo.

O progresso de cada pessoa fica no documento `usuarios/{uid}`. Para cada conta só ler e gravar o que é dela, o trecho precisa ser assim:

```
match /usuarios/{uid} {
  allow read, write: if request.auth != null && request.auth.uid == uid && request.auth.token.firebase.sign_in_provider == "google.com";
}
match /perfis/{uid} {
  allow write: if request.auth != null && request.auth.uid == uid;
  // leitura: só a própria pessoa e os administradores (como já está hoje)
}
```

Comparar com o que está no console antes de mudar qualquer coisa. Mudança de regra só com o OK do Pedro.
