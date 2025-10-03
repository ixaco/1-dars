import { Router } from 'express'

const router = Router()

router.get('/', (_, res) => {
	res.send('postlar')
})

router.post('/', (req, res) => {
	const { name, email, avatar } = req.body

	try {
		if (name === '' && email === '' && avatar === '') {
			res.send("Maydonlarni to'ldiring")
		}
		res.status(201).send({ posts: { name, email, avatar } })
	} catch (error) {
		res.send(error.message)
	}
})
export default router
