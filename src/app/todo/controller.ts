import { todoValidationSchema, type Todo } from "../../validation.ts/todoSchemsa.js";
import type { Request , Response } from "express";

class TodoController{
    private _db : Todo[];
    
    constructor(){
        this._db = []
    
    }

    public handlegetTodos(req : Request, res : Response){
        const todos = this._db;
        return res.json({todos})
    }
    public async handlePostTodo(req : Request , res : Response){
        try {
        const unvalidated = req.body;
        const validated = await todoValidationSchema.parseAsync(unvalidated);
        this._db.push(validated)
        return res.status(201).json({todo : validated})
        } catch (error) {
            return res.status(500).json({error : "Validation Failed"})
        }
    }
    public handleGetIdTodos(req : Request, res : Response){
        const{id} = req.params;
        if(id !== "123") {
            return res.status(500).json({message : "Invalid Id"})
        }
        const todos = this._db
        return res.json({todos});
    }

    public async handleIdPostTodo(req : Request , res : Response){
        const {id} = req.params;
        if(id !== "321") return res.status(500).json({message : "Invalid Id"});
        try {
            const unvalidated = req.body
            const validated = await todoValidationSchema.parseAsync(unvalidated)
            this._db.push(validated);
            return res.status(201).json({todo : validated});
        } catch (error) {
            return res.status(500).json({message : "Invalid Id"})
        }
    }
}

export default TodoController