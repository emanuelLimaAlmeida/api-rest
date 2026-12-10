import { Router } from 'express';
import userController from '../controllers/UserController';
import loginRequired from '../middlewares/loginRequired';

const router = new Router();

// nao deveria existir.

router.get('/', loginRequired, userController.index);
// router.get('/:id', loginRequired, userController.show);

router.post('/', userController.store);
router.put('/', loginRequired, userController.update);
router.delete('/', loginRequired, userController.delete);

export default router;

/*
index lista todos os usuarios  GET
store/create cria um novo usuario POST
delete apaga um usuario DELETE
show mostra 1 usuario GET
update atualiza um usuario PATCH OU PUT
*/
