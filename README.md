# Fluxos principais

---

### 🔸 1) Criar Banco, Banco Central e Agências

O Banco Central é criado primeiro.  
O Banco é criado e recebe uma referência para o Banco Central.  
O Banco cria suas agências (ex: “Agência Centro”, “Agência Norte”).

“O Banco é subordinado ao Banco Central, e as Agências são subordinadas ao Banco.”

---

### 🔸 2) Cadastrar Cliente

A agência cria um novo cliente e guarda na sua lista.  
O cliente começa sem conta.  
Depois, a agência cria uma conta e associa ao cliente.
 
“O cliente não cria conta sozinho. Ele pede para a agência criar.”

---

### 🔸 3) Depósito

O cliente faz um depósito em uma conta.  
A conta soma o valor ao saldo.  
Cria uma Transacao do tipo “DEPÓSITO”.  
A agência (ou o banco) verifica o valor.  
Se valor > 1000, notifica o Banco Central.  
O Banco Central registra a transação.
 
Cada camada faz apenas a sua parte.  
Nenhuma classe “pula” a outra — a comunicação é hierárquica.

---

### 🔸 4) Saque

Fluxo igual ao depósito, mas subtrai do saldo.  
Valida se o saldo é suficiente antes.  
Se for maior que 1000, também notifica o Banco Central.

---

### 🔸 5) Transferência (Pix)

Conta origem chama `transferir(destino, valor)`.

Internamente faz:  
- `sacar(valor)` da origem  
- `depositar(valor)` no destino  

Cria transações do tipo “PIX ENVIADO” e “PIX RECEBIDO”.  
Se o valor for acima de 1000, o banco notifica o Banco Central.

Pix é só duas transações encadeadas com rastreabilidade mútua.

---

### 🔸 6) Extrato por Cliente

O cliente pede `mostrarExtrato()`.

O método percorre todas as suas contas.  
Em cada uma, lista as transações (data, tipo, valor).  
Exibe total consolidado.

O cliente não precisa entender como as transações foram criadas —  
ele só lê o histórico e o saldo.

---

### 🔸 7) Banco Central — registro

Toda transação acima de 1000 dispara `Banco.notificarBancoCentral(transacao)`.  
O Banco chama `BancoCentral.registrarTransacao(transacao)`.  
O Banco Central armazena no histórico e pode gerar relatórios.

Isso simula um sistema de auditoria.  
O Banco Central é um observador passivo do sistema — mas poderoso.
