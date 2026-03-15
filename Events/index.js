import  EventEmitter from 'events'
const customemitt= new EventEmitter()

customemitt.once('response',(name,id)=>{
    console.log(`user :${name} id :${id}`)

})
customemitt.emit('response',"athul ",34)
customemitt.emit('response',"athull ",34)