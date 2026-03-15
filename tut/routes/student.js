import express from 'express'

const router=express.Router()
import {allstudent, newstudent, updatestudent,deletestudent} from '../controller/student.js'

router.get('/all',allstudent)
router.post('/create',newstudent)
router.put('/update',updatestudent)
router.delete('/delete',deletestudent)

export default router