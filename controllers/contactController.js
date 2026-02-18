import Contact from "../models/Contact.js";

const createContact = async(req, res)=>{
    try{
        const{name,email,message}=req.body;
        if(!name || !email || !message){
            return res.status(400).json({success:false,message:"All Required fields must be filled"});
        }

        const newContact = await Contact.create({name, email, message});
        return res.status(200).json({success:true, message:"Message Sent Successfully", data:newContact});
    }catch(error){
        console.error(error);
        return res.status(500).json({success:false, message:"Something went wrong while sending the message"});
    }
}

export default createContact;