import express from 'express'
import { homecontroller } from '../controller/homecontroller.js'
import { aboutcontroller } from '../controller/aboutcontroller.js'
const router=express.Router()

router.get("/",homecontroller)
router.get('/about',aboutcontroller)
export default router