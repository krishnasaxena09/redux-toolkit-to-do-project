import {createSlice , nanoid} from '@reduxjs/toolkit'

const initialState = {
    todos:[{
        id:1,
        text:"hello World"
    }
    ]
}

export const todoSlice = createSlice({
    name:'todos',
    initialState,
    reducers:{
        addTodo:(state, action)=> {
            const todo={
                id:nanoid(),
                text:action.payload
            }
            state.todos.push(todo)
        },
        removeTodo:(state , actio)=>{
            state.todos = state.todos.filter((todo)=> todo.id !=actio.payload)
        },
    }
})

export const {addTodo, removeTodo}= todoSlice.actions

export default todoSlice.reducer