const request = require("supertest");
const server = require("../index");

describe("Operaciones CRUD de cafes", () => {
    it('1.- GET /cafes - Obtengo un 200 y un arreglo con por lo menos 1 objeto', async()=>{
        const {body: cafes, statusCode} =await request(server)
        .get('/cafes')
        .send();

        expect(statusCode).toBe(200);  //Verifico respuesta OK, devuelve 200 a la peticion
        expect(cafes).toBeInstanceOf(Array); //Verifico que la variable sea un array
        expect(cafes.length).toBeGreaterThan(0) //Verifico que el largo del arreglo sea mayor a 0
        expect(cafes[0]).toBeInstanceOf(Object); //verifico que el primer elemento del arreglo sea objeto
    })

    it('2.- DELETE /cafes:id - Obtengo un 404 al intentar eliminar un café con un id que no existe', async()=>{
        const jwt ='token'
        const deleteCafeId=10;
        const {statusCode} = await request(server)
            .delete(`/cafes/${deleteCafeId}`)
            .set('Authorization',jwt)
            .send();

        expect(statusCode).toBe(404); //Espero que el genere un error por tratar de eliminar un Id que no existe, error 404 
    })

    it('3.- POST /cafes - Agregar un cafe y obtener un 201', async()=>{
        const id = Math.floor(Math.random()*999) //voy a colocar un id aleatorio aunque pude colocarlo manual
        const newCafe = {id, nombre:'Cafe Dolca'}
        const {body: cafes, statusCode} =await request(server)
            .post('/cafes')
            .send(newCafe)
        
        expect(cafes).toContainEqual(newCafe) //Espero respuesta si el cafe esta en el arreglo
        expect(statusCode).toBe(201) //Espero respuesta que fue creado correctamente
    })

    it('4.- PUT /cafe: id - Obteniendo un 400 al modificar un café con el id parametros diferentes al del payload' , async()=>{
        const idParametro = 10
        const updateCafe = {id: 8, nombre: 'Café actualizado' }
        const {statusCode} = await request(server)
        .put (`/cafes/${idParametro}`)
        .send (updateCafe)

        expect(statusCode).toBe(400)  //peticion invalida id es distinto a lo que playload lleva, no coinciden
    })

});
