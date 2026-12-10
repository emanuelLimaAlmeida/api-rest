import Aluno from '../models/Aluno';

class HomeController {
  async index(req, res) {
    const novoAluno = await Aluno.create({
      nome: 'maria',
      sobrenome: 'antonia',
      email: 'marialima@gmail.com',
      idade: 22,
      peso: 60,
      altura: 1.5,
    });
    res.json(novoAluno);
  }
}

export default new HomeController();
