import express from "express";
import homeController from "../controllers/homeController";

let router =express.Router();
let initWebRoutes = (app)=>{
    router.get('/', (req, res) =>{
        return res.send('Do Quoc Viet')
    })

    router.get('/home', homeController.getHomePage); //url cho trang chủ
    router.get('/about', homeController.getAboutPage); //url cho trang about
    router.get('/crud', homeController.getCRUD); //url get crud
    router.post('/post-crud', homeController.postCRUD); //url post crud
    router.get('/get-crud', homeController.getFindAllCrud); //url lấy findAll
    router.get('/edit-crud', homeController.getEditCRUD); //url get editcrud
    router.post('/put-crud', homeController.putCRUD); //url put crud
    router.get('/delete-crud', homeController.deleteCRUD); //url get delete crud
    return app.use("/", router);
}
module.exports = initWebRoutes;