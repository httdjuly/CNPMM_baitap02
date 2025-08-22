import db from '../models/index.js'
import CRUDService from '../services/CRUDService.js'

//ham get Home Page
let getHomePage = async (req,res) => {
    try {
        let data = await db.User.findAll();
        console.log('...............');
        console.log(data);
        console.log('...............')
        return res.render('homepage.ejs', {
            data: JSON.stringify(data)
        });

    }
    catch (e){
        console.log(e);
    }
}
// ham get about
let getAboutPage = (req,res) =>
{
    return res.render('test/about.ejs');
}
// ham crud
let getCRUD = (req, res) =>{
    return res.render('crud.ejs')
}
//ham find All CRUD
let getFindAllCRUD = async(req,res) => {
    let data = await CRUDService.getAllUser();
    return res.render('user/findAllUser.ejs', {
        datalist: data
    });

}
//hamf post CRUD
let postCRUD = async (req, res) => {
    let message = await CRUDService.createNewUser(req.body);
    console.log(message);
    return res.send('Post crud to server')
}
//ham lay data de edit
let getEditCRUD = async (req,res) =>{
    let userId = req.query.id;
    if(userId){
        let userData = await CRUDService.getUserInfoById(userId);

        return res.render('users/editUser.ejs', {
            data: userData
        });
    }
    else{
        return res.send("Khong lay duoc id");
    }
}
let putCRUD = async(req,res) =>{
    let data=req.body;
    let data1 = await CRUDService.updateUser(data)
    return res.render('users/findAllUser.ejs', {
        datalist:data1
    });

}
let deleteCRUD = async (req, res) => {
    let id = req.query.id; 
    if(id){
        await CRUDService.deleteUserById(id);
        return res.send('Da xoasaaaaaaaaaaaaaaaaaa');
    }
    else{
        return res.send('Not find user')
    }
}

// gom tất cả hàm vào 1 object
const homeController = {
    getHomePage,
    getAboutPage,
    getCRUD,
    postCRUD,
    getFindAllCRUD,
    getEditCRUD,
    putCRUD,
    deleteCRUD
};

// export mặc định
export default homeController;