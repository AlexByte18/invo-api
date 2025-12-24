import { Router } from "express";
import { ProductsController } from "./controller";
import { ProductDataSourceImpl } from "../../infraestructor/datasource/product.datasourse.impl";
import { ProductRepositoryImpl } from "../../infraestructor/repositories/produc.repository.impl";

export class ProductsRoutes {
  static get routes(): Router {
    const router = Router();
    const datasource = new ProductDataSourceImpl();
    const productRepository = new ProductRepositoryImpl(datasource);
    
    const productsController = new ProductsController(productRepository);

    router.get('/', productsController.getProducts)
    router.get('/:id', productsController.getProductById)
    
    return router;
  }
}