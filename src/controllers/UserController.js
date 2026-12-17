import User from '../models/User';

class UserController {
  async store(req, res) {
    try {
      const novoUser = await User.create(req.body);
      return res.json(novoUser);
    } catch (e) {
      return res.status(400).json({
        errors: e.errors.map((err) => err.message),
      });
    }
  }

  async index(req, res) {
    try {
      const users = await User.findAll({ attributes: ['id', 'nome', 'email'] });

      if (users.length === 0) {
        return res.json('não existem usuários');
      }
      return res.json(users);
    } catch (e) {
      return res.json(null);
    }
  }

  async show(req, res) {
    try {
      const user = await User.findByPk(req.userId);

      const { id, nome, email } = user;

      res.json({ id, nome, email });
    } catch (e) {
      res.json(null);
    }
  }

  async update(req, res) {
    try {
      const user = await User.findByPk(req.userId);

      if (!user) {
        return res.json(400).json({
          errors: ['usuário não existe'],
        });
      }
      await user.update(req.body);

      const { id, nome, email } = user;
      return res.json({ id, nome, email });
    } catch (e) {
      return res.status(400).json({
        errors: e.errors.map((err) => err.message),
      });
    }
  }

  async delete(req, res) {
    try {
      if (!req.userId) {
        return res.status(400).json({
          errors: ['id não enviado'],
        });
      }
      const user = await User.findByPk(req.userId);

      if (!user) {
        return res.status(404).json({
          errors: ['usuário não existe'],
        });
      }
      const userApagado = await user.destroy();
      return res.json(
        {
          mensagem: 'Usuario apagado com sucesso',
          usuario: userApagado,
        },
      );
    } catch (e) {
      console.log(e);
      return res.status(400).json({
        errors: e.errors.map((err) => err.message),
      });
    }
  }
}

export default new UserController();
