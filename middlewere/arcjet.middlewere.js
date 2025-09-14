import aj from "../config/arcjet.js"

const arcjetMiddlewere = async(req,res,next)=>{
    try {

        const decision = await aj.protect(req, { requested : 1})

        if(decision.isDenied()){
            if(decision.reason.isRateLimit()) return res.status(429).json({ error : "rate limit exceeds"})            
            res.status(403).json( { error : "access denied" })
        }

        next()
    } catch (error) {
        console.log(`arcjet middlewere error ${error}`);
        next(error)
    }
}

export default arcjetMiddlewere