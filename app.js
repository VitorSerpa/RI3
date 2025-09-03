class Cliente{
    #cpf
    constructor(nome, cpf, endereco){
        this.nome = nome
        this.#cpf = cpf
        this.endereco = endereco
        this.telefones = new Set()
    }
   
    get getCpf(){
        return this.#cpf
    }
}
 
class Telefone{
    constructor(ddd, numero){
        this.ddd = ddd
        this.numero = numero
    }
}
 
class Endereco{
    constructor(estado, cidade, rua , numero){
        this.estado = estado
        this.cidade = cidade
        this.rua = rua
        this.numero = numero
    }
}
 
class Empresa{
    #cnpj
    constructor(razaoSocial, nomeFantasia, cnpj, endereco){
        this.endereco = endereco
        this.razaoSocial = razaoSocial
        this.nomeFantasia = nomeFantasia
        this.#cnpj = cnpj
        this.clientes = new Set()
        this.telefones = new Set()
    }
 
    get getCnpj(){  
        return this.#cnpj
    }
 
    descricao() {
    let text = `
---------------------------------
Razão Social: ${this.razaoSocial}
Nome Fantasia: ${this.nomeFantasia}
---------------------------------
`;

    let textoClientes = "";

    this.clientes.forEach((cliente) => {
        textoClientes += `
---------------------------------
Cliente:
  Nome: ${cliente.nome}
  Endereço:
    Estado: ${cliente.endereco.estado}
    Cidade: ${cliente.endereco.cidade}
    Rua: ${cliente.endereco.rua}
    Número: ${cliente.endereco.numero}
  Telefones:
`;

        cliente.telefones.forEach((telefone) => {
            textoClientes += `    - DDD: ${telefone.ddd} Número: ${telefone.numero}\n`;
        });
    });

    console.log(text + textoClientes);
}
}
 
const Empresa1 = new Empresa("Grupo Pão de Açucar LTDA", "Pão de Açucar", "45667/23", new Endereco("São Paulo", "SJC", "Rua Capitão Alipio", 84))
Empresa1.telefones.add(new Telefone(12, 981312111))
Empresa1.telefones.add(new Telefone(12, 988784251))
 
const Cliente1 = new Cliente("Serpa", "457813", new Endereco("São Paulo", "SJC", "Rua Capitão Alipio", 84))
Cliente1.telefones.add(new Telefone(12, 981312111))
Cliente1.telefones.add(new Telefone(12, 988784251))
 
const Cliente2 = new Cliente("Henry", "457813", new Endereco("Minas Gerais", "Paraisopoles", "Rua Capitão Alipio", 84))
Cliente2.telefones.add(new Telefone(12, 981312111))
Cliente2.telefones.add(new Telefone(12, 988784251))
 
const Cliente3 = new Cliente("Mig", "457813", new Endereco("Rio grande do norte", "Natal", "Rua Capitão Alipio", 84))
Cliente3.telefones.add(new Telefone(12, 981312111))
Cliente3.telefones.add(new Telefone(12, 988784251))
 
const Cliente4 = new Cliente("Gerson", "457813", new Endereco("Rio de janeiro", "Belford Roxo", "Rua Capitão Alipio", 84))
Cliente4.telefones.add(new Telefone(12, 981312111))
Cliente4.telefones.add(new Telefone(12, 988784251))
 
const Cliente5 = new Cliente("Claudio", "457813", new Endereco("São Paulo", "SJC", "Rua Capitão Alipio", 84))
Cliente5.telefones.add(new Telefone(12, 981312111))
Cliente5.telefones.add(new Telefone(12, 988784251))
 
 
Empresa1.clientes.add(Cliente1)
Empresa1.clientes.add(Cliente2)
Empresa1.clientes.add(Cliente3)
Empresa1.clientes.add(Cliente4)
Empresa1.clientes.add(Cliente5)
 
Empresa1.descricao()
 