import Aluno from '../models/Aluno';
import Foto from '../models/Foto';

class AlunoController {
  async index(req, res) {
    try {
      const alunos = await Aluno.findAll({
        attributes: ['id', 'nome', 'sobrenome', 'idade', 'peso', 'altura'],
        order: [['id', 'DESC'], [Foto, 'id', 'DESC']],
        include: {
          model: Foto,
          attributes: ['id', 'url', 'filename'],
        },
      });
      return res.json(alunos);
    } catch (e) {
      return res.json(e.errors.map((err) => err.message));
    }
  }

  async store(req, res) {
    try {
      if (!req.body) {
        return res.status(400).json({
          errors: ['você precisa enviar dados para cadastrar'],
        });
      }
      const alunoCriado = await Aluno.create(req.body);
      return res.json({
        aluno_criado: alunoCriado,
      });
    } catch (e) {
      return res.json(e.errors.map((err) => err.message));
    }
  }

  async update(req, res) {
    const { id } = req.params;

    try {
      const aluno = await Aluno.findByPk(id);

      if (!aluno) {
        return res.status(400).json({
          errors: ['não existe aluno com esse id'],
        });
      }

      const alunoAtualizado = await aluno.update(req.body);
      return res.json({
        aluno_atualizado: alunoAtualizado,
      });
    } catch (e) {
      return res.json(e.errors.map((err) => err.message));
    }
  }

  async show(req, res) {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        errors: ['id não enviado'],
      });
    }

    const aluno = await Aluno.findByPk(id, {
      attributes: ['id', 'nome', 'sobrenome', 'idade', 'peso', 'altura'],
      order: [['id', 'DESC'], [Foto, 'id', 'DESC']],
      include: {
        model: Foto,
        attributes: ['id', 'url', 'filename'],
      },
    });
    try {
      if (!aluno) {
        return res.status(400).json({
          errors: ['não existe aluno com esse id'],
        });
      }

      return res.json(aluno);
    } catch (e) {
      return res.json(e.errors.map((err) => err.message));
    }
  }

  async delete(req, res) {
    const aluno = await Aluno.findByPk(req.params.id);

    try {
      const alunoDeletado = await aluno.destroy();
      return res.json({
        aluno_deletado: alunoDeletado,
      });
    } catch (e) {
      return res.json(e.errors.map((err) => err.message));
    }
  }
}

export default new AlunoController();
