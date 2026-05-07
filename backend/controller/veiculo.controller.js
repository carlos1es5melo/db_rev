const Veiculo = require('../model/Veiculo')

const cadastrar = async(req,res) => {
    const valores = req.body
    console.log(valores)
    
    let precoVenda = 0.0
    if(valores.categoria === 'popular'){
        precoVenda = valores.precoFabrica * 1.15
    }else if(valores.categoria === 'sedan'){
        precoVenda = valores.precoFabrica * 1.20
    }else if(valores.categoria === 'luxo'){
        precoVenda = valores.precoFabrica * 1.25
    }else{
        return res.status(401).json({message : 'Não é possível gravar os dados, pois a categoria '})
    }
    const valores2 = {
        nome: valores.nome,
        marca: valores.marca,
        categoria: valores.categoria,
        ano: valores.ano,
        precoFabrica: valores.precoFabrica,
        precoVenda: valores.precoVenda
    }
    
        
    try{
        await Veiculo.create(valores2)
        res.status(201).json({ message: 'Veiculo cadastrado com sucesso '})
    }catch(err){
        console.log('Erro ', err)
        res.status(500).json({ message: 'Não foi possível cadastrar'})
    }
}

const listar = async(req,res) => {
    try{
        const veiculos = await Veiculo.findAll()
        console.log
        res.status(200).json(veiculos)
    }catch(err){
        console.log('Erro ', err)
        res.status(500).json({ message : 'Erro ao listar os veículos'})
    }
}

module.exports = { cadastrar , listar}